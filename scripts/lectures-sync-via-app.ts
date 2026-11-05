/**
 * Publishes edited lecture scripts (content/…/lectures/*.ts) to a RUNNING app through its content workflow:
 * the demo educator drafts and submits each changed lecture, the demo reviewer approves and publishes it.
 * Lectures whose published script already matches the source are left alone. Publishing queues narration,
 * which is reused from cache when no cue's narration changed. Demo environments only (uses demo accounts).
 *   npx tsx scripts/lectures-sync-via-app.ts --base http://localhost:3000 [--note "What changed"]
 */
import { type Browser, chromium, type Page } from "@playwright/test";
import { authoredChapters } from "../content/index";
import { lectureBodySchema } from "../src/lib/content/lecture-schema";
import { DEMO_PASSWORD, DEMO_USERS } from "../src/server/db/seed/demo-users";

const arg = (name: string) => {
  const i = process.argv.indexOf(`--${name}`);
  return i >= 0 ? process.argv[i + 1] : undefined;
};
const base = arg("base") ?? "http://localhost:3000";
const note = arg("note") ?? "Updated from the source script.";

/** Canonical JSON: Postgres jsonb doesn't keep object key order (e.g. a cue's `steps` map), so sort keys first. */
const canonical = (value: unknown): unknown =>
  Array.isArray(value)
    ? value.map(canonical)
    : value && typeof value === "object"
      ? Object.fromEntries(Object.entries(value).sort(([a], [b]) => a.localeCompare(b)).map(([k, v]) => [k, canonical(v)]))
      : value;
const normalise = (body: unknown) => JSON.stringify(canonical(lectureBodySchema.parse(body)));

async function signedIn(browser: Browser, role: "educator" | "reviewer") {
  const page = await browser.newPage();
  page.on("dialog", (d) => void d.accept());
  await page.goto(`${base}/login`, { waitUntil: "load" });
  await page.getByLabel("Email").fill(DEMO_USERS[role].email);
  await page.getByLabel("Password").fill(DEMO_PASSWORD);
  // A freshly started dev server may still be hydrating the form; retry the submit until it lands.
  for (let attempt = 0; ; attempt++) {
    await page.getByRole("button", { name: "Sign in" }).click();
    try {
      await page.waitForURL(/\/admin/, { timeout: 10_000 });
      break;
    } catch (error) {
      if (attempt === 5) throw error;
      if (!(await page.getByLabel("Password").inputValue())) {
        await page.getByLabel("Email").fill(DEMO_USERS[role].email);
        await page.getByLabel("Password").fill(DEMO_PASSWORD);
      }
    }
  }
  return page;
}

async function openItem(page: Page, title: string) {
  await page.goto(`${base}/admin/content`);
  await page.locator("tr", { hasText: "Video lecture" }).getByRole("link", { name: title, exact: true }).click();
  await page.waitForURL(/\/admin\/content\/[0-9a-f-]{36}$/);
}

/** Status of the newest version, read from the item page's version table. */
async function latestStatus(page: Page) {
  return (await page.locator("tbody tr").first().locator("td").nth(1).innerText()).trim();
}

/** Waits until the server reports the newest version in `status` (button labels change before the action lands). */
async function waitForStatus(page: Page, itemUrl: string, status: string) {
  for (let i = 0; i < 60; i++) {
    await page.goto(itemUrl);
    if ((await latestStatus(page)) === status) return;
    await page.waitForTimeout(500);
  }
  throw new Error(`${itemUrl}: newest version never reached "${status}"`);
}

const REVIEW_NOTE = "Automated demo review by scripts/lectures-sync-via-app.ts: schema, layout and narration checks only. Not a subject-expert review.";

const lectures = authoredChapters.flatMap((c) =>
  Object.values(c.lectures ?? {}).map((l) => ({ title: l.title, body: lectureBodySchema.parse({ summary: l.summary, scenes: l.scenes }) })),
);

const browser = await chromium.launch();
const educator = await signedIn(browser, "educator");
const reviewer = await signedIn(browser, "reviewer");

async function approveAndPublish(versionUrl: string, itemUrl: string) {
  await reviewer.goto(versionUrl);
  if (await reviewer.getByRole("button", { name: "Record review" }).isVisible()) {
    await reviewer.getByRole("radio", { name: /^Approve/ }).check();
    await reviewer.locator("#review-notes").fill(REVIEW_NOTE);
    await reviewer.getByRole("button", { name: "Record review" }).click();
    await waitForStatus(reviewer, itemUrl, "Approved");
    await reviewer.goto(versionUrl);
  }
  await reviewer.getByRole("button", { name: "Publish to students" }).click();
  await waitForStatus(reviewer, itemUrl, "Published");
}

let published = 0;
for (const lecture of lectures) {
  await openItem(educator, lecture.title);
  const itemUrl = educator.url();
  // Finish anything an interrupted run left behind: an approved or in-review version goes out first.
  const pending = await latestStatus(educator);
  if (pending === "Approved" || pending === "In review") {
    const versionUrl = await educator.locator('tbody tr a[href*="/admin/content/versions/"]').first().getAttribute("href");
    await approveAndPublish(new URL(versionUrl!, base).href, itemUrl);
    await openItem(educator, lecture.title);
    published += 1;
    console.log(`✓ ${lecture.title}: published the pending ${pending.toLowerCase()} version`);
  }
  await educator.getByRole("button", { name: "New draft from published" }).click();
  await educator.waitForURL(/\/admin\/content\/versions\//);
  const current = await educator.locator("#lecture-json").inputValue();
  if (normalise(JSON.parse(current)) === normalise(lecture.body)) {
    await educator.getByRole("button", { name: "Discard draft" }).click();
    await educator.waitForURL(/\/admin\/content\/[0-9a-f-]{36}$/);
    console.log(`= ${lecture.title}: published version matches the source`);
    continue;
  }
  const versionUrl = educator.url();
  await educator.locator("#lecture-json").fill(JSON.stringify(lecture.body, null, 2));
  await educator.locator("#lecture-note").fill(note);
  await educator.getByRole("button", { name: "Save draft" }).click();
  await educator.getByText("Draft saved").waitFor();
  await educator.getByRole("button", { name: "Submit for review" }).click();
  await waitForStatus(educator, itemUrl, "In review");
  await approveAndPublish(versionUrl, itemUrl);
  published += 1;
  console.log(`✓ ${lecture.title}: published`);
}
await browser.close();
console.log(`\n${published} lecture(s) published. Narration is queued automatically; export videos with lectures-via-app.ts --export.`);
