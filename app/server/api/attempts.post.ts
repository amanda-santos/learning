import { and, asc, eq, sql } from "drizzle-orm";
import { z } from "zod";
import { recomputeFromHistory } from "../utils/interval-ladder";

// Body of a single Attempt posted by the client. `id` is the client-generated
// UUID (idempotency key); `answeredAt` is the client answer time (replay order).
const attemptSchema = z.object({
  id: z.string().uuid(),
  questionId: z.string().min(1).max(200),
  chosen: z.string().min(1).max(500),
  isCorrect: z.boolean(),
  answeredAt: z.string().datetime(),
});

// A 63-bit advisory-lock key derived from (learnerId, questionId), so recomputes
// for one pair serialize (ADR 0003). hashtextextended gives a stable bigint.
const LOCK_SQL = (learnerId: string, questionId: string) =>
  sql`pg_advisory_xact_lock(hashtextextended(${learnerId + ":" + questionId}, 0))`;

export default defineEventHandler(async (event) => {
  const { user } = await requireUserSession(event);
  const body = await readValidatedBody(event, (b) => attemptSchema.parse(b));
  const db = useDb();
  const learnerId = user.learnerId;
  const answeredAt = new Date(body.answeredAt);

  return await db.transaction(async (tx) => {
    // Serialize recomputes for this (learner, question) before reading history,
    // so two concurrent syncs can't leave a stale Review Card.
    await tx.execute(LOCK_SQL(learnerId, body.questionId));

    // Idempotent append: a repeated client UUID leaves the row unchanged.
    await tx
      .insert(schema.attempts)
      .values({
        id: body.id,
        learnerId,
        questionId: body.questionId,
        chosen: body.chosen,
        isCorrect: body.isCorrect,
        answeredAt,
      })
      .onConflictDoNothing({ target: schema.attempts.id });

    // Recompute the Review Card from the full ordered Attempt history.
    const history = await tx
      .select({ isCorrect: schema.attempts.isCorrect })
      .from(schema.attempts)
      .where(
        and(
          eq(schema.attempts.learnerId, learnerId),
          eq(schema.attempts.questionId, body.questionId),
        ),
      )
      .orderBy(asc(schema.attempts.answeredAt), asc(schema.attempts.id));

    const { rung, dueAt } = recomputeFromHistory(
      history.map((h) => h.isCorrect),
      new Date(),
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
