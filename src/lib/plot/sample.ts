import { compile } from "mathjs";
import type { PlotSpec } from "@/lib/content/plot-schema";

/** Turns a series (points or a mathjs expression in x) into points. Server-side only (mathjs is heavy). */
export function samplePlotSeries(series: PlotSpec["series"][number], xDomain: [number, number], samples = 120): [number, number][] {
  if (series.points) return series.points;
  if (!series.expr) return [];
  const fn = compile(series.expr);
  const from = series.from ?? xDomain[0];
  const to = series.to ?? xDomain[1];
  const pts: [number, number][] = [];
  for (let i = 0; i <= samples; i++) {
    const x = from + ((to - from) * i) / samples;
    const y = fn.evaluate({ x });
    if (typeof y === "number" && Number.isFinite(y)) pts.push([x, y]);
  }
  return pts;
}
