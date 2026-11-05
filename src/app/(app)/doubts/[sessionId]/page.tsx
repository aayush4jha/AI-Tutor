import type { Metadata } from "next";
import { DoubtChat } from "@/components/tutoring/doubt-chat";
import { DoubtLayout } from "@/components/tutoring/doubt-layout";
import { requireStudent } from "@/server/auth/current-user";
import { assertUuid, orNotFound } from "@/server/platform/page";
import { getDoubtSession } from "@/server/tutoring/doubts";
import { getDoubtPageData } from "@/server/tutoring/page-data";

export const metadata: Metadata = { title: "Doubt" };

export default async function DoubtSessionPage({ params }: { params: Promise<{ sessionId: string }> }) {
  const user = await requireStudent("/doubts");
  const { sessionId } = await params;
  assertUuid(sessionId);
  const [conversation, data] = await Promise.all([orNotFound(getDoubtSession(user.id, sessionId)), getDoubtPageData(user.id)]);
  return (
    <DoubtLayout sessions={data.sessions} activeId={sessionId}>
      <h1 className="mb-6 line-clamp-2 font-serif text-[24px] font-semibold tracking-tight">{conversation.session.title}</h1>
      <DoubtChat
        key={sessionId}
        sessionId={sessionId}
        initialMessages={conversation.messages.map((m) => ({
          id: m.id,
          role: m.role,
          content: m.content,
          status: m.status,
          attachments: m.attachments,
          verification: m.verification,
          sources: m.sources,
          errorCode: m.errorCode,
          flagged: !!m.flaggedAt,
        }))}
        topics={data.topics}
        modes={data.modes}
        aiConfigured={data.aiConfigured}
        remaining={data.allowance.remaining}
        limit={data.limit}
        prefill={{ questionId: null, topicId: null, label: null }}
        sessionTopic={conversation.topic?.name ?? null}
      />
    </DoubtLayout>
  );
}
