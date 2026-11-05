import { Flag } from "lucide-react";
import { Markdown } from "@/components/content/markdown";
import { Card, CardBody } from "@/components/ui/card";
import { EmptyState } from "@/components/ui/empty-state";
import { PageHeader } from "@/components/ui/page-header";
import { formatDateTime } from "@/lib/format";
import { requirePermission } from "@/server/auth/current-user";
import { listFlaggedAnswers } from "@/server/governance/admin-queries";

export const metadata = { title: "AI answer reports" };

export default async function FlagsPage() {
  await requirePermission("tutoring.review_flags");
  const flags = await listFlaggedAnswers();
  return (
    <div className="mx-auto max-w-4xl">
      <PageHeader
        title="AI answer reports"
        description="Answers students reported as wrong or unhelpful. Student identity is hidden; use these to improve prompts, content and the evaluation set."
      />
      {flags.length === 0 ? (
        <EmptyState icon={Flag} title="No reports" />
      ) : (
        <div className="space-y-4">
          {flags.map(({ message: m, question, sessionTitle }) => (
            <Card key={m.id}>
              <CardBody className="space-y-4">
                <div className="flex flex-wrap items-baseline justify-between gap-2 text-sm">
                  <span className="font-medium">{sessionTitle}</span>
                  <span className="text-fg-subtle">
                    Reported {formatDateTime(m.flaggedAt)} · {m.model ?? "unknown model"}
                  </span>
                </div>
                <div className="rounded-[10px] bg-warning-soft px-4 py-2.5 text-sm">
                  <span className="font-medium">Reason: </span>
                  {m.flagReason}
                </div>
                <div>
                  <p className="mb-1 text-xs font-semibold text-fg-subtle uppercase">Student asked</p>
                  <p className="text-sm whitespace-pre-wrap">{question || "(image only)"}</p>
                </div>
                <details>
                  <summary className="cursor-pointer text-sm font-medium text-accent">Show the AI answer</summary>
                  <div className="mt-3 rounded-[10px] border border-border px-4 py-3">
                    <Markdown compact>{m.content}</Markdown>
                    {m.verification.length > 0 && (
                      <ul className="mt-3 border-t border-border pt-2 font-mono text-xs text-fg-muted">
                        {m.verification.map((v, i) => (
                          <li key={i}>
                            {v.expression} {v.error ? `→ error: ${v.error}` : `= ${v.result}`}
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </details>
              </CardBody>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
