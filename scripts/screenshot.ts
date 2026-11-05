/**
 * Visual QA helper: signs in as a demo account and captures pages.
 *   npx tsx scripts/screenshot.ts --as student --out .data/shots /dashboard /learn
 * Options: --base http://localhost:3000  --as student|educator|reviewer|admin|none  --mobile  --dark  --full
 */
import fs from "node:fs";
import path from "node:path";
import { chromium } from "@playwright/test";
import { DEMO_PASSWORD, DEMO_USERS } from "../src/server/db/seed/demo-users";

const args = process.argv.slice(2);
const flag = (name: string) => args.includes(`--${name}`);
const option = (name: string, fallback: string) => {
  const i = args.indexOf(`--${name}`);
  return i >= 0 && args[i + 1] ? args[i + 1]! : fallback;
};
const base = option("base", "http://localhost:3000");
const as = option("as", "student");
const out = option("out", ".data/shots");
const paths = args.filter((a, i) => a.startsWith("/") && !["--out", "--base", "--as"].includes(args[i - 1] ?? ""));

fs.mkdirSync(out, { recursive: true });
const browser = await chromium.launch();
const context = await browser.newContext({
  viewport: flag("mobile") ? { width: 390, height: 844 } : { width: 1440, height: 1000 },
  deviceScaleFactor: flag("mobile") ? 2 : 1,
  colorScheme: flag("dark") ? "dark" : "light",
});
const page = await context.newPage();
if (as !== "none") {
  const user = DEMO_USERS[as as keyof typeof DEMO_USERS];
  await page.goto(`${base}/login`);
  await page.fill("#email", user.email);
  await page.fill("#password", DEMO_PASSWORD);
  await Promise.all([page.waitForURL((u) => !u.pathname.startsWith("/login")), page.click("button[type=submit]")]);
}
for (const p of paths) {
  await page.goto(`${base}${p}`, { waitUntil: "networkidle" });
  const file = path.join(out, `${p.replace(/[^a-z0-9]+/gi, "_").replace(/^_|_$/g, "") || "home"}${flag("mobile") ? "-m" : ""}${flag("dark") ? "-dark" : ""}.png`);
  await page.screenshot({ path: file, fullPage: flag("full") });
  console.log(file);
}
await browser.close();
