import { ChevronRight, CircleCheck } from "lucide-react";
import Link from "next/link";
import { Badge, ExamTags, SubjectTag } from "@/components/ui/badge";
import { Meter } from "@/components/ui/meter";
import { cn } from "@/lib/cn";
import type { Catalog, CatalogChapter } from "@/server/curriculum/queries";

const AVAILABILITY = {
  available: { label: "Open", tone: "success" as const },
  in_development: { label: "In preparation", tone: "warning" as const },
  planned: { label: "Planned", tone: "neutral" as const },
};

const DIVISION_LABEL: Record<string, string> = { physical: "Physical chemistry", inorganic: "Inorganic chemistry", organic: "Organic chemistry" };

export function ExamFilter({ current, basePath }: { current: string; basePath: string }) {
  const options = [
    { value: "all", label: "All topics" },
    { value: "jee_main", label: "JEE Main" },
    { value: "jee_advanced", label: "JEE Advanced" },
  ];
  return (
    <nav aria-label="Filter by exam" className="inline-flex rounded-[12px] border border-border bg-surface-2 p-1">
      {options.map((o) => (
        <Link
          key={o.value}
          href={o.value === "all" ? basePath : `${basePath}?exam=${o.value}`}
          aria-current={current === o.value ? "page" : undefined}
          className={cn(
            "rounded-[9px] px-3 py-1.5 text-[13px] font-medium text-fg-muted transition-colors hover:text-fg",
            current === o.value && "bg-surface text-fg shadow-card",
          )}
        >
          {o.label}
        </Link>
      ))}
    </nav>
  );
}

function ChapterRow({ chapter }: { chapter: CatalogChapter }) {
  const a = AVAILABILITY[chapter.availability];
  const open = chapter.availability === "available";
  return (
    <li>
      <Link
        href={chapter.href}
        className={cn(
          "group flex items-center gap-4 rounded-[12px] px-3 py-3 transition-colors hover:bg-surface-2",
          !open && "text-fg-muted",
        )}
      >
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
            <span className={cn("font-medium", open ? "text-fg" : "text-fg-muted")}>{chapter.name}</span>
            {open && chapter.completedTopics === chapter.topicCount && chapter.topicCount > 0 && (
              <CircleCheck aria-label="All lessons completed" className="size-4 text-success" />
            )}
          </div>
          <div className="mt-1 flex flex-wrap items-center gap-2 text-xs text-fg-subtle">
            <span>Class {chapter.classLevel}</span>
            <span aria-hidden>·</span>
            <span>{chapter.topicCount} topics</span>
            <ExamTags exams={chapter.exams} />
          </div>
          {open && chapter.topicCount > 0 && (
            <div className="mt-2 flex max-w-xs items-center gap-2">
              <Meter size="sm" value={chapter.completedTopics} max={chapter.topicCount} label={`${chapter.name}: lessons completed`} />
              <span className="shrink-0 text-xs text-fg-muted" style={{ fontVariantNumeric: "tabular-nums" }}>
                {chapter.completedTopics}/{chapter.topicCount}
              </span>
            </div>
          )}
        </div>
        <Badge tone={a.tone}>{a.label}</Badge>
        <ChevronRight aria-hidden className="size-4 shrink-0 text-fg-subtle group-hover:text-fg" />
      </Link>
    </li>
  );
}

export function SubjectSyllabus({ subject, exam }: { subject: Catalog["subjects"][number]; exam: string }) {
  const units = subject.units
    .map((u) => ({ ...u, chapters: u.chapters.filter((c) => exam === "all" || c.exams.includes(exam as "jee_main")) }))
    .filter((u) => u.chapters.length > 0);
  return (
    <section id={subject.slug} aria-labelledby={`${subject.slug}-heading`} className="scroll-mt-6">
      <div className="mb-4 flex items-baseline justify-between gap-3">
        <h2 id={`${subject.slug}-heading`} className="flex items-center gap-2.5 font-serif text-2xl font-semibold tracking-tight">
          <SubjectTag slug={subject.slug} name="" className="[&>span]:size-2.5" />
          {subject.name}
        </h2>
        <span className="text-sm text-fg-subtle">{units.reduce((n, u) => n + u.chapters.length, 0)} chapters</span>
      </div>
      <div className="space-y-4">
        {units.map((unit, i) => {
          const showDivision = unit.division && unit.division !== units[i - 1]?.division;
          return (
            <div key={unit.id}>
              {showDivision && <p className="mt-6 mb-2 text-xs font-semibold tracking-wide text-fg-subtle uppercase">{DIVISION_LABEL[unit.division!] ?? unit.division}</p>}
              <div className="rounded-[var(--radius-card)] border border-border bg-surface shadow-card">
                <h3 className="border-b border-border px-5 py-3 text-[13px] font-semibold text-fg-muted">{unit.name}</h3>
                <ul className="p-2">
                  {unit.chapters.map((c) => (
                    <ChapterRow key={c.id} chapter={c} />
                  ))}
                </ul>
              </div>
            </div>
          );
        })}
        {units.length === 0 && <p className="text-sm text-fg-muted">No chapters match this filter.</p>}
      </div>
    </section>
  );
}
