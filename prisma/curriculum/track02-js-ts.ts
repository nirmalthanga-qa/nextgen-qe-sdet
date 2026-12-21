import type { SeedTrack } from "./types";

export const track02JsTs: SeedTrack = {
  slug: "javascript-typescript",
  title: "Programming Language: TypeScript & JavaScript",
  description:
    "Core concentration track: Master JavaScript ES6+, Async/Await, the 4 Pillars of OOP for Automation (Encapsulation, Inheritance, Polymorphism, Abstraction), TypeScript Essentials for SDETs (Generics, Utility Types, POM contracts), and Node.js basics with 4–5 practical examples in every chapter.",
  orderIndex: 2,
  isPublished: true,
  lessons: [
    {
      slug: "ts-ch1-javascript-fundamentals",
      title: "1. JavaScript Fundamentals",
      orderIndex: 1,
      isPublished: true,
      contentMd: `### Variables & Scoping (\`const\`, \`let\`, \`var\`, Hoisting & TDZ)
- **\`const\` (default choice):** Block-scoped and cannot be reassigned. Note that properties inside a \`const\` object or array can still be mutated.
- **\`let\`:** Block-scoped and reassignable (ideal for retry counters, pagination offsets, and loop variables).
- **\`var\` (avoid in modern code):** Function-scoped and hoisted as \`undefined\`, which causes notorious loop-closure bugs.
- **Temporal Dead Zone (TDZ):** \`let\` and \`const\` exist in their block from the start, but reading them before their declaration line throws a \`ReferenceError\`.

### Data Types, Equality & Control Flow
- **Primitives (copied by value):** \`string\`, \`number\`, \`boolean\`, \`undefined\`, \`null\`, \`bigint\`, \`symbol\`.
- **References (copied by pointer):** \`Object\`, \`Array\`, \`Function\`, \`Map\`, \`Set\`.
- **Truthy vs. Falsy:** Only \`false\`, \`0\`, \`-0\`, \`0n\`, \`""\`, \`null\`, \`undefined\`, \`NaN\` are falsy. Everything else — including \`[]\` and \`{}\` — is truthy!
- **\`==\` vs. \`===\`:** Always use \`===\` / \`!==\` in assertions (\`"200" == 200\` is \`true\`, whereas \`"200" === 200\` is \`false\`).
- **Loops:** Prefer \`for...of\` for arrays/iterables (works seamlessly with \`await\`), and \`for...in\` only for object keys.

### Practical Examples (5 Real QE Scenarios)
1. **Example 1 — \`const\` vs. \`let\` in Retry Loops:** Use \`const maxRetries = 3\` and \`let attempt = 0\` so configuration never mutates accidentally.
2. **Example 2 — Strict Equality Trap on API Status Codes:** Comparing \`res.status === 200\` catches bugs where an API returns \`"200"\` as a string.
3. **Example 3 — \`for...of\` with Sequential UI Checks:** Iterating over \`const navLinks = ["Home", "Learn", "Curriculum"]\` with \`for (const label of navLinks)\` lets you \`await\` each Playwright check in order.
4. **Example 4 — Regex Extraction for Dynamic IDs:** Extracting \`ORD-48291\` from a confirmation toast with \`/ORD-\\d{5}/\` so assertions work on every test run.
5. **Example 5 — Custom Diagnostic Error with \`try / catch / finally\`:** Throwing a descriptive error containing the received text and URL when parsing fails, while closing resources in \`finally\`.

### JS/TS Regular Expressions Cheat Sheet for Playwright Tests
| Pattern / Flag | Meaning | Common Playwright Usage |
| :--- | :--- | :--- |
| \`/pattern/i\` | Case-insensitive match | \`getByRole("button", { name: /save\\|submit/i })\` |
| \`^start\` / \`end$\` | Anchor to start / end of string | \`expect(page).toHaveURL(/\\/dashboard$/)\` |
| \`\\d+\` / \`\\d{4}\` | One or more digits / exact 4 digits | \`getByText(/Showing \\d+ of \\d+ rows/)\` |
| \`\\w+\` / \`[a-z0-9-]+\` | Word chars / URL slug chars | \`expect(page).toHaveURL(/\\/tracks\\/[\\w-]+$/)\` |
| \`\\s+\` | One or more whitespace / newlines | \`toHaveText(/Order\\s+Confirmed/)\` |
| \`a\\|b\` / \`(?:a\\|b)\` | Alternation (match either option) | \`page.route(/\\/api\\/(tracks\\|lessons)/, ...)\` |
| \`\\$\` / \`\\.\` / \`\\(\` | Escape literal special characters | \`toHaveText(/\\$\\d+\\.\\d{2}/)\` (e.g. \`$49.99\`) |
| \`RegExp.escape\` / helper | Escape dynamic user/DB strings | \`new RegExp(str.replace(/[.*+?^\${}()|[\\]\\\\]/g, "\\\\$&"))\` |`,
      codeSnippet: `// Example 1: const config + let counter
const MAX_RETRIES = 3;
let attempts = 0;

// Example 2: Strict equality (===) prevents silent coercion bugs
const statusFromApi: unknown = 200;
const isOk = statusFromApi === 200; // true ("200" === 200 is false)

// Example 3: for...of over menu items (works cleanly with async/await)
const expectedMenus = ["Home", "Learn", "Curriculum", "Revision Hub"];
for (const menu of expectedMenus) {
  if (!menu.trim()) throw new Error("Empty menu label found");
}

// Example 4: Regex extraction + escaping dynamic test data for Playwright locators
function extractOrderId(bannerText: string): string {
  const match = bannerText.trim().match(/ORD-\\d{5}/);
  if (!match) {
    throw new Error(\`Order ID missing in banner: "\${bannerText}"\`);
  }
  return match[0];
}

function escapeRegex(text: string): string {
  return text.replace(/[.*+?^\${}()|[\\]\\\\]/g, "\\\\$&");
}
// Usage in Playwright: page.getByRole("link", { name: new RegExp(escapeRegex(dynamicTitle), "i") })

// Example 5: try / catch / finally for guaranteed cleanup
function safeParseConfig(raw: string): Record<string, string> {
  try {
    return JSON.parse(raw);
  } catch (err) {
    throw new Error(\`Invalid test config JSON: \${String(err)}\`);
  } finally {
    attempts += 1;
  }
}`,
    },
    {
      slug: "ts-ch2-modern-javascript-es6",
      title: "2. Modern JavaScript (ES6+)",
      orderIndex: 2,
      isPublished: true,
      contentMd: `### Array Methods, Objects, Destructuring, Optional Chaining & JSON
Modern ES6+ syntax is the daily language of Playwright and TypeScript automation:
| Feature | Why SDETs Use It Daily |
| :--- | :--- |
| \`map / filter / reduce / find / some / every\` | Transform UI table text, filter published tracks, sum totals, and validate API arrays |
| \`Object.keys / values / entries\`, \`Map\`, \`Set\` | Deduplicate slugs (\`new Set\`), count failure categories (\`Map\`), iterate headers |
| Destructuring & Spread (\`...\`) | Playwright fixtures \`async ({ page, request })\` & cloning test data without mutation |
| Optional Chaining (\`?.\`) & Nullish Coalescing (\`??\`) | Safely read nested API JSON (\`res?.meta?.total ?? 0\`) without crashing on \`undefined\` |
| ESM (\`import/export\`) vs. CJS (\`require\`) & \`JSON\` | Clean modular Page Objects + serializing \`storageState\` and API payloads |

### Practical Examples (5 Real QE Scenarios)
1. **Example 1 — Validating UI Table Columns with \`map\` & \`filter\`:** Extract all published track titles and assert none are blank.
2. **Example 2 — Detecting Duplicate Slugs with \`Set\`:** Assert \`new Set(slugs).size === slugs.length\` to catch duplicate database records.
3. **Example 3 — Fixture Override with Spread (\`...\`) (Zero Mutation):** Clone \`baseUser\` with \`{ ...baseUser, role: "ADMIN" }\` so parallel tests never corrupt shared fixtures.
4. **Example 4 — Safe Nested API Parsing with \`?.\` and \`??\`:** Read \`response?.data?.pagination?.nextCursor ?? null\` without \`Cannot read properties of undefined\`.
5. **Example 5 — Counting Defect Severities with \`reduce\`:** Aggregate a JSON bug report into \`{ P0: 2, P1: 5 }\` for CI quality-gate checks.`,
      codeSnippet: `interface TrackSummary {
  slug: string;
  title: string;
  isPublished: boolean;
  severity?: "P0" | "P1" | "P2";
}

const tracks: TrackSummary[] = [
  { slug: "qa-foundations", title: "QA Concepts", isPublished: true, severity: "P0" },
  { slug: "playwright-e2e-automation", title: "Playwright", isPublished: true, severity: "P1" },
];

// Example 1: filter + map for API & UI table validation
const activeTitles = tracks.filter((t) => t.isPublished).map((t) => t.title.trim());

// Example 2: Set deduplication check
const slugs = tracks.map((t) => t.slug);
const hasDuplicates = new Set(slugs).size !== slugs.length; // false

// Example 3: Spread operator to override fixture safely
const baseUser = { email: "learner@nextgenqe.dev", role: "LEARNER", active: true };
const adminUser = { ...baseUser, email: "admin@nextgenqe.dev", role: "ADMIN" };

// Example 4: Optional chaining (?.) + Nullish coalescing (??)
const apiPayload: { meta?: { total?: number } } = {};
const totalCount = apiPayload?.meta?.total ?? 0; // 0 (safe!)

// Example 5: reduce() to group counts by severity
const severityCounts = tracks.reduce<Record<string, number>>((acc, item) => {
  const key = item.severity ?? "NONE";
  acc[key] = (acc[key] ?? 0) + 1;
  return acc;
}, {});`,
    },
    {
      slug: "ts-ch3-asynchronous-javascript",
      title: "3. Asynchronous JavaScript (Critical for Automation)",
      orderIndex: 3,
      isPublished: true,
      contentMd: `### Event Loop, Call Stack, Microtasks vs. Macrotasks
JavaScript executes synchronously on a single **Call Stack**, while async browser/Node operations resolve via two queues:
1. **Microtask Queue (runs first):** \`Promise.then/catch/finally\`, \`async/await\` resumptions.
2. **Macrotask Queue (runs next):** \`setTimeout\`, \`setInterval\`, network/file I/O callbacks.

\`\`\`mermaid
flowchart LR
  Stack["Call Stack"] -->|"Empty"| Micro["Microtask Queue<br/>(Promises / await)"]
  Micro -->|"Drained"| Macro["Macrotask Queue<br/>(setTimeout / I/O)"]
  Macro --> Stack
\`\`\`

### Practical Examples (5 Real QE Scenarios)
1. **Example 1 — Why Omitting \`await\` Breaks Playwright Tests:** Calling \`page.click()\` without \`await\` lets the test finish before the click even fires!
2. **Example 2 — Concurrent API Health Checks with \`Promise.all()\`:** Fire 3 independent \`GET\` requests in parallel and fail fast if any endpoint errors.
3. **Example 3 — Bulk Link Audit with \`Promise.allSettled()\`:** Check 10 endpoints and report every failing URL instead of stopping on the first error.
4. **Example 4 — Custom Timeout Guard with \`Promise.race()\`:** Race an async operation against a timeout Promise to enforce strict SLA bounds.
5. **Example 5 — Race-Free Trigger + Wait Pattern:** Pair \`Promise.all([waitForEvent, triggerClick])\` so you never miss a download or popup event.`,
      codeSnippet: `// Example 1: Always await async actions and web-first assertions
async function submitForm(clickFn: () => Promise<void>, verifyFn: () => Promise<void>) {
  await clickFn();
  await verifyFn();
}

// Example 2: Promise.all() for fast parallel pre-flight API setup
async function fetchDashboardData(baseUrl: string) {
  const [health, tracks] = await Promise.all([
    fetch(\`\${baseUrl}/api/health\`).then((r) => r.json()),
    fetch(\`\${baseUrl}/api/tracks\`).then((r) => r.json()),
  ]);
  return { health, tracks };
}

// Example 3: Promise.allSettled() to collect ALL failures in one pass
async function auditEndpoints(urls: string[]) {
  const outcomes = await Promise.allSettled(urls.map((u) => fetch(u)));
  return outcomes.filter((o) => o.status === "rejected");
}

// Example 4: Promise.race() SLA timeout wrapper
function withTimeout<T>(promise: Promise<T>, ms: number): Promise<T> {
  const timeout = new Promise<never>((_, reject) =>
    setTimeout(() => reject(new Error(\`Timed out after \${ms}ms\`)), ms)
  );
  return Promise.race([promise, timeout]);
}

// Example 5: Microtask vs Macrotask execution order
// Output order: "1-sync" -> "3-microtask" -> "2-macrotask"
console.log("1-sync");
setTimeout(() => console.log("2-macrotask"), 0);
Promise.resolve().then(() => console.log("3-microtask"));`,
    },
    {
      slug: "ts-ch4-oop-and-framework-patterns",
      title: "4. OOP & Framework Architecture Patterns",
      orderIndex: 4,
      isPublished: true,
      contentMd: `### The 4 Pillars of OOP — Explained Simply for Test Automation!
Students often memorize OOP definitions without seeing **why automation frameworks actually need them**. Here are all **4 Pillars** mapped directly to real Playwright TypeScript frameworks:

\`\`\`mermaid
flowchart TD
  OOP["4 Pillars of OOP in Test Automation"]
  OOP --> E["1. Encapsulation<br/>Hide private locators inside Page Objects"]
  OOP --> I["2. Inheritance<br/>LoginPage extends BasePage (reuse nav/header)"]
  OOP --> P["3. Polymorphism<br/>Same .authenticate() method for UI vs API vs OAuth"]
  OOP --> A["4. Abstraction<br/>abstract class BasePage / interface ApiClient"]
\`\`\`

| OOP Pillar | Simple Meaning | Real Automation Example |
| :--- | :--- | :--- |
| **1. Encapsulation** | Bundle data (locators) + methods (actions) together and hide internal selectors using \`private readonly\`. | Tests call \`loginPage.signIn(email, pass)\` — if the button selector changes, you update 1 line inside \`LoginPage\`, NOT 50 test files! |
| **2. Inheritance** | A child class reuses shared properties and methods from a parent class via \`extends\` and \`super()\`. | \`RoadmapPage extends BasePage\` inherits \`goto()\`, \`toggleTheme()\`, and \`headerSearch()\` automatically. |
| **3. Polymorphism** | Different classes implement the **same method name** with specialized behavior. | \`UiAuthStrategy.login()\` fills the form, while \`ApiAuthStrategy.login()\` calls \`POST /api/auth/login\` — tests call \`auth.login()\` identically! |
| **4. Abstraction** | Expose *what* an object does while hiding *how* it works using \`abstract class\` or \`interface\`. | \`abstract class BasePage\` forces every child page to implement \`abstract readonly path: string\`. |

### Closures, Higher-Order Functions & \`this\` Context
- **Closures & Higher-Order Functions:** Build reusable retry helpers, timed step wrappers, and data factories that remember outer configuration.
- **\`this\` Context:** Always use arrow functions or \`.bind(this)\` when passing class methods as callbacks so \`this.page\` never becomes \`undefined\`.

### Practical Examples (5 Real OOP + Automation Examples)
1. **Example 1 — Abstraction (\`abstract class BasePage\`):** Enforce a \`path\` contract and provide shared \`open()\` behavior.
2. **Example 2 — Encapsulation + Inheritance (\`LoginPage extends BasePage\`):** Keep \`private readonly emailInput\` hidden and expose clean \`signIn()\`.
3. **Example 3 — Polymorphism (\`AuthStrategy\` interface):** Swap between \`ApiLoginStrategy\` (fast CI setup) and \`UiLoginStrategy\` (UI login test) seamlessly.
4. **Example 4 — Composition over Deep Inheritance:** Inject a reusable \`HeaderComponent\` inside \`BasePage\` instead of building a fragile 5-level inheritance tree.
5. **Example 5 — Higher-Order Closure (\`withRetry\`):** Wrap any flaky external API call with exponential backoff.`,
      codeSnippet: `// Example 1 (Abstraction) + Example 4 (Composition)
export class HeaderComponent {
  constructor(private readonly origin: string) {}
  searchUrl(q: string) { return \`\${this.origin}/api/search?q=\${encodeURIComponent(q)}\`; }
}

export abstract class BasePage {
  abstract readonly path: string; // Every child page MUST define its route
  readonly header: HeaderComponent;

  constructor(protected readonly baseUrl: string) {
    this.header = new HeaderComponent(baseUrl);
  }

  get fullUrl(): string {
    return \`\${this.baseUrl}\${this.path}\`;
  }
}

// Example 2 (Encapsulation + Inheritance)
export class LoginPage extends BasePage {
  readonly path = "/login";
  private readonly emailSelector = 'input[name="email"]'; // Encapsulated!

  async signIn(email: string): Promise<string> {
    return \`Submitting \${email} via \${this.emailSelector} on \${this.fullUrl}\`;
  }
}

// Example 3 (Polymorphism: Same interface, different implementations)
export interface AuthStrategy {
  authenticate(email: string): Promise<string>;
}
export class ApiAuthStrategy implements AuthStrategy {
  async authenticate(email: string) { return \`JWT token for \${email} via /api/auth/login\`; }
}
export class UiAuthStrategy implements AuthStrategy {
  async authenticate(email: string) { return \`Browser cookie for \${email} via /login form\`; }
}

// Example 5 (Closure / Higher-Order Retry Utility)
export function withRetry<T>(fn: () => Promise<T>, maxAttempts = 3): () => Promise<T> {
  return async () => {
    let lastError: unknown;
    for (let i = 1; i <= maxAttempts; i++) {
      try { return await fn(); } catch (err) { lastError = err; }
    }
    throw lastError;
  };
}`,
    },
    {
      slug: "ts-ch5-typescript-essentials-for-sdets",
      title: "5. TypeScript Essentials for SDETs",
      orderIndex: 5,
      isPublished: true,
      contentMd: `### Why TypeScript Is Mandatory for Modern SDETs
TypeScript catches typos in API payload keys, invalid user roles, and missing \`await\` calls **at compile time** before CI ever launches a browser.

### Core Concepts Covered
- **Basic & Special Types:** \`string\`, \`number\`, \`boolean\`, arrays, tuples, \`unknown\` (safe alternative to \`any\`), \`void\`, and \`never\`.
- **Interfaces vs. Type Aliases:** Use \`interface\` for object/POM contracts and \`type\` for unions, tuples, and mapped types.
- **Union & Literal Types + \`as const\`:** Restrict values (\`role: "ADMIN" | "LEARNER"\`, \`env: "dev" | "staging" | "prod"\`).
- **Access Modifiers:** \`public\`, \`private\`, \`protected\`, \`readonly\`.
- **Generics (\`<T>\`) & Utility Types:** \`Partial<T>\`, \`Pick<T, K>\`, \`Omit<T, K>\`, \`Required<T>\`, \`Record<K, V>\`.
- **Narrowing & \`tsconfig.json\`:** \`typeof\`, \`instanceof\`, custom type guards, \`"strict": true\`, and path aliases (\`@/*\`).

### Practical Examples (5 Real SDET TypeScript Patterns)
1. **Example 1 — Strict Literal Unions & \`as const\` Environment Map:** Prevent typos like \`"stging"\` at compile time.
2. **Example 2 — Generic Type-Safe API Client (\`apiGet<T>\`):** Reuse one HTTP helper for \`Track[]\`, \`User\`, and \`HealthResponse\` with full autocomplete.
3. **Example 3 — Test Data Factory with \`Omit<T>\` & \`Partial<T>\`:** Generate valid user payloads with one-line overrides without duplicating interfaces.
4. **Example 4 — Custom Type Guard for \`unknown\` API Errors:** Narrow \`unknown\` cleanly instead of unsafe \`as any\`.
5. **Example 5 — Exhaustive \`never\` Check in \`switch\`:** Force TypeScript to error if a new status enum is added without updating test handling.`,
      codeSnippet: `// Example 1: Literal unions + as const environment config
export const ENVIRONMENTS = {
  dev: "http://localhost:3000",
  staging: "https://staging.nextgenqe.dev",
  prod: "https://nextgenqe.nirmal-thanga.com",
} as const;
export type EnvName = keyof typeof ENVIRONMENTS;
export type Role = "ADMIN" | "LEARNER";

// Example 2: Generic type-safe API client
export async function apiGet<T>(url: string): Promise<T> {
  const res = await fetch(url);
  if (!res.ok) throw new Error(\`HTTP \${res.status} on \${url}\`);
  return (await res.json()) as T;
}

// Example 3: Utility Types (Omit + Partial) for Test Data Factories
export interface UserRecord {
  id: string;
  email: string;
  name: string;
  role: Role;
}
export function buildUserInput(overrides: Partial<Omit<UserRecord, "id">> = {}) {
  return { email: "qa@nextgenqe.dev", name: "Nirmal QE", role: "LEARNER" as Role, ...overrides };
}

// Example 4: Type Guard for unknown error payloads
interface ApiError { error: string; status: number }
function isApiError(val: unknown): val is ApiError {
  return typeof val === "object" && val !== null && "error" in val && "status" in val;
}

// Example 5: Exhaustive never check
function statusBadge(status: "PASS" | "FAIL" | "SKIP"): string {
  switch (status) {
    case "PASS": return "green";
    case "FAIL": return "red";
    case "SKIP": return "gray";
    default: {
      const _exhaustive: never = status;
      return _exhaustive;
    }
  }
}`,
    },
    {
      slug: "ts-ch6-nodejs-and-ecosystem-basics",
      title: "6. Node.js & Ecosystem Basics",
      orderIndex: 6,
      isPublished: true,
      contentMd: `### Package Management, File System & Environment Variables
- **\`package.json\`:** Separate runtime \`dependencies\` from test-only \`devDependencies\`; commit lockfiles and use \`npm ci\` in CI.
- **\`node:fs/promises\` & \`node:path\`:** Build OS-independent paths with \`path.resolve()\` so specs pass on macOS, Windows, and Linux Docker containers.
- **\`process.env\` & \`dotenv\`:** Never hardcode credentials — load local \`.env\` (gitignored!) and inject secrets from GitHub Actions in CI.

### Practical Examples (5 Real Node.js QE Helpers)
1. **Example 1 — Cross-Platform JSON Fixture Loader:** Read \`e2e/fixtures/users.json\` cleanly via \`path.resolve\`.
2. **Example 2 — CSV Test Data Parser:** Parse rows from a CSV file for data-driven Playwright tests.
3. **Example 3 — Validating Required Env Vars at Startup:** Fail fast with a clear message if \`DATABASE_URL\` or \`ADMIN_PASSWORD\` is missing.
4. **Example 4 — Saving & Cleaning Up Downloaded Artifacts:** Verify a downloaded report file exists and delete temp files in teardown.
5. **Example 5 — Standardized \`package.json\` Quality Scripts:** Combine \`typecheck\`, \`lint\`, \`db:seed\`, and \`test:e2e\` into repeatable commands.`,
      codeSnippet: `import "dotenv/config";
import { readFile, unlink } from "node:fs/promises";
import path from "node:path";

// Example 1: Cross-platform JSON fixture loader
export async function loadJsonFixture<T>(fileName: string): Promise<T> {
  const fullPath = path.resolve(process.cwd(), "e2e/fixtures", fileName);
  return JSON.parse(await readFile(fullPath, "utf8")) as T;
}

// Example 2: Lightweight CSV loader for Data-Driven Tests
export async function loadCsvRows(fileName: string): Promise<string[][]> {
  const raw = await readFile(path.resolve(process.cwd(), "e2e/fixtures", fileName), "utf8");
  return raw.trim().split(/\\r?\\n/).slice(1).map((line) => line.split(","));
}

// Example 3: Fail-fast environment variable helper
export function requireEnv(name: string): string {
  const value = process.env[name];
  if (!value) throw new Error(\`Missing required environment variable: \${name}\`);
  return value;
}

// Example 4: Safe temp file cleanup helper
export async function cleanupTempFile(filePath: string): Promise<void> {
  try { await unlink(filePath); } catch { /* ignore if already removed */ }
}`,
    },
  ],
};
