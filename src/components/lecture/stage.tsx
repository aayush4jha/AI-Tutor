"use client";

import { type ReactNode, useLayoutEffect, useRef, useState } from "react";
import { cueAnimationMs, type LectureAnimation, stepCount } from "@/lib/content/lecture-schema";
import { cn } from "@/lib/cn";
import { type ActiveAnimation, animationProgress } from "@/lib/lecture/motion";
import type { PreparedLecture } from "@/server/lectures/service";
import { appear, BOARD, BoardItem, clamp01, ease, highlight, writeOn } from "./board-items";

export const STAGE_W = 1280;
export const STAGE_H = 720;
/** How long after a cue starts its reveal animations run; motions can extend a cue's window (see cueWindowMs). */
export const ANIMATION_WINDOW_MS = 1300;
/** Far enough into any cue that every reveal and motion has finished. */
export const SETTLED_MS = 600_000;
const VISUAL = new Set(["plot", "track"]);
const DIMMED = 0.5;
const FOCUS_FADE_MS = 300;

type Scene = PreparedLecture["scenes"][number];

/** How long a cue keeps animating: reveals settle in 1.3 s, motions may run longer. */
export function cueWindowMs(scene: Scene, cueInScene: number) {
  return cueAnimationMs(scene.cues[cueInScene]!, ANIMATION_WINDOW_MS);
}

/**
 * Board state at a cue: which items are visible (and since which cue), revealed steps, the focus, and the
 * animations on each item. A new move on a track replaces the previous one (the body continues from where it
 * stopped); area sweeps on a plot accumulate; the latest trace on a plot wins.
 */
export function boardStateAt(scene: Scene, cueInScene: number) {
  const shownAt = new Map<string, number>();
  const steps = new Map<string, { n: number; at: number }>();
  const animations = new Map<string, { anim: LectureAnimation; at: number }[]>();
  let focus: string | undefined;
  scene.cues.slice(0, cueInScene + 1).forEach((cue, i) => {
    for (const id of cue.show ?? []) if (!shownAt.has(id)) shownAt.set(id, i);
    for (const [id, n] of Object.entries(cue.steps ?? {})) if (n !== steps.get(id)?.n) steps.set(id, { n, at: i });
    for (const anim of cue.animate ?? []) {
      const list = animations.get(anim.item) ?? [];
      const replaces = (other: LectureAnimation) => (anim.kind === "area" ? false : anim.kind === "trace" ? other.kind === "trace" : other.kind !== "area" && other.kind !== "trace");
      animations.set(anim.item, [...list.filter((x) => !replaces(x.anim)), { anim, at: i }]);
    }
    focus = i === cueInScene ? cue.focus : undefined;
  });
  return { shownAt, steps, focus, animations };
}

/**
 * Renders one frame of a lecture. Pure: the same (scene, cue, msIntoCue) always produces the same picture,
 * which is what lets the MP4 exporter capture frames deterministically.
 */
