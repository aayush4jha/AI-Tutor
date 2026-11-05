import type { Metadata } from "next";
import Link from "next/link";
import { MasteryBadge } from "@/components/content/mastery-badge";
import { Card, CardBody, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { IntervalBar } from "@/components/ui/meter";
import { PageHeader } from "@/components/ui/page-header";
import { pct } from "@/lib/format";
import { requireStudent } from "@/server/auth/current-user";
import { getStudyTopicsSnapshot } from "@/server/learning/dashboard";
import { MASTERY_RULES } from "@/server/learning/mastery";

export const metadata: Metadata = { title: "My progress" };

export default async function ProgressPage() {
  const user = await requireStudent("/progress");
  const chapters = await getStudyTopicsSnapshot(user.id);
  const r = MASTERY_RULES;
  return (
    <div className="mx-auto max-w-5xl">
      <PageHeader
        title="My progress"
        description="Mastery is estimated only from questions you've answered — in practice and in timed tests — and always shown with how sure we can be."
      />
      {chapters.map(({ chapter, topics }) => (
        <Card key={chapter.id} className="mb-6">
          <CardHeader>
            <div>
              <CardTitle>{chapter.name}</CardTitle>
              <CardDescription>
                {topics.filter((t) => t.lesson?.completed).length} of {topics.length} lessons completed ·{" "}
                {topics.reduce((n, t) => n + (t.mastery?.evidenceCount ?? 0), 0)} graded answers so far
              </CardDescription>
            </div>
          </CardHeader>
          <CardBody className="overflow-x-auto">
            <table className="w-full min-w-[640px] text-sm">
              <thead>
                <tr className="text-left text-[13px] text-fg-subtle">
                  <th className="py-2 font-medium">Topic</th>
                  <th className="py-2 font-medium">Lesson</th>
                  <th className="py-2 font-medium">Mastery</th>
                  <th className="w-48 py-2 font-medium">Estimate (80% range)</th>
                  <th className="py-2 text-right font-medium">Answers</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {topics.map((t) => {
                  const m = t.mastery;
                  return (
                    <tr key={t.id}>
                      <td className="py-3 pr-3">
                        <Link href={t.href} className="font-medium hover:text-accent">
                          {t.name}
                        </Link>
                      </td>
                      <td className="py-3 pr-3 text-[13px] text-fg-muted">
                        {t.lesson?.completed ? "Completed" : t.lesson ? `Section ${t.lesson.furthestSection + 1}/${t.lesson.sectionsTotal}` : "Not started"}
                      </td>
                      <td className="py-3 pr-3">
                        <MasteryBadge level={m?.level} />
                      </td>
                      <td className="py-3 pr-4">
                        {m && m.evidenceCount > 0 ? (
                          <div>
                            <IntervalBar estimate={m.estimate} low={m.intervalLow} high={m.intervalHigh} label={`Estimated ${pct(m.estimate)}`} />
                            <p className="mt-1 text-xs text-fg-muted tabular-nums">
                              {pct(m.estimate)} ({pct(m.intervalLow)}–{pct(m.intervalHigh)})
                            </p>
                          </div>
                        ) : (
                          <Link href={`${t.href}/practice`} className="text-[13px] text-accent hover:underline">
                            Practise to estimate
                          </Link>
                        )}
                      </td>
                      <td className="py-3 text-right tabular-nums">{m?.evidenceCount ?? 0}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </CardBody>
        </Card>
      ))}

      <Card id="method" className="scroll-mt-8">
        <CardHeader>
          <div>
            <CardTitle>How mastery is calculated</CardTitle>
            <CardDescription>The same transparent rules for every student. No hidden AI score.</CardDescription>
          </div>
        </CardHeader>
        <CardBody className="space-y-5 text-sm leading-relaxed text-fg-muted">
          <ol className="list-decimal space-y-2 pl-5">
            <li>
              We look at your <strong className="text-fg">{r.window} most recent answers</strong> on the topic, from practice and timed tests. Reading lessons
              and time spent never count as evidence.
            </li>
            <li>
              Each answer earns credit: <strong className="text-fg">1</strong> if correct, <strong className="text-fg">0.75</strong> if correct after a hint,{" "}
              <strong className="text-fg">0.5</strong> if partially correct, <strong className="text-fg">0</strong> if wrong.
            </li>
            <li>
              Newer answers count more (each step back is worth ×{r.recencyDecay}), and answers in a timed test count ×{r.testWeight} because they&apos;re
              made under exam conditions.
            </li>
            <li>
              From these we compute a Bayesian estimate of how likely you are to solve a typical question on the topic, with an{" "}
              <strong className="text-fg">80% range</strong>. Few answers → a wide range. That range is the honest part: it tells you how sure we can be.
            </li>
          </ol>
          <div className="overflow-x-auto rounded-[12px] border border-border">
            <table className="w-full min-w-[520px] text-left">
              <thead className="bg-surface-2 text-[13px] text-fg">
                <tr>
                  <th className="px-4 py-2 font-medium">Level</th>
                  <th className="px-4 py-2 font-medium">Requires</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                <tr>
                  <td className="px-4 py-2.5"><MasteryBadge level="insufficient_evidence" /></td>
                  <td className="px-4 py-2.5">Fewer than {r.minEvidence} answers — too early to judge.</td>
                </tr>
                <tr>
                  <td className="px-4 py-2.5"><MasteryBadge level="needs_work" /></td>
                  <td className="px-4 py-2.5">Estimate below {pct(r.developingAt)}.</td>
                </tr>
                <tr>
                  <td className="px-4 py-2.5"><MasteryBadge level="developing" /></td>
                  <td className="px-4 py-2.5">Estimate at least {pct(r.developingAt)}, but not yet proficient.</td>
                </tr>
                <tr>
                  <td className="px-4 py-2.5"><MasteryBadge level="proficient" /></td>
                  <td className="px-4 py-2.5">
                    Estimate ≥ {pct(r.proficient.estimate)} from at least {r.proficient.minEvidence} answers, including a correct answer at difficulty{" "}
                    {r.proficient.hardDifficulty}+.
                  </td>
                </tr>
                <tr>
                  <td className="px-4 py-2.5"><MasteryBadge level="mastered" /></td>
                  <td className="px-4 py-2.5">
                    Estimate ≥ {pct(r.mastered.estimate)} with the whole range above {pct(r.mastered.intervalLow)}, from at least {r.mastered.minEvidence} answers,
                    {" "}{r.mastered.minHardCorrect}+ correct at difficulty {r.mastered.hardDifficulty}+, and a correct answer in a timed test.
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          <p>
            These rules are a starting point. As students take more tests we will check them against real results and adjust them openly — and they
            are not a prediction of your JEE rank.
          </p>
        </CardBody>
      </Card>
    </div>
  );
}
