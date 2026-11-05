import { describe, expect, it } from "vitest";
import { animationDurationMs } from "@/lib/content/lecture-schema";
import { animationProgress, bodyStateAt, formatReadout, profileDistance, seriesSlice, seriesSlopeAt, seriesValueAt } from "./motion";

describe("motion", () => {
  it("covers the whole distance with every speed profile, at the right pace", () => {
    for (const profile of ["uniform", "speed-up", "slow-down", "speed-up-slow-down"] as const) {
      expect(profileDistance(profile, 0)).toBe(0);
      expect(profileDistance(profile, 1)).toBe(1);
    }
    // Speeding up from rest covers a quarter of the distance in half the time; slowing down covers three quarters.
    expect(profileDistance("speed-up", 0.5)).toBe(0.25);
    expect(profileDistance("slow-down", 0.5)).toBe(0.75);
  });

  it("leaves strobe marks at equal time intervals that bunch where the body is slow", () => {
    const s = bodyStateAt({ kind: "move", item: "t", body: "car", from: 0, to: 100, profile: "speed-up", strobe: 5 }, 1);
    expect(s.x).toBe(100);
    expect(s.ghosts).toEqual([0, 6.25, 25, 56.25, 100]);
    const half = bodyStateAt({ kind: "move", item: "t", body: "car", from: 0, to: 100, strobe: 5 }, 0.5);
    expect(half.ghosts).toEqual([0, 25, 50]);
    expect(half.velocity).toBe(1);
  });

  it("plays exact kinematics: a ball thrown up at 20 m/s returns to its start after 4 s", () => {
    const ball = { kind: "kinematics" as const, item: "t", body: "ball" as const, x0: 0, u: 20, a: -10, duration: 4, strobeEvery: 1 };
    expect(bodyStateAt(ball, 0.5).x).toBe(20); // top of the flight at t = 2 s
    expect(bodyStateAt(ball, 0.5).velocity).toBe(0);
    expect(bodyStateAt(ball, 1).x).toBe(0);
    expect(bodyStateAt(ball, 1).velocity).toBe(-1); // coming down at the top speed
    expect(bodyStateAt(ball, 1).ghosts).toEqual([0, 15, 20, 15, 0]);
    expect(animationDurationMs(ball)).toBe(4000);
  });

  it("times an animation from its delay and holds it at the end", () => {
    const anim = { kind: "move" as const, item: "t", body: "car" as const, from: 0, to: 10, delayMs: 500, durationMs: 1000 };
    expect(animationProgress(anim, 0)).toBe(0);
    expect(animationProgress(anim, 1000)).toBe(0.5);
    expect(animationProgress(anim, 5000)).toBe(1);
  });

  it("reads values and slopes off a sampled graph", () => {
    const parabola: [number, number][] = Array.from({ length: 41 }, (_, i) => [i / 10, (i / 10) ** 2]);
    expect(seriesValueAt(parabola, 1.5)).toBeCloseTo(2.25, 2);
    expect(seriesSlopeAt(parabola, 2)).toBeCloseTo(4, 1);
    expect(seriesValueAt(parabola, 5)).toBeNull();
    const slice = seriesSlice(parabola, 1, 2);
    expect(slice[0]).toEqual([1, 1]);
    expect(slice.at(-1)![0]).toBe(2);
    expect(formatReadout(-0.04)).toBe("0");
    expect(formatReadout(3.96)).toBe("4");
  });
});