export function LectureStage({
  lecture,
  sceneIndex,
  cueInScene,
  msIntoCue,
  answers = {},
  onAnswer,
  interactive = false,
  brand,
}: {
  lecture: PreparedLecture;
  sceneIndex: number;
  cueInScene: number;
  msIntoCue: number;
  answers?: Record<string, string>;
  onAnswer?: (itemId: string, label: string) => void;
  interactive?: boolean;
  brand?: string;
}) {
  const scene = lecture.scenes[sceneIndex]!;
  const state = boardStateAt(scene, cueInScene);
  const animating = msIntoCue < cueWindowMs(scene, cueInScene);
  const sceneAge = cueInScene === 0 && animating ? msIntoCue : null;
  // Focus dimming eases from the previous cue's focus to this one's, computed from time (no CSS transitions,
  // which would make exported frames depend on screenshot timing).
  const previousFocus = cueInScene > 0 ? scene.cues[cueInScene - 1]!.focus : undefined;
  const focusProgress = ease(clamp01(msIntoCue / FOCUS_FADE_MS));
  const focusOpacity = (id: string) => {
    const from = previousFocus && previousFocus !== id ? DIMMED : 1;
    const to = state.focus && state.focus !== id ? DIMMED : 1;
    return from + (to - from) * focusProgress;
  };

  const renderItem = (item: Scene["items"][number]) => {
    const shownAt = state.shownAt.get(item.id);
    const visible = shownAt !== undefined;
    const stepInfo = state.steps.get(item.id);
    const total = stepCount(item as never);
    const steps = stepInfo?.n ?? (item.kind === "plot" ? total : 0);
    const age = (cue: number | undefined) => (cue === cueInScene && animating ? msIntoCue : null);
    const stepAge = stepInfo ? age(stepInfo.at) : item.kind === "plot" ? age(shownAt) : null;
    const shownAge = age(shownAt);
    // Equations are written on; everything else fades up. Key terms get a highlighter sweep as they appear.
    const entrance: React.CSSProperties & { opacity: number } = item.kind === "equation" ? { ...writeOn(shownAge), opacity: 1 } : appear(shownAge);
    const motions: ActiveAnimation[] = (state.animations.get(item.id) ?? []).map(({ anim, at }) => ({
      anim,
      progress: at === cueInScene ? animationProgress(anim, msIntoCue) : 1,
    }));
    return (
      <div
        key={item.id}
        data-board-item={item.id}
        className={cn("min-w-0 rounded-[18px]", state.focus === item.id && "lecture-focus")}
        style={visible ? { ...entrance, ...highlight(shownAge), opacity: entrance.opacity * focusOpacity(item.id) } : { visibility: "hidden" }}
      >
        <BoardItem
          item={item}
          steps={steps}
          stepAge={stepAge}
          answered={answers[item.id]}
          onAnswer={onAnswer ? (label) => onAnswer(item.id, label) : undefined}
          interactive={interactive}
          motions={motions}
        />
      </div>
    );
  };

  let body: ReactNode;
  if (scene.layout === "title") {
    // Staggered title card: eyebrow, then title, then an accent rule drawing out, then the subtitle.
    const at = (delay: number) => (sceneAge === null ? null : Math.max(0, sceneAge - delay));
    const rule = sceneAge === null ? 1 : ease(clamp01((sceneAge - 450) / 700));
    body = (
      <div className="flex h-full flex-col justify-center px-[110px]">
        <p className="mb-[26px] text-[22px] tracking-[0.18em] uppercase" style={{ color: BOARD.accent, ...appear(at(0)) }}>
          {lecture.title === scene.title ? "Lecture" : lecture.title}
        </p>
        <h2 className="font-serif text-[68px] leading-[1.08] font-semibold" style={{ color: BOARD.ink, ...appear(at(150)) }}>
          {scene.title}
        </h2>
        <span aria-hidden className="mt-[30px] block h-[4px] rounded" style={{ width: 160 * rule, background: BOARD.accent }} />
        {scene.subtitle && <p className="mt-[22px] text-[28px]" style={{ color: BOARD.muted, ...appear(at(600)) }}>{scene.subtitle}</p>}
      </div>
    );
  } else {
    const visuals = scene.items.filter((i) => VISUAL.has(i.kind));
    const others = scene.items.filter((i) => !VISUAL.has(i.kind));
    const split = scene.layout === "split" && visuals.length > 0;
    body = (
      <div className="flex h-full flex-col px-[72px] pt-[44px] pb-[48px]">
        {/* A new board slides in from the right and its heading rule draws out. */}
        <h2
          className="mb-[28px] font-serif text-[40px] leading-tight font-semibold"
          style={{ color: BOARD.ink, ...appear(sceneAge), transform: `translateX(${sceneAge === null ? 0 : ((1 - ease(clamp01(sceneAge / 450))) * 28).toFixed(1)}px)` }}
        >
          {scene.title}
          <span aria-hidden className="mt-[14px] block h-[3px] rounded" style={{ width: 72 * (sceneAge === null ? 1 : ease(clamp01((sceneAge - 200) / 600))), background: BOARD.accent }} />
        </h2>
        {split ? (
          <div className="grid min-h-0 flex-1 grid-cols-[minmax(0,1.18fr)_minmax(0,1fr)] items-start gap-[52px]">
            <div className="space-y-[26px]">{others.map(renderItem)}</div>
            <div className="space-y-[22px]">{visuals.map(renderItem)}</div>
          </div>
        ) : (
          <div className="min-h-0 flex-1 space-y-[26px]">{scene.items.map(renderItem)}</div>
        )}
      </div>
    );
  }

  return (
    // `dark` gives everything on the board the dark-theme tokens, whatever theme the app is in.
    <div className="lecture-stage dark relative overflow-hidden font-sans" style={{ width: STAGE_W, height: STAGE_H, background: BOARD.bg, color: BOARD.ink }}>
      {body}
      {brand && (
        <p className="absolute right-[40px] bottom-[22px] text-[16px] tracking-wide" style={{ color: BOARD.faint }}>
          {brand}
        </p>
      )}
    </div>
  );
}

/** Scales the fixed 1280×720 stage to fit its container. */
export function ScaledStage({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const update = () => setScale(el.clientWidth / STAGE_W);
    update();
    const observer = new ResizeObserver(update);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);
  return (
    <div ref={ref} className={cn("relative w-full overflow-hidden", className)} style={{ aspectRatio: "16 / 9" }}>
      <div className="absolute top-0 left-0 origin-top-left" style={{ transform: `scale(${scale})` }}>
        {children}
      </div>
    </div>
  );
}
