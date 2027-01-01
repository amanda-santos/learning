import { and, asc, eq, sql } from "drizzle-orm";
import { z } from "zod";
import { recomputeFromHistory } from "../utils/interval-ladder";

// Body of a single Attempt posted by the client. `id` is the client-generated
// UUID (idempotency key); `answeredAt` is the client answer time (replay order);
// `learnerId` is the learner who answered, validated against the session below.
const attemptSchema = z.object({
  id: z.string().uuid(),
  learnerId: z.string().uuid(),
  questionId: z.string().min(1).max(200),
  chosen: z.string().min(1).max(500),
  isCorrect: z.boolean(),
  answeredAt: z.string().datetime(),
});

// A 63-bit advisory-lock key derived from (learnerId, questionId), so recomputes
// for one pair serialize (ADR 0003). hashtextextended gives a stable bigint.
// Prefixed with SELECT so it is a valid statement for tx.execute.
const LOCK_SQL = (learnerId: string, questionId: string) =>
  sql`select pg_advisory_xact_lock(hashtextextended(${learnerId + ":" + questionId}, 0))`;

export default defineEventHandler(async (event) => {
  const { user } = await requireUserSession(event);
  const body = await readValidatedBody(event, (b) => attemptSchema.parse(b));
  const db = useDb();
  const learnerId = user.learnerId;
  const answeredAt = new Date(body.answeredAt);

  // The Attempt must belong to the session's learner. A mismatch (e.g. a queued
  // Attempt from a previous account) is rejected so it stays queued for its
  // real owner rather than being recorded under the wrong learner.
  if (body.learnerId !== learnerId) {
    throw createError({ statusCode: 409, statusMessage: "Attempt learner mismatch" });
  }

  return await db.transaction(async (tx) => {
    // Serialize recomputes for this (learner, question) before reading history,
    // so two concurrent syncs can't leave a stale Review Card.
    await tx.execute(LOCK_SQL(learnerId, body.questionId));

    // Idempotent append: a repeated client UUID inserts nothing. `inserted`
    // tells us whether this Attempt is new.
    const insertedRows = await tx
      .insert(schema.attempts)
      .values({
        id: body.id,
        learnerId,
        questionId: body.questionId,
        chosen: body.chosen,
        isCorrect: body.isCorrect,
        answeredAt,
      })
      .onConflictDoNothing({ target: schema.attempts.id })
      .returning({ id: schema.attempts.id });
    const isNewAttempt = insertedRows.length > 0;

    // A duplicate replay must leave the Review Card unchanged (ADR 0003):
    // return the stored card without recomputing.
    if (!isNewAttempt) {
      const [existing] = await tx
        .select()
        .from(schema.reviewCards)
        .where(
          and(
            eq(schema.reviewCards.learnerId, learnerId),
            eq(schema.reviewCards.questionId, body.questionId),
          ),
        );
      return existing
        ? { questionId: body.questionId, rung: existing.rung, dueAt: existing.dueAt }
        : { questionId: body.questionId, rung: 0, dueAt: answeredAt };
    }

    // Recompute the Review Card from the full ordered Attempt history, selecting
    // the answer time so the due date is scheduled from the latest Attempt's
    // answer time (not the sync time).
    const history = await tx
      .select({
        isCorrect: schema.attempts.isCorrect,
        answeredAt: schema.attempts.answeredAt,
      })
      .from(schema.attempts)
      .where(
        and(
          eq(schema.attempts.learnerId, learnerId),
          eq(schema.attempts.questionId, body.questionId),
        ),
      )
      .orderBy(asc(schema.attempts.answeredAt), asc(schema.attempts.id));

    const scheduleFrom = history.at(-1)?.answeredAt ?? answeredAt;
    const { rung, dueAt } = recomputeFromHistory(
      history.map((h) => h.isCorrect),
      scheduleFrom,
    );

    const [card] = await tx
      .insert(schema.reviewCards)
      .values({ learnerId, questionId: body.questionId, rung, dueAt })
      .onConflictDoUpdate({
        target: [schema.reviewCards.learnerId, schema.reviewCards.questionId],
        set: { rung, dueAt, updatedAt: new Date() },
      })
      .returning();

    return {
      questionId: body.questionId,
      rung: card!.rung,
      dueAt: card!.dueAt,
    };
  });
});
