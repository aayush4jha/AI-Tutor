/**
 * Checks that every lecture board fits: nothing past the board's edges or out of its column, and no clipped or
 * overlapping diagram labels. Renders each scene's final state from the source files through a running
 * DEVELOPMENT server (`npm run dev`), so edits are checked as soon as they are saved.
 *   npx tsx scripts/lectures-layout-check.ts [--base http://localhost:3000] [--only <topic-slug>]
 */
import { chromium } from "@playwright/test";
import { authoredChapters } from "../content/index";

const arg = (name: string) => {
  const i = process.argv.indexOf(`--${name}`);
  return i >= 0 ? process.argv[i + 1] : undefined;
};
const base = arg("base") ?? "http://localhost:3000";
const only = arg("only");

const topics = authoredChapters.flatMap((c) => Object.keys(c.lectures ?? {})).filter((t) => !only || t === only);
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1280, height: 720 } });
let problems = 0;
for (const topic of topics) {
  const response = await page.goto(`${base}/render/lecture/source/${topic}`, { waitUntil: "networkidle" });
  if (!response?.ok()) throw new Error(`${topic}: preview returned ${response?.status()} (is \`npm run dev\` running at ${base}?)`);
  await page.waitForFunction(() => window.__lectureReady === true);
  const report = await page.evaluate(() => window.__checkLectureLayout!());
  console.log(`${report.length ? "✗" : "✓"} ${topic}`);
  for (const r of report) {
    console.log(`    ${r.scene}`);
    for (const issue of r.issues) console.log(`      - ${issue}`);
    problems += r.issues.length;
  }
}
await browser.close();
console.log(problems ? `\n${problems} layout problem(s).` : "\nAll boards fit.");
process.exit(problems ? 1 : 0);
