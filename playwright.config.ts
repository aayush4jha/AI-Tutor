import { defineConfig, devices } from "@playwright/test";
import { E2E_APP_SECRET } from "./e2e/helpers";

const PORT = 3200;

/**
 * End-to-end tests run against a production build with its own freshly seeded embedded database,
 * so they never touch development data. The AI key is blanked to exercise the "not configured" path deterministically.
 */
export default defineConfig({
  testDir: "e2e",
  fullyParallel: false,
  workers: 1,
  timeout: 60_000,
  expect: { timeout: 10_000 },
  reporter: [["list"]],
  use: { baseURL: `http://localhost:${PORT}`, trace: "retain-on-failure", screenshot: "only-on-failure" },
  projects: [{ name: "chromium", use: { ...devices["Desktop Chrome"] } }],
  webServer: {
    // Narration for one lecture is rendered so the player is tested with real audio (skipped where no voice exists).
    command: `npm run --silent db:reset && npx tsx scripts/lectures-render.ts --only position-and-displacement && npx next build && npx next start -p ${PORT}`,
    timeout: 360_000,
    url: `http://localhost:${PORT}/api/health`,
    reuseExistingServer: false,
    env: { DATABASE_URL: "pglite://.data/e2e", DEMO_MODE: "true", ANTHROPIC_API_KEY: "", APP_URL: `http://localhost:${PORT}`, JOB_RUNNER: "off", APP_SECRET: E2E_APP_SECRET },
  },
});
