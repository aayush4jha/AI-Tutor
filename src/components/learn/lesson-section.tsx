import { ChevronDown, Lightbulb, ListChecks, PenLine } from "lucide-react";
import { InlineMarkdown, Markdown } from "@/components/content/markdown";
import { Plot } from "@/components/content/plot";
import type { LessonSection } from "@/lib/content/schemas";
import { CheckQuestion } from "./check-question";

const KIND = {
  concept: { label: "Concept", icon: Lightbulb },
  example: { label: "Worked example", icon: PenLine },
  check: { label: "Check your understanding", icon: ListChecks },
  summary: { label: "Summary", icon: ListChecks },
};

/** Server-rendered lesson section. Maths and graphs arrive as HTML; only checks hydrate. */
export function LessonSectionView({ section, index, itemId }: { section: LessonSection; index: number; itemId: string }) {
  const meta = KIND[section.kind];
  return (
    <section data-lesson-section={index} aria-labelledby={`s-${section.id}`} className="scroll-mt-8 border-t border-border pt-8 first:border-t-0 first:pt-0">
      <p className="mb-2 flex items-center gap-1.5 text-xs font-semibold tracking-wide text-fg-subtle uppercase">
        <meta.icon aria-hidden className="size-3.5" />
        {meta.label}
      </p>
      <h2 id={`s-${section.id}`} className="mb-4 font-serif text-[22px] leading-snug font-semibold tracking-tight">
        {section.title}
      </h2>
      {(section.kind === "concept" || section.kind === "summary") && (
        <div className={section.kind === "summary" ? "rounded-[14px] bg-accent-soft px-5 py-4" : undefined}>
          <Markdown>{section.markdown}</Markdown>
        </div>
      )}
      {section.kind === "example" && (
        <div className="rounded-[14px] border border-border bg-surface p-5 shadow-card">
          <Markdown>{section.problem}</Markdown>
          <details className="group mt-4 border-t border-border pt-3">
            <summary className="flex cursor-pointer list-none items-center gap-1.5 text-sm font-medium text-accent select-none [&::-webkit-details-marker]:hidden">
              <ChevronDown aria-hidden className="size-4 transition-transform group-open:rotate-180" />
              <span className="group-open:hidden">Try it first — then show the solution</span>
              <span className="hidden group-open:inline">Hide solution</span>
            </summary>
            <Markdown className="mt-3">{section.solution}</Markdown>
          </details>
        </div>
      )}
      {"plot" in section && section.plot && <Plot spec={section.plot} />}
      {section.kind === "check" && (
        <div className="rounded-[14px] border border-accent/25 bg-surface p-5">
          <Markdown className="mb-4">{section.prompt}</Markdown>
          <CheckQuestion
            itemId={itemId}
            sectionId={section.id}
            correctOptionId={section.correctOptionId}
            options={section.options.map((o) => ({ id: o.id, content: <InlineMarkdown>{o.text}</InlineMarkdown> }))}
            explanation={<Markdown compact>{section.explanation}</Markdown>}
          />
        </div>
      )}
    </section>
  );
}
