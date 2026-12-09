import type { SeedLesson } from "./types";

export const playwrightApiA11yDbLessons: SeedLesson[] = [
  {
    slug: "playwright-api-requests-payloads-and-params",
    title: "API · APIRequestContext: Request/Response Payloads, Body, Headers, Params & Zod Validation",
    orderIndex: 7,
    isPublished: true,
    contentMd: `# Playwright API Automation: \`APIRequestContext\`, Payloads, Params & Zod Contracts

You do **not** need a separate Java REST Assured or Axios project to automate APIs! Playwright ships with a lightning-fast, zero-browser **\`APIRequestContext\`** (\`request\` fixture) that executes hundreds of HTTP contract, security, and boundary checks in **seconds** — reusing the exact same TypeScript types, Zod schemas, and HTML report as your UI tests!

## Visual Flow: Anatomy of a Playwright API Contract Test

\`\`\`mermaid
flowchart LR
  Test["Playwright API Test<br/>({ request }) fixture (No Browser!)"] -->|"1. Method + Path/Query Params<br/>+ Headers + JSON data"| API["Next.js REST Endpoint<br/>/api/search · /api/ai/rag"]
  API -->|"2. Status Code + Headers<br/>+ JSON Response Body"| Assert["3. Multi-Layer Assertions<br/>Status · Content-Type · Latency<br/>+ Zod Schema safeParse()"]
\`\`\`

## 1. Controlling Every Part of the HTTP Request

| Request Part | Playwright \`request\` Option | Real Example on This Platform |
| :--- | :--- | :--- |
| **Path Params** | Template string in URL | \`request.patch(\`/api/admin/tracks/\${trackId}\`)\` |
| **Query Params** | \`params: { q, limit, difficulty }\` | \`request.get('/api/search', { params: { q: 'Playwright', limit: 10 } })\` — Playwright handles URL encoding automatically! |
| **Headers** | \`headers: { Authorization, Accept }\` | \`headers: { Authorization: \`Bearer \${adminToken}\` }\` |
| **JSON Request Payload** | \`data: { ... }\` | Automatically serializes JSON and sets \`Content-Type: application/json\` |
| **Malformed Raw Body** | \`data: '{broken json'\` + \`headers\` | Tests that invalid JSON returns clean \`400 Bad Request\` (never \`500\`)! |

## 2. Inspecting the Full HTTP Response (Never Check Status 200 Alone!)
A thorough API test validates **4 layers** of every response:
1. **HTTP Status Code:** \`expect(res.status()).toBe(200)\` (or \`201\` on creation, \`400\` on validation error, \`409\` on duplicate conflict).
2. **Response Headers:** \`expect(res.headers()['content-type']).toContain('application/json')\`, plus \`set-cookie\` security flags (\`HttpOnly; SameSite=Lax\`) or \`cache-control\`.
3. **Response Body Structure (Zod Contract):** Parse JSON via \`const body = await res.json()\` and validate **every required key, primitive type, enum, and nested array** in 1 line with **\`SearchResponseSchema.parse(body)\`**!
4. **Negative & Security Boundaries:** Verify \`passwordHash\` is NEVER exposed, extreme query params (\`limit=999\`) clamp safely, and invalid payloads return field-level \`details\` errors!

## Common Mistake vs. Senior SDET Best Practice

| Common Mistake | Senior SDET Best Practice |
| :--- | :--- |
| Manually concatenating query strings (\`'?q=' + q\`) — breaks on spaces & \`&\` | Always pass \`params: { q: 'A & B', limit: 5 }\` so Playwright URL-encodes safely |
| Calling \`await res.json()\` on a \`204 No Content\` or HTML error page | Assert \`res.status()\` and \`content-type\` first (or use \`await res.text()\` when debugging failures) |
| Checking only \`expect(res.ok()).toBeTruthy()\` (hides breaking field renames!) | Validate the entire response contract via **Zod** (\`Schema.parse(body)\`) |

> [!TIP]
> **Try It Yourself:** Inspect our live OpenAPI contract at \`/api/docs\`, then read \`e2e/tests/api/ai-lab.spec.ts\` and run \`npm run test:api\` — notice how all 10 API & RBAC contract tests finish in **under 1 second**!`,
    codeSnippet: `import { test, expect } from '@playwright/test';
import { z } from 'zod';

// Strict runtime contract for GET /api/search
const SearchResponseSchema = z.object({
  query: z.string(),
  tracks: z.array(z.object({ id: z.string(), slug: z.string(), title: z.string() })),
  lessons: z.array(z.object({ id: z.string(), slug: z.string(), title: z.string() })),
  revisionItems: z.array(z.object({ id: z.string(), concept: z.string() })),
  interviewQuestions: z.array(z.object({ id: z.string(), question: z.string() })),
});

test('GET /api/search validates query params, clamping, headers & Zod contract @api', async ({
  request,
}) => {
  const res = await request.get('/api/search', {
    params: { q: 'Playwright', limit: 999 }, // Extreme limit must clamp safely to <= 25!
  });

  expect(res.status()).toBe(200);
  expect(res.headers()['content-type']).toContain('application/json');

  const body = SearchResponseSchema.parse(await res.json());
  expect(body.query).toBe('Playwright');
  expect(body.revisionItems.length).toBeLessThanOrEqual(25);
  expect(body.tracks.length + body.lessons.length).toBeGreaterThan(0);
});`,
  },
  {
    slug: "playwright-api-chaining-auth-and-params",
    title: "API · Chaining, Authorization (Bearer/Cookie RBAC), Parameterization, Upload & Download",
    orderIndex: 8,
    isPublished: true,
    contentMd: `# Playwright API Chaining, RBAC Authorization, Parameterization, Upload & Download

Real API suites test **stateful lifecycles** and **security boundaries** — not disconnected read-only calls.

## 1. Self-Cleaning API CRUD Chaining (\`POST → GET → PATCH → DELETE → 404\`)

\`\`\`mermaid
sequenceDiagram
  participant PW as Playwright API Test
  participant API as NextGen QE REST API

  PW->>API: 1. POST /api/auth/login (Admin) -> token
  PW->>API: 2. POST /api/admin/interview-questions (Bearer token)
  API-->>PW: 201 Created { item: { id } }
  PW->>API: 3. PATCH /api/admin/interview-questions/{id}
  API-->>PW: 200 OK (Updated difficulty -> LEAD)
  PW->>API: 4. DELETE /api/admin/interview-questions/{id} (in finally!)
  API-->>PW: 200 OK (Deleted)
  PW->>API: 5. DELETE /api/admin/interview-questions/{id} (Verify Gone!)
  API-->>PW: 404 Not Found
\`\`\`

> [!IMPORTANT]
> **Always wrap \`DELETE\` cleanup inside a \`try { ... } finally { ... }\` block!** If Step 3 (\`PATCH\`) fails an assertion, the \`finally\` block STILL deletes the created test record so your staging database never fills up with zombie test data.

## 2. Automated Data-Driven RBAC Security Matrix (Parameterization!)
Instead of writing 3 repetitive copy-pasted tests for unauthenticated, Learner, and Admin access, drive them from **one typed array** (\`for (const tc of rbacMatrix)\`):
- **Unauthenticated (no header/cookie):** Must return **\`401 Unauthorized\`** (AuthN failed).
- **Authenticated \`LEARNER\` Bearer JWT:** Must return **\`403 Forbidden\`** (AuthZ failed!).
- **Authenticated \`ADMIN\` Bearer JWT:** Must return **\`200 OK\`** (Authorized!).

## 3. Multipart File Upload & Binary Download via \`APIRequestContext\`
- **API File Upload (\`multipart\`):** Pass a \`Buffer\` with \`name\`, \`mimeType\`, and \`buffer\` directly inside \`request.post('/api/upload', { multipart: { file: { ... } } })\` — zero browser needed!
- **API File Download (\`res.body()\`):** Verify \`Content-Disposition: attachment; filename="..."\`, assert byte size \`(await res.body()).length > 0\`, and validate JSON/PDF magic bytes (e.g., \`GET /api/ai/n8n-workflow\`)!`,
    codeSnippet: `import { test, expect } from '@playwright/test';

// 1. Data-Driven RBAC Parameterization Matrix
const rbacCases = [
  { role: 'UNAUTHENTICATED', email: null, password: null, expectedStatus: 401 },
  { role: 'LEARNER', email: 'learner@nextgenqe.dev', password: 'Learner@1234', expectedStatus: 403 },
  { role: 'ADMIN', email: 'admin@nextgenqe.dev', password: process.env.ADMIN_PASSWORD ?? '<admin-password>', expectedStatus: 200 },
] as const;

for (const tc of rbacCases) {
  test(\`GET /api/admin/overview enforces RBAC for \${tc.role} -> HTTP \${tc.expectedStatus} @rbac\`, async ({
    request,
  }) => {
    const headers: Record<string, string> = {};
    if (tc.email && tc.password) {
      const login = await request.post('/api/auth/login', {
        data: { email: tc.email, password: tc.password },
      });
      const { token } = await login.json();
      headers.Authorization = \`Bearer \${token}\`;
    }

    const res = await request.get('/api/admin/overview', { headers });
    expect(res.status()).toBe(tc.expectedStatus);
  });
}

// 2. API File Download verification (Content-Disposition + JSON payload integrity)
test('GET /api/ai/n8n-workflow downloads valid importable n8n JSON @api', async ({ request }) => {
  const res = await request.get('/api/ai/n8n-workflow');
  expect(res.status()).toBe(200);
  expect(res.headers()['content-disposition']).toContain('nextgen-qe-ci-failure-triage-workflow.json');
  const workflow = await res.json();
  expect(Array.isArray(workflow.nodes)).toBe(true);
});`,
  },
  {
    slug: "playwright-graphql-and-advanced-api",
    title: "API · GraphQL Automation (Queries, Mutations, errors[] Trap, Mocking) & Full API Checklist",
    orderIndex: 14,
    isPublished: true,
    contentMd: `# Playwright GraphQL Automation & Complete Enterprise API Checklist

Modern full-stack apps frequently pair REST with **GraphQL** (\`POST /graphql\`). Testing GraphQL in Playwright uses the exact same \`request\` (\`APIRequestContext\`) and \`page.route()\` tools — with **3 crucial differences** every SDET must master!

## Visual Flow: Playwright GraphQL Request & UI Operation Mocking

\`\`\`mermaid
flowchart LR
  PW["Playwright Test<br/>POST /graphql + { operationName, query, variables }"] --> GQL["GraphQL Server<br/>Returns HTTP 200 OK ALWAYS!"]
  GQL --> Check{"Inspect body.errors[]!"}
  Check -->|"errors === undefined"| Happy["Happy Path Verified<br/>Validate body.data with Zod!"]
  Check -->|"errors[].length > 0"| Neg["Negative / AuthZ Test<br/>Assert errors[0].extensions.code === 'FORBIDDEN'"]
\`\`\`

## 1. Testing GraphQL Queries & Mutations with \`APIRequestContext\`
- **Single Endpoint:** Both reads (\`query\`) and writes (\`mutation\`) are sent via \`POST /graphql\` with JSON \`{ operationName, query, variables }\`.
- **The #1 GraphQL Gotcha (HTTP \`200\` with \`errors[]\`):** Unlike REST (which returns \`401\`/\`403\`/\`400\`), GraphQL servers commonly return **HTTP \`200 OK\` even when authorization or validation failed**, putting errors inside \`body.errors[]\`!
  - On **Happy Paths:** ALWAYS assert BOTH \`expect(res.status()).toBe(200)\` AND \`expect(body.errors).toBeUndefined()\`.
  - On **Negative / RBAC Paths:** Assert \`expect(body.errors[0].extensions.code).toBe('FORBIDDEN')\` (or \`'UNAUTHENTICATED'\`) and \`expect(body.data).toBeNull()\`!
- **Schema & Security Checks:** Test invalid variable types, query depth limits (preventing nested recursive DoS queries), and unauthorized field requests (confirming a \`LEARNER\` cannot query \`users { passwordHash }\`).

## 2. Mocking GraphQL in Playwright UI Tests (\`page.route('**/graphql')\`)
Because EVERY GraphQL call hits the exact same URL (\`/graphql\`), you **cannot** mock by URL alone! Inspect \`route.request().postDataJSON().operationName\` to mock ONLY the specific query or mutation you want while letting all other GraphQL calls pass through via \`route.fallback()\`!

## 3. Complete Playwright API Automation Coverage Checklist (Did We Miss Anything?)

| API Capability | Exact Playwright Method | Covered? |
| :--- | :--- | :--- |
| **Isolated Reusable API Client** | \`await playwright.request.newContext({ baseURL, extraHTTPHeaders })\` | Yes — great for multi-service / multi-role API clients |
| **Path & Query Params + Headers** | \`request.get('/api/search', { params, headers })\` | Yes — auto URL-encoding |
| **JSON, Form & Multipart File Upload** | \`data\`, \`form\`, \`multipart: { file: { name, mimeType, buffer } }\` | Yes — zero browser needed |
| **Binary File Download & Headers** | \`await res.body()\`, \`res.headers()['content-disposition']\` | Yes — validates exact bytes & filename |
| **Auth (Bearer JWT, Cookie, Basic, API Key)** | \`Authorization: Bearer ...\`, \`storageState\`, \`x-api-key\` | Yes — full \`401\`/\`403\`/\`200\` RBAC matrix |
| **Schema Contract Validation** | **Zod** (\`Schema.parse(await res.json())\`) | Yes — catches breaking API changes on every PR |
| **GraphQL Queries, Mutations & Mocking** | \`POST /graphql\` + \`body.errors\` check + \`operationName\` routing | Yes — covered right here! |
| **Async Jobs & Polling (\`202 Accepted\`)** | \`await expect.poll(async () => ...).toBe('COMPLETED')\` | Yes — zero \`waitForTimeout()\` |
| **Rate Limits (\`429\`) & Idempotency** | Burst loop + duplicate \`POST\` / duplicate \`event_id\` replay | Yes — verifies \`429\` / \`409\` safely |`,
    codeSnippet: `import { test, expect } from '@playwright/test';

// 1. Testing a GraphQL Query & Mutation directly via APIRequestContext
test('GraphQL query returns typed data with ZERO errors[] @api @graphql', async ({ request }) => {
  const res = await request.post('/graphql', {
    headers: { Authorization: \`Bearer \${process.env.TEST_ADMIN_TOKEN}\` },
    data: {
      operationName: 'GetTrackBySlug',
      query: \`query GetTrackBySlug($slug: String!) {
        track(slug: $slug) { id title isPublished }
      }\`,
      variables: { slug: 'playwright-e2e-automation' },
    },
  });

  expect(res.status()).toBe(200);
  const body = await res.json();
  // CRITICAL: Always assert errors is absent on GraphQL happy paths!
  expect(body.errors).toBeUndefined();
  expect(body.data.track.title).toContain('Playwright');
});

// 2. Mocking ONLY ONE GraphQL operation by operationName in a UI test
test('UI handles mocked GraphQL error for GetTracks without breaking other queries', async ({
  page,
}) => {
  await page.route('**/graphql', async (route) => {
    const payload = route.request().postDataJSON();
    if (payload?.operationName === 'GetTracks') {
      return route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify({
          data: null,
          errors: [{ message: 'Track catalog unavailable', extensions: { code: 'INTERNAL_SERVER_ERROR' } }],
        }),
      });
    }
    return route.fallback(); // Let all other GraphQL operations hit the real server!
  });
});`,
  },
  {
    slug: "playwright-a11y-and-debugging",
    title: "A11y · Automated WCAG 2.1 AA Scans (@axe-core), Keyboard Flows & Trace Evidence",
    orderIndex: 9,
    isPublished: true,
    contentMd: `# Automated Accessibility (\`@axe-core/playwright\`), Keyboard Testing & Forensic Debugging

Accessibility isn't an afterthought — integrating **\`@axe-core/playwright\`** directly into your Playwright CI suite turns **WCAG 2.1 / 2.2 AA** into an automated quality gate that catches contrast, label, ARIA, and landmark regressions on **every single PR**.

## Visual Pipeline: Dual-Theme WCAG 2.1 AA Automated Gate

\`\`\`mermaid
flowchart LR
  Go["1. Navigate to Route<br/>emulateMedia(reducedMotion: 'reduce')<br/>Disable CSS transitions (0ms snap)"] --> Light["2. Scan Light Mode<br/>AxeBuilder.withTags(['wcag2a','wcag2aa','wcag21aa'])"]
  Light --> Attach1["Attach axe-light.json<br/>+ expect.soft(violations).toEqual([])"]
  Attach1 --> Dark["3. Toggle html.dark & Scan Dark Mode<br/>Catches Dark-mode contrast bugs!"]
  Dark --> Attach2["Attach axe-dark.json<br/>+ expect.soft(violations).toEqual([])"]
\`\`\`

## 4 Senior Engineering Tricks for Flake-Free A11y Automation
1. **Scan BOTH Light AND Dark Modes:** A badge that passes \`6.8:1\` in Light mode often fails \`3.2:1\` in Dark mode (or vice versa!). Toggle \`document.documentElement.classList.toggle('dark', ...)\` in one loop so every page is audited in both themes.
2. **Eliminate CSS Transition False Positives (Zero \`waitForTimeout\`!):** If \`body\` or cards have \`transition-colors\` (150ms fade), scanning immediately after toggling \`.dark\` reads mid-fade gray colors! Inject \`page.addStyleTag({ content: '*, *::before, *::after { transition-duration: 0s !important; }' })\` so theme colors snap in **0ms deterministically**!
3. **Use \`expect.soft()\` + \`testInfo.attach()\`:** Always attach \`scan.violations\` as a JSON attachment inside the HTML report and use \`expect.soft()\` so Light-mode violations don't hide Dark-mode violations!
4. **Automate Keyboard-Only Journeys:** Test pressing \`Tab\` on load to confirm the **Skip to main content** link focuses cleanly, test \`Enter\`/\`Space\` activation on buttons, and verify \`Escape\` closes drawers/modals and restores focus.

## Forensic Debugging with Playwright Trace Viewer
When a CI test fails at 3:00 AM, download \`trace.zip\` from GitHub Actions and run \`npx playwright show-trace trace.zip\`:
- **Action Timeline:** Inspect DOM snapshots *before*, *during*, and *after* every click.
- **Network & Console Tabs:** Spot the exact \`403\`/\`500\` API payload or uncaught React error.
- **Attachments Tab:** Open the attached \`axe-dark.json\` to read the exact offending CSS selector and contrast ratio (e.g., \`2.51 < 4.5:1\`)!`,
    codeSnippet: `import AxeBuilder from '@axe-core/playwright';
import { test, expect } from '@playwright/test';

const ROUTES = ['/', '/tracks/playwright-e2e-automation', '/revision', '/ai-lab', '/playground'];

for (const path of ROUTES) {
  test(\`\${path} has 0 WCAG 2.1 AA violations in Light & Dark modes @a11y\`, async ({
    page,
  }, testInfo) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto(path);
    // Snap theme transitions in 0ms deterministically (zero waitForTimeout!)
    await page.addStyleTag({
      content: '*, *::before, *::after { transition-duration: 0s !important; }',
    });

    for (const theme of ['light', 'dark'] as const) {
      await page.evaluate((t) => document.documentElement.classList.toggle('dark', t === 'dark'), theme);

      const scan = await new AxeBuilder({ page })
        .withTags(['wcag2a', 'wcag2aa', 'wcag21aa'])
        .analyze();

      await testInfo.attach(\`axe-\${theme}.json\`, {
        body: JSON.stringify(scan.violations, null, 2),
        contentType: 'application/json',
      });

      expect.soft(scan.violations, \`Violations on \${path} (\${theme})\`).toEqual([]);
    }
  });
}`,
  },
  {
    slug: "playwright-db-validations-postgresql",
    title: "DB · Step-by-Step PostgreSQL Validation in Playwright: Setup, 5 Concrete Assertions & Teardown",
    orderIndex: 10,
    isPublished: true,
    contentMd: `# Step-by-Step PostgreSQL Validation in Playwright (Concrete Real-World Guide)

Many tutorials say *"validate your database"* without showing **how**! Here is the exact, step-by-step blueprint for connecting Playwright directly to **PostgreSQL** and writing **5 concrete database assertions** that catch real bugs UI & API tests miss.

## Visual Architecture: Step-by-Step Setup & Lifecycle

\`\`\`mermaid
flowchart TD
  S1["Step 1: Install pg + @types/pg<br/>Load DATABASE_URL from .env"] --> S2["Step 2: Worker-Scoped pg.Pool Fixture<br/>(1 Pool per worker · await pool.end() on exit)"]
  S2 --> S3["Step 3: Write Typed SQL Helper (e2e/helpers/db.ts)<br/>Strictly Parameterized ($1, $2 — zero SQLi!)"]
  S3 --> S4["Step 4: Run Concrete Assertions After UI/API Actions<br/>Insert · Update · Cascade Delete · No Duplicates · No Plaintext Password"]
  S4 --> S5["Step 5: Scoped Cleanup in finally<br/>DELETE ONLY created test UUIDs!"]
\`\`\`

## Step 1: Install the PostgreSQL Driver & Load \`.env\`
Run \`npm install pg\` and \`npm install -D @types/pg\`, and import \`dotenv/config\` at the top of \`playwright.config.ts\` so \`process.env.DATABASE_URL\` is available to every Playwright worker.

## Step 2: Create One Worker-Scoped \`pg.Pool\` Fixture
Inside \`e2e/fixtures/index.ts\`, create **one \`Pool({ max: 5 })\` per worker** (NOT a fresh connection inside every test!) and close it cleanly with \`await pool.end()\` after \`await use(pool)\`.

## Step 3: 5 Concrete PostgreSQL Assertions Every SDET Should Automate

| # | User / API Action | Exact PostgreSQL Assertion to Write | Silent Bug It Catches! |
| :--- | :--- | :--- | :--- |
| **1. After Registration (\`/register\`)** | New user signs up via UI or \`POST /api/auth/register\` | \`SELECT email, role, password_hash FROM users WHERE email = $1\` → assert \`role === 'LEARNER'\` AND \`password_hash !== plainPassword\`! | Plaintext password storage or Mass Assignment granting \`ADMIN\`! |
| **2. After Mark Complete / Quiz** | Learner completes lesson + submits quiz | \`SELECT completed_at, quiz_score FROM user_progress WHERE user_id = $1 AND lesson_id = $2\` → assert \`completed_at !== null\` and \`quiz_score === 100\`! | UI showed green checkmark optimistically, but API failed to persist! |
| **3. After Admin Delete Track** | Admin deletes track via \`DELETE /api/admin/tracks/{id}\` | \`SELECT COUNT(*) FROM lessons WHERE track_id = $1\` → assert **\`0\`** (verifies \`ON DELETE CASCADE\`)! | Broken foreign-key cascade leaving orphaned child rows in DB! |
| **4. After Double-Click / Retry** | User double-clicks *"Mark Complete"* rapidly | \`SELECT COUNT(*) FROM user_progress WHERE user_id = $1 AND lesson_id = $2\` → assert **\`1\`** (never \`2\`)! | Missing composite \`UNIQUE(user_id, lesson_id)\` constraint! |
| **5. Referential Integrity Audit** | Nightly DB health check | \`SELECT COUNT(*) FROM lessons l LEFT JOIN tracks t ON t.id = l.track_id WHERE t.id IS NULL\` → assert **\`0\`**! | Data corruption across migrations or manual hotfixes! |

## Step 4: Golden Isolation & Teardown Rules for Parallel Workers
1. **Never \`TRUNCATE\` shared tables** in \`beforeEach\` — parallel workers will randomly crash each other!
2. **Prefix every created record** with \`e2e-w\${testInfo.workerIndex}-\${Date.now()}\`.
3. **Delete ONLY your created UUIDs** inside a \`try { ... } finally { await dbPool.query('DELETE FROM tracks WHERE id = $1', [createdId]); }\` block!`,
    codeSnippet: `// Concrete Playwright + PostgreSQL Test covering 3 real DB assertions!
import { test, expect } from '../../fixtures';

test.describe('Concrete PostgreSQL Ground-Truth Validations @db', () => {
  test('1. Registration persists hashed password (NEVER plaintext) & LEARNER role', async ({
    request,
    dbPool,
  }, testInfo) => {
    const email = \`db-check-w\${testInfo.workerIndex}-\${Date.now()}@example.com\`;
    const plainPassword = 'TestUser@2026!';
    let createdUserId = '';

    try {
      const res = await request.post('/api/auth/register', {
        data: { name: 'DB Test User', email, password: plainPassword, role: 'ADMIN' }, // Attempt privilege escalation!
      });
      expect(res.status()).toBe(201);
      createdUserId = (await res.json()).user.id;

      // Ground-truth PostgreSQL parameterized ($1) assertion
      const { rows } = await dbPool.query<{
        email: string;
        role: string;
        password_hash: string;
      }>('SELECT email, role, password_hash FROM users WHERE id = $1', [createdUserId]);

      expect(rows).toHaveLength(1);
      expect(rows[0].email).toBe(email);
      expect(rows[0].role).toBe('LEARNER'); // Server ignored injected 'ADMIN'!
      expect(rows[0].password_hash).not.toBe(plainPassword);
      expect(rows[0].password_hash.length).toBeGreaterThan(30);
    } finally {
      if (createdUserId) {
        await dbPool.query('DELETE FROM users WHERE id = $1', [createdUserId]);
      }
    }
  });

  test('2. Referential integrity: ZERO orphaned lessons exist in PostgreSQL', async ({ dbPool }) => {
    const { rows } = await dbPool.query<{ count: string }>(
      \`SELECT COUNT(*) AS count
       FROM lessons l
       LEFT JOIN tracks t ON t.id = l.track_id
       WHERE t.id IS NULL\`
    );
    expect(Number(rows[0].count)).toBe(0);
  });
});`,
    quiz: {
      title: "Playwright API, A11y & PostgreSQL Validation Check",
      questions: [
        {
          question:
            "Why should Playwright API tests wrap `DELETE` cleanup calls inside a `try { ... } finally { ... }` block?",
          options: [
            "Playwright cannot execute DELETE requests outside finally",
            "It guarantees created test data is deleted even if an assertion fails earlier in the test, keeping staging databases clean",
            "It skips HTTP 401 authentication checks",
            "It converts REST calls into GraphQL",
          ],
          correctIndex: 1,
          explanation:
            "Without finally (or fixture teardown), an assertion failure aborts the test before cleanup runs, leaking orphan test rows into the database.",
        },
        {
          question:
            "Why do we disable CSS transitions (e.g., `transition-duration: 0s !important`) before toggling Light/Dark themes in `@axe-core/playwright` scans?",
          options: [
            "To make Chromium run without a GPU",
            "So axe-core measures settled final theme colors instantaneously instead of mid-fade gray transition frames that cause flaky contrast false positives",
            "Because axe-core cannot scan dark mode pages",
            "To skip keyboard navigation checks",
          ],
          correctIndex: 1,
          explanation:
            "A 150ms Tailwind color transition blends Light and Dark backgrounds momentarily; snapping transitions in 0ms eliminates transition-timing flakes without using waitForTimeout.",
        },
        {
          question:
            "In a parallel Playwright suite using 8 workers against PostgreSQL, why is running `TRUNCATE tracks` in `beforeEach` a severe anti-pattern?",
          options: [
            "PostgreSQL does not support TRUNCATE",
            "TRUNCATE wipes the entire shared table while other parallel workers are reading or asserting on seeded rows, causing chaotic random failures",
            "TRUNCATE only works with SQLite",
            "TRUNCATE breaks Playwright Trace Viewer",
          ],
          correctIndex: 1,
          explanation:
            "Parallel workers must isolate data via unique per-test slugs/IDs and clean up strictly the rows they created.",
        },
      ],
    },
  },
];
