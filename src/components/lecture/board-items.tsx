"use client";

import { AlertTriangle, CheckCircle2, KeyRound, Lightbulb, XCircle } from "lucide-react";
import { memo } from "react";
import { InlineMarkdown, Markdown } from "@/components/content/markdown";
import { cn } from "@/lib/cn";
import { type ActiveAnimation, bodyStateAt, formatReadout, seriesSlice, seriesSlopeAt, seriesValueAt } from "@/lib/lecture/motion";
import type { PreparedLecture } from "@/server/lectures/service";

export type PreparedItem = PreparedLecture["scenes"][number]["items"][number];

/** Board palette: a dark slate "board" that reads well on any screen and in exported video. */
export const BOARD = {
  bg: "#0f1623",
  ink: "#eef1f6",
  muted: "#a3acbd",
  faint: "#5b6578",
  grid: "#1f2a3b",
  accent: "#8fb0ff",
  series: ["#8fb0ff", "#ffb27a", "#7fd6a8"],
  key: "#ffd479",
  warning: "#ff9b85",
  tip: "#7fd6a8",
};

export const ease = (p: number) => 1 - (1 - p) ** 3;
export const clamp01 = (x: number) => Math.min(1, Math.max(0, x));

/** Opacity/offset for something that appeared `ms` ago (fully settled after ~350 ms). */
export function appear(ms: number | null) {
  if (ms === null) return { opacity: 1, transform: "none" };
  const p = ease(clamp01(ms / 350));
  return { opacity: p, transform: `translateY(${(1 - p) * 10}px)` };
}

/** Maths is "written on" left to right, like chalk on a board (settled after ~700 ms). */
export function writeOn(ms: number | null): React.CSSProperties {
  if (ms === null) return {};
  const p = ease(clamp01(ms / 700));
  return p >= 1 ? {} : { clipPath: `inset(-16px ${((1 - p) * 100).toFixed(2)}% -16px -16px)` };
}

/** Highlighter sweep under **key terms** (CSS reads `--hl`, 0..1), starting just after the text appears. */
export function highlight(ms: number | null): React.CSSProperties {
  return { ["--hl" as string]: ms === null ? 1 : ease(clamp01((ms - 250) / 550)) };
}

/** Unrevealed steps keep their space (no layout jumps); the newest one fades in (maths is written on). */
function stepStyle(index: number, steps: number, stepAge: number | null, write = false): React.CSSProperties | undefined {
  if (index >= steps) return { visibility: "hidden" };
  if (index !== steps - 1) return undefined;
  return write ? writeOn(stepAge) : { ...appear(stepAge), ...highlight(stepAge) };
}

// ── Static content (memoised: never re-renders during animation frames) ─────

const BulletText = memo(function BulletText({ text }: { text: string }) {
  return <InlineMarkdown className="board-md">{text}</InlineMarkdown>;
});
const DisplayMath = memo(function DisplayMath({ latex, compact = false }: { latex: string; compact?: boolean }) {
  return <Markdown className={cn("board-md board-math", compact && "board-math-compact")}>{`$$\n${latex}\n$$`}</Markdown>;
});
const BlockText = memo(function BlockText({ text }: { text: string }) {
  return <Markdown className="board-md">{text}</Markdown>;
});

// ── Items ───────────────────────────────────────────────────────────────────

