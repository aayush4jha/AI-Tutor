import { animationDurationMs, type LectureAnimation } from "@/lib/content/lecture-schema";

/** An animation and how far through it the current frame is (0 = not started, 1 = finished). */
export type ActiveAnimation = { anim: LectureAnimation; progress: number };

type Move = Extract<LectureAnimation, { kind: "move" }>;
type Kinematics = Extract<LectureAnimation, { kind: "kinematics" }>;
type Profile = NonNullable<Move["profile"]>;

/** Fraction of the distance covered at fraction `p` of the time, for each speed profile. */
export function profileDistance(profile: Profile, p: number): number {
  switch (profile) {
    case "speed-up":
      return p * p;
    case "slow-down":
      return 1 - (1 - p) * (1 - p);
    case "speed-up-slow-down":
      return p * p * (3 - 2 * p);
    default:
      return p;
  }
}

/** Speed at fraction `p` of the time, relative to the profile's top speed (0..1). */
export function profileSpeed(profile: Profile, p: number): number {
  switch (profile) {
    case "speed-up":
      return p;
    case "slow-down":
      return 1 - p;
    case "speed-up-slow-down":
      return 4 * p * (1 - p);
    default:
      return 1;
  }
}

export type BodyState = {
  /** Position in track units. */
  x: number;
  /** Signed velocity relative to the motion's top speed (−1..1). */
  velocity: number;
  /** Earlier positions at equal time intervals (multiflash ghosts). */
  ghosts: number[];
};

const kinematicsX = (k: Kinematics, t: number) => k.x0 + k.u * t + 0.5 * k.a * t * t;

/** Where a moving body is at `progress`, with its velocity and the strobe positions already passed. */
export function bodyStateAt(anim: Move | Kinematics, progress: number): BodyState {
  const p = Math.min(1, Math.max(0, progress));
  if (anim.kind === "move") {
    const profile = anim.profile ?? "uniform";
    const span = anim.to - anim.from;
    const ghosts: number[] = [];
    if (anim.strobe) {
      for (let i = 0; i < anim.strobe; i++) {
        const at = i / (anim.strobe - 1);
        if (at <= p + 1e-9) ghosts.push(anim.from + span * profileDistance(profile, at));
      }
    }
    return { x: anim.from + span * profileDistance(profile, p), velocity: Math.sign(span) * profileSpeed(profile, p), ghosts };
  }
  const t = p * anim.duration;
  const top = Math.max(Math.abs(anim.u), Math.abs(anim.u + anim.a * anim.duration)) || 1;
  const ghosts: number[] = [];
  if (anim.strobeEvery) {
    for (let s = 0; s <= t + 1e-9; s += anim.strobeEvery) ghosts.push(kinematicsX(anim, s));
  }
  return { x: kinematicsX(anim, t), velocity: (anim.u + anim.a * t) / top, ghosts };
}

/** Progress (0..1) of an animation `msIntoCue` after its cue started. */
export function animationProgress(anim: LectureAnimation, msIntoCue: number): number {
  const elapsed = msIntoCue - (anim.delayMs ?? 0);
  return Math.min(1, Math.max(0, elapsed / animationDurationMs(anim)));
}

/** Linear interpolation of a sampled series at `x` (null outside the samples). */
export function seriesValueAt(points: [number, number][], x: number): number | null {
  if (points.length === 0 || x < points[0]![0] || x > points.at(-1)![0]) return null;
  let lo = 0;
  let hi = points.length - 1;
  while (hi - lo > 1) {
    const mid = (lo + hi) >> 1;
    if (points[mid]![0] <= x) lo = mid;
    else hi = mid;
  }
  const [x0, y0] = points[lo]!;
  const [x1, y1] = points[hi]!;
  return x1 === x0 ? y0 : y0 + ((y1 - y0) * (x - x0)) / (x1 - x0);
}

/** Slope of a sampled series at `x`, by a centred difference over a small window. */
export function seriesSlopeAt(points: [number, number][], x: number): number | null {
  const first = points[0]?.[0];
  const last = points.at(-1)?.[0];
  if (first === undefined || last === undefined) return null;
  const h = (last - first) / 200;
  const a = Math.max(first, x - h);
  const b = Math.min(last, x + h);
  const ya = seriesValueAt(points, a);
  const yb = seriesValueAt(points, b);
  return ya === null || yb === null || b === a ? null : (yb - ya) / (b - a);
}

/** The sampled points of a series between `from` and `to` (inclusive, interpolated at both ends). */
export function seriesSlice(points: [number, number][], from: number, to: number): [number, number][] {
  if (to <= from) return [];
  const inside = points.filter(([x]) => x > from && x < to);
  const start = seriesValueAt(points, from);
  const end = seriesValueAt(points, to);
  return [...(start === null ? [] : [[from, start] as [number, number]]), ...inside, ...(end === null ? [] : [[to, end] as [number, number]])];
}

/** Compact number for on-board readouts: "4", "-2.5", "12.3". */
export function formatReadout(value: number): string {
  const rounded = Math.round(value * 10) / 10;
  return (Object.is(rounded, -0) ? 0 : rounded).toString();
}
