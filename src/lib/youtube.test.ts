import { describe, expect, it } from "vitest";
import { extractYouTubePlaylistId, parseIso8601DurationSeconds } from "./youtube";

describe("youtube helpers", () => {
  it("extracts playlist ID from URL or raw ID", () => {
    expect(
      extractYouTubePlaylistId("https://www.youtube.com/playlist?list=PLillGF-RfqbZ2ybcoD2OaabW2P7Ws8CWu"),
    ).toBe("PLillGF-RfqbZ2ybcoD2OaabW2P7Ws8CWu");
    expect(extractYouTubePlaylistId("PLillGF-RfqbZ2ybcoD2OaabW2P7Ws8CWu")).toBe(
      "PLillGF-RfqbZ2ybcoD2OaabW2P7Ws8CWu",
    );
  });

  it("rejects invalid playlist URLs", () => {
    expect(() => extractYouTubePlaylistId("https://example.com/watch?v=123")).toThrow();
  });

  it("parses ISO 8601 video durations", () => {
    expect(parseIso8601DurationSeconds("PT15M33S")).toBe(933);
    expect(parseIso8601DurationSeconds("PT1H2M5S")).toBe(3725);
    expect(parseIso8601DurationSeconds("INVALID")).toBe(0);
  });
});
