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
- **Neon Postgres + Drizzle ORM** — persistent Progress store (`neon-serverless` WebSocket
  driver, for interactive transactions).
- **Pinia** — client state for the local-first layer.
- **Vite+ (`vp`)** — lint, format, type-check, test; pnpm package manager.
- **Vercel** — hosting (SSR via Nitro), preview deploy per PR.

## Data model

Question text lives only in the content layer. The database references Questions by
**Question ID**.

- `attempts` — append-only log: `(id, learner_id, question_id, chosen, is_correct,
  answered_at, created_at)`. `id` is the client-generated UUID (idempotency key).
  `answered_at` is the **client answer time**, supplied by the client and used for replay
  ordering; `created_at` is the server insert time. The two differ for an Attempt made
  offline and synced later.
- `review_cards` — one per `(learner_id, question_id)`: `(learner_id, question_id, rung,
  due_at, updated_at)`. `rung` indexes the Interval Ladder; `due_at` is when the Question
  is next Due.
- `learners` — `(id, github_id, handle, created_at)`.

A new Attempt appends a row and recomputes that Question's Review Card from the Question's
full ordered Attempt history (see **Ordering** below):

- **Wrong** → rung resets to 0; the Question is Due again (same session / next day).
- **Correct at rung 0** → rung 1, due in 1 day (the first rung of the ladder). The first
  correct recall after a wrong answer always uses the 1-day interval.
- **Correct at rung _n_ (1–3)** → rung _n_+1, due in that rung's interval (3d, 7d, 16d).
- **Correct at rung 4** → stays at rung 4, due again in 35 days.

## Sync (local-first)

Each Attempt carries a client-generated identifier (UUID), set once when the learner
answers and reused on every retry. That identifier is the idempotency key and the
cross-device ordering tiebreaker.

1. Learner answers a Question → the pending Attempt (with its UUID and client answer time)
   is written to **durable local storage (IndexedDB)** first, then the UI shows it as
   accepted and local Pinia state updates. Durability-before-acceptance means a reload
   before reconnecting never loses the Attempt.
2. A background request posts the Attempt to a server route.
3. The server, in **one interactive transaction** (supported by the `neon-serverless`
   driver), appends the Attempt (ignoring a duplicate UUID) and recomputes the Review Card,
   then returns the authoritative Review Card. On success the client clears that Attempt
   from IndexedDB.
4. On reload or reconnect, pending Attempts are restored from IndexedDB and replayed in
   order. Because the server ignores a repeated UUID, replaying an already-committed
   Attempt is a no-op.

**Ordering and convergence.** Attempts are append-only and never discarded. The server
orders all Attempts for a Question by **client answer time, then UUID** (to break equal
timestamps) and recomputes the Review Card by replaying the whole ordered sequence. The
resulting rung is determined by that full ordered history, not by the last Attempt alone,
and is identical no matter which device syncs first — so offline answers on two devices
converge. "Last-write-wins" describes this derived Review Card, not the Attempts.

**Serializing recomputes.** Two devices can sync Attempts for the same
`(learner_id, question_id)` at once. Under Postgres' default READ COMMITTED isolation each
transaction could recompute without seeing the other's Attempt, leaving a stale Review
Card until the next recompute. To prevent this, each recompute takes a transaction-scoped
advisory lock keyed on `(learner_id, question_id)` before reading the Question's Attempts,
so recomputes for one pair serialize (the advisory lock also covers a Question's first
Attempt, when no `review_cards` row exists yet to lock).

## Review

A cross-Course view querying the Learner's Due Review Cards, joined to the content layer
for the Question text, interleaved across Courses. Answering a Due Question appends an
Attempt and reschedules it like any other answer.

## Rollout plan

Incremental, in this same repo, each step a branch + PR with CI (`vp check`, `nuxt
typecheck`, `vp test`) and a Vercel preview. The old static site stays live on GitHub
Pages until cutover.

1. **docs** — this document, ADRs, glossary. *(current branch)*
2. **scaffold** — Nuxt + TS + pnpm; adopt Vite+; CI workflow; Vercel project.
3. **content** — Nuxt Content wired; migrate the micro-frontends lessons to Markdown + MDC;
   Diagrams as Vue components; quiz rendered from inline `::quiz` with stable Question IDs.
4. **auth** — GitHub OAuth; Learner session.
5. **db** — Neon + Drizzle schema + migrations; server routes for Attempts.
6. **sync** — local-first Pinia layer + background sync + offline queue.
7. **review** — Interval Ladder scheduler + Due Review view.
8. **port-gcp** — migrate the 19 GCP lessons to the proven pattern.
9. **import-legacy** — a one-time seed of the existing answers. Because the app is
   single-learner, no export page or cross-origin handoff is needed: the learner hands
   over their static-site `localStorage` dump once, and a maintenance script maps its keys
   (path + quiz index + djb2 hash of question text) onto the new Question IDs and writes
   the Attempts under the learner's production account. The script is idempotent, so
   re-running it does not double-count.
10. **cutover** — point production at the Nuxt app; retire the static files and GitHub
    Pages.

Micro-frontends is the proving ground: the full vertical slice (auth → db → sync → review)
ships for it before GCP is ported.
