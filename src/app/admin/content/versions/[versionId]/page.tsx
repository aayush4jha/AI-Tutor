import { CheckCircle2, XCircle } from "lucide-react";
import { ContentEditor } from "@/components/admin/content-editor";
import { ContentPreview } from "@/components/admin/lesson-preview";
import { provenanceLabel, VersionStatus } from "@/components/admin/status-badge";
import { ReviewForm, WorkflowButton } from "@/components/admin/workflow-controls";
import { Callout } from "@/components/ui/callout";
import { LectureJsonEditor } from "@/components/admin/lecture-json-editor";
import { LectureMediaPanel } from "@/components/admin/lecture-media-panel";
import { LecturePlayer } from "@/components/lecture/lecture-player";
import { Card, CardBody, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { lectureBodySchema } from "@/lib/content/lecture-schema";
import { getLectureAssets, prepareLecture } from "@/server/lectures/service";
import { Breadcrumbs, PageHeader } from "@/components/ui/page-header";
import { formatDateTime } from "@/lib/format";
import type { ContentKind } from "@/lib/content/schemas";
import { requirePermission } from "@/server/auth/current-user";
import { can } from "@/server/auth/permissions";
import { getContentVersion } from "@/server/content/admin-queries";
import { runContentChecks } from "@/server/content/checks";
import { env } from "@/server/platform/env";
import { assertUuid, orNotFound } from "@/server/platform/page";
import { discardContentDraftAction, publishContentAction, reviewContentAction, submitContentAction } from "../../../actions";

export const metadata = { title: "Content version" };

type Asset = Awaited<ReturnType<typeof getLectureAssets>>["narration"];
const pickAsset = (a: NonNullable<Asset>) => ({
  id: a.id,
  status: a.status,
  provider: a.provider,
  voice: a.voice,
  licence: a.licence,
  durationMs: a.durationMs,
  byteSize: a.byteSize,
  error: a.error,
  updatedAt: a.updatedAt.toISOString(),
});

async function lecturePreview(itemId: string, versionId: string, title: string, body: unknown) {
  const parsed = lectureBodySchema.safeParse(body);
  if (!parsed.success) return null;
  const { narration, video } = await getLectureAssets(versionId);
  const ready = narration?.status === "ready" ? narration : null;
  const prepared = prepareLecture(
    { itemId, versionId, title, body: parsed.data },
    ready ? { id: ready.id, durationMs: ready.durationMs ?? 0, timeline: ready.timeline ?? [], licence: ready.licence } : null,
  );
  return { prepared, narration, video };
}

export default async function ContentVersionPage({ params }: { params: Promise<{ versionId: string }> }) {
  const user = await requirePermission("admin.access");
  const { versionId } = await params;
  assertUuid(versionId);
  const { version: v, item, authorName, reviews, published } = await orNotFound(getContentVersion(versionId));
  const kind = item.kind as ContentKind;
  const checks = runContentChecks(kind, v.title, v.body);
  const editable = v.status === "draft" || v.status === "changes_requested";
  const isAuthor = v.authorId === user.id || user.role === "admin";
  const canEdit = editable && isAuthor && can(user, "content.author");
  const selfReview = env().REQUIRE_SEPARATE_REVIEWER && v.authorId === user.id;
  const canReview = v.status === "in_review" && can(user, "content.review") && !selfReview;
  const isLecture = kind === "lecture";
  const lecture = isLecture ? await lecturePreview(item.id, v.id, v.title, v.body) : null;

  return (
    <div className="mx-auto max-w-6xl">
      <Breadcrumbs items={[{ label: "Lessons & notes", href: "/admin/content" }, { label: item.title, href: `/admin/content/${item.id}` }, { label: `v${v.versionNumber}` }]} />
      <PageHeader
        title={`${v.title} · v${v.versionNumber}`}
        description={`${provenanceLabel(v.provenance)} · by ${authorName ?? "unknown"} · created ${formatDateTime(v.createdAt)}${v.changeNote ? ` · “${v.changeNote}”` : ""}`}
        actions={<VersionStatus status={v.status} />}
      />
      {v.status === "changes_requested" && v.reviewNote && (
        <Callout tone="warning" title="Changes requested" className="mb-6">
          {v.reviewNote}
        </Callout>
      )}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1fr)_300px]">
        <div className="min-w-0 space-y-6">
          {isLecture && lecture && (
            <Card>
              <CardHeader>
                <div>
                  <CardTitle>Preview</CardTitle>
                  <CardDescription>
                    {lecture.prepared.narration ? "With rendered narration." : "Narration not rendered yet: timing is estimated and your device's voice reads it."}
                  </CardDescription>
                </div>
              </CardHeader>
              <CardBody>
                <LecturePlayer
                  key={`${v.id}-${v.updatedAt.getTime()}-${lecture.narration?.id ?? "none"}`}
                  lecture={lecture.prepared}
                  audioUrl={lecture.narration?.status === "ready" ? `/api/lectures/media/${lecture.narration.id}/audio` : null}
                  mode="preview"
                  brand={env().APP_NAME}
                />
              </CardBody>
            </Card>
          )}
          {canEdit && isLecture ? (
            <Card>
              <CardHeader>
                <CardTitle>Edit draft</CardTitle>
              </CardHeader>
              <CardBody>
                <LectureJsonEditor versionId={v.id} initial={{ title: v.title, body: v.body, changeNote: v.changeNote }} />
              </CardBody>
            </Card>
          ) : isLecture ? null : canEdit ? (
            <Card>
              <CardHeader>
                <CardTitle>Edit draft</CardTitle>
              </CardHeader>
              <CardBody>
                <ContentEditor versionId={v.id} kind={kind} initial={{ title: v.title, body: v.body, changeNote: v.changeNote }} />
              </CardBody>
            </Card>
          ) : (
            <Card>
              <CardHeader>
                <CardTitle>This version</CardTitle>
              </CardHeader>
              <CardBody>
                <ContentPreview kind={kind} body={v.body} />
              </CardBody>
            </Card>
          )}
          {published && !isLecture && (
            <details className="rounded-[var(--radius-card)] border border-border bg-surface">
              <summary className="cursor-pointer px-5 py-4 text-sm font-medium">Compare with the published version (v{published.versionNumber})</summary>
              <div className="border-t border-border px-5 py-5">
                <ContentPreview kind={kind} body={published.body} />
              </div>
            </details>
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
          {isLecture && lecture && (
            <Card>
              <CardHeader>
                <CardTitle>Media</CardTitle>
              </CardHeader>
              <CardBody>
                <LectureMediaPanel
                  versionId={v.id}
                  narration={lecture.narration ? pickAsset(lecture.narration) : null}
                  video={lecture.video ? pickAsset(lecture.video) : null}
                  canRender={can(user, "content.author") || can(user, "content.review")}
                />
              </CardBody>
            </Card>
          )}
          <Card>
            <CardHeader>
              <CardTitle>Workflow</CardTitle>
            </CardHeader>
            <CardBody className="space-y-4">
              {canEdit && <WorkflowButton label="Submit for review" pendingLabel="Submitting…" action={submitContentAction.bind(null, v.id)} />}
              {canEdit && (
                <WorkflowButton label="Discard draft" pendingLabel="Discarding…" variant="secondary" confirm="Discard this draft permanently?" action={discardContentDraftAction.bind(null, v.id, item.id)} />
              )}
              {canReview && <ReviewForm action={reviewContentAction.bind(null, v.id)} />}
              {v.status === "in_review" && selfReview && <p className="text-sm text-fg-muted">You authored this version, so another reviewer must review it.</p>}
              {v.status === "in_review" && !can(user, "content.review") && <p className="text-sm text-fg-muted">Waiting for a reviewer.</p>}
              {v.status === "approved" && can(user, "content.publish") && (
                <WorkflowButton label="Publish to students" pendingLabel="Publishing…" variant="accent" action={publishContentAction.bind(null, v.id, item.id)} />
              )}
              {v.status === "published" && <p className="text-sm text-success">This is the version students see.</p>}
              {v.status === "archived" && <p className="text-sm text-fg-muted">Superseded by a newer published version.</p>}
            </CardBody>
          </Card>
          {reviews.length > 0 && (
            <Card>
              <CardHeader>
                <CardTitle>Review history</CardTitle>
              </CardHeader>
              <CardBody>
                <ul className="space-y-3 text-sm">
                  {reviews.map(({ review, reviewerName }) => (
                    <li key={review.id}>
                      <span className="font-medium">{review.decision === "approved" ? "Approved" : "Changes requested"}</span>{" "}
                      <span className="text-fg-muted">
                        by {reviewerName ?? "unknown"} · {formatDateTime(review.createdAt)}
                      </span>
                      {review.notes && <p className="mt-0.5 text-fg-muted">{review.notes}</p>}
                    </li>
                  ))}
                </ul>
              </CardBody>
            </Card>
          )}
        </aside>
      </div>
    </div>
  );
}
