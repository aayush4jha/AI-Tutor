import type { CueTiming } from "@/server/db/schema";

export type Caption = { startMs: number; endMs: number; text: string };

const MAX_WORDS = 13;

/** Splits each cue's narration into short caption chunks (≤ ~2 lines), timed in proportion to word count. */
export function buildCaptions(cues: { id: string; narration: string }[], timeline: CueTiming[]): Caption[] {
  const byId = new Map(timeline.map((t) => [t.cueId, t]));
  const out: Caption[] = [];
  for (const cue of cues) {
    const timing = byId.get(cue.id);
    if (!timing) continue;
    const words = cue.narration.trim().split(/\s+/);
    const chunks: string[][] = [];
    let current: string[] = [];
    for (const word of words) {
      current.push(word);
      const sentenceEnd = /[.!?;:]$/.test(word);
      if (current.length >= MAX_WORDS || (sentenceEnd && current.length >= 6)) {
        chunks.push(current);
        current = [];
      }
    }
    if (current.length) {
      // Fold a short tail into the previous chunk rather than flashing two words on screen.
      if (current.length < 4 && chunks.length) chunks[chunks.length - 1]!.push(...current);
      else chunks.push(current);
    }
    const span = timing.endMs - timing.startMs;
    let cursor = timing.startMs;
    for (const chunk of chunks) {
      const duration = Math.round((chunk.length / words.length) * span);
      out.push({ startMs: cursor, endMs: Math.min(cursor + duration, timing.endMs), text: chunk.join(" ") });
      cursor += duration;
    }
  }
  return out;
}

function stamp(ms: number) {
  const h = Math.floor(ms / 3_600_000);
  const m = Math.floor((ms % 3_600_000) / 60_000);
  const s = Math.floor((ms % 60_000) / 1000);
  const milli = Math.floor(ms % 1000);
  return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}.${String(milli).padStart(3, "0")}`;
}

export function toWebVtt(captions: Caption[]): string {
  return ["WEBVTT", "", ...captions.flatMap((c, i) => [String(i + 1), `${stamp(c.startMs)} --> ${stamp(c.endMs)}`, c.text, ""])].join("\n");
}
