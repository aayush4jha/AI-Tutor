import { expect, type Page } from "@playwright/test";
import { DEMO_PASSWORD, DEMO_USERS } from "../src/server/db/seed/demo-users";

export async function signIn(page: Page, as: keyof typeof DEMO_USERS) {
  await page.goto("/login");
  await page.getByLabel("Email").fill(DEMO_USERS[as].email);
  await page.getByLabel("Password").fill(DEMO_PASSWORD);
  await page.getByRole("button", { name: "Sign in" }).click();
  await expect(page).not.toHaveURL(/\/login/);
}

export async function signOut(page: Page) {
  // Leave the page first: an in-flight response could otherwise re-set the (sliding) session cookie after clearing.
  await page.goto("about:blank");
  await page.context().clearCookies();
}

export async function signUpAdult(page: Page) {
  const email = `e2e-${Date.now()}-${Math.random().toString(36).slice(2, 7)}@example.test`;
  await page.goto("/signup");
  await page.getByLabel("Full name").fill("Riya Test");
  await page.getByLabel("Email").fill(email);
  await page.getByLabel("Password").fill("a sensible passphrase");
  await page.getByLabel("Date of birth").fill("2005-05-05");
  await page.getByRole("button", { name: "Create account" }).click();
  await expect(page).toHaveURL(/\/onboarding/);
  return email;
}

export async function completeOnboarding(page: Page) {
  await page.getByText("Class 11", { exact: true }).click();
  await page.getByText("JEE Main + Advanced", { exact: true }).click();
  await page.getByText("Just starting", { exact: true }).click();
  await page.getByLabel("Hours you can study per day").fill("3");
  await page.getByRole("button", { name: "Continue to my dashboard" }).click();
  await expect(page).toHaveURL(/\/dashboard/);
}

/** The E2E server's APP_SECRET (production builds refuse the development default). */
export const E2E_APP_SECRET = "e2e-only-secret-not-for-real-use-7d1f";
