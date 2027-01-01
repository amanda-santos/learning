# 3. GitHub OAuth identity and local-first sync

Date: 2025-01-01
Status: Accepted

## Context

Cross-device sync requires knowing who the learner is. The app is single-learner in
practice, but a single learner can still answer the same Question offline on two devices —
a genuine concurrent edit. We also want the snappy, offline-tolerant feel the current
static site has, where each answer is written to `localStorage` immediately and restored on
reload (`assets/quiz.js`).

## Decision

Authenticate with GitHub OAuth via `nuxt-auth-utils` (one provider).

Apply every answer local-first, with these guarantees (detailed in `docs/design.md`):

- **Durable before accepted.** A pending Attempt is written to durable local storage
  (IndexedDB) *before* the UI shows it as accepted, and restored on reload, so a reload
  before reconnecting never loses it.
- **Idempotent.** The client assigns each Attempt a stable identifier once and reuses it on
  every retry. The server applies a given identifier at most once; a repeated identifier
  leaves both the `attempts` row and the Review Card unchanged.
- **Atomic.** Appending the Attempt and updating its Review Card commit in one transaction.
- **Ordered, then last-write-wins on the Review Card.** Attempts are append-only and never
  discarded. The server orders all Attempts for a Question by client answer time, then UUID
  (to break equal timestamps), and recomputes the Review Card by replaying the whole ordered
  sequence; the resulting rung is determined by that full ordered history, not by the last
  Attempt alone. "Last-write-wins" applies to the derived Review Card, not to Attempts.

## Consequences

- No passwords to store or hash; lowest-friction login for a GitHub user.
- The app keeps working offline and on flaky connections; a pending Attempt survives a
  reload and a dropped response because it is stored durably and replayed idempotently.
- A deterministic ordering key (client answer time, then UUID) makes the Review Card the
  same regardless of which device syncs first, so offline answers on two devices converge.
- Adding a second auth provider later is possible but out of scope now.
