import { expect, test } from "@playwright/test";
import { completeOnboarding, signUpAdult } from "./helpers";

test("a new student gets a full course plan, ticks off work, and adjusts class days and exam dates", async ({ page }) => {
  await signUpAdult(page);
  await completeOnboarding(page);

  // Today's plan sits on the dashboard and leads to the full plan.
  await expect(page.getByRole("heading", { name: "Today's plan" })).toBeVisible();
  await page.getByRole("link", { name: "Open my plan" }).click();
  await expect(page).toHaveURL(/\/planner$/);
  await expect(page.getByRole("heading", { level: 1, name: "My course plan" })).toBeVisible();
  await expect(page.getByText("This plan uses defaults from your profile")).toBeVisible();
  await expect(page.getByRole("heading", { name: "The whole course" })).toBeVisible();
  await expect(page.getByText("JEE Main · session 1").first()).toBeVisible();
  await expect(page.getByText(/Classes on Monday, Wednesday, Friday, Saturday/)).toBeVisible();
  await expect(page.getByText("Two-year course (Class 11 + 12)")).toBeVisible();

  // Ticking an item is saved.
  const tick = page.getByRole("button", { name: /^Mark “.+” done$/ }).first();
  const label = (await tick.getAttribute("aria-label"))!.replace(/^Mark /, "").replace(/ done$/, "");
  await tick.click();
  await expect(page.getByRole("button", { name: `Mark ${label} not done` })).toHaveAttribute("aria-pressed", "true");
  await page.reload();
  await expect(page.getByRole("button", { name: `Mark ${label} not done` })).toHaveAttribute("aria-pressed", "true");

  // Three class days and a real school exam date rebuild the plan.
  await page.getByRole("link", { name: "Plan settings", exact: true }).click();
  await expect(page.getByRole("heading", { level: 1, name: "Plan settings" })).toBeVisible();
  await page.getByLabel("Saturday").uncheck();
  await page.getByLabel("Wednesday").uncheck();
  await expect(page.getByRole("button", { name: "Save and rebuild plan" })).toBeDisabled(); // only two days
  await page.getByLabel("Thursday").check();
  // Move JEE Main session 1 a day later than the estimate, as a student would once dates are announced.
  const sessionStart = page.getByLabel("JEE Main · session 1 from");
  const estimate = await sessionStart.inputValue();
  const later = new Date(`${estimate}T00:00:00Z`);
  later.setUTCDate(later.getUTCDate() + 1);
  await sessionStart.fill(later.toISOString().slice(0, 10));
  await page.getByRole("button", { name: "Save and rebuild plan" }).click();
  await expect(page).toHaveURL(/\/planner\?saved=1/);
  await expect(page.getByText("Plan updated with your settings.")).toBeVisible();
  await expect(page.getByText(/Classes on Monday, Thursday, Friday/)).toBeVisible();
  await expect(page.getByText("your date")).toBeVisible();

  // The calendar shows the month and opens a day's routine.
  await page.getByRole("link", { name: "Calendar" }).click();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(/20\d\d$/);
  await page.locator("table a").first().click();
  await expect(page).toHaveURL(/\/planner\?day=\d{4}-\d{2}-\d{2}/);
  await expect(page.getByText(/Lights out/).first()).toBeVisible();
});
