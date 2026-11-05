import { Clock, ListOrdered, Trophy } from "lucide-react";
import type { Metadata } from "next";
import { describeMarking } from "@/components/assessment/marking";
import { SubmitButton } from "@/components/client/submit-button";
import { Markdown } from "@/components/content/markdown";
import { ButtonLink } from "@/components/ui/button";
import { Callout } from "@/components/ui/callout";
import { Card, CardBody, CardHeader, CardTitle } from "@/components/ui/card";
import { Breadcrumbs, PageHeader } from "@/components/ui/page-header";
import { Stat } from "@/components/ui/stat";
import { getTestOverview } from "@/server/assessment/tests";
import { requireStudent } from "@/server/auth/current-user";
import { assertUuid, orNotFound } from "@/server/platform/page";
import { startTestAction } from "../actions";

export const metadata: Metadata = { title: "Test instructions" };

export default async function TestOverviewPage({ params, searchParams }: { params: Promise<{ testId: string }>; searchParams: Promise<{ error?: string }> }) {
  const user = await requireStudent("/tests");
  const [{ testId }, { error }] = await Promise.all([params, searchParams]);
  assertUuid(testId);
  const o = await orNotFound(getTestOverview(user.id, testId));
  const running = o.attempts.find((a) => a.status === "in_progress");
  const done = o.attempts.filter((a) => a.status !== "in_progress");

  return (
    <div className="mx-auto max-w-3xl">
      <Breadcrumbs items={[{ label: "Tests", href: "/tests" }, { label: o.test.title }]} />
      <PageHeader title={o.test.title} description={o.test.description ?? undefined} />
      {error && <Callout tone="danger" title={error} className="mb-6" />}
      <Card className="mb-6">
        <CardBody className="grid grid-cols-3 gap-4">
          <Stat label="Duration" value={<span className="inline-flex items-center gap-2"><Clock aria-hidden className="size-5 text-fg-subtle" />{o.test.durationMinutes} min</span>} />
          <Stat label="Questions" value={<span className="inline-flex items-center gap-2"><ListOrdered aria-hidden className="size-5 text-fg-subtle" />{o.questionCount}</span>} />
          <Stat label="Maximum marks" value={<span className="inline-flex items-center gap-2"><Trophy aria-hidden className="size-5 text-fg-subtle" />{o.maxScore}</span>} />
        </CardBody>
      </Card>

      <Card className="mb-6">
        <CardHeader>
          <CardTitle>Sections</CardTitle>
        </CardHeader>
        <CardBody>
          <ul className="divide-y divide-border">
            {o.sections.map((s) => (
              <li key={s.id} className="py-3">
                <div className="flex items-baseline justify-between gap-3">
                  <span className="font-medium">{s.title}</span>
                  <span className="shrink-0 text-sm text-fg-muted">
                    {s.questionCount} questions · {s.maxMarks} marks
                  </span>
                </div>
                <p className="mt-0.5 text-[13px] text-fg-muted">{describeMarking(s.marking)}</p>
              </li>
            ))}
          </ul>
        </CardBody>
      </Card>

      <Card className="mb-8">
        <CardHeader>
          <CardTitle>Instructions</CardTitle>
        </CardHeader>
        <CardBody>
          <Markdown compact>{o.test.instructions}</Markdown>
        </CardBody>
      </Card>

      <div className="flex flex-wrap items-center gap-3">
        {running ? (
          <ButtonLink href={`/exam/${running.id}`} size="lg" variant="accent">
            Resume your test
          </ButtonLink>
        ) : o.attemptsRemaining === 0 ? (
          <Callout tone="info" title="You've used all attempts for this test." />
        ) : (
          <form action={startTestAction.bind(null, o.test.id)}>
            <SubmitButton size="lg" pendingLabel="Starting…">
              {done.length ? `Start attempt ${done.length + 1}` : "Start the test"}
            </SubmitButton>
          </form>
        )}
        {!running && <p className="text-sm text-fg-muted">The {o.test.durationMinutes}-minute timer starts as soon as you begin and keeps running if you close the page.</p>}
      </div>
    </div>
  );
}
