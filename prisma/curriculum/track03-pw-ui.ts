import type { SeedLesson } from "./types";

export const playwrightUiLessons: SeedLesson[] = [
  {
    slug: "playwright-setup-architecture-and-cli",
    title: "UI · Playwright Architecture (WebSocket / CDP), Setup & CLI Mastery",
    orderIndex: 1,
    isPublished: true,
    contentMd: `# Playwright Architecture, Project Setup & CLI Mastery

Before writing your first locator, understanding **how Playwright actually talks to browsers under the hood** explains why it runs 2–5x faster and dramatically more reliably than legacy WebDriver tools.

## 1. Architecture: Why Playwright Beats Legacy HTTP WebDriver

Legacy Selenium sends **one separate HTTP request per command** through a middleman driver binary (\`chromedriver\`), then waits for an HTTP response before sending the next command. **Playwright keeps one persistent, bidirectional WebSocket connection open directly to the browser engine** (Chrome DevTools Protocol for Chromium, and patched protocol channels for Firefox & WebKit).

\`\`\`mermaid
flowchart LR
  subgraph PW["Playwright Node.js Test Runner (Parallel Workers)"]
    W1["Worker 1"]
    W2["Worker 2"]
  end
  W1 <-->|"Single Persistent WebSocket (CDP)"| B1["Browser Binary (Chromium)<br/>BrowserContext A (Incognito) -> Page 1<br/>BrowserContext B (Incognito) -> Page 2"]
  W2 <-->|"Single Persistent WebSocket"| B2["Browser Binary (Mobile Pixel 7)<br/>BrowserContext C -> Page 3"]
\`\`\`

### The 3-Tier Browser Hierarchy (Interview Favorite!)
1. **\`Browser\` (Heavy — launched once per worker):** The actual OS browser binary process.
2. **\`BrowserContext\` (Ultra-light — < 20ms):** An isolated incognito profile inside the same \`Browser\` with its own cookies, \`localStorage\`, permissions, viewport, and timezone. Every Playwright test gets a brand-new \`BrowserContext\`, guaranteeing **zero cookie/session leakage** between tests without rebooting the browser!
3. **\`Page\`:** A single tab or popup window inside a \`BrowserContext\`.

## 2. Anatomy of a Production \`playwright.config.ts\`

When you initialize a project (\`npm init playwright@latest\`), \`playwright.config.ts\` controls every aspect of execution:
- **\`testDir\` & \`fullyParallel: true\`:** Runs tests across files and within files concurrently across CPU workers.
- **\`retries: process.env.CI ? 2 : 0\`:** Fails fast locally while absorbing transient CI glitches with forensic recording.
- **\`use.trace: 'on-first-retry'\`:** Zero overhead on passing tests; automatically captures DOM snapshots, network waterfall, console logs, and screenshots the instant a test retries!
- **\`webServer\`:** Boots your local Next.js app automatically before tests start (e.g., on an isolated port \`3005\` so it never collides with your dev server on \`3000\`!).
- **\`projects\`:** Lets one repository execute \`setup\` (auth), \`api\` (headless HTTP), \`chromium\` (Desktop), and \`mobile-chrome\` (Pixel 7) cleanly.

## 3. Essential Playwright CLI Commands You Will Use Daily

| Command | What It Does | When to Use It |
| :--- | :--- | :--- |
| \`npx playwright test\` | Runs all projects headlessly | Full local & CI verification |
| \`npx playwright test --ui\` | Opens interactive **UI Mode** with live time-travel DOM snapshots | Daily authoring & step-by-step debugging |
| \`npx playwright test --project=chromium --grep @smoke\` | Runs only Desktop tests tagged \`@smoke\` | Fast 30-second PR sanity check |
| \`npx playwright test e2e/tests/ui/playground.spec.ts --headed\` | Runs one spec with visible browser | Watching visual layout & animations |
| \`npx playwright test --debug\` | Opens Playwright Inspector with live locator picker | Stepping line-by-line through a tricky selector |
| \`npx playwright codegen http://localhost:3000/playground\` | Records clicks into semantic \`getByRole\` TS code | Exploring an unfamiliar page fast |
| \`npx playwright show-report\` | Opens interactive HTML report with traces | Reviewing CI / local test runs |

## Common Mistake vs. Senior SDET Best Practice

| Common Mistake | Senior SDET Best Practice | Why It Matters |
| :--- | :--- | :--- |
| Hardcoding \`http://localhost:3000\` inside every \`page.goto()\` | Set \`use.baseURL: process.env.BASE_URL \\|\\| 'http://127.0.0.1:3005'\` and write \`page.goto('/playground')\` | Switch between Local, Staging, and PR Previews via 1 env var |
| Using \`trace: 'on'\` for 500 tests in CI | Use \`trace: 'on-first-retry'\` (or \`'retain-on-failure'\`) | Prevents gigabyte artifact bloat and keeps CI fast |
| Running Playwright directly against your live \`npm run dev\` port \`3000\` | Isolate E2E \`webServer\` on a dedicated port (e.g., \`3005\`) | Eliminates stale HMR chunk crashes while you develop |

> [!TIP]
> **Try It Yourself:** Run \`npm run test:ui\` inside this repo to launch Playwright UI Mode, click \`e2e/tests/ui/playground.spec.ts\`, and scrub through the live DOM snapshots before & after every click!`,
    codeSnippet: `// Production playwright.config.ts (matches this platform's real setup!)
import { defineConfig, devices } from '@playwright/test';

const BASE_URL = process.env.BASE_URL ?? 'http://127.0.0.1:3005';

export default defineConfig({
  testDir: './e2e',
  fullyParallel: true,
  forbidOnly: Boolean(process.env.CI),
  retries: process.env.CI ? 2 : 0,
  reporter: [['list'], ['html', { open: 'never' }]],
  use: {
    baseURL: BASE_URL,
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
  },
  projects: [
    { name: 'setup', testMatch: /.*\\.setup\\.ts/ },
    { name: 'api', testMatch: /e2e\\/tests\\/api\\/.*\\.spec\\.ts/ },
    {
      name: 'chromium',
      dependencies: ['setup'],
      testIgnore: /e2e\\/tests\\/api\\/.*\\.spec\\.ts/,
      use: { ...devices['Desktop Chrome'] },
    },
    {
      name: 'mobile-chrome',
      dependencies: ['setup'],
      testMatch: /e2e\\/tests\\/ui\\/.*\\.spec\\.ts/,
      use: { ...devices['Pixel 7'] },
    },
  ],
  webServer: {
    command: 'npx next start -p 3005',
    url: \`\${BASE_URL}/api/health\`,
    reuseExistingServer: !process.env.CI,
  },
});`,
  },
  {
    slug: "playwright-architecture-and-locators",
    title: "UI · User-Facing Locators, Actionability Auto-Wait & Web-First Assertions",
    orderIndex: 2,
    isPublished: true,
    contentMd: `# User-Facing Locators, Actionability Auto-Wait & Web-First Assertions

The single biggest factor determining whether your test suite survives 12 months of UI refactors is **how you locate elements and assert state**.

## 1. The Official Playwright Locator Priority Pyramid

Always locate elements the way a **real human user or screen reader** finds them — never by fragile CSS class chains (\`.mt-4 > div:nth-child(2) > button\`) or absolute XPaths!

\`\`\`mermaid
flowchart TD
  P1["1. page.getByRole('button', { name: 'Sign in' })<br/>GOLD STANDARD — verifies accessibility + semantics!"] --> P2["2. page.getByLabel('Email') / page.getByPlaceholder(...)<br/>Best for form inputs & textareas"]
  P2 --> P3["3. page.getByText('Model Structured Answer', { exact: true })<br/>Best for non-interactive text & badges"]
  P3 --> P4["4. page.getByAltText() / page.getByTitle()<br/>Best for images & icon tooltips"]
  P4 --> P5["5. page.getByTestId('kanban-card-1')<br/>Explicit QA contract when visible text is dynamic/localized"]
  P5 --> P6["6. CSS / XPath (LAST RESORT ONLY)<br/>Breaks whenever Tailwind classes or wrappers change!"]
\`\`\`

> [!IMPORTANT]
> **Why \`getByRole()\` is a 2-for-1 superpower:** If a developer accidentally replaces \`<button>Save</button>\` with an inaccessible \`<div onClick={save}>Save</div>\`, a CSS selector passes silently while \`getByRole('button', { name: 'Save' })\` catches the **accessibility regression immediately**!

## 2. How Actionability Auto-Waiting Works Under the Hood

When you call \`await button.click()\`, Playwright does **not** blindly fire a click at 0ms. It automatically polls and waits until **all 5 actionability checks** pass:
1. **Attached:** The element exists in the live DOM.
2. **Visible:** Has non-empty bounding box and is not \`display: none\` / \`visibility: hidden\`.
3. **Stable:** Bounding box stopped moving across two consecutive animation frames (animations finished!).
4. **Receives Events:** Not covered by a loading overlay, modal backdrop, or sticky banner!
5. **Enabled:** Does not have the \`disabled\` attribute.

### When Auto-Wait Alone Is NOT Enough (Real-World Race Condition!)
In SSR frameworks like **Next.js / React**, HTML renders immediately so a submit button is visible and enabled *before* client JavaScript hydrates its \`onSubmit\` handler. Clicking in that 100ms window can trigger a native HTML reload! Guard against it by asserting a post-hydration state or using API-backed \`storageState\` for setup.

## 3. Web-First Auto-Retrying Assertions vs. Static Snapshots

This is the **#1 cause of flaky tests** among engineers migrating from Selenium or Jest:

| Flaky Anti-Pattern (Static One-Time Snapshot) | Resilient Web-First Assertion (Auto-Retries!) |
| :--- | :--- |
| \`expect(await toast.isVisible()).toBe(true)\` | \`await expect(toast).toBeVisible()\` |
| \`expect(await heading.textContent()).toContain('Saved')\` | \`await expect(heading).toContainText('Saved')\` |
| \`expect(await rows.count()).toBe(3)\` | \`await expect(rows).toHaveCount(3)\` |
| \`await page.waitForTimeout(2000); await btn.click();\` | \`await expect(btn).toBeEnabled(); await btn.click();\` |

\`isVisible()\` checks the DOM **once at that exact millisecond** and returns \`false\` immediately if the API response takes 150ms. \`await expect(toast).toBeVisible()\` automatically re-checks until the condition passes or the assertion timeout expires!

> [!TIP]
> **Try It Yourself:** Open [Playwright Practice Playground](/playground#async-challenge) (**Challenge 08**) — click *"Start Delayed Job"*, notice the 900ms delay before *"Confirm Async Result"* enables, and verify that \`await page.getByRole('button', { name: 'Confirm Async Result' }).click()\` waits cleanly with **zero \`waitForTimeout()\`**!`,
    codeSnippet: `import { test, expect } from '@playwright/test';

test('user-facing locators & web-first assertions with zero sleeps', async ({ page }) => {
  await page.goto('/playground');

  // 1. Role-based heading assertion (verifies h1 landmark + visible text)
  await expect(
    page.getByRole('heading', { level: 1, name: /Playwright Practice Playground/i })
  ).toBeVisible();

  // 2. Trigger a 900ms delayed async job
  await page.getByRole('button', { name: 'Start Delayed Job' }).click();

  // 3. Actionability auto-wait automatically waits for disabled -> enabled!
  const confirmBtn = page.getByRole('button', { name: 'Confirm Async Result' });
  await confirmBtn.click();

  // 4. Web-first assertion auto-retries until live status toast matches
  await expect(page.getByTestId('async-toast')).toContainText('confirmed cleanly');
});`,
  },
  {
    slug: "playwright-advanced-locators-and-interactions",
    title: "UI · Strict Mode, Chaining, .filter(), Forms, Tables & Keyboard Actions",
    orderIndex: 3,
    isPublished: true,
    contentMd: `# Strict Mode, Chaining, \`.filter()\`, Forms, Tables & Keyboard Actions

Real enterprise UIs don't have just one *"Edit"* or *"Approve"* button — they have data tables with 20 rows, nested cards, dropdowns, checkboxes, and drag-and-drop boards.

## 1. Strict Mode & Precision Scoping (\`.filter()\` + \`{ exact: true }\`)

By default, Playwright operates in **Strict Mode**: if a locator matches **2 or more elements**, Playwright immediately fails instead of silently clicking the first element (which masks real bugs!).

\`\`\`mermaid
flowchart LR
  All["page.getByRole('row')<br/>(Matches 4 table rows)"] -->|"Narrow with .filter()"| One["row.filter({ hasText: 'Checkout API' })<br/>(Matches 1 exact row!)"]
  One -->|"Chain child locator"| Btn["getByRole('button', { name: 'Approve' })<br/>(1 exact button — Strict Mode safe!)"]
\`\`\`

### Real Strict-Mode Gotchas You Must Know
1. **Substring Collisions:** \`getByRole('button', { name: 'Lead' })\` matches BOTH a filter button labeled \`"Lead"\` AND a question card containing the word \`"leadership"\`! Fix: pass **\`{ exact: true }\`**!
2. **Adjacent Button Text Collision:** On our own Playground table, a row with \`<button>Approve</button><button>Delete</button>\` has concatenated DOM text \`"ApproveDelete"\`, which case-insensitively contains \`"ApproveD"\`! Asserting \`row.getByText('Approved', { exact: true })\` matches ONLY the status badge!
3. **Next.js Route Announcer:** Next.js App Router injects a hidden \`<div role="alert" id="__next-route-announcer__">\`. Always scope alerts via \`page.getByRole('alert').filter({ hasText: '403' })\`!

## 2. Complete Form, Table & Keyboard Interaction Cheatsheet

| UI Control | Best Playwright Method | Notes |
| :--- | :--- | :--- |
| **Text Input / Textarea** | \`await input.fill('value')\` | Clears existing value and sets text cleanly in 1 step |
| **Type Keystroke-by-Keystroke** | \`await input.pressSequentially('abc', { delay: 40 })\` | Use only when testing debounced search/autocomplete keystrokes |
| **Checkbox / Radio** | \`await box.check()\` / \`await box.uncheck()\` | Idempotent! Unlike \`.click()\`, \`.check()\` won't accidentally uncheck an already-checked box |
| **Native \`<select>\`** | \`await select.selectOption('LESSON')\` | Matches by \`value\` or \`{ label: 'Lessons Only' }\` |
| **Drag & Drop** | \`await sourceCard.dragTo(targetZone)\` | Fires full pointer/drag events cleanly |
| **Keyboard Navigation** | \`await page.keyboard.press('Tab')\` / \`'Enter'\` / \`'Escape'\` | Essential for WCAG keyboard & shortcut testing |

## Common Mistake vs. Senior SDET Best Practice

| Common Mistake | Senior SDET Best Practice |
| :--- | :--- |
| \`page.getByRole('button', { name: 'Approve' }).nth(0).click()\` | \`page.getByRole('row').filter({ hasText: 'Checkout API' }).getByRole('button', { name: 'Approve' }).click()\` |
| \`await checkbox.click()\` (toggles blindly) | \`await checkbox.check(); await expect(checkbox).toBeChecked();\` |
| Checking \`.count()\` before filtering finishes | \`await expect(page.getByRole('row')).toHaveCount(2)\` (auto-retries!) |

> [!TIP]
> **Try It Yourself:** Practice both **Challenge 01 (Dynamic Table)** and **Challenge 06 (Drag & Drop Kanban Board)** live on [Playwright Practice Playground](/playground#dynamic-table)!`,
    codeSnippet: `import { test, expect } from '@playwright/test';

test('strict-mode table scoping, filtering & drag-and-drop on /playground', async ({ page }) => {
  await page.goto('/playground');

  // 1. Filter table dynamically and assert row count via web-first assertion
  await page.getByLabel('Filter suites').fill('Checkout');
  await expect(page.getByRole('row')).toHaveCount(2); // 1 header row + 1 data row

  // 2. Scope strictly to the Checkout API row and verify exact status badge
  const checkoutRow = page.getByRole('row').filter({ hasText: 'Checkout API' });
  await checkoutRow.getByRole('button', { name: 'Approve' }).click();
  await expect(checkoutRow.getByText('Approved', { exact: true })).toBeVisible();

  // 3. Drag & Drop Kanban card to Passed dropzone
  const card = page.getByTestId('kanban-card-1');
  const passedZone = page.getByTestId('dropzone-done');
  await card.dragTo(passedZone);
  await expect(passedZone.getByText('Verify JWT 401/403 RBAC')).toBeVisible();
});`,
  },
  {
    slug: "playwright-iframes-shadowdom-dialogs-tabs",
    title: "UI · iFrames, Shadow DOM, Dialogs, Multiple Tabs, Windows & External Links",
    orderIndex: 4,
    isPublished: true,
    contentMd: `# Automating Tricky Browser Boundaries: iFrames, Shadow DOM, Dialogs & Multiple Tabs

Every real-world web app eventually throws a non-trivial browser boundary at you: an embedded Stripe payment \`<iframe>\`, a Web Component inside **Shadow DOM**, a native \`window.confirm()\` dialog, a file download, or an OAuth/report link opening in a **new tab**.

## Visual Guide: How Playwright Handles All 5 Browser Boundaries

\`\`\`mermaid
flowchart TD
  Page["Main Playwright Page"] --> IF["1. Embedded iFrame<br/>page.frameLocator('iframe[title=...]').getByLabel(...)"]
  Page --> SD["2. Open Shadow DOM<br/>Pierced AUTOMATICALLY by getByRole / getByLabel!"]
  Page --> DLG["3. JS Dialog (alert/confirm/prompt)<br/>Register page.once('dialog') BEFORE clicking!"]
  Page --> TAB["4. New Tab / Popup<br/>Promise.all([context.waitForEvent('page'), click()])"]
  Page --> FILE["5. File Upload & Download<br/>setInputFiles() & Promise.all([waitForEvent('download'), click()])"]
\`\`\`

## 1. Embedded \`<iframe>\` Automation (\`frameLocator\`)
Unlike Selenium's error-prone \`driver.switchTo().frame()\` / \`defaultContent()\`, Playwright uses immutable **\`page.frameLocator()\`** objects that auto-wait for the iframe to load and even support **nested iframes** cleanly:
\`page.frameLocator('#outer').frameLocator('#inner').getByRole('button', { name: 'Pay' })\`.

## 2. Open Shadow DOM Piercing
Playwright's built-in locators (\`getByRole\`, \`getByLabel\`, \`getByText\`, CSS) **pierce open Shadow Roots automatically**! You never need \`shadowRoot.querySelector()\` hacks. *(Note: Closed Shadow DOM \`mode: 'closed'\` intentionally hides internals from browsers & test tools — ask developers to use \`mode: 'open'\` for testable Web Components.)*

## 3. Native Browser Dialogs (\`alert\`, \`confirm\`, \`prompt\`)
- If you do **not** attach a listener, Playwright automatically **dismisses** dialogs so your test never hangs.
- To **accept**, read the message, or pass text to a \`prompt()\`, you **MUST register \`page.once('dialog', ...)\` BEFORE clicking** the button that triggers it!

## 4. Multiple Tabs / Popups & External Links (\`target="_blank"\`)
- **Race-Free Capture:** Always start listening with \`context.waitForEvent('page')\` **in parallel** with the click using \`Promise.all()\`. If you \`await link.click()\` first, the tab can open before your listener attaches, causing a 30-second timeout!
- **External Third-Party Links (e.g., LinkedIn / Docs):** Avoid navigating automated CI tests to flaky external domains you don't own — instead assert the contract directly: \`await expect(link).toHaveAttribute('href', 'https://nirmal-thanga.com/')\` and \`toHaveAttribute('target', '_blank')\`.

## 5. File Uploads & Downloads
- **Uploads:** Use \`setInputFiles('path/to/file.pdf')\` or pass an **in-memory buffer** (\`{ name, mimeType, buffer }\`) so you don't even need fixture binaries in Git!
- **Downloads:** Wrap \`page.waitForEvent('download')\` + click inside \`Promise.all()\`, then assert \`download.suggestedFilename()\` and read the downloaded file contents!

> [!TIP]
> **Try It Yourself:** Every single one of these 5 boundaries is live and interactive right now on [Playwright Practice Playground](/playground#iframe-challenge) (**Challenges 02, 03, 04, 05 & 07**)!`,
    codeSnippet: `import { test, expect } from '@playwright/test';

test('handles iFrame, Shadow DOM, Prompt Dialog, File Upload/Download & Popup Tab', async ({
  page,
  context,
}) => {
  await page.goto('/playground');

  // 1. iFrame via frameLocator()
  const frame = page.frameLocator('iframe[title="Embedded Verification Frame"]');
  await frame.getByLabel('Verification Code').fill('QE-2026');
  await frame.getByRole('button', { name: 'Verify Frame Code' }).click();
  await expect(frame.getByRole('status')).toContainText('QE-2026');

  // 2. Open Shadow DOM (pierced automatically!)
  await page.getByLabel('Shadow DOM Token').fill('SHADOW-OK');
  await page.getByRole('button', { name: 'Verify Shadow Action' }).click();
  await expect(page.getByText('Shadow DOM verified: SHADOW-OK')).toBeVisible();

  // 3. Native JS prompt dialog (register listener BEFORE clicking!)
  page.once('dialog', async (dialog) => {
    expect(dialog.type()).toBe('prompt');
    await dialog.accept('v2.4.0');
  });
  await page.getByRole('button', { name: 'Trigger Prompt' }).click();
  await expect(page.getByTestId('dialog-result')).toContainText('v2.4.0');

  // 4. Race-free Multi-Tab Popup capture
  const [popup] = await Promise.all([
    context.waitForEvent('page'),
    page.getByRole('link', { name: 'Open Child Tab Window' }).click(),
  ]);
  await expect(popup.getByRole('heading', { name: /Playground Child Window/i })).toBeVisible();
  await popup.close();
});`,
  },
  {
    slug: "locators-fixtures-and-storagestate",
    title: "UI · Page Object Model (POM), Custom Fixtures & Multi-Role storageState",
    orderIndex: 5,
    isPublished: true,
    contentMd: `# Page Object Model (POM), Custom Fixtures & Multi-Role \`storageState\`

Writing raw locators directly inside 80 test files turns every minor UI rename into an 80-file nightmare. Enterprise Playwright frameworks combine **3 clean patterns**: **Page Object Model**, **Custom Fixtures**, and **Multi-Role \`storageState\`**.

## Visual Architecture: How Setup, Fixtures & POM Work Together

\`\`\`mermaid
flowchart LR
  Setup["1. setup Project (auth.setup.ts)<br/>POST /api/auth/login (Admin & Learner)"] --> AuthFiles["Saved .auth/admin.json<br/>& .auth/learner.json (gitignored)"]
  AuthFiles --> Fixtures["2. Custom Fixtures (e2e/fixtures/index.ts)<br/>Injects loginPage, dbPool (worker), adminToken"]
  Fixtures --> POM["3. Page Objects (e2e/pages/LoginPage.ts)<br/>Encapsulates locators & business flows"]
  POM --> Spec["4. Clean Readable Test Spec<br/>Zero boilerplate · 100% intent-driven!"]
\`\`\`

## 1. Page Object Model (POM) — Done Right in TypeScript
- **Encapsulate Locators:** Keep \`private readonly\` locators inside the Page Object class, and expose **business-intent methods** (\`loginAs(email, password)\`, \`createTrack(data)\`) rather than exposing low-level clicks.
- **Keep Assertions in Tests (Usually):** Page Objects return locators or verify page readiness (\`expectLoaded()\`), while test specs own business assertions so failure stack traces point straight to the test!
- **Prefer Composition:** Extract shared widgets (\`HeaderComponent\`, \`ModalComponent\`) instead of building deep 5-level inheritance chains.

## 2. Custom Fixtures (\`test.extend\`) vs. \`beforeEach\` Hooks
Playwright fixtures use **lazy dependency injection**:
- A fixture runs **only when a test requests it** in its arguments (\`async ({ loginPage, dbPool }) => ...\`).
- **Built-in Teardown:** Code *after* \`await use(value)\` is **guaranteed to run even when a test fails mid-execution** — making cleanup rock solid!
- **Test-Scoped (default)** vs. **Worker-Scoped (\`{ scope: 'worker' }\`):** Use test scope for Page Objects and per-test cleanup trackers; use worker scope for expensive shared resources like a PostgreSQL \`pg.Pool\` or Admin JWT!

## 3. Multi-Role \`storageState\` (Skip 50 Redundant UI Logins!)
1. Authenticate once per role inside \`e2e/setup/auth.setup.ts\` (fast via \`page.request.post('/api/auth/login')\` so the session cookie lands directly in the browser context!).
2. Save cookies + \`localStorage\` via \`await page.context().storageState({ path: 'e2e/.auth/admin.json' })\` (add \`e2e/.auth/\` to \`.gitignore\`!).
3. Apply \`test.use({ storageState: ADMIN_AUTH_FILE })\` inside Admin specs and \`LEARNER_AUTH_FILE\` inside Learner RBAC specs — cutting suite runtime by 40–60%!

> [!WARNING]
> **Playwright Import Rule:** Never import constants from a \`*.setup.ts\` test file inside a \`*.spec.ts\` file (Playwright throws a duplicate-test-file import error!). Keep shared paths in a plain helper file like \`e2e/fixtures/authPaths.ts\`.`,
    codeSnippet: `// e2e/fixtures/index.ts — Combining POM (test-scoped) + PostgreSQL Pool (worker-scoped)
import { test as base, expect } from '@playwright/test';
import { Pool } from 'pg';
import { LoginPage } from '../pages/LoginPage';

type TestFixtures = {
  loginPage: LoginPage;
};

type WorkerFixtures = {
  dbPool: Pool;
};

export const test = base.extend<TestFixtures, WorkerFixtures>({
  // Test-scoped: fresh POM instance per test
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },

  // Worker-scoped: ONE Postgres Pool per worker, closed cleanly at worker exit
  dbPool: [
    async ({}, use) => {
      const pool = new Pool({ connectionString: process.env.DATABASE_URL, max: 5 });
      await use(pool);
      await pool.end();
    },
    { scope: 'worker' },
  ],
});

export { expect };`,
    quiz: {
      title: "Playwright UI Automation Check",
      questions: [
        {
          question:
            "Why is `await expect(toast).toBeVisible()` vastly superior to `expect(await toast.isVisible()).toBe(true)` in Playwright?",
          options: [
            "isVisible() does not work in Chromium",
            "expect(locator).toBeVisible() is a web-first assertion that auto-retries until the timeout, whereas isVisible() is a single instant snapshot prone to timing flakes",
            "toBeVisible() disables Strict Mode",
            "isVisible() only checks CSS opacity",
          ],
          correctIndex: 1,
          explanation:
            "Web-first assertions retry automatically as the DOM updates asynchronously; boolean snapshots evaluate once immediately and fail if the UI takes even 50ms to render.",
        },
        {
          question:
            "When should you declare a custom Playwright fixture with `{ scope: 'worker' }` instead of the default test scope?",
          options: [
            "For every Page Object Model class",
            "For expensive shared resources like a PostgreSQL pg.Pool or read-only auth token that can be created once per worker and closed cleanly on exit",
            "Whenever you want cookies shared across unrelated users",
            "Only when running tests in --headed mode",
          ],
          correctIndex: 1,
          explanation:
            "Worker-scoped fixtures initialize once per worker process and tear down once when the worker ends, avoiding redundant connection overhead across dozens of tests.",
        },
        {
          question:
            "How should you handle a button that opens a new browser tab (`target=\"_blank\"`) to avoid a race condition in Playwright?",
          options: [
            "Click the button, call waitForTimeout(2000), then check context.pages()[1]",
            "Wrap context.waitForEvent('page') and the click() together inside Promise.all([...])",
            "Use page.frameLocator() on the new tab",
            "Disable browser popups in playwright.config.ts",
          ],
          correctIndex: 1,
          explanation:
            "Promise.all([context.waitForEvent('page'), link.click()]) registers the listener BEFORE the click executes, guaranteeing the popup event is never missed.",
        },
      ],
    },
  },
  {
    slug: "playwright-visual-and-emulation",
    title: "UI · Network Interception (page.route), Visual Snapshots, Mobile Emulation & Anti-Flakiness",
    orderIndex: 6,
    isPublished: true,
    contentMd: `# Network Interception (\`page.route\`), Visual Snapshots, Mobile Emulation & Anti-Flakiness

Great E2E suites go beyond happy paths: they simulate **backend 500 outages deterministically**, verify **mobile responsiveness** (zero horizontal overflow), guard against **visual regressions**, and maintain **< 1% flakiness**.

## 1. Network Interception & Mocking with \`page.route()\`

\`\`\`mermaid
flowchart LR
  App["Browser Fetch<br/>GET /api/tracks"] --> Intercept{"page.route('**/api/tracks')"}
  Intercept -->|"route.fulfill({ status: 500 })"| Mock["Deterministic UI Error Test<br/>(Verify error banner without breaking DB!)"]
  Intercept -->|"route.fetch() + modify JSON"| Hybrid["Real Backend + Injected Edge Field"]
  Intercept -->|"route.abort()"| Block["Block Analytics / Ads / Slow Fonts"]
\`\`\`

- **Mocking Failure States:** How do you test your UI's *"Database unavailable — Retry"* banner cleanly? Intercept \`POST /api/ai/rag\` with \`route.fulfill({ status: 503, json: { error: 'Service down' } })\` and verify the UI renders \`role="alert"\` without crashing!
- **Never Over-Mock Core Flows:** Keep mocked UI edge-case tests *separate* from real Hybrid E2E tests so mocks never mask real API contract breaks!

## 2. Mobile Emulation & Responsive Overflow Guard
Add a Pixel 7 or iPhone 14 project in \`playwright.config.ts\` (\`use: { ...devices['Pixel 7'] }\`) to automatically emulate mobile viewport, touch events, device scale factor, and user agent.
- **1-Line Responsive Layout Bug Catcher:** Assert \`document.documentElement.scrollWidth <= window.innerWidth\` on every key route in Mobile Chrome — it immediately catches tables, code blocks, or badges that break mobile layout with horizontal scrollbars!

## 3. Visual Regression Testing (\`toHaveScreenshot()\`) Across OSes
- Always generate and verify golden screenshots inside the **exact same Linux Docker container** (\`mcr.microsoft.com/playwright\`) used by CI — macOS and Linux render fonts differently!
- Always **mask dynamic data** (\`mask: [page.getByTestId('timestamp')]\`) and pass \`animations: 'disabled'\`.

## 4. The Senior SDET Anti-Flakiness Checklist

| Root Cause of Flakiness | Permanent Engineering Fix |
| :--- | :--- |
| Arbitrary \`waitForTimeout(3000)\` | Replace with web-first \`expect(locator)\` or \`expect.poll()\` |
| Shared mutable test records across parallel workers | Generate unique per-worker slugs/emails + scoped \`finally\` cleanup |
| Mid-transition CSS fade during contrast/screenshot check | Emulate \`reducedMotion: 'reduce'\` or disable transitions during scan |
| Hiding flaky tests behind \`retries: 5\` | Keep \`retries: 2\` in CI, inspect \`trace.zip\`, and fix the root race condition! |`,
    codeSnippet: `import { test, expect } from '@playwright/test';

test('handles mocked 500 error gracefully & verifies zero mobile horizontal overflow', async ({
  page,
}) => {
  // 1. Deterministically simulate a backend 500 outage on /api/ai/rag
  await page.route('**/api/ai/rag', async (route) => {
    await route.fulfill({
      status: 500,
      contentType: 'application/json',
      body: JSON.stringify({ error: 'Simulated pgvector outage' }),
    });
  });

  await page.goto('/ai-lab');
  await page.getByRole('button', { name: /Run pgvector Semantic Search/i }).click();
  await expect(page.getByRole('alert')).toContainText('Simulated pgvector outage');

  // 2. Assert zero horizontal overflow (catches broken responsive tables/cards!)
  const hasHorizontalOverflow = await page.evaluate(
    () => document.documentElement.scrollWidth > window.innerWidth
  );
  expect(hasHorizontalOverflow).toBe(false);
});`,
  },
  {
    slug: "playwright-clock-retries-steps-and-dependencies",
    title: "UI · Playwright Clock API, Retries, test.step(), Soft Assertions & Project Dependencies",
    orderIndex: 13,
    isPublished: true,
    contentMd: `# Playwright Clock API, Retries, \`test.step()\`, Soft Assertions & Project Dependencies

Straight from the official **Playwright Documentation (\`playwright.dev\`)**, these five advanced capabilities turn a working suite into a **maintainable, fast, debuggable enterprise framework**.

## 1. Playwright Clock API (\`page.clock\`) — Deterministic Time Emulation

Testing JWT expiration modals, 30-minute session timeouts, countdown timers, or polling loops in real time makes suites agonizingly slow and flaky. **\`page.clock\`** hijacks browser time (\`Date\`, \`setTimeout\`, \`setInterval\`, \`performance.now\`) cleanly at the \`BrowserContext\` level!

\`\`\`mermaid
flowchart LR
  C1["1. await page.clock.install({ time: new Date('2026-12-06T10:00:00Z') })<br/>(MUST be called BEFORE page.goto!)"] --> C2["2. await page.goto('/dashboard')"]
  C2 --> C3["3. await page.clock.fastForward('30:00')<br/>(Instantly jump 30 minutes!)"]
  C3 --> C4["4. Assert session expiry warning renders in < 50ms!"]
\`\`\`

- **\`clock.setFixedTime()\`:** Freezes \`Date.now()\` for consistent snapshot/date assertions (e.g., *"Today's Sprint Day 4"* never fails tomorrow!).
- **\`clock.fastForward('30:00')\` vs. \`clock.runFor(5000)\`:** \`fastForward\` jumps directly over intervals firing each timer at most once; \`runFor\` ticks through every scheduled interval tick cleanly.

## 2. Project Dependencies & Teardown vs. Legacy \`globalSetup\`
- Legacy \`globalSetup\` runs outside the Playwright runner — producing **zero Trace Viewer recordings, zero HTML report steps, and zero retries** if authentication fails!
- Modern **Project Dependencies** define a \`setup\` project (e.g., \`e2e/setup/auth.setup.ts\`) and optional \`teardown: 'cleanup'\` project inside \`playwright.config.ts\`, while \`chromium\` and \`mobile-chrome\` declare \`dependencies: ['setup']\`. Every setup failure now gets a full forensic \`trace.zip\`!

## 3. \`test.step()\`, \`expect.soft()\`, \`expect.poll()\` & Execution Modes

| Feature | How It Works | Ideal SDET Use Case |
| :--- | :--- | :--- |
| **\`await test.step('...', async () => {})\`** | Wraps logical phases into collapsible sections in HTML Report & Trace Viewer | Structuring multi-stage Hybrid journeys (*Seed → UI → Postgres → Cleanup*) |
| **\`expect.soft(val).toEqual(...)\`** | Records failure **without aborting remaining checks** in the same test | Scanning Light AND Dark WCAG modes in one pass so both reports attach! |
| **\`expect.poll(fn, { timeout, intervals })\`** | Polls an async API or PostgreSQL query until condition passes | Verifying eventually-consistent AWS SQS / webhook / scroll positions |
| **\`retries: process.env.CI ? 2 : 0\`** | Auto-retries transient CI failures and marks them **Flaky** (yellow) in reports | Separating true regressions from environmental flakes |
| **\`test.describe.configure({ mode })\`** | Sets \`'parallel'\` (default) vs. \`'serial'\` (ordered dependent tests) | Keep independent tests \`'parallel'\`; reserve \`'serial'\` strictly for stateful multi-step demos |

## Common Mistake vs. Senior SDET Best Practice

| Common Mistake | Senior SDET Best Practice |
| :--- | :--- |
| Calling \`page.clock.install()\` *after* \`page.goto()\` | Always call \`await page.clock.install()\` **before** \`page.goto()\` so page scripts bind to fake timers |
| Using \`expect.soft()\` for login prerequisite | Use hard \`expect()\` for prerequisites; reserve \`expect.soft()\` for independent multi-field/multi-theme checks |
| Putting 60 assertions in one flat test with no steps | Group into 4–6 clear \`test.step()\` blocks so failure logs read like a clean story |`,
    codeSnippet: `import { test, expect } from '@playwright/test';

test('Clock API tests time-dependent behavior & test.step structures Trace Viewer', async ({
  page,
}) => {
  // 1. Install fake clock BEFORE navigating to the page
  await page.clock.install({ time: new Date('2026-12-06T10:00:00Z') });

  await test.step('Load homepage at frozen deterministic timestamp', async () => {
    await page.goto('/');
    await expect(
      page.getByRole('heading', { level: 1, name: /Master Modern Quality Engineering/i })
    ).toBeVisible();
  });

  await test.step('Fast-forward browser clock by 30 minutes instantly', async () => {
    await page.clock.fastForward('30:00');
    const browserIso = await page.evaluate(() => new Date().toISOString());
    expect.soft(browserIso).toContain('2026-12-06T10:30:');
  });
});`,
  },
];
