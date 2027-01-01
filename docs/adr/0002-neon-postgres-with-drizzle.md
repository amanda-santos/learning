# 2. Neon Postgres with Drizzle ORM

Date: 2025-01-01
Status: Accepted

## Context

Cross-device sync needs a persistent store that works with Vercel's serverless runtime and
holds identity, per-question answer history, and review schedule. Vercel functions have an
ephemeral filesystem, so a file-backed SQLite database would not persist.

## Decision

Use Postgres hosted on Neon (Vercel-integrated), accessed through Drizzle ORM with Neon's
serverless HTTP driver.

## Consequences

- Progress survives across devices and cold starts.
- Drizzle gives end-to-end TypeScript types from schema to query, matching the TS goal.
- The Neon HTTP driver avoids serverless connection-pool exhaustion.
- We depend on a managed service (free tier); a future self-host would require swapping the
  driver, but Drizzle keeps the query layer portable.
- SQLite's zero-config simplicity is given up in exchange for persistence on Vercel.
