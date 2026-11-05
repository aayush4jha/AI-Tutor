import { expect, test } from "@playwright/test";
import { completeOnboarding, signUpAdult } from "./helpers";

const LECTURE = "/learn/physics/motion-in-a-straight-line/position-and-displacement/lecture";

test("a student watches a narrated lecture: captions, chapters, transcript, bookmarks, questions and resume", async ({ page }) => {
  await signUpAdult(page);
  await completeOnboarding(page);
  await page.goto(LECTURE);

  const player = page.getByLabel(/lecture player/);
  await expect(player).toBeVisible();
  await expect(page.getByRole("tab", { name: /Chapters/ })).toBeVisible();
  await expect(page.getByRole("button", { name: /Where is it\? A frame of reference/ })).toBeVisible();
  const time = page.locator("span.font-mono", { hasText: " / " }).first();
  await expect(time).toHaveText(/^0:00 \/ \d+:\d\d$/);

  // Rendered narration plays: the clock advances and captions follow the speech.
  await page.getByLabel("Playback speed").selectOption("2");
  await page.getByRole("button", { name: "Play" }).first().click();
  await expect(time).not.toHaveText(/^0:00 \//, { timeout: 10_000 });
  await expect(page.getByText(/Welcome\. This is the first lecture/)).toBeVisible();
  await player.press("k");

  // Chapters seek the board.
  await page.getByRole("button", { name: /The rule that always holds/ }).click();
  await expect(page.getByRole("heading", { name: "The rule that always holds" })).toBeVisible();

  // Transcript search.
  await page.getByRole("tab", { name: /Transcript/ }).click();
  await page.getByLabel("Search the transcript").fill("round trip");
  await expect(page.getByRole("button", { name: /full round trip has zero displacement/ })).toBeVisible();

  // Bookmarks persist.
  await page.getByRole("tab", { name: /Bookmarks/ }).click();
  await page.getByLabel("Bookmark note").fill("revise the inequality");
  await page.getByRole("button", { name: "Add", exact: true }).click();
  await expect(page.getByText("revise the inequality")).toBeVisible();

  // The lecture stops for an in-lecture question until the student answers.
  await page.getByRole("tab", { name: /Chapters/ }).click();
  await page.getByRole("button", { name: /Check yourself/ }).click();
  await page.getByRole("button", { name: "Play" }).first().click();
  await expect(page.getByText("Answer on the board to continue")).toBeVisible({ timeout: 20_000 });
  await page.getByRole("button", { name: /^B/ }).filter({ hasText: "−3" }).or(page.getByRole("button", { name: /^B/ }).filter({ hasText: "-3" })).first().click();
  await expect(page.getByLabel("Correct answer")).toBeVisible();
  await page.getByRole("button", { name: "Continue", exact: true }).click();
  await expect(page.getByText("Answer on the board to continue")).toHaveCount(0);
  await player.press("k");

  // Leaving and returning resumes where the student stopped.
  await page.goto("/dashboard");
  await page.goto(LECTURE);
  await expect(page.getByText(/Resuming at \d+:\d\d/)).toBeVisible();
  await page.getByRole("tab", { name: /Bookmarks/ }).click();
  await expect(page.getByText("revise the inequality")).toBeVisible();
});
