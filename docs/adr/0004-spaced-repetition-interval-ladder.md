# 4. Spaced repetition via a fixed interval ladder

Date: 2025-01-01
Status: Accepted

## Context

A goal is to resurface Questions the learner got wrong so they can re-train them. Full
SM-2 tunes a per-Question ease factor, which is more machinery than we need for a first
version and harder to reason about.

## Decision

Schedule each Question on a fixed Interval Ladder: a wrong Attempt makes it Due again
(same session / next day); each subsequent correct recall grows the interval
1d → 3d → 7d → 16d → 35d; any wrong Attempt resets it to the first rung. A correct Attempt
while already on the last rung (35d) stays there and is due again in 35 days. The Review
view shows only Due Questions, interleaved across Courses.

Store the full Attempt history and the current rung, so the algorithm can later evolve to
full ease-factor SM-2 without a data migration.

## Consequences

- Behaviour is predictable and easy to tune or explain.
- Interleaving across Courses strengthens retention over blocked practice.
- The schema is forward-compatible with a richer algorithm later.
- Early on, the cadence is uniform across Questions regardless of difficulty; acceptable
  for a first version.
