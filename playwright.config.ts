import "dotenv/config";
import { defineConfig, devices } from "@playwright/test";

const BASE_URL = process.env.BASE_URL ?? "http://127.0.0.1:3005";

export default defineConfig({
  testDir: "./e2e",
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 2 : undefined,
  reporter: process.env.CI
    ? [
        ["blob"],
        ["junit", { outputFile: "test-results/junit.xml" }],
        ["github"],
      ]
    : [["list"], ["html", { open: "never" }]],
  use: {
    baseURL: BASE_URL,
    trace: "on-first-retry",
    screenshot: "only-on-failure",
    video: "retain-on-failure",
  },
  webServer: {
    command: "npx next start -p 3005",
    url: `${BASE_URL}/api/health`,
    reuseExistingServer: !process.env.CI,
    timeout: 60_000,
  },
  projects: [
    {
      name: "setup",
      testMatch: /setup\/.*\.setup\.ts/,
    },
    {
      name: "api",
      testMatch: /tests\/api\/.*\.spec\.ts/,
    },
    {
      name: "chromium",
      dependencies: ["setup"],
      testMatch: /tests\/(ui|a11y|hybrid)\/.*\.spec\.ts/,
      use: {
        ...devices["Desktop Chrome"],
        viewport: { width: 1440, height: 900 },
      },
    },
    {
      name: "mobile-chrome",
      dependencies: ["setup"],
      testMatch: /tests\/ui\/.*\.spec\.ts/,
      use: {
        ...devices["Pixel 7"],
      },
    },
  ],
});
