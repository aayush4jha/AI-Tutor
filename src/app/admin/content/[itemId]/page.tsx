import { ExternalLink } from "lucide-react";
import Link from "next/link";
import { provenanceLabel, VersionStatus } from "@/components/admin/status-badge";
import { SubmitButton } from "@/components/client/submit-button";
import { Callout } from "@/components/ui/callout";
import { Card, CardBody, CardHeader, CardTitle } from "@/components/ui/card";
import { Breadcrumbs, PageHeader } from "@/components/ui/page-header";
import { formatDateTime } from "@/lib/format";
import { CONTENT_KIND_LABEL, type ContentKind } from "@/lib/content/schemas";
import { routes } from "@/lib/routes";
import { requirePermission } from "@/server/auth/current-user";
import { can } from "@/server/auth/permissions";
import { getContentItemDetail } from "@/server/content/admin-queries";
import { assertUuid, orNotFound } from "@/server/platform/page";
import { createContentDraftAction } from "../../actions";

export const metadata = { title: "Content item" };

export default async function ContentItemPage({ params, searchParams }: { params: Promise<{ itemId: string }>; searchParams: Promise<{ error?: string }> }) {
  const user = await requirePermission("admin.access");
  const [{ itemId }, { error }] = await Promise.all([params, searchParams]);
  assertUuid(itemId);
  const d = await orNotFound(getContentItemDetail(itemId));
  const studentHref =
    d.item.kind === "formula_sheet"
      ? routes.formulas(d.subjectSlug, d.chapterSlug)
      : d.topicSlug
        ? d.item.kind === "lesson"
          ? routes.topic(d.subjectSlug, d.chapterSlug, d.topicSlug)
          : routes.topicNotes(d.subjectSlug, d.chapterSlug, d.topicSlug)
        : null;
  return (
    <div className="mx-auto max-w-5xl">
      <Breadcrumbs items={[{ label: "Lessons & notes", href: "/admin/content" }, { label: d.item.title }]} />
      <PageHeader
        eyebrow={`${CONTENT_KIND_LABEL[d.item.kind as ContentKind]} · ${d.topicName ?? d.chapterName}`}
        title={d.item.title}
        actions={
          <>
            {studentHref && d.item.publishedVersionId && (
              <Link href={studentHref} className="inline-flex h-10 items-center gap-1.5 px-2 text-sm text-fg-muted hover:text-fg" target="_blank">
                Student view <ExternalLink aria-hidden className="size-3.5" />
              </Link>
            )}
            {can(user, "content.author") && (
              <form action={createContentDraftAction.bind(null, itemId)}>
                <SubmitButton pendingLabel="Creating…">New draft from published</SubmitButton>
              </form>
            )}
          </>
        }
      />
      {error && <Callout tone="danger" title={error} className="mb-6" />}
      <Card>
        <CardHeader>
          <CardTitle>Versions</CardTitle>
        </CardHeader>
        <CardBody className="overflow-x-auto">
          <table className="w-full min-w-[720px] text-sm">
            <thead className="text-left text-[13px] text-fg-subtle">
              <tr>
                <th className="py-2 font-medium">Version</th>
                <th className="py-2 font-medium">Status</th>
                <th className="py-2 font-medium">Origin</th>
                <th className="py-2 font-medium">Author</th>
                <th className="py-2 font-medium">Reviewer</th>
                <th className="py-2 font-medium">Change note</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {d.versions.map(({ version: v, authorName, reviewerName }) => (
                <tr key={v.id}>
                  <td className="py-3">
                    <Link href={`/admin/content/versions/${v.id}`} className="font-medium text-accent hover:underline">
                      v{v.versionNumber}
                    </Link>
                    <span className="block text-xs text-fg-subtle">{formatDateTime(v.createdAt)}</span>
                  </td>
                  <td className="py-3">
                    <VersionStatus status={v.status} />
                  </td>
                  <td className="py-3 text-fg-muted">{provenanceLabel(v.provenance)}</td>
                  <td className="py-3 text-fg-muted">{authorName ?? "—"}</td>
                  <td className="py-3 text-fg-muted">{reviewerName ?? "—"}</td>
                  <td className="max-w-xs py-3 text-fg-muted">{v.changeNote ?? "—"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </CardBody>
      </Card>
    </div>
  );
}
