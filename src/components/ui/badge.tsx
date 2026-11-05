import type { ComponentProps } from "react";
import { cn } from "@/lib/cn";

export type BadgeTone = "neutral" | "accent" | "success" | "warning" | "danger" | "outline";

const tones: Record<BadgeTone, string> = {
  neutral: "bg-surface-2 text-fg-muted",
  accent: "bg-accent-soft text-accent",
  success: "bg-success-soft text-success",
  warning: "bg-warning-soft text-warning",
  danger: "bg-danger-soft text-danger",
  outline: "border border-border-strong text-fg-muted",
};

export function Badge({ tone = "neutral", className, ...props }: ComponentProps<"span"> & { tone?: BadgeTone }) {
  return (
    <span
      className={cn("inline-flex h-6 items-center gap-1 whitespace-nowrap rounded-full px-2.5 text-xs font-medium", tones[tone], className)}
      {...props}
    />
  );
}

const SUBJECT_DOT: Record<string, string> = {
  physics: "bg-physics",
  chemistry: "bg-chemistry",
  mathematics: "bg-mathematics",
};

/** Subject identity: a coloured dot beside a text label (colour never carries meaning alone). */
export function SubjectTag({ slug, name, className }: { slug: string; name: string; className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-1.5 text-xs font-medium text-fg-muted", className)}>
      <span aria-hidden className={cn("size-2 rounded-full", SUBJECT_DOT[slug] ?? "bg-fg-subtle")} />
      {name}
    </span>
  );
}

export function ExamTags({ exams }: { exams: string[] }) {
  return (
    <span className="inline-flex gap-1">
      {exams.includes("jee_main") && <Badge tone="outline">Main</Badge>}
      {exams.includes("jee_advanced") && <Badge tone="outline">Advanced</Badge>}
    </span>
  );
}