export function BoardItem({
  item,
  steps,
  stepAge,
  answered,
  onAnswer,
  interactive,
  motions = [],
}: {
  item: PreparedItem;
  /** Revealed step count for stepped items. */
  steps: number;
  /** ms since the most recent step was revealed (null when not animating). */
  stepAge: number | null;
  answered?: string;
  onAnswer?: (label: string) => void;
  interactive: boolean;
  /** Animations on this item that have started (finished ones have progress 1). */
  motions?: ActiveAnimation[];
}) {
  switch (item.kind) {
    case "text":
      return <BlockText text={item.markdown} />;
    case "bullets":
      return (
        <ul className="space-y-[14px]">
          {item.items.map((b, i) => (
            <li key={i} className="flex gap-[16px]" style={stepStyle(i, steps, stepAge)}>
              <span aria-hidden className="mt-[16px] size-[9px] shrink-0 rounded-full" style={{ background: BOARD.accent }} />
              <BulletText text={b} />
            </li>
          ))}
        </ul>
      );
    case "equation":
      return (
        <div className={cn("rounded-[16px] px-[24px] py-[6px]", item.emphasis && "border-2")} style={{ borderColor: item.emphasis ? BOARD.accent : undefined }}>
          <DisplayMath latex={item.latex} />
          {item.label && <p className="pb-[8px] text-center text-[20px]" style={{ color: BOARD.muted }}>{item.label}</p>}
        </div>
      );
    case "derivation":
      return (
        <ol className="space-y-[6px]">
          {item.steps.map((s, i) => (
            <li key={i} className="flex items-center gap-[20px]" style={stepStyle(i, steps, stepAge, true)}>
              <div className="min-w-0 flex-1">
                <DisplayMath latex={s.latex} compact />
              </div>
              {s.note && <span className="w-[230px] shrink-0 text-[19px] leading-snug" style={{ color: BOARD.key }}>{s.note}</span>}
            </li>
          ))}
        </ol>
      );
    case "callout": {
      const tone = { key: { color: BOARD.key, Icon: KeyRound }, warning: { color: BOARD.warning, Icon: AlertTriangle }, tip: { color: BOARD.tip, Icon: Lightbulb } }[item.tone];
      return (
        <div className="flex gap-[16px] rounded-[16px] border-2 px-[24px] py-[16px]" style={{ borderColor: `${tone.color}66`, background: `${tone.color}12` }}>
          <tone.Icon aria-hidden className="mt-[6px] size-[26px] shrink-0" style={{ color: tone.color }} />
          <BlockText text={item.markdown} />
        </div>
      );
    }
    case "question": {
      const revealed = steps >= 1 || !!answered;
      return (
        <div>
          <BlockText text={item.prompt} />
          <div className="mt-[18px] grid grid-cols-2 gap-[14px]">
            {item.options.map((o) => {
              const correct = o.id === item.correctOptionId;
              const chosen = answered === o.id;
              const canAnswer = interactive && !revealed && !!onAnswer;
              return (
                <button
                  key={o.id}
                  type="button"
                  disabled={!canAnswer}
                  onClick={() => onAnswer?.(o.id)}
                  className={cn("flex items-center gap-[14px] rounded-[14px] border-2 px-[20px] py-[12px] text-left", canAnswer && "cursor-pointer hover:bg-white/5")}
                  style={{
                    borderColor: revealed && correct ? BOARD.tip : revealed && chosen ? BOARD.warning : "#ffffff22",
                    background: revealed && correct ? `${BOARD.tip}1a` : undefined,
                  }}
                >
                  <span className="grid size-[36px] shrink-0 place-items-center rounded-full border-2 font-mono text-[18px]" style={{ borderColor: "#ffffff44" }}>
                    {o.id}
                  </span>
                  <span className="min-w-0 flex-1">
                    <BulletText text={o.text} />
                  </span>
                  {revealed && correct && <CheckCircle2 aria-label="Correct answer" className="size-[28px] shrink-0" style={{ color: BOARD.tip }} />}
                  {revealed && chosen && !correct && <XCircle aria-label="Your answer" className="size-[28px] shrink-0" style={{ color: BOARD.warning }} />}
                </button>
              );
            })}
          </div>
          {revealed && (
            <div className="mt-[16px] text-[22px]" style={{ ...appear(stepAge), color: BOARD.muted }}>
              <BlockText text={item.explanation} />
            </div>
          )}
        </div>
      );
    }
    case "plot":
      return <BoardPlot item={item} steps={steps} stepAge={stepAge} motions={motions} />;
    case "track":
      return <BoardTrack item={item} steps={steps} stepAge={stepAge} motions={motions} />;
  }
}

// ── Plot with tracing animation ─────────────────────────────────────────────

function ticks(min: number, max: number, count = 5) {
  const span = max - min;
  const raw = span / count;
  const mag = 10 ** Math.floor(Math.log10(raw));
  const step = [1, 2, 2.5, 5, 10].map((m) => m * mag).find((s) => s >= raw) ?? raw;
  const out: number[] = [];
  for (let v = Math.ceil(min / step) * step; v <= max + 1e-9; v += step) out.push(Number(v.toFixed(10)));
  return out;
}

