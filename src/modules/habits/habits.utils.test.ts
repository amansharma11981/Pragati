import { describe, expect, it } from "vitest";
import { calculateCurrentStreak } from "./habits.utils";

describe("habits.utils", () => {
  it("calculates consecutive daily streak up to reference date or yesterday", () => {
    expect(calculateCurrentStreak([], "2026-12-15")).toBe(0);
    expect(
      calculateCurrentStreak(["2026-12-15", "2026-12-14", "2026-12-13"], "2026-12-15"),
    ).toBe(3);
    expect(calculateCurrentStreak(["2026-12-14", "2026-12-13"], "2026-12-15")).toBe(2);
    expect(calculateCurrentStreak(["2026-12-12", "2026-12-11"], "2026-12-15")).toBe(0);
  });
});
