import { z } from "zod";
import { plotSchema } from "./plot-schema";

/**
 * A lecture is a narrated, scene-based board lecture (16:9). Each scene has board items; each cue is one
 * narration segment that reveals or highlights items. The same structure drives the in-app player and the
 * MP4 export, and goes through the normal content review workflow.
 */

const id = z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "Use lowercase-kebab-case ids");
const md = z.string().trim().min(1, "Required");
const optionLabel = z.enum(["A", "B", "C", "D"]);

export const lectureItemSchema = z.discriminatedUnion("kind", [
  z.object({ id, kind: z.literal("text"), markdown: md.max(400) }),
  z.object({ id, kind: z.literal("bullets"), items: z.array(md.max(160)).min(1).max(6) }),
  z.object({ id, kind: z.literal("equation"), latex: md.max(300), label: z.string().max(60).optional(), emphasis: z.boolean().optional() }),
  z.object({
    id,
    kind: z.literal("derivation"),
    steps: z.array(z.object({ latex: md.max(300), note: z.string().max(90).optional() })).min(1).max(6),
  }),
  z.object({ id, kind: z.literal("plot"), plot: plotSchema }),
  z.object({
    id,
    kind: z.literal("track"),
    orientation: z.enum(["horizontal", "vertical"]).optional(),
    min: z.number(),
    max: z.number(),
    unit: z.string().max(10),
    ticks: z.array(z.number()).max(12).optional(),
    markers: z.array(z.object({ x: z.number(), label: z.string().max(24) })).max(6),
    arrows: z.array(z.object({ from: z.number(), to: z.number(), label: z.string().max(24) })).max(4).optional(),
  }),
  z.object({ id, kind: z.literal("callout"), tone: z.enum(["key", "warning", "tip"]), markdown: md.max(300) }),
  z.object({
    id,
    kind: z.literal("question"),
    prompt: md.max(400),
    options: z.array(z.object({ id: optionLabel, text: md.max(120) })).min(2).max(4),
    correctOptionId: optionLabel,
    explanation: md.max(400),
  }),
]);

const delayMs = z.number().int().min(0).max(15_000).optional();
const animatedBody = z.enum(["car", "ball", "stone", "train", "person", "dot"]);

/**
 * Motion on the board, started by a cue and finished by the time the next cue begins. Every animation is a pure
 * function of time into its cue, so the player and the MP4 export draw identical frames.
 */
export const lectureAnimationSchema = z.discriminatedUnion("kind", [
  /** A body travels along a track: `profile` shapes its speed; `strobe` leaves ghost marks at equal time intervals. */
  z.object({
    kind: z.literal("move"),
    item: id,
    body: animatedBody,
    label: z.string().max(20).optional(),
    from: z.number(),
    to: z.number(),
    profile: z.enum(["uniform", "speed-up", "slow-down", "speed-up-slow-down"]).optional(),
    delayMs,
    durationMs: z.number().int().min(300).max(12_000).optional(),
    strobe: z.number().int().min(2).max(12).optional(),
    showVelocity: z.boolean().optional(),
  }),
  /** Physically exact uniformly accelerated motion, x = x0 + u t + a t² / 2, played back at `msPerSecond`. */
  z.object({
    kind: z.literal("kinematics"),
    item: id,
    body: animatedBody,
    label: z.string().max(20).optional(),
    x0: z.number(),
    u: z.number(),
    a: z.number(),
    /** Physics seconds simulated. */
    duration: z.number().positive().max(60),
    msPerSecond: z.number().int().min(100).max(3000).optional(),
    delayMs,
    /** Ghost marks every this many physics seconds (multiflash photo). */
    strobeEvery: z.number().positive().optional(),
    showVelocity: z.boolean().optional(),
  }),
  /** A point runs along a plotted series, optionally with its tangent and a live slope or value readout. */
  z.object({
    kind: z.literal("trace"),
    item: id,
    series: z.number().int().min(0),
    from: z.number(),
    to: z.number(),
    delayMs,
    durationMs: z.number().int().min(300).max(12_000).optional(),
    tangent: z.boolean().optional(),
    readout: z.enum(["slope", "value"]).optional(),
    unit: z.string().max(12).optional(),
  }),
  /** The area between a series and the time axis sweeps in; area below the axis is coloured as negative. */
  z.object({
    kind: z.literal("area"),
    item: id,
    series: z.number().int().min(0),
    from: z.number(),
    to: z.number(),
    delayMs,
    durationMs: z.number().int().min(300).max(12_000).optional(),
    label: z.string().max(40).optional(),
  }),
]);

