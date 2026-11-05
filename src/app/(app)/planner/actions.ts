"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";
import { requireStudent } from "@/server/auth/current-user";
import { type ActionResult, runAction } from "@/server/platform/action";
import { openPlanTest } from "@/server/planning/plan-tests";
import { getPlanSettings, replanFromNextWeek, savePlanSettings, setPlanItemStatus } from "@/server/planning/service";

export async function setPlanItemAction(input: { key: string; date: string; status: "done" | "skipped" | null }) {
  const user = await requireStudent("/planner");
  await setPlanItemStatus(user.id, z.object({ key: z.string().min(1).max(200), date: z.string(), status: z.enum(["done", "skipped"]).nullable() }).parse(input));
  revalidatePath("/planner");
  revalidatePath("/dashboard");
}

export async function replanAction() {
  const user = await requireStudent("/planner");
  const r = await replanFromNextWeek(user);
  redirect(`/planner?replanned=${encodeURIComponent(r.startDate)}`);
}

/** Opens (assembling if needed) the test for a plan item, or comes back to the plan with the reason it can't open yet. */
export async function openPlanTestAction(key: string, date: string) {
  const user = await requireStudent("/planner");
  const r = await openPlanTest(user, key);
  if ("testId" in r) redirect(`/tests/${r.testId}`);
  redirect(`/planner?day=${encodeURIComponent(date)}&notice=${encodeURIComponent(r.unavailable)}`);
}

const hhmm = z.string().regex(/^\d{2}:\d{2}$/);

/** Plan settings from the form. Exam and holiday dates are stored only where they differ from the estimate. */
export async function savePlanSettingsAction(_prev: ActionResult<unknown>, form: FormData): Promise<ActionResult<unknown>> {
  const user = await requireStudent("/planner/settings");
  const r = await runAction(async () => {
    const current = await getPlanSettings(user);
    const overrides: Record<string, { from: string; to: string }> = {};
    for (const [name, value] of form.entries()) {
      const m = /^window:(.+):from$/.exec(name);
      if (!m || typeof value !== "string") continue;
      const to = form.get(`window:${m[1]}:to`);
      const estimate = form.get(`window:${m[1]}:estimate`);
      if (typeof to === "string" && value && to && `${value}|${to}` !== estimate) overrides[m[1]!] = { from: value, to };
    }
    return savePlanSettings(user.id, {
      programme: form.get("programme"),
      targetYear: Number(form.get("targetYear")),
      targetExam: form.get("targetExam"),
      startDate: form.get("startDate"),
      classDays: form.getAll("classDays").map(Number),
      classStart: hhmm.parse(form.get("classStart")),
      classesPerDay: Number(form.get("classesPerDay")),
      school: { start: form.get("schoolStart") ?? current.settings.school.start, end: form.get("schoolEnd") ?? current.settings.school.end },
      overrides,
    });
  });
  if (!r.ok) return r;
  revalidatePath("/planner");
  redirect("/planner?saved=1");
}