function BoardPlot({
  item,
  steps,
  stepAge,
  motions,
}: {
  item: Extract<PreparedItem, { kind: "plot" }>;
  steps: number;
  stepAge: number | null;
  motions: ActiveAnimation[];
}) {
  const { plot } = item;
  const W = 520;
  const H = 360;
  const P = { t: 18, r: 18, b: 56, l: 66 };
  const [x0, x1] = plot.xDomain;
  const [y0, y1] = plot.yDomain;
  const sx = (x: number) => P.l + ((x - x0) / (x1 - x0)) * (W - P.l - P.r);
  const sy = (y: number) => H - P.b - ((Math.min(Math.max(y, y0), y1) - y0) / (y1 - y0)) * (H - P.t - P.b);
  const visible = plot.series.slice(0, Math.max(steps, 0) || plot.series.length);
  const traceAge = stepAge;
  const lastIndex = visible.length - 1;
  const traced = traceAge === null ? 1 : ease(clamp01(traceAge / 1200));
  const zeroY = y0 <= 0 && y1 >= 0 ? 0 : y0;
  const zeroX = x0 <= 0 && x1 >= 0 ? 0 : x0;
  return (
    <figure>
      {plot.title && <figcaption className="mb-[8px] text-[19px]" style={{ color: BOARD.muted }}>{plot.title}</figcaption>}
      <svg viewBox={`0 0 ${W} ${H}`} width="100%" role="img" aria-label={`${plot.title ?? "Graph"}: ${plot.yLabel} against ${plot.xLabel}`}>
        {ticks(y0, y1).map((t) => (
          <g key={`y${t}`}>
            <line x1={P.l} x2={W - P.r} y1={sy(t)} y2={sy(t)} stroke={BOARD.grid} strokeWidth={1} />
            <text x={P.l - 10} y={sy(t)} textAnchor="end" dominantBaseline="middle" fontSize={15} fill={BOARD.faint}>{t}</text>
          </g>
        ))}
        {ticks(x0, x1).map((t) => (
          <text key={`x${t}`} x={sx(t)} y={H - P.b + 22} textAnchor="middle" fontSize={15} fill={BOARD.faint}>{t}</text>
        ))}
        <line x1={P.l} x2={W - P.r} y1={sy(zeroY)} y2={sy(zeroY)} stroke={BOARD.muted} strokeWidth={1.5} />
        <line x1={sx(zeroX)} x2={sx(zeroX)} y1={P.t} y2={H - P.b} stroke={BOARD.muted} strokeWidth={1.5} />
        <text x={(P.l + W - P.r) / 2} y={H - 8} textAnchor="middle" fontSize={17} fill={BOARD.muted}>{plot.xLabel}</text>
        <text transform={`translate(18 ${(P.t + H - P.b) / 2}) rotate(-90)`} textAnchor="middle" fontSize={17} fill={BOARD.muted}>{plot.yLabel}</text>
        {motions.map(({ anim, progress }, i) => {
          if (anim.kind !== "area") return null;
          const series = plot.series[anim.series];
          if (!series) return null;
          const points = seriesSlice(series.points, anim.from, anim.from + (anim.to - anim.from) * progress);
          if (points.length < 2) return null;
          // Signed area: above the axis in the series colour family, below it in the warning colour.
          const region = (clip: (y: number) => number) =>
            `M${sx(points[0]![0]).toFixed(1)},${sy(0).toFixed(1)} ` +
            points.map(([x, y]) => `L${sx(x).toFixed(1)},${sy(clip(y)).toFixed(1)}`).join(" ") +
            ` L${sx(points.at(-1)![0]).toFixed(1)},${sy(0).toFixed(1)} Z`;
          const mid = (anim.from + anim.to) / 2;
          const midY = seriesValueAt(series.points, mid) ?? 0;
          return (
            <g key={`area${i}`}>
              <path d={region((y) => Math.max(y, 0))} fill={BOARD.accent} fillOpacity={0.26} />
              <path d={region((y) => Math.min(y, 0))} fill={BOARD.warning} fillOpacity={0.26} />
              {progress >= 1 && anim.label && (
                <text x={sx(mid)} y={sy(midY / 2)} textAnchor="middle" dominantBaseline="middle" fontSize={18} fontWeight={600} fill={BOARD.ink} paintOrder="stroke" stroke={BOARD.bg} strokeWidth={5}>
                  {anim.label}
                </text>
              )}
            </g>
          );
        })}
        {visible.map((s, i) => (
          <polyline
            key={i}
            points={s.points.map(([x, y]) => `${sx(x).toFixed(1)},${sy(y).toFixed(1)}`).join(" ")}
            fill="none"
            stroke={BOARD.series[i % BOARD.series.length]}
            strokeWidth={3.5}
            strokeLinecap="round"
            strokeLinejoin="round"
            pathLength={1}
            strokeDasharray={s.dashed ? "0.02 0.015" : "1"}
            strokeDashoffset={i === lastIndex && !s.dashed ? 1 - traced : 0}
            opacity={i === lastIndex && s.dashed ? traced : 1}
          />
        ))}
        {motions.map(({ anim, progress }, i) => {
          if (anim.kind !== "trace") return null;
          const series = plot.series[anim.series];
          const x = anim.from + (anim.to - anim.from) * progress;
          const y = series ? seriesValueAt(series.points, x) : null;
          if (!series || y === null) return null;
          const slope = seriesSlopeAt(series.points, x);
          const px = sx(x);
          const py = sy(y);
          const kx = (W - P.l - P.r) / (x1 - x0);
          const ky = (H - P.t - P.b) / (y1 - y0);
          const m = slope === null ? 0 : (-slope * ky) / kx;
          const dx = 72 / Math.sqrt(1 + m * m);
          const readout =
            anim.readout === "slope" && slope !== null
              ? `slope = ${formatReadout(slope)}${anim.unit ? ` ${anim.unit}` : ""}`
              : anim.readout === "value"
                ? `${formatReadout(y)}${anim.unit ? ` ${anim.unit}` : ""}`
                : null;
          const right = px > W * 0.62;
          return (
            <g key={`trace${i}`}>
              <line x1={px} x2={px} y1={py} y2={sy(zeroY)} stroke={BOARD.key} strokeWidth={1.5} strokeDasharray="4 5" opacity={0.7} />
              {anim.tangent && slope !== null && (
                <line x1={px - dx} y1={py - m * dx} x2={px + dx} y2={py + m * dx} stroke={BOARD.key} strokeWidth={2.5} strokeLinecap="round" />
              )}
              <circle cx={px} cy={py} r={7.5} fill={BOARD.key} stroke={BOARD.bg} strokeWidth={3} />
              {readout && (
                <text x={px + (right ? -14 : 14)} y={py + (m > 0 ? -18 : 26)} textAnchor={right ? "end" : "start"} fontSize={17} fontWeight={600} fill={BOARD.key} paintOrder="stroke" stroke={BOARD.bg} strokeWidth={5}>
                  {readout}
                </text>
              )}
            </g>
          );
        })}
        {traced >= 1 &&
          plot.annotations?.map((a, i) => (
            <g key={i}>
              <circle cx={sx(a.x)} cy={sy(a.y)} r={6} fill={BOARD.key} stroke={BOARD.bg} strokeWidth={2.5} />
              <text
                x={sx(a.x) + (sx(a.x) > W * 0.65 ? -12 : 12)}
                y={sy(a.y) - 12}
                textAnchor={sx(a.x) > W * 0.65 ? "end" : "start"}
                fontSize={16}
                fill={BOARD.ink}
                paintOrder="stroke"
                stroke={BOARD.bg}
                strokeWidth={5}
              >
                {a.text}
              </text>
            </g>
          ))}
      </svg>
      {visible.length > 1 && (
        <ul className="mt-[6px] flex flex-wrap gap-x-[22px] text-[17px]" style={{ color: BOARD.muted }}>
          {visible.map((s, i) => (
            <li key={i} className="flex items-center gap-[8px]">
              <span aria-hidden className="h-[3px] w-[22px] rounded" style={{ background: BOARD.series[i % BOARD.series.length] }} />
              {s.label ?? `Series ${i + 1}`}
            </li>
          ))}
        </ul>
      )}
    </figure>
  );
}

