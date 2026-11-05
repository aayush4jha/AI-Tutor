import Link from "next/link";
import { VersionStatus } from "@/components/admin/status-badge";
import { Badge } from "@/components/ui/badge";
import { Card, CardBody } from "@/components/ui/card";
import { PageHeader } from "@/components/ui/page-header";
import { cn } from "@/lib/cn";
import { CONTENT_KIND_LABEL, type ContentKind } from "@/lib/content/schemas";
import { requirePermission } from "@/server/auth/current-user";
import { LectureBulkPanel } from "@/components/admin/lecture-bulk-panel";
import { listContentItems } from "@/server/content/admin-queries";
import { lectureMediaOverview } from "@/server/lectures/admin";

export const metadata = { title: "Lessons, notes & lectures" };

const FILTERS = [
  { value: "", label: "All" },
  { value: "in_review", label: "In review" },
  { value: "draft", label: "Drafts" },
  { value: "approved", label: "Approved" },
];

export default async function AdminContentPage({ searchParams }: { searchParams: Promise<{ status?: string }> }) {
  await requirePermission("admin.access");
  const { status = "" } = await searchParams;
  const [rows, media] = await Promise.all([listContentItems({ status }), lectureMediaOverview()]);
  return (
    <div className="mx-auto max-w-6xl">
      <PageHeader title="Lessons, notes & lectures" description="Every lesson, video lecture, concept note and formula sheet, with its version workflow." />
      {media.lectures.length > 0 && (
        <Card className="mb-4">
          <CardBody>
            <p className="mb-2 text-sm font-semibold">Video lectures</p>
            <LectureBulkPanel
              total={media.lectures.length}
              narrationReady={media.lectures.filter((l) => l.narrationComplete).length}
              videoReady={media.lectures.filter((l) => l.video?.status === "ready").length}
              activeJobs={media.activeJobs}
              failedJobs={media.failedJobs}
            />
          </CardBody>
        </Card>
      )}
      <nav aria-label="Filter" className="mb-4 flex gap-1">
        {FILTERS.map((f) => (
          <Link
            key={f.value}
            href={f.value ? `?status=${f.value}` : "?"}
            aria-current={status === f.value ? "page" : undefined}
            className={cn("rounded-[9px] px-3 py-1.5 text-sm text-fg-muted hover:bg-surface-2", status === f.value && "bg-surface font-medium text-fg shadow-card")}
          >
            {f.label}
          </Link>
        ))}
      </nav>
      <Card>
        <CardBody className="overflow-x-auto p-0">
          <table className="w-full min-w-[720px] text-sm">
            <thead className="border-b border-border text-left text-[13px] text-fg-subtle">
              <tr>
                <th className="px-5 py-3 font-medium">Item</th>
                <th className="px-3 py-3 font-medium">Kind</th>
                <th className="px-3 py-3 font-medium">Chapter / topic</th>
                <th className="px-3 py-3 font-medium">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {rows.map((r) => (
                <tr key={r.item.id} className="hover:bg-surface-2/60">
                  <td className="px-5 py-3">
                    <Link href={`/admin/content/${r.item.id}`} className="font-medium hover:text-accent">
                      {r.item.title}
                    </Link>
                  </td>
                  <td className="px-3 py-3">
                    <Badge tone="outline">{CONTENT_KIND_LABEL[r.item.kind as ContentKind]}</Badge>
                  </td>
                  <td className="px-3 py-3 text-fg-muted">{r.topicName ?? r.chapterName}</td>
                  <td className="px-3 py-3">
                    <div className="flex flex-wrap gap-1.5">
                      {r.item.publishedVersionId ? <VersionStatus status="published" /> : <Badge tone="neutral">Unpublished</Badge>}
                      {r.pendingReview > 0 && <VersionStatus status="in_review" />}
                      {r.drafts > 0 && <VersionStatus status="draft" />}
                      {r.approved > 0 && <VersionStatus status="approved" />}
                    </div>
                  </td>
                </tr>
              ))}
              {rows.length === 0 && (
                <tr>
                  <td colSpan={4} className="px-5 py-10 text-center text-fg-muted">
                    Nothing matches this filter.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </CardBody>
      </Card>
    </div>
  );
}
