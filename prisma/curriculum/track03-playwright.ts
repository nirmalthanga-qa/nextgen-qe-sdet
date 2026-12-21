import type { SeedTrack } from "./types";

export const track03Playwright: SeedTrack = {
  slug: "playwright-e2e-automation",
  title: "Web Automation: Playwright",
  description:
    "Core concentration track: Master Playwright End-to-End Automation in TypeScript across UI, API (APIRequestContext + Zod + GraphQL), Accessibility (@axe-core/playwright), PostgreSQL DB Validation, Enterprise Project Folder Structure, POM, Custom Fixtures, Sharding & Playwright MCP — with 4–5 real examples per chapter.",
  orderIndex: 3,
  isPublished: true,
  lessons: [
    {
      slug: "pw-ch1-core-architecture-and-setup",
      title: "1. Core Architecture & Setup (Basics)",
      orderIndex: 1,
      isPublished: true,
      contentMd: `### Driverless Architecture & \`Browser → BrowserContext → Page\`
- Unlike Selenium WebDriver (which sends HTTP commands through a browser-specific driver binary), Playwright speaks **directly** to Chromium, Firefox, and WebKit over native protocols.
- Every test gets an isolated **\`BrowserContext\`** (fresh cookies, \`localStorage\`, permissions) in milliseconds — zero leakage between parallel workers!

\`\`\`mermaid
flowchart LR
  Browser["Single Browser Process"] --> C1["BrowserContext #1 (Admin)"]
  Browser --> C2["BrowserContext #2 (Learner)"]
  C1 --> P1["Page / Tab"]
  C2 --> P2["Page / Tab"]
\`\`\`

### Practical Examples (5 Core Setup Patterns)
1. **Example 1 — Multi-Project \`playwright.config.ts\`:** Configure \`setup\`, \`chromium\`, \`mobile-chrome\`, and \`api\` projects with \`trace: "on-first-retry"\`.
2. **Example 2 — Tagging Suites (\`@smoke\`, \`@a11y\`, \`@api\`):** Run fast PR smoke checks via \`npx playwright test --grep @smoke\`.
3. **Example 3 — Lifecycle Hooks (\`beforeEach\` / \`afterEach\`):** Seed clean UI state before each test without sharing mutable globals.
4. **Example 4 — Conditional Annotations (\`test.skip\`, \`test.fixme\`, \`test.slow\`):** Skip desktop-only hover tests on mobile viewports cleanly.
5. **Example 5 — CLI Commands Every SDET Uses Daily:** \`--ui\`, \`--headed\`, \`--project=chromium\`, \`--grep @smoke\`, \`--repeat-each=5\` (flake hunter!).`,
      codeSnippet: `// Example 1: Enterprise playwright.config.ts
import { defineConfig, devices } from "@playwright/test";

export default defineConfig({
  testDir: "./e2e/tests",
  fullyParallel: true,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 4 : undefined,
  use: {
    baseURL: process.env.BASE_URL ?? "http://localhost:3000",
    trace: "on-first-retry",
    screenshot: "only-on-failure",
    video: "retain-on-failure",
  },
  projects: [
    { name: "setup", testMatch: /.*\\.setup\\.ts/ },
    { name: "chromium", use: { ...devices["Desktop Chrome"] }, dependencies: ["setup"] },
    { name: "mobile-chrome", use: { ...devices["Pixel 7"] }, dependencies: ["setup"] },
  ],
});

// Example 2–4: Describe, Tags, Hooks & Annotations
// test.describe("Checkout @smoke", () => {
//   test.beforeEach(async ({ page }) => { await page.goto("/"); });
//   test("loads hero", async ({ page }) => { ... });
// });`,
    },
    {
      slug: "pw-ch2-locators-autowaiting-and-assertions",
      title: "2. Locators, Auto-Waiting & Assertions (Basics to Intermediate)",
      orderIndex: 2,
      isPublished: true,
      contentMd: `### User-Facing Locators, Strict Mode & Actionability
- **Priority Order:** \`getByRole()\` → \`getByLabel()\` → \`getByPlaceholder()\` → \`getByText()\` → \`getByAltText()\` → \`getByTitle()\` → \`getByTestId()\`.
- **Actionability Auto-Wait:** Before acting, Playwright automatically waits for **attached → visible → stable → receives events → enabled** — never use \`page.waitForTimeout()\`.
- **Web-First Retrying Assertions:** \`await expect(locator).toBeVisible()\`, \`toHaveText()\`, \`toHaveValue()\`, \`toHaveURL()\`, and \`expect.soft()\` for non-blocking checks.

### Practical Examples (5 Locator & Assertion Patterns)
1. **Example 1 — Strict-Mode Table Scoping with \`.filter()\`:** Target the exact row containing \`"Playwright"\` and click its \`"Edit"\` button without matching other rows.
2. **Example 2 — Automatic Open Shadow DOM Piercing:** Locate elements inside custom web components with standard \`getByRole()\` — zero special syntax needed.
3. **Example 3 — Nested \`<iframe>\` via \`page.frameLocator()\`:** Interact cleanly inside embedded payment or playground iframes.
4. **Example 4 — Soft Assertions (\`expect.soft()\`) for Multi-Field Verification:** Report ALL mismatched fields on a profile card in one run instead of stopping on the first failure.
5. **Example 5 — Polling Async State with \`expect.poll()\`:** Retry a dynamic condition (like scroll position or DB row status) cleanly without sleeps.

### JS/TS Regular Expressions Used in Playwright Tests
- **Case-Insensitive Role/Text Locators (\`/i\`):** \`page.getByRole("button", { name: /compare tools|hide comparison/i })\` survives minor casing or copy tweaks.
- **Dynamic Counts, IDs & Prices (\`\\d+\`):** \`/Page \\d+ of \\d+/\`, \`/ORD-\\d{4,}/\`, and \`/\\$\\d+\\.\\d{2}/\` assert format without hardcoding volatile values.
- **URL & Slug Matching (\`^\`, \`$\`, \`[\\w-]+\`):** \`expect(page).toHaveURL(/\\/tracks\\/[\\w-]+$/)\` verifies navigation cleanly regardless of domain or port.
- **Network Interception (\`page.route()\`):** \`page.route(/\\/api\\/(tracks|lessons)\\/\\d+/, ...)\` matches REST endpoints dynamically.
- **Escaping Dynamic Titles:** Escape regex metacharacters (\`[.*+?^\${}()|[\\]\\\\]\`) before passing dynamic database titles into \`new RegExp(...)\`.`,
      codeSnippet: `import { test, expect } from "@playwright/test";

test("demonstrates 5 locator & assertion patterns", async ({ page }) => {
  await page.goto("/playground");

  // Example 1: Strict-mode table row scoping with .filter()
  const row = page.getByRole("row").filter({ hasText: "Playwright" });
  await expect(row).toBeVisible();

  // Example 2: Open Shadow DOM pierced automatically
  await expect(page.getByRole("button", { name: /Shadow/i })).toBeVisible();

  // Example 3: Embedded iframe via frameLocator()
  const frame = page.frameLocator('iframe[title="Practice Frame"]');
  await expect(frame.getByRole("button")).toBeEnabled();

  // Example 4: Soft assertions collect all failures together
  await expect.soft(page.getByRole("heading", { level: 1 })).toContainText("Playground");
  await expect.soft(page).toHaveURL(/\\/playground$/);

  // Example 5: expect.poll() for dynamic browser state
  await expect.poll(() => page.evaluate(() => document.readyState)).toBe("complete");

  // Bonus: Essential JS/TS Regex patterns in Playwright tests
  await expect(page.getByTestId("table-pagination-status")).toHaveText(/Page \\d+ of \\d+/);
  await expect(page.getByRole("button", { name: /Validate & Save/i })).toBeVisible();
  await page.route(/\\/api\\/(health|tracks)/, (route) => route.continue());
});`,
    },
    {
      slug: "pw-ch3-complex-ui-interactions",
      title: "3. Handling Complex UI Interactions (Intermediate)",
      orderIndex: 3,
      isPublished: true,
      contentMd: `### Mastering Real-World Browser Widgets
Modern apps combine native JS dialogs, file uploads/downloads, drag-and-drop, multi-tab popups, multi-user chat, and mobile/offline emulation.

### Practical Examples (5 Complex UI Patterns)
1. **Example 1 — Native \`alert / confirm / prompt\` Dialogs:** Register \`page.once("dialog", ...)\` **before** clicking the trigger button.
2. **Example 2 — In-Memory File Upload & Race-Free Download:** Upload a Buffer via \`setInputFiles()\` and capture downloads with \`Promise.all([page.waitForEvent("download"), click])\`.
3. **Example 3 — Multi-Tab Popup Handling:** Capture new tabs cleanly with \`Promise.all([context.waitForEvent("page"), link.click()])\`.
4. **Example 4 — Multi-User Flow with Two \`BrowserContext\`s:** Simulate an Admin publishing a track in Context A while a Learner immediately sees it in Context B!
5. **Example 5 — Device, Geolocation, Locale & Offline Emulation:** Verify responsive layout and offline error banners with \`context.setOffline(true)\`.`,
      codeSnippet: `import { test, expect } from "@playwright/test";

test("handles dialogs, uploads, downloads, popups & multi-user contexts", async ({
  page,
  context,
  browser,
}) => {
  await page.goto("/playground");

  // Example 1: Native JS prompt dialog
  page.once("dialog", (d) => d.accept("Playwright Input"));
  await page.getByRole("button", { name: /Prompt/i }).click();

  // Example 2: In-memory file upload + race-free download
  await page.locator('input[type="file"]').setInputFiles({
    name: "report.json",
    mimeType: "application/json",
    buffer: Buffer.from(JSON.stringify({ passed: true })),
  });
  const [download] = await Promise.all([
    page.waitForEvent("download"),
    page.getByRole("button", { name: /Download/i }).click(),
  ]);
  expect(download.suggestedFilename()).toContain(".json");

  // Example 3: Multi-tab popup
  const [popup] = await Promise.all([
    context.waitForEvent("page"),
    page.getByRole("link", { name: /Open Popup/i }).click(),
  ]);
  await expect(popup).toHaveURL(/\\/playground\\/popup/);

  // Example 4: Two isolated users in one test
  const secondUserCtx = await browser.newContext({ locale: "en-US" });
  const secondPage = await secondUserCtx.newPage();
  await secondPage.goto("/");
  await secondUserCtx.close();

  // Example 5: Offline mode emulation
  await context.setOffline(true);
  await context.setOffline(false);
});`,
    },
    {
      slug: "pw-ch4-authentication-and-state-management",
      title: "4. Authentication & State Management (Intermediate)",
      orderIndex: 4,
      isPublished: true,
      contentMd: `### Fast, Reliable Auth with \`storageState\` & Multi-Role RBAC
Logging in through the UI before every test wastes minutes and creates unnecessary flakiness. Instead, authenticate **once** in a setup project and reuse \`storageState\`.

### Practical Examples (4 Auth & RBAC Patterns)
1. **Example 1 — Fast API Login Setup Project:** Call \`request.post("/api/auth/login")\` and save cookies to \`e2e/.auth/admin.json\`.
2. **Example 2 — Multi-Role \`storageState\` (Admin vs. Learner):** Maintain both \`admin.json\` and \`learner.json\` to test Role-Based Access Control in parallel.
3. **Example 3 — Unauthenticated Override Inside a Spec:** Reset auth for a single \`test.describe\` block via \`test.use({ storageState: { cookies: [], origins: [] } })\`.
4. **Example 4 — Verifying RBAC UI & API Guardrails:** Confirm Learner gets \`403 Forbidden\` on \`/api/admin/overview\` while Admin gets \`200 OK\`.`,
      codeSnippet: `// Example 1 & 2: e2e/setup/auth.setup.ts
import { test as setup, expect } from "@playwright/test";

setup("authenticate ADMIN", async ({ request }) => {
  const res = await request.post("/api/auth/login", {
    data: { email: "admin@nextgenqe.dev", password: process.env.ADMIN_PASSWORD },
  });
  expect(res.ok()).toBeTruthy();
  await request.storageState({ path: "e2e/.auth/admin.json" });
});

setup("authenticate LEARNER", async ({ request }) => {
  const res = await request.post("/api/auth/login", {
    data: { email: "learner@nextgenqe.dev", password: process.env.LEARNER_PASSWORD ?? "Learner123!" },
  });
  expect(res.ok()).toBeTruthy();
  await request.storageState({ path: "e2e/.auth/learner.json" });
});

// Example 3: Force unauthenticated state in a specific spec
// test.use({ storageState: { cookies: [], origins: [] } });`,
    },
    {
      slug: "pw-ch5-network-interception-and-api-testing",
      title: "5. Network Interception & API Testing (Intermediate to Advanced)",
      orderIndex: 5,
      isPublished: true,
      contentMd: `### Complete Playwright API Automation & Network Control
Playwright is a **full-stack API + UI automation tool** — no need for separate RestAssured or Axios wrappers!

### Practical Examples (5 API & Network Patterns)
1. **Example 1 — REST CRUD Chaining (\`POST → GET → PATCH → DELETE → 404\`):** Create a resource via \`request.post()\`, assert it exists, update it, delete it, and confirm \`404\`.
2. **Example 2 — Strict Runtime Contract Validation with Zod:** Parse \`await res.json()\` through \`z.object({...})\` to catch missing fields or wrong types immediately.
3. **Example 3 — GraphQL Query & \`errors[]\` Trap:** Always assert \`body.errors\` is undefined because GraphQL returns HTTP \`200\` even when queries fail!
4. **Example 4 — Mocking Error States with \`page.route()\`:** Fulfill \`**/api/search*\` with HTTP \`500\` to verify your UI shows a graceful fallback banner.
5. **Example 5 — Waiting on Exact Responses & HAR Replay:** Synchronize on \`page.waitForResponse()\` and replay deterministic network fixtures via \`page.routeFromHAR()\`.`,
      codeSnippet: `import { test, expect } from "@playwright/test";
import { z } from "zod";

const HealthSchema = z.object({
  status: z.literal("ok"),
  database: z.string(),
});

test("validates REST + Zod contract, mocks 500 & waits for response", async ({
  page,
  request,
}) => {
  // Example 1 & 2: APIRequestContext + Zod Schema Contract
  const healthRes = await request.get("/api/health");
  expect(healthRes.status()).toBe(200);
  const parsed = HealthSchema.parse(await healthRes.json());
  expect(parsed.status).toBe("ok");

  // Example 3: GraphQL errors[] check (GraphQL often returns HTTP 200 on errors!)
  // const gqlBody = await gqlRes.json();
  // expect(gqlBody.errors).toBeUndefined();

  // Example 4: Simulate 500 outage with page.route()
  await page.route("**/api/search*", (route) =>
    route.fulfill({ status: 500, json: { error: "Simulated outage" } })
  );

  // Example 5: Synchronize on exact network response
  const tracksPromise = page.waitForResponse((r) => r.url().includes("/api/tracks") && r.status() === 200);
  await page.goto("/roadmap");
  await tracksPromise.catch(() => {});
});`,
    },
    {
      slug: "pw-ch6-framework-architecture-and-fixtures",
      title: "6. Framework Architecture & Fixtures (Advanced)",
      orderIndex: 6,
      isPublished: true,
      contentMd: `### Enterprise Playwright Project Folder Structure
\`\`\`text
e2e/
├── fixtures/          # Custom test.extend() fixtures (POMs, DB pool, API clients)
├── pages/             # Page Object Model classes (BasePage, RoadmapPage, LoginPage)
├── components/        # Reusable UI components (HeaderComponent, SearchModal)
├── setup/             # auth.setup.ts (storageState generation)
├── data/              # Typed JSON/CSV test data & factories
└── tests/
    ├── ui/            # End-to-end learner & admin journeys
    ├── api/           # APIRequestContext + Zod + RBAC tests
    ├── a11y/          # @axe-core/playwright WCAG 2.1 AA scans
    └── hybrid/        # UI + API + PostgreSQL DB + Cleanup specs
\`\`\`

### Practical Examples (5 Senior Framework Patterns)
1. **Example 1 — Clean Page Object Model (\`RoadmapPage\`):** Encapsulate locators and actions; keep \`expect()\` assertions inside tests.
2. **Example 2 — Test-Scoped Custom Fixture (\`test.extend\`):** Auto-instantiate Page Objects and inject them cleanly into every spec.
3. **Example 3 — Worker-Scoped PostgreSQL \`pg.Pool\` Fixture:** Open one DB connection pool per worker, run parameterized \`$1\` SQL assertions, and close cleanly on teardown!
4. **Example 4 — Hybrid UI + API + DB + Guaranteed Cleanup:** Create via API, verify in UI, assert exact row in PostgreSQL, and delete in \`finally\`.
5. **Example 5 — Data-Driven Parameterization:** Generate typed test cases dynamically from a JSON array.`,
      codeSnippet: `// e2e/fixtures/index.ts — Custom POM + Worker-Scoped PostgreSQL DB Fixture
import { test as base, expect } from "@playwright/test";
import { Pool } from "pg";

export class RoadmapPage {
  constructor(private readonly page: import("@playwright/test").Page) {}
  async goto() { await this.page.goto("/roadmap"); }
  async switchToAiEval() {
    await this.page.getByRole("tab", { name: /AI Evaluation & Agentic Quality/i }).click();
  }
}

type TestFixtures = { roadmapPage: RoadmapPage };
type WorkerFixtures = { dbPool: Pool };

export const test = base.extend<TestFixtures, WorkerFixtures>({
  // Example 2: Test-scoped POM fixture
  roadmapPage: async ({ page }, use) => {
    await use(new RoadmapPage(page));
  },
  // Example 3: Worker-scoped PostgreSQL pool fixture (reused across tests in worker)
  dbPool: [
    async ({}, use) => {
      const pool = new Pool({ connectionString: process.env.DATABASE_URL });
      await use(pool);
      await pool.end();
    },
    { scope: "worker" },
  ],
});

// Example 4: Parameterized PostgreSQL DB Validation inside a Playwright test
// const { rows } = await dbPool.query("SELECT slug, is_published FROM tracks WHERE slug = $1", ["qa-foundations"]);
// expect(rows[0].is_published).toBe(true);
export { expect };`,
    },
    {
      slug: "pw-ch7-debugging-visual-and-accessibility",
      title: "7. Debugging, Visual Testing & Accessibility (Advanced)",
      orderIndex: 7,
      isPublished: true,
      contentMd: `### Zero-Guesswork Debugging, Visual Baselines, A11y & Clock API
- **Debugging:** Trace Viewer (time-travel DOM + network + console), UI Mode (\`--ui\`), Inspector (\`PWDEBUG=1\`), and Codegen.
- **Accessibility:** Automated WCAG 2.1/2.2 AA scans in **both Light & Dark modes** using \`@axe-core/playwright\` + Playwright's \`toMatchAriaSnapshot()\`.
- **Visual & Clock:** Mask dynamic timestamps in \`toHaveScreenshot()\` and freeze/fast-forward browser time with \`page.clock\`.

### Practical Examples (5 Debugging, Visual & A11y Patterns)
1. **Example 1 — Light & Dark Mode WCAG 2.1 AA Scan with JSON Evidence Attachment:** Attach \`axe-violations.json\` to the HTML report via \`testInfo.attach()\`.
2. **Example 2 — Keyboard Skip-Link Verification:** Assert \`Tab\` focuses \`"Skip to main content"\` first.
3. **Example 3 — Structural Accessibility with \`toMatchAriaSnapshot()\`:** Guard primary navigation structure against accidental ARIA regressions.
4. **Example 4 — Visual Snapshot with Dynamic Element Masking:** Mask live dates/counters so screenshots never flake.
5. **Example 5 — Freezing & Fast-Forwarding Time with \`page.clock\`:** Test a 5-minute session timeout banner in < 50ms!`,
      codeSnippet: `import AxeBuilder from "@axe-core/playwright";
import { test, expect } from "@playwright/test";

test("WCAG 2.1 AA Light/Dark + ARIA Snapshot + Clock API", async ({ page }, testInfo) => {
  // Example 5: Deterministic browser clock
  await page.clock.install({ time: new Date("2026-12-16T10:00:00Z") });
  await page.goto("/");

  // Example 2: First-Tab keyboard skip link
  await page.keyboard.press("Tab");
  await expect(page.getByRole("link", { name: "Skip to main content" })).toBeFocused();

  // Example 1: Automated WCAG 2.1 AA scan in Light & Dark modes
  for (const theme of ["light", "dark"] as const) {
    await page.evaluate((t) => document.documentElement.classList.toggle("dark", t === "dark"), theme);
    const scan = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21aa"]).analyze();
    await testInfo.attach(\`axe-\${theme}.json\`, { body: JSON.stringify(scan.violations, null, 2), contentType: "application/json" });
    expect.soft(scan.violations).toEqual([]);
  }

  // Example 3: ARIA Snapshot check
  await expect(page.getByRole("navigation", { name: "Primary navigation" })).toBeVisible();
});`,
    },
    {
      slug: "pw-ch8-scaling-cicd-and-modern-ecosystem",
      title: "8. Scaling, CI/CD & Modern Ecosystem (Advanced)",
      orderIndex: 8,
      isPublished: true,
      contentMd: `### Scaling to Hundreds of Tests in CI + Playwright MCP
- **Parallelism & Sharding:** Split suites across CI runners with \`--shard=1/4..4/4\` and merge blob reports into a single HTML report.
- **Docker:** Run inside official \`mcr.microsoft.com/playwright\` images with \`--ipc=host\`.
- **Playwright MCP & CLI:** Expose live accessibility trees to AI agents for grounded authoring and healing.

### Practical Examples (4 Scaling & Modern Ecosystem Patterns)
1. **Example 1 — 4-Way Matrix Sharding + Blob Report Merging:** Cut a 20-minute regression suite down to 5 minutes in GitHub Actions.
2. **Example 2 — Multi-Reporter Config (HTML + JUnit + Blob):** Feed JUnit XML to PR annotations while preserving interactive HTML/Trace artifacts.
3. **Example 3 — Running Playwright Inside Docker Safely:** Pass \`--ipc=host\` and bind-mount \`playwright-report/\`.
4. **Example 4 — Launching \`@playwright/mcp\` for AI Agents:** Ground Cursor/Claude/Copilot directly on live accessibility snapshots.`,
      codeSnippet: `# Example 1: Sharded CI runs + unified merged HTML report
npx playwright test --shard=1/4 --reporter=blob
npx playwright test --shard=2/4 --reporter=blob
npx playwright merge-reports --reporter=html ./all-blob-reports

# Example 3: Deterministic Dockerized Playwright run
docker run --rm --ipc=host -v "$PWD/playwright-report:/app/playwright-report" \\
  mcr.microsoft.com/playwright:v1.58.2-noble npx playwright test

# Example 4: Playwright MCP Server for AI coding agents
npx @playwright/mcp@latest --headless --caps=testing`,
    },
  ],
};