export type LectureAnimation = z.infer<typeof lectureAnimationSchema>;

export const DEFAULT_MOTION_MS = 2500;

/** How long an animation runs (ms) once started. Kinematics is fitted into ≤ 6 s unless `msPerSecond` says otherwise. */
export function animationDurationMs(anim: LectureAnimation): number {
  if (anim.kind === "kinematics") return Math.round(anim.duration * kinematicsMsPerSecond(anim));
  return anim.durationMs ?? DEFAULT_MOTION_MS;
}

export function kinematicsMsPerSecond(anim: Extract<LectureAnimation, { kind: "kinematics" }>) {
  return anim.msPerSecond ?? Math.min(1000, Math.round(6000 / anim.duration));
}

/** Extreme positions reached by a kinematics animation (endpoints and any turning point). */
export function kinematicsRange(anim: Extract<LectureAnimation, { kind: "kinematics" }>): [number, number] {
  const x = (t: number) => anim.x0 + anim.u * t + 0.5 * anim.a * t * t;
  const xs = [x(0), x(anim.duration)];
  if (anim.a !== 0) {
    const turn = -anim.u / anim.a;
    if (turn > 0 && turn < anim.duration) xs.push(x(turn));
  }
  return [Math.min(...xs), Math.max(...xs)];
}

export const lectureCueSchema = z.object({
  id,
  /** Spoken English: no LaTeX or symbols — "v equals u plus a t". Also used as the caption. */
  narration: z.string().trim().min(1).max(700),
  show: z.array(id).optional(),
  /** Progressive reveal counts: bullets, derivation steps, plot series, track arrows; question: 1 reveals the answer. */
  steps: z.record(z.string(), z.number().int().min(0)).optional(),
  focus: id.optional(),
  /** Interactive players stop after this cue until the student answers the question on screen. */
  pause: z.boolean().optional(),
  /** Motion that plays while this cue is narrated. */
  animate: z.array(lectureAnimationSchema).max(3).optional(),
});

export const lectureSceneSchema = z.object({
  id,
  title: z.string().trim().min(1).max(80),
  layout: z.enum(["title", "board", "split"]),
  subtitle: z.string().max(160).optional(),
  items: z.array(lectureItemSchema).max(6),
  cues: z.array(lectureCueSchema).min(1).max(30),
});

export type LectureItem = z.infer<typeof lectureItemSchema>;
export type LectureCue = z.infer<typeof lectureCueSchema>;
export type LectureScene = z.infer<typeof lectureSceneSchema>;

const STEPPED = new Set(["bullets", "derivation", "plot", "track", "question"]);
/** Items drawn in the right-hand column of a split scene. */
export const VISUAL = new Set(["plot", "track"]);

export function stepCount(item: LectureItem): number {
  switch (item.kind) {
    case "bullets":
      return item.items.length;
    case "derivation":
      return item.steps.length;
    case "plot":
      return item.plot.series.length;
    case "track":
      return item.arrows?.length ?? 0;
    case "question":
      return 1;
    default:
      return 0;
  }
}

/** Narration is spoken by a voice engine: maths must be written in words. */
const UNSPEAKABLE = /[$\\^_{}=<>|]|\b(frac|sqrt)\b/;

export const LECTURE_LANGUAGES = ["en", "hi"] as const;
export type LectureLanguage = (typeof LECTURE_LANGUAGES)[number];
export const LECTURE_LANGUAGE_LABEL: Record<LectureLanguage, string> = { en: "English", hi: "हिन्दी" };

/** Another narration language for the same board: one spoken line per cue id, timed by its own audio. */
const localizationSchema = z.object({
  summary: md.max(800),
  narration: z.record(z.string(), z.string().trim().min(1).max(900)),
});

const DEVANAGARI = /[\u0900-\u097F]/;

