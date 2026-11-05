import { describe, expect, it } from "vitest";
import { authoredChapters } from "@content/index";
import { estimateLectureMinutes, lectureBodySchema, type LectureBody } from "./lecture-schema";

const lectures = Object.values(authoredChapters[0]!.lectures ?? {});
const base = (): LectureBody => ({
  summary: "A summary.",
  scenes: [
    { id: "intro", title: "Intro", layout: "title", items: [], cues: [{ id: "c1", narration: "Welcome to the lecture." }] },
    {
      id: "q",
      title: "Check",
      layout: "board",
      items: [{ id: "q1", kind: "question", prompt: "Pick one", options: [{ id: "A", text: "Yes" }, { id: "B", text: "No" }], correctOptionId: "A", explanation: "Because." }],
      cues: [
        { id: "ask", narration: "Pause and decide.", show: ["q1"], pause: true },
        { id: "answer", narration: "The answer is A.", steps: { q1: 1 } },
      ],
    },
  ],
});
const issues = (body: unknown) => {
  const r = lectureBodySchema.safeParse(body);
  return r.success ? [] : r.error.issues.map((i) => i.message);
};

describe("lecture schema", () => {
  it("accepts every authored pilot lecture, each 4–15 minutes", () => {
    expect(lectures).toHaveLength(8);
    for (const l of lectures) {
      expect(issues({ summary: l.summary, scenes: l.scenes })).toEqual([]);
      const minutes = estimateLectureMinutes(l);
      expect(minutes).toBeGreaterThanOrEqual(4);
      expect(minutes).toBeLessThanOrEqual(15);
    }
  });

  it("accepts a minimal valid lecture", () => expect(issues(base())).toEqual([]));

  it("rejects narration a voice can't speak", () => {
    const b = base();
    b.scenes[0]!.cues[0]!.narration = "So $v = u + at$ always.";
    expect(issues(b).join()).toMatch(/plain spoken English/);
  });

  it("requires questions to pause and then reveal the answer", () => {
    const noPause = base();
    delete noPause.scenes[1]!.cues[0]!.pause;
    expect(issues(noPause).join()).toMatch(/only after a cue that pauses/);
    const noReveal = base();
    noReveal.scenes[1]!.cues[1]!.steps = {};
    expect(issues(noReveal).join()).toMatch(/reveals the answer/);
  });

  it("rejects unknown references, backwards steps and layouts that can't fit", () => {
    const b = base();
    b.scenes[1]!.cues[0]!.show = ["q1", "ghost"];
    expect(issues(b).join()).toMatch(/Unknown item "ghost"/);
    const crowded = base();
    crowded.scenes[0]!.items = [{ id: "t", kind: "text", markdown: "x" }];
    expect(issues(crowded).join()).toMatch(/Title scenes/);
    const backwards: LectureBody = {
      summary: "s",
      scenes: [
        {
          id: "s",
          title: "S",
          layout: "board",
          items: [{ id: "b", kind: "bullets", items: ["one", "two"] }],
          cues: [
            { id: "a", narration: "One.", show: ["b"], steps: { b: 2 } },
            { id: "c", narration: "Two.", steps: { b: 1 } },
          ],
        },
      ],
    };
    expect(issues(backwards).join()).toMatch(/must not go backwards/);
  });

  it("validates animations against the items they move", () => {
    const withTrack = (animate: unknown[]) => {
      const b = base();
      b.scenes.push({
        id: "road",
        title: "Road",
        layout: "board",
        items: [{ id: "t", kind: "track", min: 0, max: 100, unit: "m", markers: [] }],
        cues: [{ id: "go", narration: "The car drives off.", show: ["t"], animate: animate as never }],
      });
      return issues(b).join();
    };
    expect(withTrack([{ kind: "move", item: "t", body: "car", from: 0, to: 80, strobe: 5 }])).toBe("");
    expect(withTrack([{ kind: "move", item: "t", body: "car", from: 0, to: 140 }])).toMatch(/outside the track/);
    // Thrown up at 20 m/s from 0 with a = -10: rises to 20 m before falling back, inside 0..100.
    expect(withTrack([{ kind: "kinematics", item: "t", body: "ball", x0: 0, u: 20, a: -10, duration: 4 }])).toBe("");
    expect(withTrack([{ kind: "kinematics", item: "t", body: "ball", x0: 90, u: 20, a: -10, duration: 4 }])).toMatch(/outside the track/);
    expect(withTrack([{ kind: "trace", item: "t", series: 0, from: 0, to: 1 }])).toMatch(/animates a plot/);
    expect(withTrack([{ kind: "move", item: "ghost", body: "car", from: 0, to: 10 }])).toMatch(/not visible/);
  });

  it("requires a complete, speakable Devanagari narration for every cue in a Hindi track", () => {
    const b = base();
    b.localizations = { hi: { summary: "एक सारांश।", narration: { c1: "लेक्चर में स्वागत है।", ask: "रुकिए और सोचिए।", answer: "सही उत्तर A है।" } } };
    expect(issues(b)).toEqual([]);
    const missing = structuredClone(b);
    delete missing.localizations!.hi!.narration.answer;
    expect(issues(missing).join()).toMatch(/Missing Hindi narration for cue "answer"/);
    const latin = structuredClone(b);
    latin.localizations!.hi!.narration.c1 = "Welcome to the lecture.";
    expect(issues(latin).join()).toMatch(/Devanagari/);
    const symbols = structuredClone(b);
    symbols.localizations!.hi!.narration.c1 = "यहाँ v = u + at है।";
    expect(issues(symbols).join()).toMatch(/speakable/);
    const extra = structuredClone(b);
    extra.localizations!.hi!.narration.ghost = "कुछ भी।";
    expect(issues(extra).join()).toMatch(/No cue "ghost"/);
  });
});
