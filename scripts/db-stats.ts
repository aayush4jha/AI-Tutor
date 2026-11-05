/** Prints curriculum, content and question-bank coverage — a quick health check after seeding or imports. */
import "./load-env";
import { sql } from "drizzle-orm";
import { getDatabaseHandle } from "@/server/db";

const { db, close } = getDatabaseHandle();
const rows = async (query: string) => {
  const result = (await db.execute(sql.raw(query))) as unknown as { rows?: unknown[] } | unknown[];
  return Array.isArray(result) ? result : (result.rows ?? []);
};

console.log("Curriculum by subject");
console.table(
  await rows(`select s.name as subject, count(distinct u.id)::int as units, count(distinct c.id)::int as chapters,
    count(distinct t.id)::int as topics, count(distinct c.id) filter (where c.availability = 'available')::int as available_chapters
    from subjects s join units u on u.subject_id = s.id join chapters c on c.unit_id = u.id
    left join topics t on t.chapter_id = c.id group by s.name, s.display_order order by s.display_order`),
);
console.log("Syllabus mappings");
console.table(
  await rows(`select sv.exam, sv.year, count(m.topic_id)::int as topics from syllabus_versions sv
    left join topic_syllabus_mappings m on m.syllabus_version_id = sv.id where sv.is_current group by sv.exam, sv.year`),
);
console.log("Published content");
console.table(await rows(`select kind, count(*)::int as items from content_items where published_version_id is not null group by kind order by kind`));
console.log("Question bank (published)");
console.table(
  await rows(`select q.usage, qv.type, count(*)::int as questions from questions q join question_versions qv on qv.id = q.published_version_id
    group by q.usage, qv.type order by q.usage, qv.type`),
);
await close();