export const lectureBodySchema = z
  .object({
    summary: md.max(600),
    scenes: z.array(lectureSceneSchema).min(1).max(20),
    localizations: z.object({ hi: localizationSchema.optional() }).optional(),
  })
  .superRefine((body, ctx) => {
    const cueIds = new Set<string>();
    const sceneIds = new Set<string>();
    body.scenes.forEach((scene, si) => {
      const at = (path: (string | number)[], message: string) => ctx.addIssue({ code: "custom", path: ["scenes", si, ...path], message });
      if (sceneIds.has(scene.id)) at(["id"], `Duplicate scene id "${scene.id}"`);
      sceneIds.add(scene.id);
      const visuals = scene.items.filter((i) => VISUAL.has(i.kind)).length;
      const others = scene.items.length - visuals;
      if (scene.layout === "title" && scene.items.length > 0) at(["items"], "Title scenes show only the title and subtitle");
      if (scene.layout === "board" && scene.items.length > 4) at(["items"], "Board scenes fit at most 4 items");
      if (scene.layout === "split" && (visuals > 2 || others > 4)) at(["items"], "Split scenes fit at most 4 text items (left) and 2 visuals (right)");
      const items = new Map<string, LectureItem>();
      scene.items.forEach((item, ii) => {
        if (items.has(item.id)) at(["items", ii, "id"], `Duplicate item id "${item.id}"`);
        items.set(item.id, item);
        if (item.kind === "question" && !item.options.some((o) => o.id === item.correctOptionId)) {
          at(["items", ii, "correctOptionId"], "Correct option must be one of the options");
        }
        if (item.kind === "track" && !(item.max > item.min)) at(["items", ii], "Track max must exceed min");
      });
      const shown = new Set<string>();
      const steps = new Map<string, number>();
      const pausedOn = new Set<string>();
      scene.cues.forEach((cue, ci) => {
        if (cueIds.has(cue.id)) at(["cues", ci, "id"], `Duplicate cue id "${cue.id}"`);
        cueIds.add(cue.id);
        if (UNSPEAKABLE.test(cue.narration)) at(["cues", ci, "narration"], "Narration must be plain spoken English (no LaTeX or maths symbols)");
        for (const target of cue.show ?? []) {
          if (!items.has(target)) at(["cues", ci, "show"], `Unknown item "${target}"`);
          shown.add(target);
        }
        for (const [target, n] of Object.entries(cue.steps ?? {})) {
          const item = items.get(target);
          if (!item) {
            at(["cues", ci, "steps"], `Unknown item "${target}"`);
            continue;
          }
          if (!STEPPED.has(item.kind)) at(["cues", ci, "steps"], `"${target}" has no steps`);
          if (n > stepCount(item)) at(["cues", ci, "steps"], `"${target}" has only ${stepCount(item)} steps`);
          if (n < (steps.get(target) ?? 0)) at(["cues", ci, "steps"], `Steps for "${target}" must not go backwards`);
          if (!shown.has(target)) at(["cues", ci, "steps"], `"${target}" must be shown before stepping it`);
          if (item.kind === "question" && n >= 1 && !pausedOn.has(target)) {
            at(["cues", ci, "steps"], `Reveal the answer to "${target}" only after a cue that pauses on it`);
          }
          steps.set(target, n);
        }
        if (cue.focus && !shown.has(cue.focus)) at(["cues", ci, "focus"], `Focused item "${cue.focus}" is not visible`);
        (cue.animate ?? []).forEach((anim, ai) => {
          const where = ["cues", ci, "animate", ai];
          const target = items.get(anim.item);
          if (!target || !shown.has(anim.item)) return at(where, `Animated item "${anim.item}" is not visible`);
          if (anim.kind === "move" || anim.kind === "kinematics") {
            if (target.kind !== "track") return at(where, `"${anim.kind}" animates a track; "${anim.item}" is a ${target.kind}`);
            const [lo, hi] = anim.kind === "move" ? [Math.min(anim.from, anim.to), Math.max(anim.from, anim.to)] : kinematicsRange(anim);
            if (lo < target.min - 1e-9 || hi > target.max + 1e-9) at(where, `Motion goes outside the track (${target.min} to ${target.max})`);
            if (anim.kind === "kinematics" && animationDurationMs(anim) > 12_000) at(where, "Kinematics plays for more than 12 s; raise the speed with a smaller msPerSecond");
          } else {
            if (target.kind !== "plot") return at(where, `"${anim.kind}" animates a plot; "${anim.item}" is a ${target.kind}`);
            const visibleSeries = steps.get(anim.item) ?? target.plot.series.length;
            if (anim.series >= target.plot.series.length) at(where, `Plot "${anim.item}" has no series ${anim.series}`);
            else if (anim.series >= visibleSeries) at(where, `Series ${anim.series} of "${anim.item}" is not drawn yet`);
            const [x0, x1] = target.plot.xDomain;
            if (anim.from < x0 || anim.to > x1 || anim.from >= anim.to) at(where, `Choose from < to inside the plot's x range (${x0} to ${x1})`);
          }
        });
        if (cue.pause) {
          const open = [...shown].filter((x) => items.get(x)?.kind === "question" && (steps.get(x) ?? 0) === 0);
          if (open.length === 0) at(["cues", ci, "pause"], "Pause only on a cue where an unanswered question is visible");
          open.forEach((q) => pausedOn.add(q));
        }
      });
      for (const [itemId, item] of items) {
        if (!shown.has(itemId)) at(["items"], `Item "${itemId}" is never shown`);
        if (item.kind === "question" && (steps.get(itemId) ?? 0) < 1) {
          at(["items"], `Question "${itemId}" needs a pause cue and a later cue that reveals the answer (steps: 1)`);
        }
      }
    });
    const hi = body.localizations?.hi;
    if (hi) {
      const at = (path: (string | number)[], message: string) => ctx.addIssue({ code: "custom", path: ["localizations", "hi", ...path], message });
      for (const cueId of cueIds) if (!hi.narration[cueId]) at(["narration"], `Missing Hindi narration for cue "${cueId}"`);
      for (const [cueId, line] of Object.entries(hi.narration)) {
        if (!cueIds.has(cueId)) at(["narration", cueId], `No cue "${cueId}" in this lecture`);
        if (UNSPEAKABLE.test(line)) at(["narration", cueId], "Narration must be speakable (no LaTeX or maths symbols)");
        if (!DEVANAGARI.test(line)) at(["narration", cueId], "Hindi narration is written in Devanagari");
      }
      if (!DEVANAGARI.test(hi.summary)) at(["summary"], "Hindi summary is written in Devanagari");
    }
  });

