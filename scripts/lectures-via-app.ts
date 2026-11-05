/**
 * Renders lecture narration (and optionally exports MP4s) through a RUNNING app, by driving its admin
 * console — use this when the embedded database is held by `npm run dev`.
 *   npx tsx scripts/lectures-via-app.ts --base http://localhost:3000 [--export | --reexport]
 * --reexport re-records every lecture's MP4 (e.g. after a change to the board renderer).
 */
import { chromium, type Page } from "@playwright/test";
import { DEMO_PASSWORD, DEMO_USERS } from "../src/server/db/seed/demo-users";

const arg = (name: string, fallback: string) => {
  const i = process.argv.indexOf(`--${name}`);
  return i >= 0 ? process.argv[i + 1]! : fallback;
};
const base = arg("base", "http://localhost:3000");
const reexport = process.argv.includes("--reexport");
const withExport = reexport || process.argv.includes("--export");

async function counts(page: Page) {
  await page.goto(`${base}/admin/content`);
  const text = await page.locator("main").innerText();
  const n = /Narration (\d+)\/(\d+)/.exec(text);
  const v = /Video (\d+)\/(\d+)/.exec(text);
  return { narration: Number(n?.[1]), video: Number(v?.[1]), total: Number(n?.[2]), running: /job\(s\) running/.test(text), failed: /(\d+) failed job/.exec(text)?.[1] };
}

async function waitUntil(page: Page, done: (c: Awaited<ReturnType<typeof counts>>) => boolean, label: string) {
  const started = Date.now();
  for (;;) {
    const c = await counts(page);
    process.stdout.write(`\r${label}: narration ${c.narration}/${c.total}, video ${c.video}/${c.total}${c.running ? " (running)" : ""}   `);
    if (!c.running && (done(c) || c.failed)) return c;
    if (Date.now() - started > 60 * 60 * 1000) throw new Error("Timed out");
    await page.waitForTimeout(5000);
  }
}

const browser = await chromium.launch();
const page = await browser.newPage();
await page.goto(`${base}/login`, { waitUntil: "load" });
await page.getByLabel("Email").fill(DEMO_USERS.admin.email);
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
      await page.getByLabel("Email").fill(DEMO_USERS["admin"].email);
      await page.getByLabel("Password").fill(DEMO_PASSWORD);
    }
  }
}

/** Clicks a bulk button unless it is disabled because there is nothing left to do. */
async function press(name: string) {
  await page.goto(`${base}/admin/content`);
  const button = page.getByRole("button", { name });
  if (await button.isDisabled()) return;
  await button.click();
  await page.waitForTimeout(1500);
}

await press("Render missing narration");
let c = await waitUntil(page, (x) => x.narration === x.total, "Rendering");
if (reexport) {
  // Queue each published lecture version from its own page; the runner works through them one at a time.
  await page.goto(`${base}/admin/content`);
  const items = await page.locator("tr", { hasText: "Video lecture" }).locator('a[href^="/admin/content/"]').evaluateAll((as) => as.map((a) => a.getAttribute("href")!));
  for (const href of items) {
    await page.goto(`${base}${href}`);
    await page.locator('a[href*="/admin/content/versions/"]').first().click();
    await page.getByRole("button", { name: /export video/i }).click();
    await page.getByText(/queued|processing/i).first().waitFor();
  }
  c = await waitUntil(page, (x) => x.video === x.total, "Re-exporting");
} else if (withExport) {
  await press("Export all videos");
  c = await waitUntil(page, (x) => x.video === x.total, "Exporting");
}
console.log(`\nDone: narration ${c.narration}/${c.total}, video ${c.video}/${c.total}${c.failed ? `, ${c.failed} failed job(s)` : ""}.`);
await browser.close();
