import { describe, expect, it } from "vitest";
import {
  calculateCompletionPercentage,
  formatDurationCompact,
  formatTimestampMmSs,
} from "./playlists.utils";

describe("playlists.utils", () => {
  it("calculates bounded completion percentage", () => {
    expect(calculateCompletionPercentage(0, 0)).toBe(0);
    expect(calculateCompletionPercentage(3, 10)).toBe(30);
    expect(calculateCompletionPercentage(12, 10)).toBe(100);
    expect(calculateCompletionPercentage(-2, 10)).toBe(0);
  });

  it("formats compact durations", () => {
    expect(formatDurationCompact(45)).toBe("45s");
    expect(formatDurationCompact(125)).toBe("2m 5s");
    expect(formatDurationCompact(3720)).toBe("1h 2m");
  });

  it("formats lecture timestamps", () => {
    expect(formatTimestampMmSs(0)).toBe("00:00");
    expect(formatTimestampMmSs(65)).toBe("01:05");
    expect(formatTimestampMmSs(3661)).toBe("1:01:01");
  });
});
