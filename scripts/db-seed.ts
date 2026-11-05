import "./load-env";
import { authoredChapters } from "../content/index";
import { getDatabaseHandle } from "@/server/db";
import { DEMO_PASSWORD, DEMO_USERS } from "@/server/db/seed/demo-users";
import { seedDatabase } from "@/server/db/seed";
import { loadSyllabusFile } from "@/server/db/seed/syllabus";
import { subjects } from "@/server/db/schema";

if (process.env.NODE_ENV === "production") {
  console.error("Refusing to seed demo data with NODE_ENV=production.");
  process.exit(1);
}

const handle = getDatabaseHandle();
const existing = await handle.db.select({ id: subjects.id }).from(subjects).limit(1);
if (existing.length > 0) {
  console.log("Database already seeded. Run `npm run db:reset` to start fresh.");
  await handle.close();
  process.exit(0);
}

const syllabus = loadSyllabusFile();
if (!syllabus) console.warn("No content/syllabus/jee-syllabus.json found — seeding the pilot chapter only.");
await seedDatabase(handle.db, { syllabus, chapters: authoredChapters, demoUsers: true, log: (m) => console.log(`  • ${m}`) });
await handle.close();

console.log("\nSeeded. Demo accounts (password for all: %s):", DEMO_PASSWORD);
for (const u of Object.values(DEMO_USERS)) console.log(`  ${u.role.padEnd(9)} ${u.email}`);
