import type { Metadata } from "next";
import { DoubtChat } from "@/components/tutoring/doubt-chat";
import { DoubtLayout } from "@/components/tutoring/doubt-layout";
import { requireStudent } from "@/server/auth/current-user";
import { getDoubtPageData } from "@/server/tutoring/page-data";

export const metadata: Metadata = { title: "Ask a doubt" };

export default async function NewDoubtPage({ searchParams }: { searchParams: Promise<{ questionId?: string; topicId?: string }> }) {
  const user = await requireStudent("/doubts");
  const data = await getDoubtPageData(user.id, await searchParams);
  return (
    <DoubtLayout sessions={data.sessions} activeId={null}>
      <h1 className="mb-6 font-serif text-[28px] font-semibold tracking-tight">Ask a doubt</h1>
      <DoubtChat
        key="new"
        sessionId={null}
        initialMessages={[]}
        topics={data.topics}
        modes={data.modes}
        aiConfigured={data.aiConfigured}
        remaining={data.allowance.remaining}
        limit={data.limit}
        prefill={data.prefill}
        sessionTopic={null}
      />
    </DoubtLayout>
  );
}
