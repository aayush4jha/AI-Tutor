import { expect, test } from "@playwright/test";
import { completeOnboarding, signUpAdult } from "./helpers";

test("a student takes the timed chapter test and gets a scored analysis", async ({ page }) => {
  await signUpAdult(page);
  await completeOnboarding(page);
  await page.goto("/tests");
  await page.getByRole("link", { name: "Start" }).first().click();
  await expect(page.getByRole("heading", { name: "Sections" })).toBeVisible();
  await page.getByRole("button", { name: "Start the test" }).click();

  await expect(page).toHaveURL(/\/exam\//);
  await expect(page.getByRole("timer")).toBeVisible();
  await expect(page.getByText("Question 1", { exact: false }).first()).toBeVisible();

  // Answer Q1, mark Q2 for review, then reload: everything must survive (autosave + resume).
  await page.getByRole("radio").first().click();
  await expect(page.getByText("All answers saved")).toBeVisible();
  await page.getByRole("button", { name: "Save & next" }).click();
  await page.getByRole("button", { name: "Mark for review & next" }).click();
  await expect(page.getByText("All answers saved")).toBeVisible();
  await page.reload();
  await expect(page.getByRole("button", { name: /Question 1: Answered/ })).toBeVisible();
  await expect(page.getByRole("button", { name: /Question 2: Marked for review/ })).toBeVisible();

  await page.getByRole("button", { name: "Submit", exact: true }).click();
  const dialog = page.getByRole("dialog", { name: "Submit the test?" });
  await expect(dialog).toBeVisible();
  await dialog.getByRole("button", { name: "Submit now" }).click();

  await expect(page).toHaveURL(/\/tests\/attempts\//);
  await expect(page.getByRole("heading", { name: "Your analysis" })).toBeVisible();
  await expect(page.getByText("Score", { exact: true })).toBeVisible();
  await expect(page.getByRole("heading", { name: "By topic" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Question review" })).toBeVisible();
  // 17 questions, 1 attempted.
  await expect(page.getByText("1/17")).toBeVisible();
});
