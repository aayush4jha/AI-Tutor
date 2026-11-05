import { eq } from "drizzle-orm";
import { authoredChapters } from "@content/index";
import { createDatabase } from "@/server/db/connection";
import { getDb, setDatabaseHandle } from "@/server/db";
import { seedDatabase } from "@/server/db/seed";
import { loadSyllabusFile } from "@/server/db/seed/syllabus";
import { studentProfiles, users } from "@/server/db/schema";
import { hashPassword } from "@/server/auth/password";
import type { SessionUser } from "@/server/auth/sessions";

/** A fresh, migrated, seeded in-memory Postgres for one test file (`syllabus: true` adds all 93 chapters). */
export async function createTestDatabase(options: { content?: boolean; syllabus?: boolean } = {}) {
  const handle = createDatabase("pglite://memory");
  await handle.migrate();
  setDatabaseHandle(handle);
  const seed = await seedDatabase(handle.db, {
    syllabus: options.syllabus ? loadSyllabusFile() : null,
    chapters: options.content === false ? [] : authoredChapters,
    demoUsers: true,
  });
  return { handle, seed };
}

let counter = 0;
/** Creates an onboarded adult student and returns the SessionUser shape services expect. */
export async function createStudent(name = "Test Student"): Promise<SessionUser & { profile: NonNullable<SessionUser["profile"]> }> {
  const db = getDb();
  const [user] = await db
    .insert(users)
    .values({ email: `student${++counter}-${Date.now()}@example.test`, name, passwordHash: await hashPassword("correct horse battery"), role: "student" })
    .returning();
  const [profile] = await db
    .insert(studentProfiles)
    .values({
      userId: user!.id,
      dateOfBirth: "2006-01-01",
      classStatus: "class_12",
      targetExam: "jee_main_advanced",
      targetYear: 2027,
      prepLevel: "intermediate",
      dailyStudyHours: 5,
      onboardingCompletedAt: new Date(),
    })
    .returning();
  return { id: user!.id, email: user!.email, name: user!.name, role: "student", profile: profile! };
}

export async function getUserByEmail(email: string) {
  const [u] = await getDb().select().from(users).where(eq(users.email, email));
  return u!;
}
