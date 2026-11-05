import { Gauge, Timer } from "lucide-react";
import Link from "next/link";
import { MasteryBadge } from "@/components/content/mastery-badge";
import { ExamTags, SubjectTag } from "@/components/ui/badge";
import { Breadcrumbs } from "@/components/ui/page-header";
import type { getTopicContext } from "@/server/curriculum/topic-context";

type Ctx = Awaited<ReturnType<typeof getTopicContext>>;

const DIFFICULTY = ["", "Foundational", "Standard", "Moderate", "Challenging", "Advanced"];

export function TopicHeader({ ctx }: { ctx: Ctx }) {
  return (
    <header id="top" className="mb-6">
      <Breadcrumbs
        items={[
          { label: "Syllabus", href: "/learn" },
          { label: ctx.subject.name, href: `/learn/${ctx.subject.slug}` },
          { label: ctx.chapter.name, href: `/learn/${ctx.subject.slug}/${ctx.chapter.slug}` },
          { label: ctx.topic.name },
        ]}
      />
      <div className="mb-3 flex flex-wrap items-center gap-2">
        <SubjectTag slug={ctx.subject.slug} name={ctx.chapter.name} />
        <ExamTags exams={ctx.exams} />
        <MasteryBadge level={ctx.self.mastery?.level} />
      </div>
      <h1 className="font-serif text-[30px] leading-tight font-semibold tracking-tight sm:text-[34px]">{ctx.topic.name}</h1>
      <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-fg-muted">
        <span className="inline-flex items-center gap-1.5">
          <Timer aria-hidden className="size-4 text-fg-subtle" />
          About {ctx.topic.estimatedMinutes} minutes
        </span>
        <span className="inline-flex items-center gap-1.5">
          <Gauge aria-hidden className="size-4 text-fg-subtle" />
          {DIFFICULTY[ctx.topic.difficulty]}
        </span>
        {ctx.prerequisites.length > 0 && (
          <span>
            Builds on{" "}
            {ctx.prerequisites.map((p, i) => (
              <span key={p.id}>
                {i > 0 && ", "}
                <Link href={p.href} className="text-accent hover:underline">
                  {p.name}
                </Link>
              </span>
            ))}
          </span>
        )}
      </div>
    </header>
  );
}
