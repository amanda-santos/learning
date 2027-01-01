import { describe, expect, it } from "vite-plus/test";
import {
  LADDER_DAYS,
  LAST_RUNG,
  dueAt,
  nextRung,
  recomputeFromHistory,
  rungFromHistory,
} from "../server/utils/interval-ladder";

describe("interval ladder", () => {
  it("a wrong attempt resets to rung 0", () => {
    expect(nextRung(4, false)).toBe(0);
    expect(nextRung(0, false)).toBe(0);
  });

  it("a correct attempt climbs one rung", () => {
    expect(nextRung(0, true)).toBe(1);
    expect(nextRung(1, true)).toBe(2);
  });

  it("a correct attempt at the last rung stays there", () => {
    expect(nextRung(LAST_RUNG, true)).toBe(LAST_RUNG);
  });

  it("the first correct recall after a wrong answer uses the 1-day rung", () => {
    const now = new Date("2025-01-01T00:00:00Z");
    // wrong, then correct → rung 1 → due in 1 day
    const { rung, dueAt: due } = recomputeFromHistory([false, true], now);
    expect(rung).toBe(1);
    expect(due.getTime() - now.getTime()).toBe(LADDER_DAYS[1]! * 86400000);
  });

  it("the rung follows from the full ordered history, not the last attempt", () => {
    // correct, correct, correct → rung 3 (not rung 1)
    expect(recomputeFromHistory([true, true, true], new Date()).rung).toBe(3);
    // correct x3 then wrong → reset to 0
    expect(recomputeFromHistory([true, true, true, false], new Date()).rung).toBe(0);
  });

  it("caps the climb at the last rung across a long correct streak", () => {
    const history = Array.from({ length: 10 }, () => true);
    expect(recomputeFromHistory(history, new Date()).rung).toBe(LAST_RUNG);
  });

  it("dueAt offsets by the rung's interval in days", () => {
    const from = new Date("2025-01-01T00:00:00Z");
    expect(dueAt(5, from).getTime() - from.getTime()).toBe(35 * 86400000);
  });

  it("rungFromHistory derives the rung without a due date", () => {
    expect(rungFromHistory([true, true])).toBe(2);
    expect(rungFromHistory([true, false])).toBe(0);
    expect(rungFromHistory([])).toBe(0);
  });

  it("schedules the due date from the given answer time, not now", () => {
    // An answer made Jan 1 but synced later should be due Jan 2 (rung 1),
    // measured from the answer time passed in.
    const answered = new Date("2025-01-01T00:00:00Z");
    const { dueAt: due } = recomputeFromHistory([false, true], answered);
    expect(due.toISOString()).toBe("2025-01-02T00:00:00.000Z");
  });
});
