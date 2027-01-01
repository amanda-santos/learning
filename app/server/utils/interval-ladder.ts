// The Interval Ladder (ADR 0004): a wrong Attempt resets to rung 0; each correct
// recall climbs one rung; a correct recall at the last rung stays there. The
// rung's interval is how far out the Question is then due.
//
// Rungs and their intervals in days:
//   0 → (reset state; first correct recall uses rung 1 = 1 day)
//   1 = 1d, 2 = 3d, 3 = 7d, 4 = 16d, 5 = 35d (last)
export const LADDER_DAYS = [0, 1, 3, 7, 16, 35] as const;
export const LAST_RUNG = LADDER_DAYS.length - 1; // 5

const DAY_MS = 24 * 60 * 60 * 1000;

/**
 * Given the current rung and whether the latest Attempt was correct, return the
 * next rung. Wrong → 0. Correct → min(rung + 1, LAST_RUNG).
 */
export function nextRung(currentRung: number, isCorrect: boolean): number {
  if (!isCorrect) return 0;
  return Math.min(currentRung + 1, LAST_RUNG);
}

/**
 * When a Question at `rung` is next due, measured from `from`. Rung 0 (just
 * failed) is due again immediately (same session / next day); the recompute
 * always advances a correct answer to at least rung 1, so a due interval of 0
 * days only happens right after a wrong answer.
 */
export function dueAt(rung: number, from: Date): Date {
  const days = LADDER_DAYS[rung] ?? 0;
  return new Date(from.getTime() + days * DAY_MS);
}

/**
 * Recompute a Review Card's rung from its full ordered Attempt history. The
 * rung follows from applying every Attempt in order (ADR 0003): each correct
 * climbs, each wrong resets.
 */
export function rungFromHistory(orderedCorrectness: boolean[]): number {
  let rung = 0;
  for (const isCorrect of orderedCorrectness) {
    rung = nextRung(rung, isCorrect);
  }
  return rung;
}

/**
 * Recompute a Review Card's rung and due date from its full ordered Attempt
 * history. `scheduleFrom` is the base time for the due date — the latest
 * Attempt's answer time, not the sync time, so an answer made offline and
 * synced later keeps the due date it earned when answered.
 */
export function recomputeFromHistory(
  orderedCorrectness: boolean[],
  scheduleFrom: Date,
): { rung: number; dueAt: Date } {
  const rung = rungFromHistory(orderedCorrectness);
  return { rung, dueAt: dueAt(rung, scheduleFrom) };
}
