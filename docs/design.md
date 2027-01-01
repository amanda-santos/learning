# Design: Learning app v2 (Nuxt + sync + review)

This document is the map of the rebuild. For individual hard-to-reverse decisions and
their trade-offs, see the ADRs in [`docs/adr/`](./adr). For canonical vocabulary, see
[`GLOSSARY.md`](../GLOSSARY.md).

## Why

The static site cannot sync Progress across devices (it lives in `localStorage`) and has
no way to re-train Questions the learner got wrong. v2 adds cross-device sync and
spaced-repetition Review on a maintainable Vue/TS stack.

## Stack

- **Nuxt + Vue 3 + TypeScript** — app shell, routing, SSR, server API routes (Nitro).
- **Nuxt Content** — Lessons as Markdown + MDC components; Diagrams as Vue components.
- **nuxt-auth-utils** — GitHub OAuth; session cookie identifies the Learner.
- **Neon Postgres + Drizzle ORM** — persistent Progress store (serverless HTTP driver).
- **Pinia** — client state for the local-first layer.
- **Vite+ (`vp`)** — lint, format, type-check, test; pnpm package manager.
- **Vercel** — hosting (SSR via Nitro), preview deploy per PR.

## Data model

Question text lives only in the content layer. The database references Questions by
**Question ID**.

- `attempts` — append-only log: `(id, learner_id, question_id, chosen, is_correct,
  created_at)`.
- `review_cards` — one per `(learner_id, question_id)`: `(learner_id, question_id, rung,
  due_at, updated_at)`. `rung` indexes the Interval Ladder; `due_at` is when the Question
  is next Due.
- `learners` — `(id, github_id, handle, created_at)`.

A new Attempt appends a row and recomputes that Question's Review Card: correct → advance
rung and push `due_at` out; wrong → reset rung to 0 and make Due.

## Sync (local-first)

1. Learner answers a Question → applied to local Pinia state immediately (instant feedback).
2. A background request posts the Attempt to a server route.
3. The server appends the Attempt and updates the Review Card; returns the authoritative
   Review Card.
4. On reconnect, queued Attempts flush in order. Conflicts resolve last-write-wins per
   Question.

## Review

A cross-Course view querying the Learner's Due Review Cards, joined to the content layer
for the Question text, interleaved across Courses. Answering a Due Question appends an
Attempt and reschedules it like any other answer.

## Rollout plan

Incremental, in this same repo, each step a branch + PR with CI (`vp check`, `vp test`)
and a Vercel preview. The old static site stays live on GitHub Pages until cutover.

1. **docs** — this document, ADRs, glossary. *(current branch)*
2. **scaffold** — Nuxt + TS + pnpm; adopt Vite+; CI workflow; Vercel project.
3. **content** — Nuxt Content wired; migrate the micro-frontends lessons to Markdown + MDC;
   Diagrams as Vue components; quiz rendered from inline `::quiz` with stable Question IDs.
4. **auth** — GitHub OAuth; Learner session.
5. **db** — Neon + Drizzle schema + migrations; server routes for Attempts.
6. **sync** — local-first Pinia layer + background sync + offline queue.
7. **review** — Interval Ladder scheduler + Due Review view.
8. **port-gcp** — migrate the 19 GCP lessons to the proven pattern.
9. **cutover** — point production at the Nuxt app; retire the static files and GitHub Pages.

Micro-frontends is the proving ground: the full vertical slice (auth → db → sync → review)
ships for it before GCP is ported.
