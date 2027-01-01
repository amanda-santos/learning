import { describe, expect, it } from "vite-plus/test";

// Smoke test so the toolchain (vp test) has something to run in CI until the
// first real feature lands. Replace with domain tests as the app grows.
describe("toolchain smoke", () => {
  it("runs the test runner", () => {
    expect(1 + 1).toBe(2);
  });
});
