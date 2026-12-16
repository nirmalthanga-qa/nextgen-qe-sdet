import type { SeedInterviewQuestion } from "./interview-questions";

const CAT = "MNC's Questions";

export const interviewQuestionsMnc: SeedInterviewQuestion[] = [
  // =========================================================================
  // PART A — CGI & 2026 TOP 15 PLAYWRIGHT ARCHITECTURE, LOCATORS & WAITS
  // =========================================================================
  {
    category: CAT,
    difficulty: "SENIOR",
    question:
      "[CGI / 2026 Top 15] How does Playwright's architecture differ from Selenium under the hood, and share a real scenario where Playwright wins?",
    answerMd: `- **Selenium (W3C WebDriver):** Sends individual HTTP JSON requests per command through a browser-specific driver binary (\`chromedriver\`, \`geckodriver\`), adding network latency and requiring manual \`WebDriverWait\`.
- **Playwright (Driverless Native Protocol):** Opens a persistent **WebSocket** connection directly to Chromium (CDP), Firefox, and WebKit — enabling millisecond \`BrowserContext\` isolation, built-in network interception (\`page.route\`), and automatic actionability waits.
- **Scenario Where Playwright Wins (STAR):**
  - **Situation:** Our checkout regression tested a buyer and an admin approving an order simultaneously, plus simulated payment gateway \`500\` errors.
  - **Task:** Automate the multi-user + outage flow reliably in CI without Selenium Grid flakiness.
  - **Action:** Created two isolated \`BrowserContext\` instances in one Playwright test and mocked the gateway \`500\` using \`page.route()\`.
  - **Result:** Cut execution time from 14 minutes to 90 seconds with zero flakiness across 50+ CI runs.`,
    followUpTip:
      "Always highlight BrowserContext isolation, native WebSocket/CDP communication, and built-in network mocking.",
  },
  {
    category: CAT,
    difficulty: "FOUNDATIONAL",
    question:
      "[CGI / 2026 Top 15] Explain Browser, BrowserContext, and Page in Playwright, and how to launch headless vs. headed mode.",
    answerMd: `- **\`Browser\`:** One heavyweight browser process (Chromium, Firefox, or WebKit).
- **\`BrowserContext\`:** An isolated incognito-like profile inside that browser (own cookies, \`localStorage\`, permissions, viewport) created in milliseconds — this is how Playwright guarantees zero state leakage between parallel tests.
- **\`Page\`:** A single tab or popup inside a \`BrowserContext\`.
- **Headless vs. Headed:** Playwright runs headless by default (ideal for CI). Run headed locally with \`npx playwright test --headed\`, \`--ui\`, or set \`use: { headless: false }\` in \`playwright.config.ts\`.`,
    codeExample: `// Two isolated users in one Playwright test (Browser -> Context -> Page)
const adminCtx = await browser.newContext({ storageState: "e2e/.auth/admin.json" });
const learnerCtx = await browser.newContext({ storageState: "e2e/.auth/learner.json" });
const adminPage = await adminCtx.newPage();
const learnerPage = await learnerCtx.newPage();`,
  },
  {
    category: CAT,
    difficulty: "SENIOR",
    question:
      "[CGI / 2026 Top 15] How does Playwright's auto-waiting work, why do flaky tests still happen, and how do you debug them?",
    answerMd: `- **Auto-Waiting Actionability Checks:** Before clicking or typing, Playwright verifies the element is **attached → visible → stable (not animating) → receives events (not obscured) → enabled**.
- **Why Flakiness Still Happens:**
  1. **Test data collisions** between parallel workers mutating the same DB record.
  2. **Race conditions** clicking before an API response hydrates client state.
  3. **Non-retrying assertions** (\`expect(await locator.textContent()).toBe(...)\`) instead of web-first \`await expect(locator).toHaveText(...)\`.
  4. **Unawaited async calls** or slow third-party analytics/fonts in CI.
- **Debugging Strategy:** Reproduce with \`--repeat-each=10\`, enable \`trace: "on-first-retry"\`, inspect DOM snapshots + network waterfall in **Trace Viewer**, and use \`page.waitForResponse()\` or \`expect.poll()\` instead of \`waitForTimeout()\`.`,
  },
  {
    category: CAT,
    difficulty: "SENIOR",
    question:
      "[CGI / 2026 Top 15] What is the difference between Locator, ElementHandle, and page methods, and why are user-facing locators preferred?",
    answerMd: `- **\`Locator\` (Modern Best Practice):** Lazy, auto-retrying query recipe re-evaluated on every action — immune to \`StaleElementReference\` errors when React/Next.js re-renders.
- **\`ElementHandle\` (Deprecated):** Captures a static DOM node reference at one instant; breaks if the DOM refreshes.
- **\`page.click(selector)\` (Legacy):** Discouraged compared to \`page.getByRole("button", { name: "Save" }).click()\`, which supports chaining, filtering, and strict mode.
- **Why User-Facing Locators (\`getByRole\`, \`getByLabel\`, \`getByText\`):** They test the UI the same way real users and screen readers experience it — catching accessibility bugs and surviving CSS/DOM refactors.`,
  },
  {
    category: CAT,
    difficulty: "SENIOR",
    question:
      "[CGI / 2026 Top 15] What causes a Strict Mode violation in Playwright, and how do you handle dynamic elements cleanly?",
    answerMd: `- **Strict Mode Violation:** Playwright throws an error whenever a locator matches **more than 1 element** (e.g., 3 \`"Edit"\` buttons in a table), preventing accidental clicks on the wrong element.
- **How to Resolve & Handle Dynamic Elements:**
  1. Scope to a unique container using **\`.filter({ hasText: "Playwright" })\`** or \`.filter({ has: page.getByText(...) })\`.
  2. Use exact accessible names: \`getByRole("button", { name: "Save", exact: true })\`.
  3. Use regex for dynamic IDs/counts: \`getByRole("heading", { name: /Traditional Quality Engineering \\(\\d+ Topics\\)/ })\`.
  4. Use \`.first()\`, \`.last()\`, or \`.nth(i)\` only when positional order is intentional.`,
    codeExample: `// Strict-mode safe scoping on a dynamic table
const row = page.getByRole("row").filter({ hasText: "Playwright" });
await row.getByRole("button", { name: "Edit" }).click();`,
  },
  {
    category: CAT,
    difficulty: "FOUNDATIONAL",
    question:
      "[2026 Top 15] What are web-first assertions, and how do they differ from standard assertions or page.waitForSelector()?",
    answerMd: `- **Web-First Assertions (\`await expect(locator).toBeVisible()\`, \`toHaveText()\`, \`toHaveURL()\`):** Built-in retrying assertions that continuously re-check the live DOM until the expected state appears or the assertion timeout expires.
- **Standard Assertions (\`expect(await locator.isVisible()).toBe(true)\`):** Evaluate **once** at that exact millisecond and fail immediately if the UI is still loading.
- **\`page.waitForSelector()\` (Legacy):** Only checks presence/visibility without semantic assertion diffs and is superseded by \`Locator\` + web-first \`expect()\`.`,
  },
  {
    category: CAT,
    difficulty: "SENIOR",
    question:
      "[CGI / 2026 Top 15] How do you capture network requests/responses and mock, modify, or abort APIs with page.route()?",
    answerMd: `- **Capture Traffic:** Listen to \`page.on("request")\` / \`page.on("response")\` or await a specific call via \`page.waitForResponse()\`.
- **Intercept with \`page.route(url, handler)\`:**
  - **\`route.fulfill()\`:** Return a deterministic mock JSON response (great for simulating \`500\` outages or empty states).
  - **\`route.continue()\`:** Forward the real request while modifying headers or payload.
  - **\`route.abort()\`:** Block analytics/images or simulate offline network failures.`,
    codeExample: `// Mock HTTP 500 error deterministically
await page.route("**/api/search*", (route) =>
  route.fulfill({ status: 500, json: { error: "Simulated outage" } })
);

// Capture and verify a real API response
const [res] = await Promise.all([
  page.waitForResponse((r) => r.url().includes("/api/tracks") && r.status() === 200),
  page.goto("/roadmap"),
]);`,
  },
  {
    category: CAT,
    difficulty: "SENIOR",
    question:
      "[2026 Top 15] How do you perform pure API testing in Playwright using APIRequestContext?",
    answerMd: `- Playwright provides a built-in \`request\` fixture (\`APIRequestContext\`) that runs fast HTTP \`GET / POST / PUT / PATCH / DELETE\` requests **without launching any browser**.
- Ideal for standalone REST/GraphQL contract tests (paired with **Zod** runtime validation), RBAC checks (\`401\`/\`403\`/\`200\`), and fast API test-data setup/teardown before UI tests.`,
    codeExample: `import { test, expect } from "@playwright/test";
import { z } from "zod";

const HealthSchema = z.object({ status: z.literal("ok") });

test("validates /api/health contract", async ({ request }) => {
  const res = await request.get("/api/health");
  expect(res.status()).toBe(200);
  HealthSchema.parse(await res.json());
});`,
  },
  {
    category: CAT,
    difficulty: "SENIOR",
    question:
      "[CGI / 2026 Top 15] How do you handle Basic Auth, Bearer Token, OAuth, and reuse auth state with storageState?",
    answerMd: `- **Basic Auth:** Configure \`httpCredentials: { username, password }\` in \`playwright.config.ts\` or \`browser.newContext()\`.
- **Bearer JWT / API Keys:** Send \`extraHTTPHeaders: { Authorization: \`Bearer \${token}\` }\` on \`APIRequestContext\` or \`use\`.
- **OAuth / Session Cookies + \`storageState\`:** Authenticate **once** inside a \`setup\` project (\`e2e/setup/auth.setup.ts\`), save cookies + \`localStorage\` via \`storageState({ path: "e2e/.auth/admin.json" })\`, and inject that file into test projects via \`dependencies: ["setup"]\`. Maintain separate files per role (\`admin.json\`, \`learner.json\`) for RBAC testing.`,
    codeExample: `setup("authenticate ADMIN", async ({ request }) => {
  const res = await request.post("/api/auth/login", {
    data: { email: "admin@nextgenqe.dev", password: process.env.ADMIN_PASSWORD },
  });
  expect(res.ok()).toBeTruthy();
  await request.storageState({ path: "e2e/.auth/admin.json" });
});`,
  },
  {
    category: CAT,
    difficulty: "SENIOR",
    question:
      "[CGI / 2026 Top 15] How do custom Playwright fixtures (test.extend) improve on beforeEach hooks, and what is test-scoped vs. worker-scoped?",
    answerMd: `- **Why \`test.extend()\` Beats \`beforeEach\`:**
  - Lazy instantiation (only runs for tests that request the fixture).
  - Automatic setup **and** guaranteed teardown in one place (code before \`await use(val)\` = setup; code after = teardown).
  - Zero mutable \`let\` variables shared at the top of spec files.
- **Test-Scoped (default):** Fresh instance per test (e.g., Page Objects, isolated test data).
- **Worker-Scoped (\`{ scope: "worker" }\`):** Created once per parallel worker process and shared across its tests (e.g., PostgreSQL \`pg.Pool\`, auth token).`,
    codeExample: `export const test = base.extend<{ roadmapPage: RoadmapPage }, { dbPool: Pool }>({
  roadmapPage: async ({ page }, use) => { await use(new RoadmapPage(page)); },
  dbPool: [async ({}, use) => {
    const pool = new Pool({ connectionString: process.env.DATABASE_URL });
    await use(pool);
    await pool.end();
  }, { scope: "worker" }],
});`,
  },
  {
    category: CAT,
    difficulty: "SENIOR",
    question:
      "[CGI / Cognizant / 2026 Top 15] How do you handle dropdowns (including reading all values), iframes, Shadow DOM, and native alerts in Playwright?",
    answerMd: `- **Dropdowns (\`<select>\`):** Select by value/label via \`locator.selectOption("staging")\` or multi-select via \`selectOption(["@smoke", "@a11y"])\`. Read all available options with \`await selectLocator.locator("option").allTextContents()\`.
- **iFrames:** Use \`page.frameLocator('iframe[title="Practice Frame"]').getByRole("button").click()\` (auto-waits for frame load; detect frames via \`page.frames()\`).
- **Shadow DOM:** Open Shadow DOM is pierced **automatically** by standard Playwright locators.
- **Alerts / Confirms / Prompts:** Register \`page.once("dialog", (d) => d.accept("text"))\` **before** clicking the trigger button.`,
    codeExample: `const envSelect = page.getByLabel("Environment");
const allValues = await envSelect.locator("option").allTextContents();
await envSelect.selectOption("prod");

page.once("dialog", (dialog) => dialog.accept("Confirmed"));
await page.getByRole("button", { name: "Trigger Prompt" }).click();`,
  },
  {
    category: CAT,
    difficulty: "SENIOR",
    question:
      "[2026 Top 15 / Cognizant] How do you handle multiple tabs / child windows, popups, file uploads, and file downloads in Playwright?",
    answerMd: `- **Multi-Tab / Child Window / Popup:** Always wrap \`context.waitForEvent("page")\` and the click inside \`Promise.all()\` so you never miss the event, then interact directly with the returned \`popup\` Page object.
- **File Uploads:** Use \`await page.locator('input[type="file"]').setInputFiles(filePath)\` or pass an in-memory \`{ name, mimeType, buffer }\` object.
- **File Downloads:** Wrap \`page.waitForEvent("download")\` + click in \`Promise.all()\`, then assert \`download.suggestedFilename()\` or save with \`download.saveAs()\`.`,
    codeExample: `const [popup] = await Promise.all([
  context.waitForEvent("page"),
  page.getByRole("link", { name: /Open Popup/i }).click(),
]);
await popup.waitForLoadState();

const [download] = await Promise.all([
  page.waitForEvent("download"),
  page.getByRole("button", { name: /Download/i }).click(),
]);
expect(download.suggestedFilename()).toMatch(/\\.json$/);`,
  },
  {
    category: CAT,
    difficulty: "SENIOR",
    question:
      "[CGI / Cognizant / 2026 Top 15] How do you capture full-page or element screenshots, record videos, and use Trace Viewer + UI Mode to debug CI-only failures?",
    answerMd: `- **Screenshots & Videos:** Configure \`screenshot: "only-on-failure"\` and \`video: "retain-on-failure"\` in \`playwright.config.ts\`. Capture a specific element manually via \`await locator.screenshot({ path: "btn.png" })\`.
- **Trace Viewer & \`on-first-retry\`:** Set \`trace: "on-first-retry"\` so passing tests stay fast while retried CI failures capture a full \`trace.zip\` (DOM snapshots, network requests, console logs, and action timeline).
- **Debugging CI-Only Failures:** Download \`playwright-report/\` uploaded via \`if: always()\`, inspect with \`npx playwright show-trace trace.zip\`, and reproduce locally in \`npx playwright test --ui\`.`,
  },
  {
    category: CAT,
    difficulty: "SENIOR",
    question:
      "[CGI / 2026 Top 15 / Cognizant] Explain Playwright's timeout layers, retries, parallelism, workers, CI sharding, and cross-browser speed optimization.",
    answerMd: `- **5 Timeout Layers:**
  1. **Global timeout:** Max total suite duration (\`globalTimeout\`).
  2. **Test timeout:** Max per test (\`timeout: 30_000\` default).
  3. **Assertion timeout:** \`expect: { timeout: 5_000 }\`.
  4. **Action timeout:** \`use: { actionTimeout }\` (click/fill).
  5. **Navigation timeout:** \`use: { navigationTimeout }\` (\`page.goto\`).
- **Retries:** Set \`retries: process.env.CI ? 2 : 0\` globally or \`test.describe.configure({ retries: 2 })\`.
- **Speed & Scaling:** Enable \`fullyParallel: true\`, tune \`workers\`, reuse \`storageState\`, seed data via API instead of UI, run cross-browser projects (\`chromium\`, \`firefox\`, \`webkit\`), and split CI across runners via \`--shard=1/4..4/4\` + \`npx playwright merge-reports\`.`,
  },
  {
    category: CAT,
    difficulty: "FOUNDATIONAL",
    question:
      "[Cognizant — Playwright TS Equivalent] How do you scroll to an element and execute custom JavaScript in the browser (equivalent to Selenium's JavascriptExecutor)?",
    answerMd: `- **Scrolling:** Playwright automatically scrolls target elements into view before clicking or filling. To scroll explicitly (e.g., to trigger lazy loading or a Back-to-Top button), call \`await locator.scrollIntoViewIfNeeded()\` or \`await page.evaluate(() => window.scrollTo(0, 900))\`.
- **Custom Browser JavaScript (\`page.evaluate\`):** Equivalent to Selenium's \`JavascriptExecutor\` — runs typed JavaScript inside the browser page context to inspect \`localStorage\`, computed styles, scroll overflow, or DOM metrics.`,
    codeExample: `await page.getByRole("heading", { name: "Footer" }).scrollIntoViewIfNeeded();
const hasOverflow = await page.evaluate(
  () => document.documentElement.scrollWidth > window.innerWidth
);
expect(hasOverflow).toBe(false);`,
  },

  // =========================================================================
  // PART B — JAVASCRIPT / TYPESCRIPT CODING & OOP (CGI R3 + COGNIZANT R1–R3)
  // =========================================================================
  {
    category: CAT,
    difficulty: "FOUNDATIONAL",
    question:
      "[CGI Round 3 — JS/TS Coding] Count and print the number of consonants in your name.",
    answerMd: `Normalize the string to lowercase, iterate through each character, check that it is an alphabetic letter (\`a–z\`), and verify it is **not** a vowel (\`a, e, i, o, u\`). Runs in **O(n)** time and **O(1)** space.`,
    codeExample: `function countConsonants(name: string): number {
  const vowels = new Set(["a", "e", "i", "o", "u"]);
  let count = 0;

  for (const ch of name.toLowerCase()) {
    if (ch >= "a" && ch <= "z" && !vowels.has(ch)) {
      count += 1;
    }
  }
  console.log(\`Consonants in "\${name}": \${count}\`);
  return count;
}

countConsonants("Nirmal Kumar"); // Output: Consonants in "Nirmal Kumar": 7`,
  },
  {
    category: CAT,
    difficulty: "SENIOR",
    question:
      "[CGI Round 3 — JS/TS Coding] Find unique and duplicate characters in your name WITHOUT using Map or Set (Collections) in JavaScript/TypeScript.",
    answerMd: `Without using \`Map\` or \`Set\`, use a plain fixed-size frequency array of length 26 (ASCII offset \`charCodeAt(0) - 97\`) or a plain object dictionary to count letter occurrences in **O(n)** time!`,
    codeExample: `function findUniqueAndDuplicates(name: string): { unique: string[]; duplicates: string[] } {
  const freq: number[] = new Array(26).fill(0);
  const clean = name.toLowerCase();

  for (let i = 0; i < clean.length; i++) {
    const code = clean.charCodeAt(i) - 97;
    if (code >= 0 && code < 26) freq[code] += 1;
  }

  const unique: string[] = [];
  const duplicates: string[] = [];
  for (let i = 0; i < 26; i++) {
    if (freq[i] === 1) unique.push(String.fromCharCode(i + 97));
    if (freq[i] > 1) duplicates.push(String.fromCharCode(i + 97));
  }
  return { unique, duplicates };
}

console.log(findUniqueAndDuplicates("Nirmal Kumar"));
// unique: ['i', 'k', 'l', 'n', 'u'], duplicates: ['a', 'm', 'r']`,
  },
  {
    category: CAT,
    difficulty: "SENIOR",
    question:
      "[CGI Round 3 — JS/TS Coding] Find the length and value of the longest substring without repeating characters.",
    answerMd: `Use the **Sliding Window** technique with two pointers (\`left\`, \`right\`) and a \`Map<string, number>\` storing each character's last seen index. Whenever a duplicate falls inside the active window, jump \`left\` forward to \`lastIndex + 1\`. Runs in **O(n)** time and **O(k)** space.`,
    codeExample: `function longestUniqueSubstring(str: string): { length: number; substring: string } {
  const lastSeen = new Map<string, number>();
  let left = 0;
  let bestStart = 0;
  let maxLen = 0;

  for (let right = 0; right < str.length; right++) {
    const ch = str[right];
    const prevIdx = lastSeen.get(ch);
    if (prevIdx !== undefined && prevIdx >= left) {
      left = prevIdx + 1;
    }
    lastSeen.set(ch, right);
    if (right - left + 1 > maxLen) {
      maxLen = right - left + 1;
      bestStart = left;
    }
  }
  return { length: maxLen, substring: str.slice(bestStart, bestStart + maxLen) };
}

console.log(longestUniqueSubstring("abcabcbb")); // { length: 3, substring: "abc" }`,
  },
  {
    category: CAT,
    difficulty: "FOUNDATIONAL",
    question:
      "[Cognizant Round 1 — JS/TS Coding] Print the second smallest and second largest element in an array in a single pass.",
    answerMd: `Avoid sorting (which is \`O(n log n)\` and fails on duplicates unless deduplicated). Track \`min1, min2\` and \`max1, max2\` in **O(n)** time and **O(1)** space, skipping equal values so duplicates don't corrupt the result.`,
    codeExample: `function secondSmallestAndLargest(nums: number[]): { secondMin: number; secondMax: number } {
  let min1 = Infinity, min2 = Infinity;
  let max1 = -Infinity, max2 = -Infinity;

  for (const n of nums) {
    if (n < min1) { min2 = min1; min1 = n; }
    else if (n > min1 && n < min2) { min2 = n; }

    if (n > max1) { max2 = max1; max1 = n; }
    else if (n < max1 && n > max2) { max2 = n; }
  }
  if (min2 === Infinity || max2 === -Infinity) throw new Error("Need at least 2 distinct values");
  return { secondMin: min2, secondMax: max2 };
}

console.log(secondSmallestAndLargest([9, 1, 5, 1, 9, 3, 7])); // { secondMin: 3, secondMax: 7 }`,
  },
  {
    category: CAT,
    difficulty: "FOUNDATIONAL",
    question:
      "[Cognizant Round 3 — JS/TS Coding] Given array [1,3,3,4,5,6,6,7,8,9,9], display all indices where a search element is found, or print 'element not found'.",
    answerMd: `Scan the array once in **O(n)** time, collecting every matching index into an array. If empty, print \`"element not found"\`; otherwise print all matched indices.`,
    codeExample: `function findAllIndices(arr: number[], target: number): void {
  const indices: number[] = [];
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] === target) indices.push(i);
  }
  if (indices.length === 0) {
    console.log("element not found");
  } else {
    console.log(\`Found \${target} at indices: \${indices.join(", ")}\`);
  }
}

const data = [1, 3, 3, 4, 5, 6, 6, 7, 8, 9, 9];
findAllIndices(data, 6);  // Found 6 at indices: 5, 6
findAllIndices(data, 10); // element not found`,
  },
  {
    category: CAT,
    difficulty: "SENIOR",
    question:
      "[Cognizant Round 2 — TypeScript OOP] Which OOP concepts have you implemented in automation? Explain Abstraction, Encapsulation, and Compile-Time vs. Runtime Polymorphism in TypeScript.",
    answerMd: `- **Encapsulation:** Keep locators \`private readonly\` inside Page Objects (\`LoginPage\`) and expose clean methods (\`signIn()\`) so selector changes touch 1 file instead of 50 tests.
- **Abstraction:** Use \`abstract class BasePage\` (forcing \`abstract readonly path: string\`) or \`interface AuthStrategy\` so tests depend on *what* an object does, not *how*.
- **Inheritance:** \`RoadmapPage extends BasePage\` inherits \`goto()\`, header search, and theme helpers via \`super()\`.
- **Polymorphism:**
  - **Runtime Polymorphism (Method Overriding):** \`ApiAuthStrategy.login()\` vs. \`UiAuthStrategy.login()\` both implement \`AuthStrategy.login()\` with different runtime behavior.
  - **Compile-Time Polymorphism (Method Overloading):** TypeScript supports function/method overload signatures (e.g., \`selectOption(value: string)\` vs. \`selectOption(values: string[])\`) resolved at compile time.`,
  },
  {
    category: CAT,
    difficulty: "SENIOR",
    question:
      "[Cognizant Round 2 — TypeScript OOP] Can you instantiate an interface, call an unimplemented interface method, or overload/override static methods in TypeScript?",
    answerMd: `- **Can you create an object of an interface with \`new MyInterface()\`?** **No.** TypeScript interfaces are compile-time contracts erased in JavaScript — you can create a plain object literal that *conforms* to the interface (\`const u: User = { ... }\`) or instantiate a class that \`implements\` it.
- **Can you call a method from an interface not implemented in any class?** **No** — interfaces have no runtime method bodies; a class (or object literal) must provide the implementation.
- **Static Methods (Overload vs. Override):** You can define TypeScript overload signatures on a \`static\` method, and a subclass can declare a \`static\` method with the same name (hiding/shadowing the parent's static method via prototype chain in JS, though it is **not** instance-level runtime polymorphism).`,
  },
  {
    category: CAT,
    difficulty: "SENIOR",
    question:
      "[Cognizant Round 2 — Design Pattern] How do you define a Singleton class in TypeScript, and when is it useful (or dangerous) in test automation?",
    answerMd: `- **Definition:** Use a \`private constructor()\` + \`private static instance\` + \`public static getInstance()\`.
- **Good Use Case:** Sharing a single read-only configuration loader or a **worker-scoped** PostgreSQL \`pg.Pool\` connection manager.
- **Danger in Parallel Tests:** Never store a Playwright \`Page\` or mutable user session in a global Singleton — parallel workers will overwrite each other's state! Always use Playwright's \`BrowserContext\` and custom fixtures instead.`,
    codeExample: `export class ConfigManager {
  private static instance: ConfigManager | null = null;
  readonly baseUrl: string;

  private constructor() {
    this.baseUrl = process.env.BASE_URL ?? "http://localhost:3000";
  }

  static getInstance(): ConfigManager {
    if (!ConfigManager.instance) ConfigManager.instance = new ConfigManager();
    return ConfigManager.instance;
  }
}`,
  },
  {
    category: CAT,
    difficulty: "FOUNDATIONAL",
    question:
      "[Cognizant Round 2 — JS/TS Core] Explain the Error/Exception hierarchy in JavaScript/TypeScript and how you prevent null/undefined reference errors.",
    answerMd: `- **JS/TS Error Hierarchy:** All built-in errors extend \`Error\` → \`TypeError\` (e.g., reading a property on \`undefined\`), \`ReferenceError\` (TDZ / undeclared variable), \`SyntaxError\` (\`JSON.parse\` failure), \`RangeError\`, plus custom domain errors (\`class ApiContractError extends Error\`).
- **Preventing Null/Undefined Errors (JS/TS equivalent of \`NullPointerException\`):**
  1. Enable \`"strictNullChecks": true\` in \`tsconfig.json\`.
  2. Use **Optional Chaining (\`?.\`)** and **Nullish Coalescing (\`??\`)**: \`const role = res?.user?.role ?? "GUEST";\`.
  3. Validate runtime API JSON with **Zod** before accessing nested fields.`,
  },
  {
    category: CAT,
    difficulty: "FOUNDATIONAL",
    question:
      "[Cognizant Round 2 — JS/TS Data Structures] Compare String mutability, Array vs. Linked List, and Map vs. Set vs. Array in JavaScript/TypeScript.",
    answerMd: `- **Strings (JS equivalent of StringBuilder/StringBuffer):** JS strings are immutable. For building huge reports in loops, push chunks into an array and call \`parts.join("")\` (single-threaded JS doesn't need Java's synchronized \`StringBuffer\`).
- **Array vs. Linked List:** JS \`Array\` offers **O(1)** indexed reads and cache-friendly iteration; Linked Lists offer **O(1)** head insertions/deletions but **O(n)** random access.
- **\`Map\` vs. \`Set\` vs. \`Array\`:**
  - **\`Array\`:** Ordered list allowing duplicates (\`["@smoke", "@smoke"]\`).
  - **\`Set\`:** Unique values with **O(1)** \`.has()\` lookup (deduplicating track slugs).
  - **\`Map\`:** Key-value dictionary preserving insertion order and allowing any key type (frequency maps, response caches).`,
  },
  {
    category: CAT,
    difficulty: "SENIOR",
    question:
      "[Cognizant Round 2 — BDD & Test Runners] Explain Cucumber/BDD options, running scenarios multiple times, shared hooks, and framework execution in Playwright/TypeScript.",
    answerMd: `- **Cucumber / BDD Concepts:** Feature files (\`.feature\` in Gherkin \`Given/When/Then\`), Step Definitions, Tags (\`@smoke\`), Hooks (\`Before\`, \`After\`, \`BeforeAll\`, \`AfterAll\`), **Scenario Outline + Examples** (data-driven multiple runs), and Runner config (parallel workers, HTML/JSON formatters).
- **Playwright Native Equivalent:** Use \`playwright-bdd\` if stakeholders require Gherkin, or Playwright's native \`test.describe\`, \`test.beforeEach\`, \`--repeat-each=N\` / \`for (const row of data)\` parameterization, and \`playwright.config.ts\` as the built-in test runner.`,
  },

  // =========================================================================
  // PART C — MNC SCENARIOS, QA FUNDAMENTALS & STAR MANAGERIAL ROUNDS
  // (TCS, ACCENTURE, INFOSYS, DELOITTE, EY, CAPGEMINI, CGI & COGNIZANT)
  // =========================================================================
  {
    category: CAT,
    difficulty: "FOUNDATIONAL",
    question:
      "[Cognizant / TCS / Accenture — STAR] Introduce yourself, your roles & responsibilities, and walk through your testing process end-to-end.",
    answerMd: `Use a crisp 90-second **STAR + End-to-End STLC** structure:
- **Role & Stack:** Quality Engineer specializing in TypeScript, Playwright (UI, API, WCAG A11y, PostgreSQL DB validation), Mobilewright, k6 performance, Docker/GitHub Actions CI, and AI-Driven QE (RAG, Playwright MCP, n8n, DeepEval/Promptfoo).
- **End-to-End Process:**
  1. **Shift-Left (Refinement):** Review Jira AC, Figma, and OpenAPI specs; surface edge cases before coding starts.
  2. **Test Design:** Apply EP, BVA, Decision Tables, and risk-based prioritization.
  3. **Execution & Automation:** Automate \`@smoke\`, API Zod contracts, WCAG 2.1 AA scans, and PostgreSQL integrity checks in Playwright.
  4. **CI/CD & Release:** Gate PRs via sharded GitHub Actions + Docker, triage failures with Trace Viewer, and sign off releases with clear quality metrics.`,
  },
  {
    category: CAT,
    difficulty: "LEAD",
    question:
      "[CGI Round 3 — STAR Managerial] How would you distribute tasks among team members when a release deadline is approaching?",
    answerMd: `- **Situation:** 48 hours before a major release, 18 high-priority stories and a full regression suite remained across 4 QA engineers with mixed skill levels.
- **Task:** Maximize defect detection on revenue-critical flows without burning out the team or missing the release window.
- **Action:**
  1. **Risk-Based Triage:** Ranked all features into P0 (Auth, Checkout, APIs), P1 (Core CRUD), and P2 (Cosmetic).
  2. **Skill-Matched Parallel Ownership:** Assigned automated regression & CI triage to the senior SDET, P0 payment/security exploratory testing to our domain specialist, and guided P1/cross-browser checks to junior QAs with clear checklists.
  3. **Tight Feedback Loops:** Ran 15-minute mid-day syncs to unblock environment issues immediately and shifted P2 items to a documented post-release patch with PO sign-off.
- **Result:** Shipped on time with 100% P0/P1 coverage, caught 2 critical checkout defects before launch, and had zero P0 production rollbacks.`,
  },
  {
    category: CAT,
    difficulty: "SENIOR",
    question:
      "[Cognizant Round 3 — STAR] Can you work effectively as an Individual Contributor (IC)?",
    answerMd: `- **Situation:** On a greenfield Next.js + PostgreSQL platform, I was the sole Quality Engineer supporting multiple developers.
- **Task:** Establish full quality coverage (UI, API, RBAC, WCAG 2.1 AA, DB validation, and CI gating) independently.
- **Action:** Architected a Playwright TypeScript framework from scratch with POM, custom fixtures, \`storageState\` RBAC setup, Zod API contracts, \`@axe-core/playwright\` scans, and sharded GitHub Actions CI. Documented conventions so developers could also run tests locally.
- **Result:** Built a 49-test automated quality gate running in under 45 seconds in CI, catching regressions before merge with zero manual QA bottlenecks.`,
  },
  {
    category: CAT,
    difficulty: "FOUNDATIONAL",
    question:
      "[TCS / Infosys / Accenture R1] Summarize Smoke vs. Sanity vs. Regression vs. Retesting, STLC vs. SDLC, Severity vs. Priority, and Verification vs. Validation.",
    answerMd: `- **Smoke / Sanity / Retesting / Regression:** Smoke = wide & shallow build health check; Sanity = narrow & deep check on a fix; Retesting = re-running the exact failed bug case; Regression = verifying untouched modules didn't break.
- **SDLC vs. STLC:** SDLC builds the software (Plan → Design → Code → Test → Deploy); STLC runs in parallel (Requirement Analysis → Test Planning → Test Design → Env Setup → Execution → Closure).
- **Severity vs. Priority:** **Severity** = technical/user impact (QA owns); **Priority** = business urgency to fix (PO/Release owns). *Example:* Typo in company logo on homepage = Low Severity, High Priority; crash on a deprecated admin export = High Severity, Low Priority.
- **Verification vs. Validation:** Verification = static review of specs/code (*building it right*); Validation = dynamic testing of the running app (*building the right thing*).`,
  },
  {
    category: CAT,
    difficulty: "FOUNDATIONAL",
    question:
      "[TCS / Deloitte R1] How do you write effective test cases and perform API testing using Postman?",
    answerMd: `- **Effective Test Cases:** Atomic, traceable to a Jira AC, clear preconditions, exact test data (EP + BVA + negative inputs), concrete expected results (UI + API + DB state), and independent of other cases.
- **Postman API Testing Workflow:**
  1. Organize Collections by business flow and parameterize \`{{baseUrl}}\` / \`{{token}}\` via Environments.
  2. Validate positive (\`200/201\`) and negative (\`400/401/403/404/409/422\`) scenarios.
  3. Write \`pm.test()\` Chai assertions + Ajv JSON Schema checks + SLA latency assertions.
  4. Chain CRUD requests (\`POST → save ID → PATCH → DELETE\`) and run headlessly in CI via Newman.`,
  },
  {
    category: CAT,
    difficulty: "SENIOR",
    question:
      "[TCS / Accenture / Deloitte R2 — STAR] A critical production bug is reported. What exact steps do you take?",
    answerMd: `- **Situation:** A customer reported HTTP \`500\` errors during checkout right after a production deployment.
- **Task:** Confirm impact, isolate root cause quickly, support rollback/hotfix, and prevent recurrence.
- **Action:**
  1. **Verify & Triage Immediately:** Reproduce safely on staging (or read-only prod check), capture exact timestamp, request ID, console/network logs, and user impact scope.
  2. **Contain:** Notify engineering & Product Owner immediately to assess feature-flag toggle or rollback.
  3. **Verify Hotfix:** Validate the fix on staging (Sanity + targeted Regression) and perform a controlled production smoke check after deploy.
  4. **Prevent Recurrence (RCA):** Run a blameless post-mortem and add an automated Playwright + API regression test so that exact bug can never escape again.
- **Result:** Restored checkout within 25 minutes and permanently closed the coverage gap in our PR quality gate.`,
  },
  {
    category: CAT,
    difficulty: "SENIOR",
    question:
      "[Infosys / EY / Capgemini R2] How would you test a Login Page and an Online Payment feature?",
    answerMd: `- **Login Page:**
  - *Functional:* Valid login, invalid password/email, case sensitivity, trailing spaces, empty fields, remember-me, password reset, logout session invalidation.
  - *Security:* Generic error message (no user enumeration), rate-limiting / lockout after N attempts, \`HttpOnly\` + \`Secure\` + \`SameSite\` cookies, SQLi/XSS payloads, RBAC redirect checks.
  - *UX / A11y:* Keyboard-only \`Tab\` + \`Enter\` submission, screen-reader \`aria-live\` error announcement, mobile viewport.
- **Online Payment Feature:**
  - *Functional:* Success, declined card, insufficient funds, expired card, wrong CVV, 3DS/OTP flow, coupon/tax/currency rounding (\`NUMERIC\` precision).
  - *Resilience & Idempotency:* Double-click "Pay Now" must **never** double-charge (idempotency key); handle network timeout mid-payment and webhook replay gracefully.
  - *Security & DB:* Verify PCI compliance (no card numbers logged in console/HAR/DB), exact order + ledger rows persisted atomically in PostgreSQL.`,
  },
  {
    category: CAT,
    difficulty: "SENIOR",
    question:
      "[TCS / Capgemini R2 — STAR] A developer says 'It's working as expected' on your bug. How do you handle it?",
    answerMd: `- **Situation:** I logged a defect where applying a 100% discount coupon still charged shipping fees, and the developer closed it as "Working as expected."
- **Task:** Resolve the disagreement objectively without turning it into a QA-vs-Dev conflict.
- **Action:** Attached the exact Jira Acceptance Criteria, screen recording, HAR file, and API response showing the discrepancy, then scheduled a quick 5-minute huddle with the developer and Product Owner to clarify intended business behavior.
- **Result:** The PO confirmed free-shipping should apply on 100% promo codes, updated the AC in Jira, and the developer fixed the logic cleanly in the same sprint.`,
  },
  {
    category: CAT,
    difficulty: "SENIOR",
    question:
      "[Accenture / Deloitte R2] How do you test an API when documentation is incomplete or missing?",
    answerMd: `1. **Inspect Live Traffic:** Use Chrome DevTools Network tab or Postman Proxy while exercising the UI to capture real endpoints, methods, headers, cookies, and JSON payloads.
2. **Read Source / Types / Schema:** Check backend route handlers, Zod/Pydantic schemas, or Prisma models directly in Git if you have repo access.
3. **Exploratory Probing:** Test HTTP verbs, missing/extra fields, wrong types, auth tokens (\`401\` vs. \`403\`), boundary lengths, and pagination params.
4. **Document & Shift-Left:** Record your findings in a shared Postman Collection or OpenAPI YAML draft and review with the backend engineer to lock in the contract.`,
  },
  {
    category: CAT,
    difficulty: "SENIOR",
    question:
      "[Infosys / EY R2 & R3] How do you validate UI data against PostgreSQL using SQL, and combine API + UI + DB testing together?",
    answerMd: `Follow the **Hybrid E2E Pattern** in Playwright TypeScript:
1. **API Setup:** Seed a unique test entity via \`request.post()\` (fast, skips repetitive UI setup).
2. **UI Action:** Perform the user journey in the browser and assert visible UI updates.
3. **PostgreSQL DB Assertion:** Query the DB via a worker-scoped \`pg.Pool\` using **parameterized SQL (\`$1\`)** to verify exact persistence, data types, timestamps, and foreign-key integrity.
4. **Guaranteed Cleanup:** Delete the synthetic entity via \`request.delete()\` inside a \`finally\` block so parallel tests stay isolated.`,
    codeExample: `const { rows } = await dbPool.query(
  "SELECT slug, is_published FROM tracks WHERE slug = $1",
  [createdSlug]
);
expect(rows).toHaveLength(1);
expect(rows[0].is_published).toBe(true);`,
  },
  {
    category: CAT,
    difficulty: "LEAD",
    question:
      "[TCS / Accenture / Capgemini R2 — STAR] You have 2 hours and 200 test cases before a release. What do you test first?",
    answerMd: `- **Situation:** A hotfix release needed QA sign-off in 2 hours with a 200-case regression suite.
- **Task:** Deliver maximum release confidence within a strict 120-minute timebox.
- **Action:**
  1. **Run Automated Smoke & API Gates First (15 mins):** Execute Playwright \`@smoke\`, API contracts, and WCAG scans in parallel CI.
  2. **Risk-Based Prioritization (P0 Flows):** Focus manual exploratory testing on changed modules (impact analysis via \`git diff\`), revenue/auth/payment critical paths, and areas with recent bug history.
  3. **Transparent Risk Sign-Off:** Communicate clearly to the PO/Release Manager what was 100% verified (P0/P1 + changed areas) and what low-risk P2 cases were deferred to post-release monitoring.
- **Result:** Completed critical validation in 95 minutes, caught 1 regression in the changed auth flow, and shipped safely on schedule.`,
  },
  {
    category: CAT,
    difficulty: "SENIOR",
    question:
      "[MNC Round 3] Explain your automation framework architecture, CI/CD integration, and what should vs. shouldn't be automated.",
    answerMd: `- **Framework Architecture:** TypeScript + Playwright organized into \`e2e/pages\` (encapsulated POM), \`e2e/fixtures\` (\`test.extend\` + worker-scoped PostgreSQL pool), \`e2e/setup\` (multi-role \`storageState\`), and \`e2e/tests/{ui,api,a11y,hybrid}\`.
- **CI/CD Integration:** GitHub Actions runs \`typecheck → build → Prisma migrate/seed against pgvector service container → sharded Playwright tests in Docker (--ipc=host) → merged HTML report & if: always() trace artifacts\`.
- **Automate vs. Manual:** Automate repeatable \`@smoke\`, \`@regression\`, API/Zod contracts, RBAC, DB integrity, WCAG \`axe-core\`, and k6 load gates; keep unstable UI prototypes, exploratory UX charters, and human screen-reader judgment manual.`,
  },
  {
    category: CAT,
    difficulty: "SENIOR",
    question:
      "[Cognizant Round 3] How do you resolve Git merge conflicts safely in a shared automation repository?",
    answerMd: `1. Sync latest \`main\` cleanly: \`git fetch origin && git rebase origin/main\` (or \`git merge origin/main\`).
2. Inspect conflicted files with \`git status\` and open \`<<<<<<< / ======= / >>>>>>>\` markers.
3. Combine both valid changes carefully (e.g., preserving both teammates' new locators in a shared Page Object) — for \`package-lock.json\`, resolve \`package.json\` and regenerate with \`npm install\`.
4. Run \`npm run typecheck\` and affected Playwright specs to verify nothing broke.
5. Stage with \`git add <file>\`, finish with \`git rebase --continue\` (or \`git commit\`), and push feature branches safely with \`git push --force-with-lease\` (or abort anytime via \`git merge --abort\` / \`git rebase --abort\`).`,
  },
  {
    category: CAT,
    difficulty: "LEAD",
    question:
      "[MNC Round 3 — STAR] Tell me about a challenging bug you found and how you identified its root cause.",
    answerMd: `- **Situation:** A Playwright WCAG 2.1 AA test passed locally in dark mode but intermittently failed in CI on our Curriculum page.
- **Task:** Identify why the failure only appeared in one theme and eliminate the defect permanently.
- **Action:** Downloaded the attached \`axe-violations.json\` artifact from GitHub Actions, inspected the exact DOM node and contrast ratio (\`2.63:1\` against \`#ffffff\` vs. required \`4.5:1\`), and traced it to a muted \`text-slate-400\` utility class on lesson index numbers in light mode. Updated it to \`text-slate-600 dark:text-slate-400\` and verified both Light and Dark themes in headless CI.
- **Result:** Achieved 0 WCAG 2.1 AA violations across all 14 tracks and 49/49 green CI runs, while documenting the light/dark contrast check as a standard PR review rule.`,
  },
];
