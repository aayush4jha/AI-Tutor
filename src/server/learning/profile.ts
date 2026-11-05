import { eq } from "drizzle-orm";
import { z } from "zod";
import { getDb } from "@/server/db";
import { studentProfiles } from "@/server/db/schema";

const currentYear = new Date().getUTCFullYear();

export const profileSchema = z.object({
  classStatus: z.enum(["class_11", "class_12", "dropper"], { message: "Choose your class." }),
  targetExam: z.enum(["jee_main", "jee_main_advanced"], { message: "Choose your target exam." }),
  targetYear: z.coerce.number().int().min(currentYear).max(currentYear + 4),
  prepLevel: z.enum(["beginner", "intermediate", "advanced"], { message: "Choose where you are now." }),
  dailyStudyHours: z.coerce.number().min(0.5, "At least half an hour.").max(16, "At most 16 hours."),
  preferredLanguage: z.enum(["en", "hi", "hinglish"]),
  weakSubjects: z.array(z.enum(["physics", "chemistry", "mathematics"])).max(3).default([]),
});
export type ProfileInput = z.input<typeof profileSchema>;

export function profileFromForm(formData: FormData): ProfileInput {
  return {
    classStatus: String(formData.get("classStatus") ?? "") as ProfileInput["classStatus"],
    targetExam: String(formData.get("targetExam") ?? "") as ProfileInput["targetExam"],
    targetYear: Number(formData.get("targetYear")),
    prepLevel: String(formData.get("prepLevel") ?? "") as ProfileInput["prepLevel"],
    dailyStudyHours: Number(formData.get("dailyStudyHours")),
    preferredLanguage: String(formData.get("preferredLanguage") ?? "en") as ProfileInput["preferredLanguage"],
    weakSubjects: formData.getAll("weakSubjects").map(String) as ProfileInput["weakSubjects"],
  };
}

export async function saveStudentProfile(userId: string, raw: ProfileInput, options: { completeOnboarding?: boolean } = {}) {
  const input = profileSchema.parse(raw);
  await getDb()
    .update(studentProfiles)
    .set({ ...input, ...(options.completeOnboarding ? { onboardingCompletedAt: new Date() } : {}) })
    .where(eq(studentProfiles.userId, userId));
}