export type LectureBody = z.infer<typeof lectureBodySchema>;

/** Average narration pace used for timing estimates before audio exists (≈156 words per minute). */
export const WORDS_PER_SECOND = 2.6;
export const CUE_GAP_MS = 450;

export function wordCount(text: string) {
  return text.trim().split(/\s+/).filter(Boolean).length;
}

export function estimateCueMs(narration: string) {
  return Math.round((wordCount(narration) / WORDS_PER_SECOND) * 1000);
}

export function estimateLectureMinutes(body: LectureBody) {
  const ms = body.scenes.flatMap((s) => s.cues).reduce((sum, c) => sum + estimateCueMs(c.narration) + CUE_GAP_MS, 0);
  return ms / 60000;
}

/** Markdown fragments (with LaTeX) for automated checks; latex-only fields are wrapped as display maths. */
export function lectureMarkdownFragments(body: LectureBody): { where: string; text: string }[] {
  const out: { where: string; text: string }[] = [{ where: "summary", text: body.summary }];
  body.scenes.forEach((scene) => {
    for (const item of scene.items) {
      const at = `${scene.id}/${item.id}`;
      if (item.kind === "text" || item.kind === "callout") out.push({ where: at, text: item.markdown });
      if (item.kind === "bullets") item.items.forEach((b, i) => out.push({ where: `${at}[${i}]`, text: b }));
      if (item.kind === "equation") out.push({ where: at, text: `$$\n${item.latex}\n$$` });
      if (item.kind === "derivation") item.steps.forEach((s, i) => out.push({ where: `${at}[${i}]`, text: `$$\n${s.latex}\n$$` }));
      if (item.kind === "question") {
        out.push({ where: `${at}.prompt`, text: item.prompt }, { where: `${at}.explanation`, text: item.explanation });
        item.options.forEach((o) => out.push({ where: `${at}.${o.id}`, text: o.text }));
      }
    }
  });
  return out;
}

export function lectureTranscript(body: LectureBody): string {
  return body.scenes.flatMap((s) => s.cues.map((c) => c.narration)).join(" ");
}

/** Languages this lecture can be narrated in (English always; others when a complete localization exists). */
export function lectureLanguages(body: LectureBody): LectureLanguage[] {
  return LECTURE_LANGUAGES.filter((l) => l === "en" || !!body.localizations?.[l]);
}

/** The spoken line for a cue in a language (English is the cue's own narration). */
export function cueNarration(body: LectureBody, cue: { id: string; narration: string }, language: LectureLanguage): string {
  return language === "en" ? cue.narration : (body.localizations?.[language]?.narration[cue.id] ?? cue.narration);
}

/** The animation window of a cue: reveals settle within 1.3 s; motions may run longer. */
export function cueAnimationMs(cue: LectureCue, baseMs: number): number {
  return Math.max(baseMs, ...(cue.animate ?? []).map((a) => (a.delayMs ?? 0) + animationDurationMs(a) + 100));
}
