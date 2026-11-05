import fs from "node:fs";
import path from "node:path";
import { z } from "zod";

const examTag = z.enum(["jee_main", "jee_advanced"]);

export const syllabusFileSchema = z.object({
  retrievedAt: z.string(),
  syllabusYear: z.object({ jee_main: z.number().int(), jee_advanced: z.number().int() }),
  sources: z.array(
    z.object({ exam: examTag, year: z.number().int(), title: z.string(), url: z.string(), primary: z.boolean(), notes: z.string().optional() }),
  ),
  examPatterns: z.array(z.object({ exam: examTag, year: z.number().int(), summary: z.string(), sourceUrl: z.string() })).optional(),
  subjects: z.array(
    z.object({
      slug: z.string(),
      name: z.string(),
      units: z.array(
        z.object({
          slug: z.string(),
          name: z.string(),
          division: z.string().optional(),
          officialRefs: z.record(z.string(), z.string().optional()).optional(),
          chapters: z.array(
            z.object({
              slug: z.string(),
              name: z.string(),
              classLevel: z.union([z.literal(11), z.literal(12)]),
              exams: z.array(examTag),
              topics: z.array(z.object({ slug: z.string(), name: z.string(), exams: z.array(examTag), officialText: z.string().optional() })),
            }),
          ),
        }),
      ),
    }),
  ),
  differences: z.array(z.unknown()).optional(),
  uncertainties: z.array(z.string()).optional(),
});

export type SyllabusFile = z.infer<typeof syllabusFileSchema>;

export function loadSyllabusFile(): SyllabusFile | null {
  const file = path.resolve(process.cwd(), "content/syllabus/jee-syllabus.json");
  if (!fs.existsSync(file)) return null;
  return syllabusFileSchema.parse(JSON.parse(fs.readFileSync(file, "utf8")));
}
