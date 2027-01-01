import { and, asc, eq, lte } from "drizzle-orm";

// The learner's Due Review Cards: questions whose next-due time has passed.
// Returns only the Question IDs + schedule; the client resolves the question
// text from the content layer (the DB never stores question prose).
export default defineEventHandler(async (event) => {
  const { user } = await requireUserSession(event);
  const db = useDb();

  const due = await db
    .select({
      questionId: schema.reviewCards.questionId,
      rung: schema.reviewCards.rung,
      dueAt: schema.reviewCards.dueAt,
    })
    .from(schema.reviewCards)
    .where(
      and(
        eq(schema.reviewCards.learnerId, user.learnerId),
        lte(schema.reviewCards.dueAt, new Date()),
      ),
    )
    .orderBy(asc(schema.reviewCards.dueAt));

  return { due };
});
