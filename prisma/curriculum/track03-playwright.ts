import type { SeedTrack } from "./types";

export const track03Playwright: SeedTrack = {
  slug: "playwright-e2e-automation",
  title: "Web Automation: Playwright",
  description:
    "Complete 8-chapter Playwright syllabus: Core Architecture & Setup, Locators/Auto-Waiting/Assertions, Complex UI Interactions, Authentication & State Management, Network Interception & API Testing, Framework Architecture & Fixtures, Debugging/Visual/Accessibility, and Scaling/CI/CD & Playwright MCP.",
  orderIndex: 3,
  isPublished: true,
  lessons: [
    {
      slug: "pw-ch1-core-architecture-and-setup",
      title: "1. Core Architecture & Setup (Basics)",
      orderIndex: 1,
      isPublished: true,
      contentMd: `### Playwright Architecture
- Playwright communicates **directly** with Chromium, Firefox, and WebKit over each browser's native automation protocol (driverless — unlike Selenium's W3C WebDriver HTTP bridge).

### Hierarchy: \`Browser\` → \`BrowserContext\` → \`Page\`
\`\`\`mermaid
flowchart LR
  Browser["Browser Process"] --> Ctx1["BrowserContext 1<br/>(Isolated Cookies + Storage)"]
  Browser --> Ctx2["BrowserContext 2<br/>(Isolated User Session)"]
  Ctx1 --> Page1["Page / Tab"]
  Ctx2 --> Page2["Page / Tab"]
\`\`\`
- Each **\`BrowserContext\`** acts like a fresh incognito profile in milliseconds, guaranteeing zero state leakage between parallel tests.

### \`playwright.config.ts\` & Test Runner Basics
- Configure \`projects\` (Chromium, Firefox, WebKit, Mobile Chrome), \`use\` (\`baseURL\`, \`headless\`, \`viewport\`, \`trace\`, \`screenshot\`, \`video\`), \`retries\`, \`workers\`, and \`timeout\`.
- Organize specs with \`test\`, \`test.describe\`, hooks (\`beforeAll\`, \`beforeEach\`, \`afterEach\`, \`afterAll\`), annotations (\`test.skip\`, \`test.fixme\`, \`test.only\`, \`test.slow\`), and tags (\`@smoke\`, \`@regression\`).`,
      codeSnippet: `// playwright.config.ts
import { defineConfig, devices } from "@playwright/test";

export default defineConfig({
  testDir: "./e2e/tests",
  fullyParallel: true,
  retries: process.env.CI ? 2 : 0,
  use: {
    baseURL: process.env.BASE_URL ?? "http://localhost:3000",
    trace: "on-first-retry",
    screenshot: "only-on-failure",
    video: "retain-on-failure",
  },
  projects: [
    { name: "chromium", use: { ...devices["Desktop Chrome"] } },
    { name: "mobile-chrome", use: { ...devices["Pixel 7"] } },
  ],
});`,
    },
    {
      slug: "pw-ch2-locators-autowaiting-and-assertions",
      title: "2. Locators, Auto-Waiting & Assertions (Basics to Intermediate)",
      orderIndex: 2,
      isPublished: true,
      contentMd: `### User-Facing Locators (Best Practice)
Prefer resilient, accessibility-first locators over brittle CSS/XPath:
- \`getByRole()\`, \`getByLabel()\`, \`getByPlaceholder()\`, \`getByText()\`, \`getByAltText()\`, \`getByTitle()\`, and \`getByTestId()\`.

### Chaining, Filtering, Shadow DOM & iFrames
- Narrow strict-mode matches cleanly with \`.filter({ hasText, has })\`, \`.nth()\`, \`.first()\`, \`.last()\`.
- **Shadow DOM:** Playwright pierces open Shadow DOM automatically.
- **iFrames:** Use \`page.frameLocator("#checkout-iframe").getByRole("button", { name: "Pay" })\`.

### Auto-Waiting, Actionability & Web-First Assertions
- Before clicking/typing, Playwright verifies the element is **attached, visible, stable, receives events, and enabled** — eliminating \`waitForTimeout()\`.
- **Web-First Assertions** auto-retry until timeout: \`await expect(locator).toBeVisible()\`, \`toHaveText()\`, \`toHaveValue()\`, \`toHaveURL()\`, plus \`expect.soft()\` for collecting multiple failures.`,
      codeSnippet: `import { test, expect } from "@playwright/test";

test("filters table row and asserts inside iframe", async ({ page }) => {
  await page.goto("/playground");
  const row = page.getByRole("row").filter({ hasText: "Playwright" });
  await expect(row).toBeVisible();

  const frame = page.frameLocator('iframe[title="Practice Frame"]');
  await expect(frame.getByRole("button")).toBeEnabled();
});`,
    },
    {
      slug: "pw-ch3-complex-ui-interactions",
      title: "3. Handling Complex UI Interactions (Intermediate)",
      orderIndex: 3,
      isPublished: true,
      contentMd: `### User Actions, Dialogs, Uploads & Downloads
- **Actions:** \`.click()\`, \`.fill()\` vs. \`.pressSequentially()\`, \`.hover()\`, \`dragTo()\`, keyboard shortcuts (\`Control+K\`), and mouse events.
- **Native Dialogs:** Register \`page.once("dialog", (d) => d.accept("value"))\` **before** clicking the trigger button.
- **Uploads & Downloads:** Upload via \`locator.setInputFiles()\` and capture downloads race-free with \`Promise.all([page.waitForEvent("download"), trigger.click()])\`.

### Multi-Tab, Multi-User Contexts & Emulation
- **Popups / Tabs:** Listen with \`const [popup] = await Promise.all([context.waitForEvent("page"), link.click()])\`.
- **Multi-User Flows:** Create two separate \`browser.newContext()\` instances (e.g., Buyer & Seller) in a single test.
- **Emulation:** \`devices["iPhone 15"]\`, \`geolocation\`, \`permissions\`, \`locale\`, \`timezoneId\`, \`colorScheme\`, and \`context.setOffline(true)\`.`,
      codeSnippet: `import { test, expect } from "@playwright/test";

test("handles native dialog and new popup tab cleanly", async ({ page, context }) => {
  await page.goto("/playground");

  page.once("dialog", async (dialog) => {
    await dialog.accept("Confirmed by Playwright");
  });
  await page.getByRole("button", { name: /Trigger Prompt/i }).click();

  const [popup] = await Promise.all([
    context.waitForEvent("page"),
    page.getByRole("link", { name: /Open Popup/i }).click(),
  ]);
  await popup.waitForLoadState();
  await expect(popup).toHaveURL(/\\/playground\\/popup/);
});`,
    },
    {
      slug: "pw-ch4-authentication-and-state-management",
      title: "4. Authentication & State Management (Intermediate)",
      orderIndex: 4,
      isPublished: true,
      contentMd: `### Reusing Auth State (\`storageState\`)
Logging in through the UI before every test wastes minutes and adds flakiness. Instead:
1. Create a **\`setup\` project** (e.g., \`e2e/setup/auth.setup.ts\`) that logs in once via API or UI.
2. Save cookies + \`localStorage\` with \`await page.context().storageState({ path: "e2e/.auth/learner.json" })\`.
3. Configure test projects with \`dependencies: ["setup"]\` and \`use: { storageState: "e2e/.auth/learner.json" }\`.

### Multi-Role Authentication (RBAC)
- Maintain separate state files (\`admin.json\` and \`learner.json\`) to verify Role-Based Access Control (Admin sees \`/admin\`, Learner gets HTTP 403).`,
      codeSnippet: `// e2e/setup/auth.setup.ts
import { test as setup, expect } from "@playwright/test";

setup("authenticate ADMIN and save storageState", async ({ request }) => {
  const res = await request.post("/api/auth/login", {
    data: { email: "admin@nextgenqe.dev", password: process.env.ADMIN_PASSWORD },
  });
  expect(res.ok()).toBeTruthy();
  await request.storageState({ path: "e2e/.auth/admin.json" });
});`,
    },
    {
      slug: "pw-ch5-network-interception-and-api-testing",
      title: "5. Network Interception & API Testing (Intermediate to Advanced)",
      orderIndex: 5,
      isPublished: true,
      contentMd: `### API Testing (\`APIRequestContext\`)
- Use the built-in \`request\` fixture (\`request.get()\`, \`request.post()\`, \`request.patch()\`, \`request.delete()\`) for standalone API suites, Zod contract checks, or fast test data setup/teardown before UI tests.

### Network Mocking, Modification & HAR Replay
- **Mock responses:** \`await page.route("**/api/tracks", (r) => r.fulfill({ status: 500, json: { error: "DB down" } }))\` to test error states deterministically.
- **Modify in-flight traffic:** \`route.continue({ headers: { ... } })\` or \`route.abort()\`.
- **Network Waiting & HAR:** Synchronize on exact API calls with \`page.waitForResponse()\` and record/replay traffic using \`page.routeFromHAR()\`.`,
      codeSnippet: `import { test, expect } from "@playwright/test";

test("mocks 500 error via page.route and verifies API health", async ({ page, request }) => {
  const health = await request.get("/api/health");
  expect(health.status()).toBe(200);

  await page.route("**/api/search*", (route) =>
    route.fulfill({ status: 500, json: { error: "Simulated outage" } })
  );
  await page.goto("/");
});`,
    },
    {
      slug: "pw-ch6-framework-architecture-and-fixtures",
      title: "6. Framework Architecture & Fixtures (Advanced)",
      orderIndex: 6,
      isPublished: true,
      contentMd: `### Page Object Model (POM) & Custom Fixtures (\`test.extend\`)
- Keep locators and domain actions inside reusable Page/Component classes; keep assertions inside test files.
- Use **\`test.extend<MyFixtures>({ ... })\`** to dependency-inject Page Objects, pre-authenticated clients, or worker-scoped PostgreSQL pools cleanly.

### Global Setup/Teardown & Data-Driven Testing
- Prefer **project \`dependencies\`** (with \`teardown\`) over legacy \`globalSetup\` so setup appears in Trace Viewer and HTML reports.
- Drive parameterized scenarios from JSON, CSV, or environment configs using \`for (const tc of cases) { test(...); }\`.`,
      codeSnippet: `import { test as base } from "@playwright/test";
import { RoadmapPage } from "./pages/RoadmapPage";

type AppFixtures = { roadmapPage: RoadmapPage };

export const test = base.extend<AppFixtures>({
  roadmapPage: async ({ page }, use) => {
    const roadmap = new RoadmapPage(page);
    await roadmap.goto();
    await use(roadmap);
  },
});`,
    },
    {
      slug: "pw-ch7-debugging-visual-and-accessibility",
      title: "7. Debugging, Visual Testing & Accessibility (Advanced)",
      orderIndex: 7,
      isPublished: true,
      contentMd: `### Debugging Tooling
- **Trace Viewer:** Time-travel DOM snapshots, network waterfall, console logs, and action timeline (\`npx playwright show-trace trace.zip\`).
- **UI Mode (\`--ui\`), Inspector (\`PWDEBUG=1\`), Codegen (\`npx playwright codegen\`), and VS Code extension.**

### Visual Regression, Accessibility & Clock API
- **Visual Testing:** \`await expect(page).toHaveScreenshot("home.png", { mask: [dynamicBadge] })\` — generate baselines in Docker for cross-OS font consistency.
- **Accessibility:** Combine **\`@axe-core/playwright\`** WCAG 2.1/2.2 AA scans with Playwright's **\`toMatchAriaSnapshot()\`**.
- **Clock API:** Freeze or fast-forward time via \`await page.clock.install()\` and \`page.clock.fastForward("05:00")\` without sleeping.`,
      codeSnippet: `import AxeBuilder from "@axe-core/playwright";
import { test, expect } from "@playwright/test";

test("passes WCAG 2.1 AA and mocks browser clock", async ({ page }) => {
  await page.clock.install({ time: new Date("2026-01-01T10:00:00Z") });
  await page.goto("/");

  const scan = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
    .analyze();
  expect(scan.violations).toEqual([]);
});`,
    },
    {
      slug: "pw-ch8-scaling-cicd-and-modern-ecosystem",
      title: "8. Scaling, CI/CD & Modern Ecosystem (Advanced)",
      orderIndex: 8,
      isPublished: true,
      contentMd: `### Parallelism, Sharding & Reporters
- Configure \`fullyParallel: true\`, tune \`workers\`, and split large suites across CI machines with **\`--shard=1/4\`** through \`4/4\`, then merge blob reports via \`npx playwright merge-reports --reporter=html ./all-blob-reports\`.
- Reporters: HTML, JUnit, JSON, Blob, Allure, and custom reporters.

### CI/CD, Docker & AI / Agentic Workflows
- Run headless suites in GitHub Actions / GitLab CI using official \`mcr.microsoft.com/playwright\` Docker images with \`--ipc=host\`.
- **Playwright MCP (\`@playwright/mcp\`) & Playwright CLI:** Drive live browsers through structured accessibility snapshots for grounded AI test generation and self-healing workflows.`,
      codeSnippet: `# Sharded Playwright CI execution & merged HTML report
npx playwright test --shard=1/2 --reporter=blob
npx playwright test --shard=2/2 --reporter=blob
npx playwright merge-reports --reporter=html ./blob-report`,
      quiz: {
        title: "Web Automation (Playwright) Mastery Check",
        questions: [
          {
            question: "How does Playwright isolate parallel tests in milliseconds without launching separate browser processes?",
            options: [
              "By running tests sequentially",
              "By creating an isolated BrowserContext (separate cookies, storage & permissions) per test",
              "By clearing the OS temp folder",
              "By restarting Selenium Grid",
            ],
            correctIndex: 1,
            explanation:
              "Each test gets a fresh `BrowserContext` inside a shared Browser process for millisecond isolation.",
          },
          {
            question: "Which Playwright feature lets you simulate a 500 Internal Server Error from an API without touching the backend?",
            options: ["page.clock.install()", "page.route() with route.fulfill({ status: 500 })", "test.slow()", "toMatchAriaSnapshot()"],
            correctIndex: 1,
            explanation:
              "`page.route()` intercepts matching network requests so you can fulfill, modify, or abort responses.",
          },
          {
            question: "How do you combine Playwright test reports produced across 4 parallel CI shards?",
            options: [
              "Run `--reporter=blob` on each shard and merge with `npx playwright merge-reports`",
              "Concatenate HTML files with `cat`",
              "Use `page.waitForTimeout(5000)`",
              "Disable retries in CI",
            ],
            correctIndex: 0,
            explanation:
              "Blob reports preserve full test & trace metadata from each shard and merge cleanly into one HTML report.",
          },
        ],
      },
    },
  ],
};
