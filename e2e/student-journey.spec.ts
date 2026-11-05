import { expect, test } from "@playwright/test";
import { completeOnboarding, signUpAdult } from "./helpers";

test("a new student signs up, studies a lesson, practises, and sees real progress", async ({ page }) => {
  await signUpAdult(page);
  await completeOnboarding(page);

  // A fresh student gets one clear, explained next step and no invented progress.
  await expect(page.getByText("Your next step")).toBeVisible();
  await expect(page.getByRole("heading", { name: "Start: Position, Path Length and Displacement" })).toBeVisible();
  await expect(page.getByText(/Studied on\s*0\s*of the last 7 days/)).toBeVisible();

  // The first step offers the topic's lecture; the lesson is one tab away.
  await page.getByRole("link", { name: /Watch the lecture/ }).click();
  await expect(page).toHaveURL(/\/position-and-displacement\/lecture$/);
  await page.getByRole("link", { name: "Lesson", exact: true }).click();
  await expect(page.getByRole("heading", { level: 1, name: "Position, Path Length and Displacement" })).toBeVisible();
  const check = page.locator("section", { has: page.getByRole("heading", { name: "Quick check" }) });
  await check.getByRole("radio").filter({ hasText: "-3" }).first().click();
  await expect(check.getByText("Correct.")).toBeVisible();
  await page.getByRole("button", { name: "Mark lesson complete" }).click();
  await expect(page.getByText("Lesson complete")).toBeVisible();

  // Practice: answers are checked on the server and solutions appear only afterwards.
  await page.getByRole("link", { name: "Practise this topic" }).click();
  await expect(page.getByText("Question 1 of 6")).toBeVisible();
  await expect(page.getByText("Solution")).toHaveCount(0);
  await page.getByRole("radio").filter({ hasText: "−2" }).or(page.getByRole("radio").filter({ hasText: "-2" })).first().click();
  await page.getByRole("button", { name: "Check answer" }).click();
  await expect(page.getByText("Correct", { exact: true }).first()).toBeVisible();
  await expect(page.getByText("Solution", { exact: true })).toBeVisible();

  await page.getByRole("link", { name: "Next question" }).click();
  await page.getByLabel(/Your answer/).fill("23");
  await page.getByRole("button", { name: "Check answer" }).click();
  await expect(page.getByText("Correct", { exact: true }).first()).toBeVisible();

  // Dashboard reflects exactly what happened.
  await page.goto("/dashboard");
  await expect(page.getByText(/Studied on\s*1\s*of the last 7 days/)).toBeVisible();
  const week = page.locator("section", { has: page.getByRole("heading", { name: "This week" }) });
  await expect(week.getByText("Questions").locator("..")).toContainText("2");
  await expect(page.getByText("1 of 8 lessons completed")).toBeVisible(); // lesson or lecture counts as studied
});

test("the AI tutor states plainly when it isn't configured", async ({ page }) => {
  await signUpAdult(page);
  await completeOnboarding(page);
  await page.goto("/doubts");
  await expect(page.getByText("The AI tutor isn't configured on this server yet")).toBeVisible();
  await expect(page.getByRole("button", { name: "Send" })).toHaveCount(0);
});
