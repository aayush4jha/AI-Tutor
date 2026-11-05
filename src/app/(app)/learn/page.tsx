import type { Metadata } from "next";
import { ExamFilter, SubjectSyllabus } from "@/components/learn/syllabus-browser";
import { SubjectTag } from "@/components/ui/badge";
import { Card, CardBody } from "@/components/ui/card";
import { Meter } from "@/components/ui/meter";
import { PageHeader } from "@/components/ui/page-header";
import { pct } from "@/lib/format";
import { requireStudent } from "@/server/auth/current-user";
import { getCatalog } from "@/server/curriculum/queries";

export const metadata: Metadata = { title: "Syllabus" };

export default async function LearnPage({ searchParams }: { searchParams: Promise<{ exam?: string }> }) {
  const user = await requireStudent("/learn");
  const { exam: rawExam } = await searchParams;
  const exam = rawExam === "jee_main" || rawExam === "jee_advanced" ? rawExam : "all";
  const catalog = await getCatalog(user.id);
  return (
    <div className="mx-auto max-w-5xl">
      <PageHeader
        title="Syllabus"
        description={`The complete JEE syllabus, mapped to the official JEE Main ${catalog.completion.jee_main.year ?? ""} and JEE Advanced ${catalog.completion.jee_advanced.year ?? ""} documents. ${catalog.availableChapters} of ${catalog.totalChapters} chapters are open; the rest are being prepared and reviewed.`}
      />
      <div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
        {(["jee_main", "jee_advanced"] as const).map((e) => {
          const c = catalog.completion[e];
          return (
            <Card key={e}>
              <CardBody>
                <div className="mb-2 flex items-baseline justify-between">
                  <span className="text-sm font-medium">
                    {e === "jee_main" ? "JEE Main" : "JEE Advanced"} {c.year} — your coverage
                  </span>
                  <span className="text-sm text-fg-muted" style={{ fontVariantNumeric: "tabular-nums" }}>
                    {c.completed}/{c.total} topics · {pct(c.total ? c.completed / c.total : 0, 1)}
                  </span>
                </div>
                <Meter value={c.completed} max={c.total} label={`${e} coverage`} />
              </CardBody>
            </Card>
          );
        })}
      </div>
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <ExamFilter current={exam} basePath="/learn" />
        <nav aria-label="Subjects" className="flex gap-4">
          {catalog.subjects.map((s) => (
            <a key={s.slug} href={`#${s.slug}`} className="hover:opacity-80">
              <SubjectTag slug={s.slug} name={s.name} className="text-sm" />
            </a>
          ))}
        </nav>
      </div>
      <div className="space-y-14">
        {catalog.subjects.map((s) => (
          <SubjectSyllabus key={s.slug} subject={s} exam={exam} />
        ))}
      </div>
    </div>
  );
}
