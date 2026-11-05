import { CheckCircle2, XCircle } from "lucide-react";
import Link from "next/link";
import { QuestionEditor } from "@/components/admin/question-editor";
import { provenanceLabel, VersionStatus } from "@/components/admin/status-badge";
import { ReviewForm, WorkflowButton } from "@/components/admin/workflow-controls";
import { SubmitButton } from "@/components/client/submit-button";
import { InlineMarkdown, Markdown } from "@/components/content/markdown";
import { Badge } from "@/components/ui/badge";
import { Callout } from "@/components/ui/callout";
import { Card, CardBody, CardHeader, CardTitle } from "@/components/ui/card";
import { Breadcrumbs, PageHeader } from "@/components/ui/page-header";
import { cn } from "@/lib/cn";
import { QUESTION_TYPE_LABEL } from "@/lib/content/question-schemas";
import { formatDateTime } from "@/lib/format";
import { getQuestionDetail } from "@/server/assessment/admin-queries";
import { formatAnswer, runQuestionChecks, toDraft } from "@/server/assessment/questions";
import { requirePermission } from "@/server/auth/current-user";
import { can } from "@/server/auth/permissions";
import { env } from "@/server/platform/env";
import { assertUuid, orNotFound } from "@/server/platform/page";
import {
  createQuestionDraftAction,
  discardQuestionDraftAction,
  publishQuestionAction,
  reviewQuestionAction,
  submitQuestionAction,
} from "../../actions";

export const metadata = { title: "Question" };

