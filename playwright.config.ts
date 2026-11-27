import { defineConfig, devices } from "@playwright/test";

const PORT = Number(process.env.PORT || 3100);

/**
 * Runs against the production build: `pnpm build && pnpm test`.
 * The web server below is reused if one is already running on PORT.
 */
export default defineConfig({
  testDir: "tests",
  timeout: 45_000,
  expect: { timeout: 8_000 },
  fullyParallel: true,
  // Serial locally: parallel full-page loads overwhelm slower Windows machines and cause timeouts.
  workers: process.env.CI ? 2 : 1,
  reporter: [["list"]],
  use: {
    baseURL: `http://localhost:${PORT}`,
    trace: "retain-on-failure",
    timezoneId: "Asia/Kolkata",
  },
  webServer: {
    command: `node node_modules/next/dist/bin/next start -p ${PORT}`,
    url: `http://localhost:${PORT}`,
    reuseExistingServer: !process.env.CI,
    timeout: 120_000,
  },
  projects: [{ name: "chromium", use: { ...devices["Desktop Chrome"] } }],
});
