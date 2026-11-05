/**
 * Drives the main flows on a running server and captures screenshots for visual QA.
 *   npx tsx scripts/visual-tour.ts --base http://localhost:3000 --out .data/tour
 * Uses a brand-new student account each run so screenshots show real, freshly created data.
 */
import fs from "node:fs";
import path from "node:path";
import { chromium, type Page } from "@playwright/test";
import { DEMO_PASSWORD, DEMO_USERS } from "../src/server/db/seed/demo-users";

const arg = (name: string, fallback: string) => {
  const i = process.argv.indexOf(`--${name}`);
  return i >= 0 ? process.argv[i + 1]! : fallback;
};
const base = arg("base", "http://localhost:3000");
const out = arg("out", ".data/tour");
fs.mkdirSync(out, { recursive: true });

const browser = await chromium.launch();
async function shoot(page: Page, name: string, full = true) {
  await page.waitForLoadState("networkidle");
  await page.screenshot({ path: path.join(out, `${name}.png`), fullPage: full });
  console.log(name);
}

// Student flow (desktop, light).
{
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 960 } });
  const page = await ctx.newPage();
  await page.goto(`${base}/signup`);
  await page.getByLabel("Full name").fill("Tour Student");
  await page.getByLabel("Email").fill(`tour-${Date.now()}@example.test`);
  await page.getByLabel("Password").fill("a sensible passphrase");
  await page.getByLabel("Date of birth").fill("2005-05-05");
  await page.getByRole("button", { name: "Create account" }).click();
  await page.waitForURL(/onboarding/);
  await shoot(page, "01-onboarding");
  await page.getByText("Class 12", { exact: true }).click();
  await page.getByText("JEE Main + Advanced", { exact: true }).click();
  await page.getByText("Some practice", { exact: true }).click();
  await page.getByRole("button", { name: "Continue to my dashboard" }).click();
  await page.waitForURL(/dashboard/);

  await page.goto(`${base}/learn/physics/motion-in-a-straight-line/free-fall/practice`);
  await page.getByRole("button", { name: /show a hint/ }).click();
  await page.getByRole("main").getByRole("radio").nth(2).click();
  await page.getByRole("button", { name: "Check answer" }).click();
  await page.getByText("Your mastery of this topic").waitFor();
  await shoot(page, "02-practice-result");

  await page.goto(`${base}/learn`);
  await shoot(page, "03-syllabus", false);
  await page.goto(`${base}/learn/physics/motion-in-a-straight-line/formulas`);
  await shoot(page, "04-formulas", false);

  await page.goto(`${base}/tests`);
  await page.getByRole("link", { name: "Start" }).first().click();
  await shoot(page, "05-test-overview");
  await page.getByRole("button", { name: "Start the test" }).click();
  await page.waitForURL(/exam/);
  for (let i = 0; i < 6; i++) {
    await page.getByRole("main").getByRole("radio").nth(i % 4).click();
    await page.getByRole("button", { name: "Save & next" }).click();
  }
  await page.getByRole("button", { name: "Mark for review & next" }).click();
  await page.getByText("All answers saved").waitFor();
  await shoot(page, "06-exam", false);
  await page.getByRole("button", { name: "Submit", exact: true }).click();
  await shoot(page, "07-exam-submit-dialog", false);
  await page.getByRole("button", { name: "Submit now" }).click();
  await page.waitForURL(/attempts/);
  await shoot(page, "08-analysis");

  await page.goto(`${base}/doubts`);
  await shoot(page, "09-doubts", false);
  await page.goto(`${base}/progress`);
  await shoot(page, "10-progress");
  await page.goto(`${base}/dashboard`);
  await shoot(page, "11-dashboard-after-activity");
  await page.goto(`${base}/settings`);
  await shoot(page, "12-settings");
  await ctx.close();
}

// Dark mode + mobile.
{
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, colorScheme: "dark" });
  const page = await ctx.newPage();
  await page.goto(`${base}/login`);
  await page.getByLabel("Email").fill(DEMO_USERS.student.email);
  await page.getByLabel("Password").fill(DEMO_PASSWORD);
  await page.getByRole("button", { name: "Sign in" }).click();
  await page.waitForURL(/dashboard/);
  await shoot(page, "13-mobile-dark-dashboard", false);
  await page.goto(`${base}/learn/physics/motion-in-a-straight-line/variable-acceleration`);
  await shoot(page, "14-mobile-dark-lesson", false);
  await ctx.close();
}

// Admin views.
{
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 960 } });
  const page = await ctx.newPage();
  await page.goto(`${base}/login`);
  await page.getByLabel("Email").fill(DEMO_USERS.admin.email);
  await page.getByLabel("Password").fill(DEMO_PASSWORD);
  await page.getByRole("button", { name: "Sign in" }).click();
  await page.waitForURL(/admin/);
  await shoot(page, "15-admin-overview", false);
  await page.goto(`${base}/admin/curriculum`);
  await shoot(page, "16-admin-curriculum", false);
  await page.goto(`${base}/admin/questions`);
  await shoot(page, "17-admin-questions", false);
  await page.goto(`${base}/admin/questions?q=phy-msl-ff-p1`);
  await page.getByRole("link", { name: /phy-msl-ff-p1/ }).click();
  await shoot(page, "18-admin-question", false);
  await page.goto(`${base}/admin/content`);
  await page.getByRole("link", { name: "Acceleration", exact: true }).click();
  await page.getByRole("button", { name: "New draft from published" }).click();
  await page.waitForURL(/versions/);
  await page.getByRole("button", { name: /^\s*2\s*concept/ }).first().click().catch(() => {});
  await shoot(page, "19-admin-lesson-editor", false);
  await ctx.close();
}
await browser.close();
