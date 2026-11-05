"use client";

import { ArrowRight, CheckCircle2, ListChecks } from "lucide-react";
import Link from "next/link";
import { type ReactNode, useEffect, useRef, useState, useTransition } from "react";
import { completeLessonAction, recordSectionAction } from "@/app/(app)/learn/actions";
import { Button, ButtonLink } from "@/components/ui/button";
import { Meter } from "@/components/ui/meter";
import { cn } from "@/lib/cn";

type Props = {
  itemId: string;
  path: string;
  sections: { id: string; title: string }[];
  initialFurthest: number | null;
  initiallyCompleted: boolean;
  practiceHref: string | null;
  practiceCount: number;
  next: { name: string; href: string } | null;
  children: ReactNode;
};

/** Tracks how far the student has read (forward-only), shows a table of contents, and records completion. */
export function LessonTracker({ itemId, path, sections, initialFurthest, initiallyCompleted, practiceHref, practiceCount, next, children }: Props) {
  const total = sections.length;
  const [furthest, setFurthest] = useState(initialFurthest ?? -1);
  const [current, setCurrent] = useState(0);
  const [completed, setCompleted] = useState(initiallyCompleted);
  const [error, setError] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();
  const saved = useRef(initialFurthest ?? -1);

  useEffect(() => {
    const elements = document.querySelectorAll<HTMLElement>("[data-lesson-section]");
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const index = Number((entry.target as HTMLElement).dataset.lessonSection);
          setCurrent(index);
          setFurthest((f) => Math.max(f, index));
        }
      },
      { rootMargin: "-20% 0px -55% 0px" },
    );
    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (furthest <= saved.current) return;
    const timer = setTimeout(() => {
      saved.current = furthest;
      void recordSectionAction(itemId, furthest, total);
    }, 700);
    return () => clearTimeout(timer);
  }, [furthest, itemId, total]);

  const jumpTo = (index: number) => document.querySelector(`[data-lesson-section="${index}"]`)?.scrollIntoView({ behavior: "smooth", block: "start" });

  const complete = () =>
    startTransition(async () => {
      const result = await completeLessonAction(itemId, total, path);
      if (result.ok) {
        setCompleted(true);
        setError(null);
      } else setError(result.error);
    });

  const reached = Math.max(furthest + 1, 0);
  return (
    <div className="grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,1fr)_220px]">
      <div className="min-w-0">
        {!initiallyCompleted && (initialFurthest ?? 0) > 0 && (
          <div className="no-print mb-6 flex flex-wrap items-center justify-between gap-3 rounded-[12px] border border-border bg-surface px-4 py-3 text-sm">
            <span className="text-fg-muted">
              You reached section {(initialFurthest ?? 0) + 1} of {total} last time.
            </span>
            <Button size="sm" variant="secondary" onClick={() => jumpTo(initialFurthest ?? 0)}>
              Jump back in
            </Button>
          </div>
        )}
        {children}
        <section aria-labelledby="lesson-complete" className="no-print mt-12 rounded-[16px] border border-border bg-surface p-6 shadow-card">
          {completed ? (
            <>
              <p id="lesson-complete" className="flex items-center gap-2 font-semibold text-success">
                <CheckCircle2 aria-hidden className="size-5" />
                Lesson complete
              </p>
              <p className="mt-2 text-sm text-fg-muted">
                Reading a lesson is a start — practice is how you (and we) find out what stuck.
                {practiceCount > 0 && ` There are ${practiceCount} practice questions on this topic.`}
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                {practiceHref && (
                  <ButtonLink href={practiceHref}>
                    Practise this topic
                    <ArrowRight aria-hidden className="size-4" />
                  </ButtonLink>
                )}
                {next && (
                  <ButtonLink href={next.href} variant="secondary">
                    Next: {next.name}
                  </ButtonLink>
                )}
              </div>
            </>
          ) : (
            <>
              <h2 id="lesson-complete" className="font-semibold">
                Finished reading?
              </h2>
              <p className="mt-1 text-sm text-fg-muted">Mark the lesson complete when you&apos;ve worked through the examples and checks.</p>
              {error && <p className="mt-2 text-sm text-danger">{error}</p>}
              <Button className="mt-4" onClick={complete} disabled={pending}>
                <ListChecks aria-hidden className="size-4" />
                {pending ? "Saving…" : "Mark lesson complete"}
              </Button>
            </>
          )}
        </section>
      </div>
      <nav aria-label="Lesson sections" className="no-print hidden lg:block">
        <div className="sticky top-8">
          <p className="mb-2 text-xs font-semibold tracking-wide text-fg-subtle uppercase">In this lesson</p>
          <Meter size="sm" value={completed ? total : reached} max={total} label="Sections reached" className="mb-3" />
          <ol className="space-y-0.5 border-l border-border">
            {sections.map((s, i) => (
              <li key={s.id}>
                <button
                  type="button"
                  onClick={() => jumpTo(i)}
                  className={cn(
                    "-ml-px block w-full border-l-2 py-1.5 pr-2 pl-3 text-left text-[13px] leading-snug transition-colors",
                    i === current ? "border-accent font-medium text-fg" : "border-transparent text-fg-muted hover:text-fg",
                  )}
                >
                  {s.title}
                </button>
              </li>
            ))}
          </ol>
          <Link href="#top" className="mt-4 block text-xs text-fg-subtle hover:text-fg">
            Back to top
          </Link>
        </div>
      </nav>
    </div>
  );
}
