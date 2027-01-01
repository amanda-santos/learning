import { defineCollection, defineContentConfig, z } from "@nuxt/content";

// One Question of a Lesson's Quiz. `id` is the stable Question ID: assigned once
// by the author and never changed on reword — it anchors stored Progress.
const quizQuestion = z.object({
  id: z.string(),
  q: z.string(),
  a: z.array(z.string()),
  correct: z.number(),
});

export default defineContentConfig({
  collections: {
    // Lessons live under content/<course>/ and render through the lesson layout.
    lessons: defineCollection({
      type: "page",
      source: { include: "**/*.md", exclude: ["reference/**"] },
      schema: z.object({
        course: z.string(), // e.g. "micro-frontends"
        courseTitle: z.string(),
        chapter: z.string(), // e.g. "Ch. 1 · Principles"
        kicker: z.string(),
        order: z.number(), // sort order within the course
        prev: z.string().optional(), // path of the previous lesson
        next: z.string().optional(), // path of the next lesson
        // The Quiz: authored inline in frontmatter so questions keep stable IDs
        // and are queryable by the review engine across courses.
        quiz: z.array(quizQuestion).optional(),
      }),
    }),

    // Reference pages (glossaries): not lessons — no quiz, no prev/next. One per
    // course, under content/reference/<course>-glossary.md.
    reference: defineCollection({
      type: "page",
      source: "reference/**/*.md",
      schema: z.object({
        course: z.string(),
        courseTitle: z.string(),
        kicker: z.string(),
      }),
    }),
  },
});
