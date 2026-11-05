"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { requireUser } from "@/server/auth/current-user";
import { assertCan, can } from "@/server/auth/permissions";
import { kickInlineJobRunner } from "@/server/jobs/inline-runner";
import { enqueueJob } from "@/server/jobs/queue";
import { enqueueMissingNarration, enqueueVideoExports } from "@/server/lectures/admin";
import { getLectureAssets } from "@/server/lectures/service";
import { runAction } from "@/server/platform/action";
import { conflict } from "@/server/platform/errors";

async function staff() {
  const user = await requireUser("/admin");
  if (!can(user, "content.author")) assertCan(user, "content.review");
  return user;
}

export async function renderNarrationAction(versionId: string, force: boolean) {
  const user = await staff();
  const r = await runAction(async () => {
    await enqueueJob("lecture.narration", { versionId: z.uuid().parse(versionId), force }, user.id);
    kickInlineJobRunner();
  }, "Narration queued.");
  revalidatePath(`/admin/content/versions/${versionId}`);
  return r;
}

export async function exportVideoAction(versionId: string) {
  const user = await staff();
  const r = await runAction(async () => {
    const { narration } = await getLectureAssets(z.uuid().parse(versionId));
    if (narration?.status !== "ready") throw conflict("Render the narration first.");
    await enqueueJob("lecture.video", { versionId }, user.id);
    kickInlineJobRunner();
  }, "Video export queued.");
  revalidatePath(`/admin/content/versions/${versionId}`);
  return r;
}

export async function renderAllNarrationAction() {
  const user = await staff();
  const r = await runAction(async () => {
    const n = await enqueueMissingNarration(user.id);
    kickInlineJobRunner();
    return n;
  });
  revalidatePath("/admin/content");
  return r.ok ? { ...r, message: r.data ? `Queued narration for ${r.data} lecture(s).` : "All published lectures already have narration." } : r;
}

export async function exportAllVideosAction() {
  const user = await staff();
  const r = await runAction(async () => {
    const n = await enqueueVideoExports(user.id);
    kickInlineJobRunner();
    return n;
  });
  revalidatePath("/admin/content");
  return r.ok ? { ...r, message: r.data ? `Queued ${r.data} video export(s).` : "Nothing to export (videos need rendered narration)." } : r;
}
