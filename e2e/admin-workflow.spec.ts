import { expect, test } from "@playwright/test";
import { signIn, signOut } from "./helpers";

test("an educator's edit reaches students only after a different reviewer approves and publishes it", async ({ page }) => {
  await signIn(page, "educator");
  await expect(page).toHaveURL(/\/admin/);
  await page.goto("/admin/content");
  // The lesson, not the lecture of the same name.
  await page.locator("tr", { hasText: "Lesson" }).getByRole("link", { name: "Motion Under Gravity", exact: true }).click();
  await page.getByRole("button", { name: "New draft from published" }).click();
  await expect(page).toHaveURL(/\/admin\/content\/versions\//);
  const versionUrl = page.url();

  await page.getByLabel("Change note").fill("Clarify the sign convention in the overview");
  await page.getByRole("button", { name: "Save draft" }).click();
  await expect(page.getByText("Draft saved.")).toBeVisible();
  await page.getByRole("button", { name: "Submit for review" }).click();
  await expect(page.getByText("In review").first()).toBeVisible();

  await signOut(page);
  await signIn(page, "reviewer");
  await page.goto(versionUrl);
  await page.getByText("Approve", { exact: true }).click();
  await page.getByRole("button", { name: "Record review" }).click();
  await page.getByRole("button", { name: "Publish to students" }).click();
  await expect(page.getByText("This is the version students see.")).toBeVisible();

  // Reviewers can't read the audit log; admins can, and the publication is recorded there.
  await page.goto("/admin/audit");
  await expect(page).not.toHaveURL(/\/admin\/audit/);
  await signOut(page);
  await signIn(page, "admin");
  await page.goto("/admin/audit");
  await expect(page.getByText(/Published v2 of "Motion Under Gravity"/).first()).toBeVisible();
});

test("roles and private data are enforced on the server", async ({ page }) => {
  await page.goto("/dashboard");
  await expect(page).toHaveURL(/\/login\?next=%2Fdashboard/);

  await signIn(page, "student");
  await page.goto("/admin");
  await expect(page).not.toHaveURL(/\/admin/);

  // Someone else's (or a non-existent) attempt is indistinguishable: not found.
  await page.goto("/tests/attempts/00000000-0000-4000-8000-000000000000");
  await expect(page.getByRole("heading", { name: "We couldn't find that page" })).toBeVisible();
  const malformed = await page.goto("/exam/not-a-uuid");
  expect(malformed?.status()).toBe(404);
});
