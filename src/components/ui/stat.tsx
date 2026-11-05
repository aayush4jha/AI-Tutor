import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

/** Stat tile: sentence-case label, proportional-figure value, optional context line. */
export function Stat({ label, value, hint, className }: { label: string; value: ReactNode; hint?: ReactNode; className?: string }) {
  return (
    <div className={cn("min-w-0", className)}>
      <div className="text-[13px] text-fg-muted">{label}</div>
      <div className="mt-1 text-2xl font-semibold tracking-tight text-fg">{value}</div>
      {hint && <div className="mt-0.5 text-[13px] text-fg-subtle">{hint}</div>}
    </div>
  );
}
