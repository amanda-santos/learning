import {
  boolean,
  index,
  integer,
  pgTable,
  primaryKey,
  text,
  timestamp,
  uniqueIndex,
  uuid,
} from "drizzle-orm/pg-core";

// A Learner: the authenticated person, identified by GitHub. Single-learner in
// practice, but everything keys by learner so the model does not assume it.
export const learners = pgTable(
  "learners",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    githubId: integer("github_id").notNull(),
    handle: text("handle").notNull(),
    createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
  },
  (t) => [uniqueIndex("learners_github_id_key").on(t.githubId)],
);

// An Attempt: one answer to one Question at one moment. Append-only; never
// edited or deleted. `id` is a client-generated UUID and the idempotency key —
// the server applies a given id at most once. `answeredAt` is the client answer
// time (replay ordering); `createdAt` is the server insert time.
export const attempts = pgTable(
  "attempts",
  {
    id: uuid("id").primaryKey(), // client-generated (idempotency key)
    learnerId: uuid("learner_id")
      .notNull()
      .references(() => learners.id, { onDelete: "cascade" }),
    questionId: text("question_id").notNull(),
    chosen: text("chosen").notNull(),
    isCorrect: boolean("is_correct").notNull(),
    answeredAt: timestamp("answered_at", { withTimezone: true }).notNull(),
    createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
  },
  (t) => [index("attempts_learner_question_idx").on(t.learnerId, t.questionId, t.answeredAt)],
);

// A Review Card: the spaced-repetition state per (learner, question). Derived
// from the ordered Attempt history. `rung` indexes the Interval Ladder; `dueAt`
// is when the Question is next Due.
export const reviewCards = pgTable(
  "review_cards",
  {
    learnerId: uuid("learner_id")
      .notNull()
      .references(() => learners.id, { onDelete: "cascade" }),
    questionId: text("question_id").notNull(),
    rung: integer("rung").notNull().default(0),
    dueAt: timestamp("due_at", { withTimezone: true }).notNull(),
    updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow().notNull(),
  },
  (t) => [
    primaryKey({ columns: [t.learnerId, t.questionId] }),
    index("review_cards_due_idx").on(t.learnerId, t.dueAt),
  ],
);

export type Learner = typeof learners.$inferSelect;
export type Attempt = typeof attempts.$inferSelect;
export type ReviewCard = typeof reviewCards.$inferSelect;
