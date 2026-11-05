import { TopicEditor } from "@/components/admin/topic-editor";
import { Card, CardBody } from "@/components/ui/card";
import { Breadcrumbs, PageHeader } from "@/components/ui/page-header";
import { requirePermission } from "@/server/auth/current-user";
import { can } from "@/server/auth/permissions";
import { getAdminChapter } from "@/server/curriculum/admin";
import { assertUuid, orNotFound } from "@/server/platform/page";

export const metadata = { title: "Chapter" };

export default async function AdminChapterPage({ params }: { params: Promise<{ chapterId: string }> }) {
  const user = await requirePermission("admin.access");
  const { chapterId } = await params;
  assertUuid(chapterId);
  const c = await orNotFound(getAdminChapter(chapterId));
  const disabled = !can(user, "curriculum.manage");
  return (
    <div className="mx-auto max-w-5xl">
      <Breadcrumbs items={[{ label: "Curriculum", href: "/admin/curriculum" }, { label: c.chapter.name }]} />
      <PageHeader title={c.chapter.name} description={`${c.subjectName} · Class ${c.chapter.classLevel} · ${c.topics.length} topics · availability: ${c.chapter.availability}`} />
      <div className="space-y-4">
        {c.topics.map((t, i) => (
          <Card key={t.id}>
            <CardBody>
              <p className="mb-3 font-mono text-xs text-fg-subtle">Topic {i + 1} · {t.slug}</p>
              <TopicEditor
                topic={t}
                chapterId={chapterId}
                disabled={disabled}
                siblings={c.topics.filter((s) => s.id !== t.id).map((s) => ({ id: s.id, name: s.name }))}
              />
            </CardBody>
          </Card>
        ))}
      </div>
    </div>
  );
}