// ── Number-line track (1D motion diagrams) ──────────────────────────────────

/** Rough label width for collision avoidance (Inter at the board's label size). */
const textWidth = (text: string, size: number) => text.length * size * 0.56;

const BODY_COLOUR = BOARD.series[1]!;

/** Simple board glyphs for moving bodies, drawn facing +x, resting on (0, 0) (or centred on it when `centred`). */
function BodyGlyph({ body, facing, centred }: { body: string; facing: number; centred: boolean }) {
  const fill = BODY_COLOUR;
  if (body === "car" && !centred) {
    return (
      <g transform={`scale(${facing} 1)`}>
        <path d="M-16,-5 L-16,-11 Q-15,-13 -12,-13 L-7,-13 L-3,-19 L7,-19 L11,-13 L14,-13 Q16,-13 16,-10 L16,-5 Z" fill={fill} stroke={BOARD.bg} strokeWidth={1.5} />
        <rect x={-2} y={-17.5} width={7} height={4} rx={1} fill={BOARD.bg} opacity={0.6} />
        <circle cx={-9} cy={-4} r={4} fill={BOARD.ink} stroke={BOARD.bg} strokeWidth={1.5} />
        <circle cx={9} cy={-4} r={4} fill={BOARD.ink} stroke={BOARD.bg} strokeWidth={1.5} />
      </g>
    );
  }
  if (body === "train" && !centred) {
    return (
      <g transform={`scale(${facing} 1)`}>
        <path d="M-24,-5 L-24,-20 L16,-20 Q24,-20 24,-12 L24,-5 Z" fill={fill} stroke={BOARD.bg} strokeWidth={1.5} />
        {[-18, -8, 2].map((x) => (
          <rect key={x} x={x} y={-17} width={7} height={5} rx={1} fill={BOARD.bg} opacity={0.6} />
        ))}
        {[-16, -4, 8, 18].map((x) => (
          <circle key={x} cx={x} cy={-3.5} r={3.5} fill={BOARD.ink} stroke={BOARD.bg} strokeWidth={1.5} />
        ))}
      </g>
    );
  }
  if (body === "person" && !centred) {
    return (
      <g stroke={fill} strokeWidth={2.5} strokeLinecap="round" fill="none">
        <circle cx={0} cy={-21} r={3.5} fill={fill} />
        <path d="M0,-17 L0,-8 M0,-8 L-5,0 M0,-8 L5,0 M-6,-14 L6,-14" />
      </g>
    );
  }
  const r = body === "dot" ? 7 : 9;
  const cy = centred ? 0 : -r;
  if (body === "stone") {
    return <path d={`M${-r},${cy} L${-r * 0.4},${cy - r} L${r * 0.7},${cy - r * 0.8} L${r},${cy + r * 0.2} L${r * 0.2},${cy + r} L${-r * 0.8},${cy + r * 0.6} Z`} fill={fill} stroke={BOARD.bg} strokeWidth={1.5} />;
  }
  return (
    <g>
      <circle cx={0} cy={cy} r={r} fill={fill} stroke={BOARD.bg} strokeWidth={2} />
      {body === "ball" && <circle cx={-r * 0.35} cy={cy - r * 0.35} r={r * 0.28} fill="#fff" opacity={0.55} />}
    </g>
  );
}

