import { FileText } from "lucide-react";
import type { Metadata } from "next";
import { PrintButton } from "@/components/client/print-button";
import { Markdown } from "@/components/content/markdown";
import { TopicHeader } from "@/components/learn/topic-header";
import { TopicTabs } from "@/components/learn/topic-tabs";
import { Card, CardBody } from "@/components/ui/card";
import { EmptyState } from "@/components/ui/empty-state";
import { requireStudent } from "@/server/auth/current-user";
import { getTopicContext } from "@/server/curriculum/topic-context";
import { getDb } from "@/server/db";
import { recordEvent } from "@/server/learning/events";
import { orNotFound } from "@/server/platform/page";

export const metadata: Metadata = { title: "Concept notes" };

export default async function TopicNotesPage({ params }: { params: Promise<{ subject: string; chapter: string; topic: string }> }) {
  const user = await requireStudent("/learn");
  const { subject, chapter, topic } = await params;
  const ctx = await orNotFound(getTopicContext(subject, chapter, topic, user.id));
  if (ctx.notes) {
    await recordEvent(getDb(), { userId: user.id, type: "notes_viewed", chapterId: ctx.chapter.id, topicId: ctx.topic.id, entityId: ctx.notes.itemId });
  }
  return (
    <div className="mx-auto max-w-5xl">
      <TopicHeader ctx={ctx} />
      <TopicTabs base={ctx.base} current="notes" practiceCount={ctx.self.practiceCount} hasNotes={!!ctx.notes} lectureMinutes={ctx.self.lecture ? Math.max(1, Math.round(ctx.self.lecture.durationMs / 60000)) : null} />
      {!ctx.notes ? (
        <EmptyState icon={FileText} title="Notes are being prepared" />
      ) : (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1fr)_260px]">
          <Card>
            <CardBody className="p-6 sm:p-8">
              <Markdown>{ctx.notes.markdown}</Markdown>
            </CardBody>
          </Card>
          <aside className="no-print space-y-4">
            <PrintButton />
            {ctx.topic.keyFormulas.length > 0 && (
              <Card>
                <CardBody>
                  <p className="mb-3 text-sm font-semibold">Key formulas</p>
                  <ul className="space-y-3">
                    {ctx.topic.keyFormulas.map((f) => (
                      <li key={f.latex}>
                        <Markdown compact className="text-[15px]">{`$${f.latex}$`}</Markdown>
                        <p className="mt-0.5 text-xs text-fg-muted">{f.description}</p>
                      </li>
                    ))}
                  </ul>
                </CardBody>
              </Card>
            )}
            {ctx.topic.misconceptions.length > 0 && (
              <Card>
                <CardBody>
                  <p className="mb-3 text-sm font-semibold">Common misconceptions</p>
                  <ul className="space-y-2.5 text-[13px] leading-relaxed text-fg-muted">
                    {ctx.topic.misconceptions.map((m) => (
                      <li key={m}>
                        <Markdown compact className="text-[13px] text-fg-muted">{m}</Markdown>
                      </li>
                    ))}
                  </ul>
                </CardBody>
              </Card>
            )}
          </aside>
        </div>
      )}
    </div>
  );
}
