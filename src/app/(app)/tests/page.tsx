import { ClipboardList } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { ButtonLink } from "@/components/ui/button";
import { Card, CardBody, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { EmptyState } from "@/components/ui/empty-state";
import { PageHeader } from "@/components/ui/page-header";
import { formatDateTime } from "@/lib/format";
import { listPublishedTests } from "@/server/assessment/tests";
import { requireStudent } from "@/server/auth/current-user";

export const metadata: Metadata = { title: "Tests" };

export default async function TestsPage() {
  const user = await requireStudent("/tests");
  const rows = await listPublishedTests(user.id);
  return (
    <div className="mx-auto max-w-4xl">
      <PageHeader
        title="Tests"
        description="Timed tests under real JEE marking. The clock runs on our server, your answers save as you go, and every test ends with a full analysis."
      />
      {rows.length === 0 ? (
        <EmptyState icon={ClipboardList} title="No tests are open yet" />
      ) : (
        <div className="space-y-5">
          {rows.map(({ test, chapterName, subjectName, questionCount, attempts }) => {
            const running = attempts.find((a) => a.status === "in_progress");
            const finished = attempts.filter((a) => a.status !== "in_progress");
            return (
              <Card key={test.id}>
                <CardHeader>
                  <div>
                    <div className="mb-1.5 flex flex-wrap gap-2">
                      <Badge tone="outline">Chapter test</Badge>
                      {subjectName && <Badge tone="neutral">{subjectName}</Badge>}
                    </div>
                    <CardTitle className="text-lg">{test.title}</CardTitle>
                    <CardDescription>
                      {questionCount} questions · {test.durationMinutes} minutes{chapterName ? ` · ${chapterName}` : ""}
                    </CardDescription>
                  </div>
                  <ButtonLink href={running ? `/exam/${running.id}` : `/tests/${test.id}`} variant={running ? "accent" : "primary"}>
                    {running ? "Resume" : finished.length ? "Reattempt" : "Start"}
                  </ButtonLink>
                </CardHeader>
                <CardBody>
                  {finished.length === 0 ? (
                    <p className="text-sm text-fg-muted">You haven&apos;t taken this test yet.</p>
                  ) : (
                    <table className="w-full text-sm" style={{ fontVariantNumeric: "tabular-nums" }}>
                      <thead>
                        <tr className="text-left text-[13px] text-fg-subtle">
                          <th className="py-1.5 font-medium">Attempt</th>
                          <th className="py-1.5 font-medium">Submitted</th>
                          <th className="py-1.5 text-right font-medium">Score</th>
                          <th className="py-1.5" />
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-border">
                        {finished.map((a) => (
                          <tr key={a.id}>
                            <td className="py-2.5">#{a.attemptNumber}</td>
                            <td className="py-2.5 text-fg-muted">
                              {formatDateTime(a.submittedAt)}
                              {a.status === "auto_submitted" && <span className="ml-2 text-xs text-fg-subtle">(time ran out)</span>}
                            </td>
                            <td className="py-2.5 text-right font-medium">
                              {a.score} <span className="font-normal text-fg-subtle">/ {a.maxScore}</span>
                            </td>
                            <td className="py-2.5 text-right">
                              <Link href={`/tests/attempts/${a.id}`} className="text-accent hover:underline">
                                Analysis
                              </Link>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  )}
                </CardBody>
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
}
