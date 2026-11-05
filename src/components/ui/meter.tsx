import { cn } from "@/lib/cn";

/**
 * A single ratio against a limit. The unfilled track is a lighter step of the same hue so the state reads
 * across the whole bar. Always paired with a visible text value by the caller.
 */
export function Meter({
  value,
  max = 1,
  label,
  tone = "accent",
  size = "md",
  className,
}: {
  value: number;
  max?: number;
  label: string;
  tone?: "accent" | "success" | "warning" | "danger";
  size?: "sm" | "md";
  className?: string;
}) {
  const ratio = max > 0 ? Math.min(1, Math.max(0, value / max)) : 0;
  const fill = { accent: "bg-accent", success: "bg-success", warning: "bg-warning", danger: "bg-danger" }[tone];
  const track = { accent: "bg-accent-track", success: "bg-success-soft", warning: "bg-warning-soft", danger: "bg-danger-soft" }[tone];
  return (
    <div
      role="meter"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={max}
      aria-valuenow={value}
      className={cn("w-full overflow-hidden rounded-full", track, size === "sm" ? "h-1.5" : "h-2", className)}
    >
      <div className={cn("h-full rounded-full transition-[width] duration-500", fill)} style={{ width: `${ratio * 100}%` }} />
    </div>
  );
}

/** Estimate with its 80% credible interval on a 0–100% track. */
export function IntervalBar({ estimate, low, high, label }: { estimate: number; low: number; high: number; label: string }) {
  return (
    <div className="relative h-2 w-full rounded-full bg-surface-3" role="img" aria-label={label}>
      <div
        className="absolute inset-y-0 rounded-full bg-accent-track"
        style={{ left: `${low * 100}%`, width: `${Math.max(1, (high - low) * 100)}%` }}
      />
      <div
        className="absolute top-1/2 size-3 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-surface bg-accent"
        style={{ left: `${estimate * 100}%` }}
      />
    </div>
  );
}