export default async function AdminQuestionPage({
  params,
  searchParams,
}: {
  params: Promise<{ questionId: string }>;
  searchParams: Promise<{ version?: string; error?: string }>;
}) {
  const user = await requirePermission("admin.access");
  const [{ questionId }, sp] = await Promise.all([params, searchParams]);
  assertUuid(questionId);
  const d = await orNotFound(getQuestionDetail(questionId));
  const selected =
    d.versions.find((v) => v.version.id === sp.version) ??
    d.versions.find((v) => ["draft", "changes_requested", "in_review", "approved"].includes(v.version.status)) ??
    d.versions.find((v) => v.version.status === "published") ??
    d.versions[0]!;
  const v = selected.version;
  const loaded = selected.loaded;
  const draft = toDraft(loaded);
  const checks = runQuestionChecks(draft);
  const editable = v.status === "draft" || v.status === "changes_requested";
  const canEdit = editable && (v.authorId === user.id || user.role === "admin") && can(user, "questions.author");
  const selfReview = env().REQUIRE_SEPARATE_REVIEWER && v.authorId === user.id;
  const canReview = v.status === "in_review" && can(user, "content.review") && !selfReview;
  const pinned = d.usedIn.filter((u) => u.versionId === v.id);

  return (
    <div className="mx-auto max-w-6xl">
      <Breadcrumbs items={[{ label: "Question bank", href: "/admin/questions" }, { label: d.question.key }]} />
      <PageHeader
        eyebrow={`${d.chapterName} › ${d.topicName}`}
        title={<span className="font-mono text-2xl">{d.question.key}</span>}
        description={`${d.question.usage === "practice" ? "Practice question" : "Test question"} · source: ${d.question.source}${d.question.sourceReference ? ` (${d.question.sourceReference})` : ""}`}
        actions={
          can(user, "questions.author") ? (
            <form action={createQuestionDraftAction.bind(null, questionId)}>
              <SubmitButton pendingLabel="Creating…">New draft from published</SubmitButton>
            </form>
          ) : undefined
        }
      />
      {sp.error && <Callout tone="danger" title={sp.error} className="mb-6" />}

      <nav aria-label="Versions" className="mb-6 flex flex-wrap gap-2">
        {d.versions.map(({ version }) => (
          <Link
            key={version.id}
            href={`?version=${version.id}`}
            aria-current={version.id === v.id ? "true" : undefined}
            className={cn("inline-flex items-center gap-2 rounded-[10px] border px-3 py-1.5 text-sm", version.id === v.id ? "border-accent bg-accent-soft" : "border-border hover:bg-surface-2")}
          >
            v{version.versionNumber}
            <VersionStatus status={version.status} />
          </Link>
        ))}
      </nav>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1fr)_300px]">
        <div className="min-w-0 space-y-6">
          {canEdit ? (
            <Card>
              <CardHeader>
                <CardTitle>Edit draft v{v.versionNumber}</CardTitle>
              </CardHeader>
              <CardBody>
                <QuestionEditor questionId={questionId} versionId={v.id} initial={draft} />
              </CardBody>
            </Card>
          ) : (
            <Card>
              <CardHeader>
                <div>
                  <CardTitle>
                    v{v.versionNumber} · {QUESTION_TYPE_LABEL[v.type]} · difficulty {v.difficulty}
                  </CardTitle>
                  <p className="mt-1 text-sm text-fg-muted">
                    {provenanceLabel(v.provenance)} · by {selected.authorName ?? "unknown"} · {formatDateTime(v.createdAt)}
                    {v.changeNote ? ` · “${v.changeNote}”` : ""}
                  </p>
                </div>
              </CardHeader>
              <CardBody className="space-y-4">
                <Markdown>{v.stem}</Markdown>
                {loaded.options.length > 0 && (
                  <ul className="grid gap-2">
                    {loaded.options.map((o) => (
                      <li key={o.label} className={cn("flex gap-3 rounded-[10px] border px-3 py-2", o.isCorrect ? "border-success/40 bg-success-soft" : "border-border")}>
                        <span className="font-mono text-xs leading-6">{o.label}</span>
                        <InlineMarkdown>{o.body}</InlineMarkdown>
                      </li>
                    ))}
                  </ul>
                )}
                <p className="text-sm">
                  <span className="text-fg-muted">Answer key: </span>
                  <span className="font-semibold">{formatAnswer(loaded)}</span>
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {v.exams.map((e) => (
                    <Badge key={e} tone="outline">{e === "jee_main" ? "Main" : "Advanced"}</Badge>
                  ))}
                  <Badge tone="outline">{v.estimatedSeconds}s expected</Badge>
                </div>
                <div>
                  <p className="mb-1 text-xs font-semibold text-fg-subtle uppercase">Hints</p>
                  <ol className="list-decimal space-y-1 pl-5 text-sm">
                    {v.hints.map((h, i) => (
                      <li key={i}><InlineMarkdown>{h}</InlineMarkdown></li>
                    ))}
                  </ol>
                </div>
                {loaded.solutions.map((s, i) => (
                  <div key={i} className="rounded-[10px] bg-surface-2/60 px-4 py-3">
                    <p className="mb-1 text-xs font-semibold text-fg-subtle uppercase">{s.kind === "primary" ? "Solution" : "Alternative"}</p>
                    <Markdown compact>{s.body}</Markdown>
                  </div>
                ))}
              </CardBody>
            </Card>
          )}
        </div>
        <aside className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Automated checks</CardTitle>
            </CardHeader>
            <CardBody>
              <ul className="space-y-2 text-sm">
                {checks.map((c) => (
                  <li key={c.name} className="flex gap-2">
                    {c.passed ? <CheckCircle2 aria-label="Passed" className="mt-0.5 size-4 shrink-0 text-success" /> : <XCircle aria-label="Failed" className="mt-0.5 size-4 shrink-0 text-danger" />}
                    <span>
                      {c.name}
                      {c.detail && <span className="block text-xs text-fg-muted">{c.detail}</span>}
                    </span>
                  </li>
                ))}
              </ul>
            </CardBody>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>Workflow</CardTitle>
            </CardHeader>
            <CardBody className="space-y-4">
              {v.status === "changes_requested" && v.reviewNote && <Callout tone="warning" title="Changes requested">{v.reviewNote}</Callout>}
              {canEdit && <WorkflowButton label="Submit for review" pendingLabel="Submitting…" action={submitQuestionAction.bind(null, questionId, v.id)} />}
              {canEdit && (
                <WorkflowButton label="Discard draft" pendingLabel="Discarding…" variant="secondary" confirm="Discard this draft permanently?" action={discardQuestionDraftAction.bind(null, questionId, v.id)} />
              )}
              {canReview && <ReviewForm action={reviewQuestionAction.bind(null, questionId, v.id)} />}
              {v.status === "in_review" && selfReview && <p className="text-sm text-fg-muted">You authored this version, so another reviewer must review it.</p>}
              {v.status === "approved" && can(user, "content.publish") && (
                <WorkflowButton label="Publish" pendingLabel="Publishing…" variant="accent" action={publishQuestionAction.bind(null, questionId, v.id)} />
              )}
              {v.status === "published" && <p className="text-sm text-success">Live for new practice and new tests.</p>}
              <p className="text-xs text-fg-subtle">
                Publishing never changes past results: tests keep the exact version each student answered.
                {pinned.length > 0 && ` This version is pinned in: ${pinned.map((p) => p.testTitle).join(", ")}.`}
              </p>
            </CardBody>
          </Card>
        </aside>
      </div>
    </div>
  );
}
