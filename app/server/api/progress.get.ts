import { eq } from "drizzle-orm";

// Returns the Question IDs the authenticated learner has answered at least once,
// backed by review_cards (one row per answered (learner, question)).
export default defineEventHandler(async (event) => {
  const { user } = await requireUserSession(event);
  const db = useDb();

  const rows = await db
    .select({
      questionId: schema.reviewCards.questionId,
    })
    .from(schema.reviewCards)
    .where(eq(schema.reviewCards.learnerId, user.learnerId));

  return { answeredIds: rows.map((r) => r.questionId) };
});
