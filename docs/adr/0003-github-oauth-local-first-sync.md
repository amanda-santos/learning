# 3. GitHub OAuth identity and local-first sync

Date: 2025-01-01
Status: Accepted

## Context

Cross-device sync requires knowing who the learner is. The app is single-learner in
practice. We also want the snappy, offline-tolerant feel the current localStorage version
has, rather than blocking the UI on every network write.

## Decision

Authenticate with GitHub OAuth via `nuxt-auth-utils` (one provider). Apply every answer
optimistically to local state first, then sync to the server in the background. The server
is the source of truth; conflicts resolve last-write-wins per Question.

## Consequences

- No passwords to store or hash; lowest-friction login for a GitHub user.
- The app keeps working offline and on flaky connections; answers are never lost to a
  dropped request.
- Last-write-wins is sufficient because there are no genuine concurrent edits for a
  single learner.
- Adding a second auth provider later is possible but out of scope now.
