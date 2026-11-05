import Link from "next/link";
import { cn } from "@/lib/cn";

export function TopicTabs({
  base,
  current,
  practiceCount,
  hasNotes,
  lectureMinutes,
}: {
  base: string;
  current: "lecture" | "lesson" | "notes" | "practice";
  practiceCount: number;
  hasNotes: boolean;
  /** Set when the topic has a published lecture. */
  lectureMinutes?: number | null;
}) {
  const tabs = [
    { key: "lecture", label: `Lecture${lectureMinutes ? ` · ${lectureMinutes} min` : ""}`, href: `${base}/lecture`, show: !!lectureMinutes },
    { key: "lesson", label: "Lesson", href: base, show: true },
    { key: "notes", label: "Notes", href: `${base}/notes`, show: hasNotes },
    { key: "practice", label: `Practice${practiceCount ? ` · ${practiceCount}` : ""}`, href: `${base}/practice`, show: practiceCount > 0 },
  ];
  return (
    // Scrolls sideways on narrow screens rather than wrapping labels; the underline is an inset shadow so
    // the scroll container doesn't clip the active tab's border.
    <nav aria-label="Topic sections" className="no-print mb-8 flex gap-1 overflow-x-auto shadow-[inset_0_-1px_0_var(--border)] [scrollbar-width:none]">
      {tabs
        .filter((t) => t.show)
        .map((t) => (
          <Link
            key={t.key}
            href={t.href}
            aria-current={current === t.key ? "page" : undefined}
            className={cn(
              "shrink-0 border-b-2 px-3 pb-2.5 text-sm font-medium whitespace-nowrap transition-colors",
              current === t.key ? "border-accent text-fg" : "border-transparent text-fg-muted hover:text-fg",
            )}
          >
            {t.label}
          </Link>
        ))}
    </nav>
  );
}
