import { describe, expect, it } from "vitest";
import { buildCaptions, toWebVtt } from "./captions";
import { cueIndexAt, formatTime } from "./timeline";

describe("captions", () => {
  const cues = [
    { id: "a", narration: "Welcome. This is the first lecture in Motion in a Straight Line, and it is short but it matters a great deal for JEE." },
    { id: "b", narration: "Let us begin." },
  ];
  const timeline = [
    { cueId: "a", startMs: 400, endMs: 8400 },
    { cueId: "b", startMs: 9000, endMs: 10000 },
  ];

  it("splits long cues into short, contiguous chunks within the cue's time", () => {
    const caps = buildCaptions(cues, timeline);
    const a = caps.filter((c) => c.startMs < 8400);
    expect(a.length).toBeGreaterThan(1);
    expect(a.every((c) => c.text.split(" ").length <= 13)).toBe(true);
    expect(a[0]!.startMs).toBe(400);
    for (let i = 1; i < a.length; i++) expect(a[i]!.startMs).toBe(a[i - 1]!.endMs);
    expect(a.map((c) => c.text).join(" ")).toBe(cues[0]!.narration);
    expect(caps.at(-1)).toMatchObject({ startMs: 9000, text: "Let us begin." });
  });

  it("writes valid WebVTT", () => {
    const vtt = toWebVtt([{ startMs: 400, endMs: 61_250, text: "Hello" }]);
    expect(vtt).toBe("WEBVTT\n\n1\n00:00:00.400 --> 00:01:01.250\nHello\n");
  });
});

describe("timeline helpers", () => {
  it("finds the cue playing at a time", () => {
    const cues = [{ startMs: 0 }, { startMs: 1000 }, { startMs: 2500 }];
    expect(cueIndexAt(cues, 0)).toBe(0);
    expect(cueIndexAt(cues, 999)).toBe(0);
    expect(cueIndexAt(cues, 1000)).toBe(1);
    expect(cueIndexAt(cues, 99_999)).toBe(2);
  });
  it("formats clock times", () => {
    expect(formatTime(0)).toBe("0:00");
    expect(formatTime(65_400)).toBe("1:05");
  });
});
