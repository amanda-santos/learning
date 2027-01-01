import { desc, eq } from "drizzle-orm";

export interface LatestAnswer {
  chosen: string;
  isCorrect: boolean;
  answeredAt: string;
}

// Returns the latest Attempt per Question for the authenticated learner, used
// by course menus (completion status) and Quiz.vue (cross-device hydration).
export default defineEventHandler(async (event) => {
  const { user } = await requireUserSession(event);
  const db = useDb();

  const rows = await db
    .selectDistinctOn([schema.attempts.questionId], {
      questionId: schema.attempts.questionId,
      chosen: schema.attempts.chosen,
      isCorrect: schema.attempts.isCorrect,
      answeredAt: schema.attempts.answeredAt,
    })
    .from(schema.attempts)
    .where(eq(schema.attempts.learnerId, user.learnerId))
    .orderBy(
      schema.attempts.questionId,
      desc(schema.attempts.answeredAt),
      desc(schema.attempts.id),
    );

  const latestAnswers: Record<string, LatestAnswer> = {};
  for (const row of rows) {
    latestAnswers[row.questionId] = {
      chosen: row.chosen,
      isCorrect: row.isCorrect,
      answeredAt: row.answeredAt.toISOString(),
    };
  }

  return {
    answeredIds: Object.keys(latestAnswers),
    latestAnswers,
  };
});
