"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";
import type { QuestionDraftInput } from "@/lib/content/question-schemas";
import {
  createQuestionDraft,
  discardQuestionDraft,
  publishQuestionVersion,
  reviewQuestionVersion,
  submitQuestionForReview,
  updateQuestionDraft,
} from "@/server/assessment/questions";
import { requireUser } from "@/server/auth/current-user";
import { createContentDraft, discardContentDraft, publishContentVersion, reviewContentVersion, submitContentForReview, updateContentDraft } from "@/server/content/workflow";
import { setChapterAvailability, updateTopic } from "@/server/curriculum/admin";
import { eq } from "drizzle-orm";
import { getDb } from "@/server/db";
import { contentItems } from "@/server/db/schema";
import { kickInlineJobRunner } from "@/server/jobs/inline-runner";
import { enqueueJob } from "@/server/jobs/queue";
import { type ActionResult, runAction } from "@/server/platform/action";

const id = z.uuid();
async function actor() {
  const user = await requireUser("/admin");
  return { id: user.id, role: user.role };
}

// ── Curriculum ──────────────────────────────────────────────────────────────
export async function setChapterAvailabilityAction(chapterId: string, formData: FormData) {
  const a = await actor();
  const availability = z.enum(["planned", "in_development", "available"]).parse(formData.get("availability"));
  const r = await runAction(() => setChapterAvailability(a, id.parse(chapterId), availability));
  revalidatePath("/admin/curriculum");
  revalidatePath("/learn", "layout");
  if (!r.ok) redirect(`/admin/curriculum?error=${encodeURIComponent(r.error)}`);
}

export async function updateTopicAction(topicId: string, chapterId: string, _prev: ActionResult<unknown>, formData: FormData): Promise<ActionResult<unknown>> {
  const a = await actor();
  const r = await runAction(
    () =>
      updateTopic(a, id.parse(topicId), {
        name: String(formData.get("name") ?? ""),
        difficulty: Number(formData.get("difficulty")),
        estimatedMinutes: Number(formData.get("estimatedMinutes")),
        availability: String(formData.get("availability")) as "planned",
        prerequisiteIds: formData.getAll("prerequisiteIds").map(String),
      }),
    "Saved.",
  );
  if (r.ok) revalidatePath(`/admin/curriculum/${chapterId}`);
  return r;
}

// ── Lessons & notes ─────────────────────────────────────────────────────────
export async function createContentDraftAction(itemId: string) {
  const a = await actor();
  const r = await runAction(() => createContentDraft(a, id.parse(itemId)));
  if (!r.ok) redirect(`/admin/content/${itemId}?error=${encodeURIComponent(r.error)}`);
  redirect(`/admin/content/versions/${r.data.id}`);
}

export async function saveContentDraftAction(versionId: string, input: { title: string; body: unknown; changeNote: string | null }) {
  const a = await actor();
  const r = await runAction(() => updateContentDraft(a, id.parse(versionId), input), "Draft saved.");
  if (r.ok) revalidatePath(`/admin/content/versions/${versionId}`);
  return r.ok ? { ok: true as const, data: null, message: r.message } : r;
}

export async function submitContentAction(versionId: string) {
  const a = await actor();
  const r = await runAction(() => submitContentForReview(a, id.parse(versionId)), "Submitted for review.");
  revalidatePath(`/admin/content/versions/${versionId}`);
  return r;
}

export async function reviewContentAction(versionId: string, _prev: ActionResult<unknown>, formData: FormData): Promise<ActionResult<unknown>> {
  const a = await actor();
  const decision = z.enum(["approved", "changes_requested"]).parse(formData.get("decision"));
  const r = await runAction(() => reviewContentVersion(a, id.parse(versionId), decision, String(formData.get("notes") ?? "") || null), "Review recorded.");
  revalidatePath(`/admin/content/versions/${versionId}`);
  return r;
}

export async function publishContentAction(versionId: string, itemId: string) {
  const a = await actor();
  const r = await runAction(async () => {
    await publishContentVersion(a, id.parse(versionId));
    // Newly published lectures get narration automatically (instant when the narration text is unchanged).
    const [item] = await getDb().select({ kind: contentItems.kind }).from(contentItems).where(eq(contentItems.id, id.parse(itemId)));
    if (item?.kind === "lecture") {
      await enqueueJob("lecture.narration", { versionId }, a.id);
      kickInlineJobRunner();
    }
  }, "Published.");
  revalidatePath(`/admin/content/${itemId}`);
  revalidatePath(`/admin/content/versions/${versionId}`);
  revalidatePath("/learn", "layout");
  return r;
}

export async function discardContentDraftAction(versionId: string, itemId: string) {
  const a = await actor();
  const r = await runAction(() => discardContentDraft(a, id.parse(versionId)));
  if (r.ok) redirect(`/admin/content/${itemId}`);
  return r;
}

// ── Question bank ───────────────────────────────────────────────────────────
export async function createQuestionDraftAction(questionId: string) {
  const a = await actor();
  const r = await runAction(() => createQuestionDraft(a, id.parse(questionId)));
  redirect(r.ok ? `/admin/questions/${questionId}?version=${r.data.id}` : `/admin/questions/${questionId}?error=${encodeURIComponent(r.error)}`);
}

export async function saveQuestionDraftAction(questionId: string, versionId: string, input: QuestionDraftInput) {
  const a = await actor();
  const r = await runAction(() => updateQuestionDraft(a, id.parse(versionId), input), "Draft saved.");
  if (r.ok) revalidatePath(`/admin/questions/${questionId}`);
  return r;
}

export async function submitQuestionAction(questionId: string, versionId: string) {
  const a = await actor();
  const r = await runAction(() => submitQuestionForReview(a, id.parse(versionId)), "Submitted for review.");
  revalidatePath(`/admin/questions/${questionId}`);
  return r;
}

export async function reviewQuestionAction(questionId: string, versionId: string, _prev: ActionResult<unknown>, formData: FormData): Promise<ActionResult<unknown>> {
  const a = await actor();
  const decision = z.enum(["approved", "changes_requested"]).parse(formData.get("decision"));
  const r = await runAction(() => reviewQuestionVersion(a, id.parse(versionId), decision, String(formData.get("notes") ?? "") || null), "Review recorded.");
  revalidatePath(`/admin/questions/${questionId}`);
  return r;
}

export async function publishQuestionAction(questionId: string, versionId: string) {
  const a = await actor();
  const r = await runAction(() => publishQuestionVersion(a, id.parse(versionId)), "Published.");
  revalidatePath(`/admin/questions/${questionId}`);
  return r;
}

export async function discardQuestionDraftAction(questionId: string, versionId: string) {
  const a = await actor();
  const r = await runAction(() => discardQuestionDraft(a, id.parse(versionId)));
  if (r.ok) redirect(`/admin/questions/${questionId}`);
  return r;
}
