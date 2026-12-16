import type { SeedTrack } from "./types";

export const track02JsTs: SeedTrack = {
  slug: "javascript-typescript",
  title: "Programming Language: TypeScript & JavaScript",
  description:
    "Complete TypeScript & JavaScript syllabus for SDETs across 6 structured chapters: JavaScript Fundamentals, Modern JS (ES6+), Asynchronous JavaScript, OOP & Framework Architecture Patterns, TypeScript Essentials for SDETs, and Node.js & Ecosystem Basics.",
  orderIndex: 2,
  isPublished: true,
  lessons: [
    {
      slug: "ts-ch1-javascript-fundamentals",
      title: "1. JavaScript Fundamentals",
      orderIndex: 1,
      isPublished: true,
      contentMd: `### Variables & Scoping
- **\`const\` (default):** Block-scoped, cannot be reassigned (objects/arrays inside can still be mutated).
- **\`let\`:** Block-scoped, can be reassigned (counters, retry flags).
- **\`var\` (avoid):** Function-scoped and hoisted as \`undefined\`, causing subtle bugs in loops.
- **Hoisting & Temporal Dead Zone (TDZ):** \`let\` and \`const\` are hoisted but cannot be accessed before their declaration line — accessing them throws a \`ReferenceError\`.

### Data Types & Equality
- **Primitives (copied by value):** \`string\`, \`number\`, \`boolean\`, \`undefined\`, \`null\`, \`bigint\`, \`symbol\`.
- **Reference types (copied by reference):** \`Object\`, \`Array\`, \`Function\`, \`Map\`, \`Set\`.
- **Truthy vs. Falsy:** Only 7 values are falsy: \`false\`, \`0\`, \`-0\`, \`0n\`, \`""\`, \`null\`, \`undefined\`, \`NaN\`.
- **\`==\` vs. \`===\`:** Always use strict equality (\`===\` / \`!==\`) in test assertions; loose equality (\`==\`) performs implicit type coercion (\`"5" == 5\` is \`true\`).

### Control Flow, Loops & Functions
- **Conditionals:** \`if / else\` and \`switch\` for branching environment or role logic.
- **Loops:** \`for\`, \`while\`, **\`for...of\`** (iterates values of arrays/iterables — works cleanly with \`await\`), and **\`for...in\`** (iterates enumerable object keys).
- **Functions:** Function declarations (hoisted), function expressions, **arrow functions (\`=>\`)** with lexical \`this\`, and default parameters (\`timeout = 5000\`).

### Strings, Regex & Error Handling
- **Template literals:** \`/api/users/\${userId}\` and string methods (\`split\`, \`trim\`, \`includes\`, \`replace\`).
- **Regular Expressions:** Dynamic Playwright locators and URL/text assertions (\`expect(page).toHaveURL(/\\/tracks\\/[a-z-]+/)\`).
- **Error Handling:** \`try / catch / finally\` blocks and \`throw new Error(...)\` for clear diagnostic messages when test helpers fail.`,
      codeSnippet: `// Variables, strict equality, regex & custom error handling for QE
const baseUrl = "https://nextgenqe.nirmal-thanga.com";

function parseOrderId(bannerText: string): string {
  const match = bannerText.trim().match(/ORD-\\d{5}/);
  if (!match) {
    throw new Error(\`Expected order ID pattern ORD-#####, received: "\${bannerText}"\`);
  }
  return match[0];
}

for (const status of ["PASS", "FAIL", "SKIP"]) {
  if (status === "FAIL") {
    console.error(\`Detected failure status on \${baseUrl}\`);
  }
}`,
    },
    {
      slug: "ts-ch2-modern-javascript-es6",
      title: "2. Modern JavaScript (ES6+)",
      orderIndex: 2,
      isPublished: true,
      contentMd: `### Array Methods (Essential for API Payloads & UI Tables)
| Method | Purpose in Test Automation |
| :--- | :--- |
| \`map()\` | Transform UI text list or API items into a normalized array |
| \`filter()\` | Keep only active users, failed tests, or published lessons |
| \`reduce()\` | Compute totals, group records by status, or count occurrences |
| \`find()\` | Locate the first matching item in an API response array |
| \`some()\` / \`every()\` | Assert at least one or every record satisfies a rule |
| \`forEach()\` / \`includes()\` | Iterate synchronously or check membership |

### Objects, Data Structures, Destructuring & Spread
- **Object helpers:** \`Object.keys()\`, \`Object.values()\`, \`Object.entries()\`.
- **\`Map\` & \`Set\`:** Use \`new Set(items)\` for instant deduplication (e.g., verifying unique slugs) and \`Map\` for frequency lookups.
- **Destructuring:** Heavily used in Playwright fixtures: \`test("login", async ({ page, request }) => { ... })\`.
- **Spread (\`...\`) & Rest:** Clone and override test fixtures without mutating shared templates (\`{ ...baseUser, role: "ADMIN" }\`).

### Optional Chaining, Nullish Coalescing, Modules & JSON
- **\`?.\` & \`??\`:** Safely read nested API fields (\`res?.user?.role ?? "GUEST"\`) without \`TypeError\` and without treating \`0\` or \`""\` as missing.
- **Modules:** ES Modules (\`import / export\`) vs. CommonJS (\`require / module.exports\`).
- **JSON Handling:** \`JSON.stringify()\` and \`JSON.parse()\` for test data, API payloads, and Playwright \`storageState\` files.`,
      codeSnippet: `// Modern ES6+ data validation in API & UI tests
interface TrackRow {
  slug: string;
  isPublished: boolean;
  lessons: number;
}

const rows: TrackRow[] = [
  { slug: "qa-foundations", isPublished: true, lessons: 16 },
  { slug: "playwright-e2e-automation", isPublished: true, lessons: 8 },
];

const publishedSlugs = rows.filter((r) => r.isPublished).map((r) => r.slug);
const uniqueSlugs = new Set(publishedSlugs);
const totalLessons = rows.reduce((sum, r) => sum + r.lessons, 0);

const payload = JSON.stringify({ slugs: [...uniqueSlugs], totalLessons });
const parsed = JSON.parse(payload);
const firstSlug = parsed?.slugs?.[0] ?? "none";`,
    },
    {
      slug: "ts-ch3-asynchronous-javascript",
      title: "3. Asynchronous JavaScript (Critical for Automation)",
      orderIndex: 3,
      isPublished: true,
      contentMd: `### Event Loop & Call Stack
JavaScript runs on a **single thread** using a Call Stack, Web/Node APIs, and two queues:
1. **Microtask Queue (higher priority):** \`Promise.then/catch/finally\`, \`async/await\` continuations.
2. **Macrotask Queue:** \`setTimeout\`, \`setInterval\`, I/O callbacks.

\`\`\`mermaid
flowchart LR
  Stack["Call Stack"] -->|"Empty"| Micro["Microtask Queue<br/>(Promises / await)"]
  Micro -->|"Drained"| Macro["Macrotask Queue<br/>(setTimeout / I/O)"]
  Macro --> Stack
\`\`\`

### Callbacks, Promises & \`async / await\`
- **Promises:** Represent a future value (\`pending\` → \`fulfilled\` or \`rejected\`) handled via \`.then()\`, \`.catch()\`, \`.finally()\`.
- **\`async / await\`:** Makes sequential Playwright steps clean and readable. **Critical QE trap:** omitting \`await\` on \`page.click()\` or \`expect(locator).toBeVisible()\` creates an unhandled floating Promise and causes flaky race conditions!

### Promise Combinators
- **\`Promise.all([...])\`:** Run independent API requests concurrently — fails fast if any rejects.
- **\`Promise.allSettled([...])\`:** Run all requests and inspect every \`fulfilled\` / \`rejected\` outcome (great for bulk health checks).
- **\`Promise.race([...])\`:** Resolve/reject as soon as the first Promise settles (useful for custom timeout races).`,
      codeSnippet: `// Concurrent API setup with Promise.all & race-free Playwright downloads
async function seedAndVerify(baseUrl: string) {
  const [healthRes, tracksRes] = await Promise.all([
    fetch(\`\${baseUrl}/api/health\`),
    fetch(\`\${baseUrl}/api/tracks\`),
  ]);

  if (!healthRes.ok || !tracksRes.ok) {
    throw new Error("Pre-flight API checks failed");
  }

  const results = await Promise.allSettled([
    healthRes.json(),
    tracksRes.json(),
  ]);
  return results;
}`,
    },
    {
      slug: "ts-ch4-oop-and-framework-patterns",
      title: "4. OOP & Framework Architecture Patterns",
      orderIndex: 4,
      isPublished: true,
      contentMd: `### Classes & Inheritance (Foundation of Page Object Model)
- **\`class\`, \`constructor\`, \`extends\`, \`super\`, getters/setters:** Build a \`BasePage\` with shared navigation, header, and toast helpers, then extend it in \`LoginPage\` and \`RoadmapPage\`.
- Keep **assertions in tests** and **locators + user actions in Page Objects**.

### Closures & Higher-Order Functions
- A **closure** remembers variables from its outer lexical scope even after the outer function returns.
- SDETs use closures and higher-order functions to build **custom retry wrappers**, **timed step loggers**, and **reusable test hooks**.

### \`this\` Context Pitfalls
- Passing an unbound class method as a callback (\`items.map(pageObj.parseRow)\`) loses \`this\`.
- Prevent context loss using **arrow function class properties** or explicit \`.bind(this)\`.`,
      codeSnippet: `// BasePage + Page Object inheritance & higher-order retry wrapper
export class BasePage {
  constructor(protected readonly baseUrl: string) {}

  get origin(): string {
    return new URL(this.baseUrl).origin;
  }
}

export class LoginPage extends BasePage {
  constructor(baseUrl: string) {
    super(baseUrl);
  }
}

export function withRetry<T>(fn: () => Promise<T>, maxAttempts = 3): () => Promise<T> {
  return async () => {
    let lastError: unknown;
    for (let attempt = 1; attempt <= maxAttempts; attempt++) {
      try {
        return await fn();
      } catch (err) {
        lastError = err;
      }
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
      contentMd: `### Basic & Special Types
- Core types: \`string\`, \`number\`, \`boolean\`, \`string[]\`, tuples (\`[number, string]\`).
- Special types: avoid \`any\` (turns off type checking); prefer **\`unknown\`** (forces narrowing before use), \`void\` (no return value), and \`never\` (exhaustive switch checks / functions that always throw).

### Interfaces, Type Aliases, Unions, Enums & \`as const\`
- **\`interface\` vs. \`type\`:** Use \`interface\` for extensible object shapes (API payloads, Page Objects) and \`type\` for unions, intersections, and tuples.
- **Union & Literal Types:** Restrict inputs to valid domain values: \`type Role = "ADMIN" | "LEARNER" | "GUEST";\`.
- **\`as const\` & Enums:** \`const ENVS = { dev: "http://localhost:3000", prod: "https://nextgenqe.nirmal-thanga.com" } as const;\`.

### Access Modifiers, Generics, Utility Types & Narrowing
- **Access Modifiers:** \`public\`, \`private\`, \`protected\`, \`readonly\` (e.g., \`private readonly page: Page\`).
- **Generics (\`<T>\`):** Reusable type-safe API helpers: \`async function apiGet<T>(url: string): Promise<T>\`.
- **Utility Types:** \`Partial<T>\`, \`Pick<T, K>\`, \`Omit<T, K>\`, \`Required<T>\`, and \`Record<K, V>\` for mutating test fixtures without duplicating interfaces.
- **Type Assertions & Narrowing:** \`typeof\`, \`instanceof\`, custom type guards (\`val is User\`), and careful use of \`as\`.
- **\`tsconfig.json\` Basics:** Enable \`"strict": true\`, configure \`target\`, \`moduleResolution\`, and \`paths\` aliases (\`"@/*": ["./src/*"]\`).`,
      codeSnippet: `// Generics, Utility Types, Literal Unions & Type Guards for SDETs
export type UserRole = "ADMIN" | "LEARNER";

export interface UserPayload {
  id: string;
  email: string;
  role: UserRole;
  active: boolean;
}

// Mutate fixtures safely without duplicating interfaces
export type CreateUserInput = Omit<UserPayload, "id">;
export type UpdateUserPatch = Partial<Pick<UserPayload, "email" | "active">>;

export async function apiGet<T>(url: string): Promise<T> {
  const res = await fetch(url);
  if (!res.ok) throw new Error(\`HTTP \${res.status} on \${url}\`);
  return (await res.json()) as T;
}`,
    },
    {
      slug: "ts-ch6-nodejs-and-ecosystem-basics",
      title: "6. Node.js & Ecosystem Basics",
      orderIndex: 6,
      isPublished: true,
      contentMd: `### Package Management (\`package.json\`)
- **\`npm\` / \`yarn\` / \`pnpm\`:** Always commit the lockfile (\`package-lock.json\`, \`pnpm-lock.yaml\`) and install via \`npm ci\` in CI for deterministic builds.
- **\`dependencies\` vs. \`devDependencies\`:** Runtime app libraries go in \`dependencies\`; test runners (\`@playwright/test\`, \`typescript\`, \`eslint\`) go in \`devDependencies\`.
- **Scripts:** Standardize team commands (\`npm run typecheck\`, \`npm run test:e2e\`, \`npm run db:seed\`).

### File System & Paths (\`node:fs\`, \`node:path\`)
- Use \`path.resolve(__dirname, "../fixtures/users.json")\` instead of hardcoded \`/\` or \`\\\` strings so tests run identically on macOS, Linux CI, and Windows.
- Read/write CSV/JSON test data, Playwright \`storageState\` auth files, and downloaded artifacts safely with \`fs/promises\`.

### Environment Variables (\`process.env\` & \`dotenv\`)
- Never hardcode passwords, JWT secrets, or staging URLs in specs.
- Load local defaults from \`.env\` (gitignored!) with \`dotenv/config\` and inject secrets in CI via GitHub Actions Secrets.`,
      codeSnippet: `// Cross-platform file reading & environment config in Node.js
import "dotenv/config";
import { readFile } from "node:fs/promises";
import path from "node:path";

export async function loadJsonFixture<T>(fileName: string): Promise<T> {
  const fullPath = path.resolve(process.cwd(), "e2e/fixtures", fileName);
  const raw = await readFile(fullPath, "utf8");
  return JSON.parse(raw) as T;
}

export const testConfig = {
  baseUrl: process.env.BASE_URL ?? "http://localhost:3000",
  adminEmail: process.env.ADMIN_EMAIL ?? "admin@nextgenqe.dev",
};`,
      quiz: {
        title: "TypeScript & JavaScript for SDETs Mastery Check",
        questions: [
          {
            question:
              "What happens if you omit `await` before `expect(page.getByText('Saved')).toBeVisible()` in Playwright?",
            options: [
              "TypeScript automatically pauses execution until the assertion finishes",
              "The assertion returns a floating Promise that may pass falsely or fail after the test exits",
              "Playwright converts it into a synchronous Selenium wait",
              "Node.js throws a SyntaxError before running the file",
            ],
            correctIndex: 1,
            explanation:
              "Omitting `await` leaves the async assertion unawaited, causing race conditions and false passes.",
          },
          {
            question:
              "Which TypeScript utility type creates a fixture override type where all fields of `UserPayload` become optional?",
            options: ["Required<UserPayload>", "Partial<UserPayload>", "Readonly<UserPayload>", "Record<string, never>"],
            correctIndex: 1,
            explanation:
              "`Partial<T>` marks every property optional, ideal for building reusable test data factory overrides.",
          },
          {
            question:
              "Why should SDETs use `path.resolve(...)` instead of string concatenation with `\\` or `/` when loading fixtures?",
            options: [
              "It encrypts JSON files automatically",
              "It builds OS-independent file paths that work identically across macOS, Windows, and Linux CI",
              "It replaces `JSON.parse()`",
              "It speeds up Playwright browser launches",
            ],
            correctIndex: 1,
            explanation:
              "`node:path` normalizes path separators across operating systems so test suites stay portable.",
          },
        ],
      },
    },
  ],
};
