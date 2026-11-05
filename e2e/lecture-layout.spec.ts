import { expect, test } from "@playwright/test";
import { renderTokenWith } from "../src/server/media/render-token";
import { E2E_APP_SECRET, signIn } from "./helpers";

/**
 * Every scene of every published lecture fits its board: nothing below the visible area or out of its column,
 * and no clipped or overlapping diagram labels. (The script validator can't see rendered sizes.)
 */
test("every lecture board fits on screen", async ({ page }) => {
  test.setTimeout(180_000);
  await signIn(page, "admin");
  await page.goto("/admin/content");
  const items = await page.locator("tr", { hasText: "Video lecture" }).locator('a[href^="/admin/content/"]').evaluateAll((as) => as.map((a) => a.getAttribute("href")!));
  expect(items.length).toBeGreaterThanOrEqual(8);

  const problems: string[] = [];
  for (const href of items) {
    await page.goto(href);
    const versionHref = await page.locator('a[href*="/admin/content/versions/"]').first().getAttribute("href");
    const versionId = versionHref!.split("/").pop()!;
    const token = renderTokenWith(E2E_APP_SECRET, versionId, Date.now() + 10 * 60 * 1000);
    await page.goto(`/render/lecture/${versionId}?token=${encodeURIComponent(token)}`);
    await page.waitForFunction(() => window.__lectureReady === true);
    const report = await page.evaluate(() => window.__checkLectureLayout!());
    for (const r of report) problems.push(...r.issues.map((i) => `${href} · ${r.scene}: ${i}`));
  }
  expect(problems).toEqual([]);
});

test("the render page refuses requests without a valid token", async ({ page }) => {
  await signIn(page, "admin");
  await page.goto("/admin/content");
  const href = await page.locator("tr", { hasText: "Video lecture" }).locator('a[href^="/admin/content/"]').first().getAttribute("href");
  await page.goto(href!);
  const versionId = (await page.locator('a[href*="/admin/content/versions/"]').first().getAttribute("href"))!.split("/").pop()!;
  const forged = renderTokenWith("not-the-server-secret-0000", versionId, Date.now() + 60_000);
  const expired = renderTokenWith(E2E_APP_SECRET, versionId, Date.now() - 1000);
  for (const token of ["", forged, expired]) {
    const response = await page.goto(`/render/lecture/${versionId}?token=${encodeURIComponent(token)}`);
    expect(response?.status()).toBe(404);
  }
  // The from-source preview is a development tool and doesn't exist in production builds.
  expect((await page.goto("/render/lecture/source/position-and-displacement"))?.status()).toBe(404);
});