function BoardTrack({
  item,
  steps,
  stepAge,
  motions,
}: {
  item: Extract<PreparedItem, { kind: "track" }>;
  steps: number;
  stepAge: number | null;
  motions: ActiveAnimation[];
}) {
  const vertical = item.orientation === "vertical";
  // Vertical: tick values and arrows on the left of the axis, marker labels on the right, so arrows never cross labels.
  const W = vertical ? 470 : 520;
  const H = vertical ? 440 : 230;
  const axisX = 250;
  const pad = vertical ? { a: 30, b: 30 } : { a: 34, b: 34 };
  const len = (vertical ? H : W) - pad.a - pad.b;
  const pos = (x: number) => pad.a + ((x - item.min) / (item.max - item.min)) * len;
  // Horizontal: left→right. Vertical: bottom→top (heights).
  const P = (x: number) => (vertical ? { x: axisX, y: H - pos(x) } : { x: pos(x), y: H / 2 + 30 });
  const arrows = item.arrows?.slice(0, steps) ?? [];
  const latest = arrows.length - 1;
  const drawn = stepAge === null ? 1 : ease(clamp01(stepAge / 700));
  const ticksList = item.ticks ?? [item.min, item.max];
  const markerLabels = placeMarkerLabels(item.markers.map((m) => ({ text: m.label, at: P(m.x) })), vertical, W);
  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      width="100%"
      height={vertical ? 400 : undefined}
      role="img"
      aria-label={`Number line from ${item.min} to ${item.max} ${item.unit}`}
    >
      <defs>
        <marker id={`head-${item.id}`} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M0,0 L10,5 L0,10 z" fill={BOARD.key} />
        </marker>
        <marker id={`vhead-${item.id}`} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M0,0 L10,5 L0,10 z" fill={BOARD.accent} />
        </marker>
      </defs>
      {/* axis */}
      <line {...(vertical ? { x1: axisX, x2: axisX, y1: H - pad.a, y2: pad.b } : { x1: pad.a, x2: W - pad.b, y1: H / 2 + 30, y2: H / 2 + 30 })} stroke={BOARD.muted} strokeWidth={2.5} />
      {ticksList.map((t) => {
        const p = P(t);
        // The unit rides on the largest tick ("400 m"), so it can never collide with a tick label.
        const label = t === Math.max(...ticksList) ? `${t} ${item.unit}` : String(t);
        return (
          <g key={t}>
            <line {...(vertical ? { x1: p.x - 7, x2: p.x + 7, y1: p.y, y2: p.y } : { x1: p.x, x2: p.x, y1: p.y - 7, y2: p.y + 7 })} stroke={BOARD.muted} strokeWidth={2} />
            <text {...(vertical ? { x: p.x - 16, y: p.y, textAnchor: "end", dominantBaseline: "middle" } : { x: p.x, y: p.y + 30, textAnchor: "middle" })} fontSize={16} fill={BOARD.muted}>
              {label}
            </text>
          </g>
        );
      })}
      {item.markers.map((m, i) => {
        const p = P(m.x);
        const l = markerLabels[i]!;
        return (
          <g key={i}>
            <circle cx={p.x} cy={p.y} r={8} fill={BOARD.accent} stroke={BOARD.bg} strokeWidth={3} />
            <text x={l.x} y={l.y} textAnchor={l.anchor} dominantBaseline={vertical ? "middle" : undefined} fontSize={17} fill={BOARD.ink}>
              {m.label}
            </text>
          </g>
        );
      })}
      {arrows.map((a, i) => {
        const from = P(a.from);
        const to = P(a.to);
        const lane = laneOffset(vertical, i);
        const progress = i === latest ? drawn : 1;
        const end = vertical ? { x: to.x + lane, y: from.y + (to.y - from.y) * progress } : { x: from.x + (to.x - from.x) * progress, y: to.y + lane };
        const start = vertical ? { x: from.x + lane, y: from.y } : { x: from.x, y: from.y + lane };
        return (
          <g key={i} opacity={i === latest ? Math.max(0.2, progress) : 1}>
            <line x1={start.x} y1={start.y} x2={end.x} y2={end.y} stroke={BOARD.key} strokeWidth={3} markerEnd={`url(#head-${item.id})`} />
            {progress >= 1 && (
              <text
                {...(vertical
                  ? { x: verticalLabelX(arrows, i, P), y: (from.y + to.y) / 2, textAnchor: "end", dominantBaseline: "middle" }
                  : { x: (from.x + to.x) / 2, y: start.y - 10, textAnchor: "middle" })}
                fontSize={16}
                fill={BOARD.key}
              >
                {a.label}
              </text>
            )}
          </g>
        );
      })}
      {motions.map(({ anim, progress }, i) => {
        if (anim.kind !== "move" && anim.kind !== "kinematics") return null;
        const state = bodyStateAt(anim, progress);
        const at = P(state.x);
        const v = state.velocity;
        return (
          <g key={`body${i}`}>
            {state.ghosts.map((g, j) => {
              const q = P(g);
              return <circle key={j} cx={q.x} cy={vertical ? q.y : q.y - 7} r={5.5} fill="none" stroke={BODY_COLOUR} strokeWidth={2} opacity={0.6} />;
            })}
            {anim.showVelocity && Math.abs(v) > 0.03 && (
              <g>
                <line
                  {...(vertical
                    ? { x1: at.x + 24, y1: at.y, x2: at.x + 24, y2: at.y - v * 70 }
                    : { x1: at.x, y1: at.y - 34, x2: at.x + v * 70, y2: at.y - 34 })}
                  stroke={BOARD.accent}
                  strokeWidth={3}
                  markerEnd={`url(#vhead-${item.id})`}
                />
                <text {...(vertical ? { x: at.x + 34, y: at.y - v * 35 } : { x: at.x + v * 35, y: at.y - 44 })} textAnchor={vertical ? "start" : "middle"} fontSize={15} fontStyle="italic" fill={BOARD.accent}>
                  v
                </text>
              </g>
            )}
            <g transform={`translate(${at.x.toFixed(1)} ${at.y.toFixed(1)})`}>
              <BodyGlyph body={anim.body} facing={v < 0 ? -1 : 1} centred={vertical} />
            </g>
            {anim.label && (
              <text {...(vertical ? { x: at.x - 18, y: at.y, textAnchor: "end", dominantBaseline: "middle" } : { x: at.x, y: at.y + 56, textAnchor: "middle" })} fontSize={15} fontWeight={600} fill={BODY_COLOUR}>
                {anim.label}
              </text>
            )}
          </g>
        );
      })}
    </svg>
  );
}

