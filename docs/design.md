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
one rung (capped at the last rung, 4) and push `due_at` out by that rung's interval;
wrong → reset rung to 0 and make Due. A correct Attempt while already at rung 4 stays at
rung 4 and is due again in 35 days.

## Sync (local-first)

Each Attempt carries a client-generated identifier (UUID), set once when the learner
answers and reused on every retry. That identifier is the idempotency key and the
cross-device ordering tiebreaker.

1. Learner answers a Question → the pending Attempt (with its UUID and client answer time)
   is written to **durable local storage (IndexedDB)** first, then the UI shows it as
   accepted and local Pinia state updates. Durability-before-acceptance means a reload
   before reconnecting never loses the Attempt.
2. A background request posts the Attempt to a server route.
3. The server, in **one transaction**, appends the Attempt (ignoring a duplicate UUID) and
   recomputes the Review Card, then returns the authoritative Review Card. On success the
   client clears that Attempt from IndexedDB.
4. On reload or reconnect, pending Attempts are restored from IndexedDB and replayed in
   order. Because the server ignores a repeated UUID, replaying an already-committed
   Attempt is a no-op.

**Ordering and convergence.** Attempts are append-only and never discarded. The server
orders all Attempts for a Question by **client answer time** (UUID breaking ties) and
recomputes the Review Card by applying them in that order. The current rung therefore
follows from the last Attempt in that order, and is identical no matter which device syncs
first — so offline answers on two devices converge. "Last-write-wins" describes this
derived Review Card, not the Attempts.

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
9. **import-legacy** — a one-time client-side import that reads the old static site's
   `localStorage` answers (keyed by path + quiz index + djb2 hash of question text) and
   maps them onto the new Question IDs, so a returning learner keeps their existing
   answers. Runs against the GitHub Pages origin's storage before it is retired.
10. **cutover** — point production at the Nuxt app; retire the static files and GitHub
    Pages.

Micro-frontends is the proving ground: the full vertical slice (auth → db → sync → review)
ships for it before GCP is ported.
