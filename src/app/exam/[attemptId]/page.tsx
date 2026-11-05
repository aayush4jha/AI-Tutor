import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { ExamClient } from "@/components/assessment/exam-client";
import { getAttemptForExam } from "@/server/assessment/tests";
import { requireStudent } from "@/server/auth/current-user";
import { assertUuid, orNotFound } from "@/server/platform/page";

export const metadata: Metadata = { title: "Test in progress" };

export default async function ExamPage({ params }: { params: Promise<{ attemptId: string }> }) {
  const user = await requireStudent("/tests");
  const { attemptId } = await params;
  assertUuid(attemptId);
  const data = await orNotFound(getAttemptForExam(user.id, attemptId));
  if (data.finished) redirect(`/tests/attempts/${attemptId}`);
  return <ExamClient data={data} />;
}