const laneOffset = (vertical: boolean, i: number) => (vertical ? -(80 + (i % 2) * 60) : -(64 + (i % 2) * 38));

/** A vertical arrow's label sits left of every arrow lane spanning its height, so no arrow line crosses it. */
function verticalLabelX(arrows: { from: number; to: number }[], i: number, P: (x: number) => { x: number; y: number }) {
  const mid = (P(arrows[i]!.from).y + P(arrows[i]!.to).y) / 2;
  let x = P(arrows[i]!.from).x + laneOffset(true, i);
  arrows.forEach((a, j) => {
    const [top, bottom] = [P(a.from).y, P(a.to).y].sort((p, q) => p - q);
    if (mid + 10 >= top! && mid - 10 <= bottom!) x = Math.min(x, P(a.from).x + laneOffset(true, j));
  });
  return x - 10;
}

/**
 * Places marker labels so they stay inside the diagram and clear of each other: horizontal labels are anchored
 * inward at the ends and step up a row when they would collide; vertical labels are nudged apart.
 */
function placeMarkerLabels(markers: { text: string; at: { x: number; y: number } }[], vertical: boolean, width: number) {
  const SIZE = 17;
  if (vertical) {
    const order = markers.map((m, i) => ({ i, y: m.at.y })).sort((a, b) => a.y - b.y);
    const ys = new Map<number, number>();
    let previous = -Infinity;
    for (const { i, y } of order) {
      const placed = Math.max(y, previous + SIZE + 6);
      ys.set(i, placed);
      previous = placed;
    }
    return markers.map((m, i) => ({ x: m.at.x + 18, y: ys.get(i)!, anchor: "start" as const }));
  }
  const rowsEnd = [-Infinity, -Infinity];
  const order = markers.map((m, i) => ({ i, m })).sort((a, b) => a.m.at.x - b.m.at.x);
  const placed = new Map<number, { x: number; y: number; anchor: "start" | "middle" | "end" }>();
  for (const { i, m } of order) {
    const w = textWidth(m.text, SIZE);
    const anchor = m.at.x - w / 2 < 4 ? "start" : m.at.x + w / 2 > width - 4 ? "end" : "middle";
    const left = anchor === "start" ? m.at.x - 8 : anchor === "end" ? m.at.x + 8 - w : m.at.x - w / 2;
    const row = left > rowsEnd[0]! + 8 ? 0 : 1;
    rowsEnd[row] = left + w;
    const x = anchor === "start" ? m.at.x - 8 : anchor === "end" ? m.at.x + 8 : m.at.x;
    placed.set(i, { x, y: m.at.y - 18 - row * 22, anchor });
  }
  return markers.map((_, i) => placed.get(i)!);
}
