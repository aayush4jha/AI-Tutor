import type { PlotSpec } from "@/lib/content/schemas";
import { samplePlotSeries } from "@/lib/plot/sample";

/**
 * Server-rendered SVG plot for lesson graphs (x–t, v–t, a–t…). Piecewise-linear points or a mathjs expression
 * in x. Thin 2px lines, hairline grid, labelled axes, and a data table for screen readers.
 */
const W = 560;
const H = 300;
const PAD = { top: 20, right: 20, bottom: 44, left: 56 };
const SERIES = ["var(--accent)", "var(--chemistry)", "var(--mathematics)"];

export function niceTicks(min: number, max: number, count = 5) {
  const span = max - min;
  const step0 = span / count;
  const mag = 10 ** Math.floor(Math.log10(step0));
  const step = [1, 2, 2.5, 5, 10].map((m) => m * mag).find((s) => s >= step0) ?? step0;
  const ticks: number[] = [];
  for (let v = Math.ceil(min / step) * step; v <= max + 1e-9; v += step) ticks.push(Number(v.toFixed(10)));
  return ticks;
}

export function Plot({ spec }: { spec: PlotSpec }) {
  const [x0, x1] = spec.xDomain;
  const [y0, y1] = spec.yDomain;
  const sx = (x: number) => PAD.left + ((x - x0) / (x1 - x0)) * (W - PAD.left - PAD.right);
  const sy = (y: number) => H - PAD.bottom - ((y - y0) / (y1 - y0)) * (H - PAD.top - PAD.bottom);
  const clampY = (y: number) => Math.min(Math.max(y, y0), y1);
  const xTicks = niceTicks(x0, x1);
  const yTicks = niceTicks(y0, y1);
  const series = spec.series.map((s, i) => ({ ...s, color: SERIES[i % SERIES.length]!, pts: samplePlotSeries(s, spec.xDomain) }));
  const tablePoints = series.flatMap((s) => (s.points ?? []).map((p) => ({ label: s.label ?? spec.yLabel, x: p[0], y: p[1] })));

  return (
    <figure className="my-5 rounded-[12px] border border-border bg-surface p-3 sm:p-4">
      {spec.title && <figcaption className="mb-2 text-[13px] font-medium text-fg-muted">{spec.title}</figcaption>}
      <svg viewBox={`0 0 ${W} ${H}`} className="h-auto w-full" role="img" aria-label={`${spec.title ?? "Graph"}: ${spec.yLabel} against ${spec.xLabel}`}>
        {yTicks.map((t) => (
          <g key={`y${t}`}>
            <line x1={PAD.left} x2={W - PAD.right} y1={sy(t)} y2={sy(t)} stroke="var(--grid)" strokeWidth={1} />
            <text x={PAD.left - 8} y={sy(t)} textAnchor="end" dominantBaseline="middle" fontSize={11} fill="var(--fg-subtle)" style={{ fontVariantNumeric: "tabular-nums" }}>
              {t}
            </text>
          </g>
        ))}
        {xTicks.map((t) => (
          <text key={`x${t}`} x={sx(t)} y={H - PAD.bottom + 18} textAnchor="middle" fontSize={11} fill="var(--fg-subtle)" style={{ fontVariantNumeric: "tabular-nums" }}>
            {t}
          </text>
        ))}
        {/* Axes through zero when zero is in range, else along the edges. */}
        <line x1={PAD.left} x2={W - PAD.right} y1={sy(y0 <= 0 && y1 >= 0 ? 0 : y0)} y2={sy(y0 <= 0 && y1 >= 0 ? 0 : y0)} stroke="var(--fg-subtle)" strokeWidth={1} />
        <line x1={sx(x0 <= 0 && x1 >= 0 ? 0 : x0)} x2={sx(x0 <= 0 && x1 >= 0 ? 0 : x0)} y1={PAD.top} y2={H - PAD.bottom} stroke="var(--fg-subtle)" strokeWidth={1} />
        <text x={(PAD.left + W - PAD.right) / 2} y={H - 6} textAnchor="middle" fontSize={12} fill="var(--fg-muted)">
          {spec.xLabel}
        </text>
        <text transform={`translate(14 ${(PAD.top + H - PAD.bottom) / 2}) rotate(-90)`} textAnchor="middle" fontSize={12} fill="var(--fg-muted)">
          {spec.yLabel}
        </text>
        {series.map((s, i) => (
          <polyline
            key={i}
            points={s.pts.map(([x, y]) => `${sx(x).toFixed(1)},${sy(clampY(y)).toFixed(1)}`).join(" ")}
            fill="none"
            stroke={s.color}
            strokeWidth={2}
            strokeLinejoin="round"
            strokeLinecap="round"
            strokeDasharray={s.dashed ? "6 5" : undefined}
          />
        ))}
        {spec.annotations?.map((a, i) => (
          <g key={i}>
            <circle cx={sx(a.x)} cy={sy(clampY(a.y))} r={4.5} fill="var(--accent)" stroke="var(--surface)" strokeWidth={2} />
            <text
              x={sx(a.x) + (sx(a.x) > W * 0.7 ? -8 : 8)}
              y={sy(clampY(a.y)) - 9}
              textAnchor={sx(a.x) > W * 0.7 ? "end" : "start"}
              fontSize={11.5}
              fill="var(--fg)"
              paintOrder="stroke"
              stroke="var(--surface)"
              strokeWidth={4}
            >
              {a.text}
            </text>
          </g>
        ))}
      </svg>
      {series.length > 1 && (
        <ul className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-[12px] text-fg-muted">
          {series.map((s, i) => (
            <li key={i} className="flex items-center gap-1.5">
              <span aria-hidden className="h-0.5 w-4 rounded" style={{ background: s.color }} />
              {s.label ?? `Series ${i + 1}`}
            </li>
          ))}
        </ul>
      )}
      {tablePoints.length > 0 && (
        <table className="sr-only">
          <caption>{spec.title ?? "Graph data"}</caption>
          <thead>
            <tr>
              <th>Series</th>
              <th>{spec.xLabel}</th>
              <th>{spec.yLabel}</th>
            </tr>
          </thead>
          <tbody>
            {tablePoints.map((p, i) => (
              <tr key={i}>
                <td>{p.label}</td>
                <td>{p.x}</td>
                <td>{p.y}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </figure>
  );
}
