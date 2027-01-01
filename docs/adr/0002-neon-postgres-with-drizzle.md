# 2. Neon Postgres with Drizzle ORM

Date: 2025-01-01
Status: Accepted

## Context

Cross-device sync needs a persistent store that works with Vercel's serverless runtime and
holds identity, per-question answer history, and review schedule. Vercel functions have an
ephemeral filesystem, so a file-backed SQLite database would not persist.

## Decision

Use Postgres hosted on Neon (Vercel-integrated), accessed through Drizzle ORM with Neon's
serverless **WebSocket** driver (`drizzle-orm/neon-serverless`).

## Consequences

- Progress survives across devices and cold starts.
- Drizzle gives end-to-end TypeScript types from schema to query, matching the TS goal.
- The `neon-serverless` WebSocket driver supports interactive transactions, so appending an
  Attempt and recomputing its Review Card commit atomically in one transaction (the HTTP
  driver cannot run interactive transactions). The added per-request WebSocket connection
  cost is negligible at single-learner scale and does not change Neon's pricing (billing is
  by usage, not by driver), so this stays within the free tier.
- We depend on a managed service (free tier); a future self-host would require swapping the
  driver, but Drizzle keeps the query layer portable.
- SQLite's zero-config simplicity is given up in exchange for persistence on Vercel.
