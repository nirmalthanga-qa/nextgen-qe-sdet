import type { SeedInterviewQuestion } from "./interview-questions";

export const interviewQuestionsPart1: SeedInterviewQuestion[] = [
  // =========================================================================
  // PLAYWRIGHT (+12 NEW — Total 16)
  // =========================================================================
  {
    category: "Playwright",
    difficulty: "FOUNDATIONAL",
    question:
      "Explain the architectural difference between Browser, BrowserContext, and Page in Playwright. Why does BrowserContext make parallel testing so fast?",
    answerMd: `- **\`Browser\`:** One single Chromium/Firefox/WebKit binary process launched once per worker (heavyweight).
- **\`BrowserContext\`:** An isolated, incognito-like browser profile inside the same \`Browser\` process with its own cookies, \`localStorage\`, session storage, viewport, permissions, and geolocation — spins up in **< 20 milliseconds**.
- **\`Page\`:** A single tab or popup window living inside a \`BrowserContext\`.
- **Why it matters:** Every test gets a fresh \`BrowserContext\` without restarting the whole browser binary, guaranteeing zero cookie/session leakage across parallel tests!`,
    followUpTip:
      "Mention multi-user chat or Admin+Learner tests: open two BrowserContexts inside one test so both roles interact live without sharing cookies.",
  },
  {
    category: "Playwright",
    difficulty: "SENIOR",
    question:
      "When does Playwright's auto-waiting mechanism give a false sense of security and still produce a race condition?",
    answerMd: `Playwright's actionability checks guarantee an element is **attached, visible, stable, enabled, and unobscured**, NOT that your application finished asynchronous hydration or backend fetching!
- **Pre-Hydration SSR Clicks:** In Next.js/React SSR, a \`<button type="submit">\` is visible and enabled *before* React attaches its \`onSubmit\` handler — clicking immediately triggers a native HTML form reload instead of JS submission!
- **Debounced Search / Async Re-renders:** Typing into a search box succeeds immediately, while the filtered list updates 300ms later via API.
- **Fix:** Assert the observable post-hydration/post-API state (e.g., \`await expect(row).toBeVisible()\`, \`Promise.all([page.waitForResponse(...), btn.click()])\`, or explicit readiness attributes).`,
    followUpTip:
      "Giving the SSR pre-hydration form click example immediately proves real-world Senior SDET experience with modern React/Next.js apps.",
  },
  {
    category: "Playwright",
    difficulty: "SENIOR",
    question:
      "How do custom fixtures work in Playwright, and when should you choose worker-scoped vs. test-scoped fixtures?",
    answerMd: `Playwright fixtures use **lazy dependency injection** (\`test.extend<{ ... }>()\`) with built-in setup AND guaranteed teardown around \`await use(value)\` — replacing fragile \`beforeEach\`/\`afterEach\` hooks.
- **Test-Scoped (default):** Created fresh for each test and torn down after that test finishes. Best for **Page Objects (\`loginPage\`), isolated test data cleanup trackers, and per-test authenticated pages**.
- **Worker-Scoped (\`{ scope: 'worker' }\`):** Created **once per worker process** and shared across all tests running on that worker. Best for **expensive resources** like a PostgreSQL \`pg.Pool\`, global API auth tokens, or seeded read-only accounts.`,
    codeExample: `export const test = base.extend<TestFixtures, WorkerFixtures>({
  dbPool: [async ({}, use) => {
    const pool = new Pool({ connectionString: process.env.DATABASE_URL });
    await use(pool);
    await pool.end();
  }, { scope: 'worker' }],
});`,
  },
  {
    category: "Playwright",
    difficulty: "FOUNDATIONAL",
    question:
      "How does Playwright handle iFrames, Shadow DOM, JavaScript dialogs (alert/confirm), and newly opened browser tabs?",
    answerMd: `- **Shadow DOM:** Open Shadow DOM is **pierced automatically** by built-in locators (\`getByRole\`, \`getByText\`, CSS) — zero special code required!
- **iFrames:** Use **\`page.frameLocator('#payment-frame').getByRole('button', { name: 'Pay' })\`** (supports nested iframes cleanly with no driver switching!).
- **Dialogs (\`alert\`/\`confirm\`/\`prompt\`):** Register **\`page.once('dialog', d => d.accept())\`** *before* clicking the triggering button (otherwise Playwright auto-dismisses it).
- **New Tabs / Popups:** Capture the popup race-free with **\`const [popup] = await Promise.all([context.waitForEvent('page'), link.click()])\`**.`,
  },
  {
    category: "Playwright",
    difficulty: "SENIOR",
    question:
      "What is Playwright Strict Mode, and how do you write a resilient locator for a dynamic table row containing duplicate 'Edit' or 'Delete' buttons?",
    answerMd: `**Strict Mode** (enabled by default) throws an immediate error if a locator resolves to **more than 1 element** — preventing silent clicks on the wrong row!
- **Never** use brittle \`.nth(2)\` or absolute XPaths.
- **Scope via semantic container + \`.filter({ hasText })\`:** Locate the exact row by unique text or heading, then chain the action button inside it!`,
    codeExample: `const row = page
  .getByRole('row')
  .filter({ hasText: 'playwright-e2e-automation' });

await row.getByRole('button', { name: 'Edit' }).click();`,
    followUpTip:
      "Also mention scoping `page.getByRole('alert').filter({ hasText: '...' })` in Next.js apps where `#__next-route-announcer__` adds a second `role='alert'` node.",
  },
  {
    category: "Playwright",
    difficulty: "SENIOR",
    question:
      "How do you use `page.route()` for network interception, mocking 500 error states, or blocking third-party analytics in Playwright?",
    answerMd: `- **Mocking Edge States (500 / 429 / Empty List):** Intercept an API route with \`page.route('**/api/tracks', r => r.fulfill({ status: 500, json: { error: 'DB down' } }))\` to test UI error banners deterministically without breaking real backends.
- **Modifying Live Responses (\`route.fetch()\`):** Call \`const res = await route.fetch()\`, tweak one field in JSON (e.g., inject a feature flag), and call \`route.fulfill({ response: res, json })\`.
- **Speeding Up Tests:** Abort noisy third-party trackers/ads via \`route.abort()\`.
- **Important Caution:** Keep mocked UI tests separate from real E2E/Hybrid contract tests so mocks never hide real backend regressions!`,
  },
  {
    category: "Playwright",
    difficulty: "SENIOR",
    question:
      "How do you test time-dependent features (session expiry, countdowns, debounce, scheduled timestamps) in Playwright without waiting in real time?",
    answerMd: `Use the official **Playwright Clock API (\`page.clock\`)** instead of slow \`waitForTimeout()\` sleeps:
1. Call **\`await page.clock.install({ time: new Date('2026-12-06T10:00:00Z') })\`** *before* \`page.goto()\` to replace native \`Date\`, \`setTimeout\`, and \`setInterval\`.
2. Navigate and trigger your countdown or session timer.
3. Jump forward instantaneously with **\`await page.clock.fastForward('30:00')\`** or **\`await page.clock.runFor(5000)\`**.
4. Assert the expiry modal or refreshed UI renders in milliseconds!`,
  },
  {
    category: "Playwright",
    difficulty: "SENIOR",
    question:
      "Explain `expect.soft()` vs. hard `expect()` vs. `expect.poll()` in Playwright and when to use each.",
    answerMd: `- **Hard \`expect()\` (default):** Stops the test immediately on failure. Use for critical prerequisites (e.g., login succeeded, page heading visible).
- **\`expect.soft()\`:** Records the assertion failure **without halting the test**, letting remaining checks run and reporting all failures together at the end (ideal for scanning BOTH Light & Dark WCAG modes or auditing 5 summary metrics in one pass).
- **\`expect.poll(async () => ...)\`:** Repeatedly invokes an async callback (like an API status check or PostgreSQL query) until the value matches or times out — essential for eventually-consistent async jobs (SQS/webhooks).`,
  },
  {
    category: "Playwright",
    difficulty: "FOUNDATIONAL",
    question:
      "How do you automate file uploads and verify file downloads cleanly in Playwright?",
    answerMd: `- **File Upload (Direct \`<input type="file">\`):** Call **\`await page.getByLabel('Upload Resume').setInputFiles('fixtures/sample.pdf')\`** (supports multiple files or in-memory \`{ name, mimeType, buffer }\` objects!).
- **File Upload (Hidden Input / File Chooser):** Wrap with **\`Promise.all([page.waitForEvent('filechooser'), uploadBtn.click()])\`** then \`fileChooser.setFiles(...)\`.
- **File Download:** Wrap with **\`const [download] = await Promise.all([page.waitForEvent('download'), downloadBtn.click()])\`**, verify \`download.suggestedFilename()\`, and read/validate the saved file via \`await download.path()\` or \`saveAs()\`.`,
  },
  {
    category: "Playwright",
    difficulty: "SENIOR",
    question:
      "How do you handle Visual Regression Testing (`toHaveScreenshot()`) reliably across macOS developer laptops and Linux CI runners?",
    answerMd: `Font rendering and anti-aliasing differ between macOS and Linux, causing pixel diffs if baselines are generated locally on a MacBook and executed on Ubuntu CI!
1. **Generate & update baselines inside the exact same official Playwright Docker container** used in CI (\`mcr.microsoft.com/playwright:v1.x-noble\`).
2. **Mask dynamic regions** (timestamps, animated charts, live counters) using \`mask: [page.getByTestId('live-clock')]\`.
3. Disable CSS animations via \`animations: 'disabled'\` and configure sensible \`maxDiffPixelRatio\` thresholds.`,
  },
  {
    category: "Playwright",
    difficulty: "LEAD",
    question:
      "You are tasked with migrating 2,000 legacy Selenium/Java tests to Playwright/TypeScript. What is your phased roadmap?",
    answerMd: `1. **Audit & Prune First (Never 1:1 Blind Port!):** Typically 30–50% of legacy Selenium UI tests are duplicate, obsolete, or belong at the **API/Unit layer** per the Test Pyramid.
2. **Build Core Architecture (PoC):** Establish TypeScript strict config, POM + custom fixtures, multi-role \`storageState\`, PostgreSQL/API helpers, WCAG \`axe-core\`, and sharded GitHub Actions CI.
3. **Migrate by Business Risk:** Port P0 \`@smoke\` and high-value regression journeys first; run dual CI pipelines during transition until Playwright proves higher stability and faster feedback.
4. **Upskill & Enforce Standards:** Pair with QA/Devs on semantic \`getByRole\` locators, PR code reviews, and zero-\`waitForTimeout\` lint rules, then decommission Selenium cleanly.`,
    followUpTip:
      "Emphasizing 'audit & shift redundant UI checks down to API layer instead of blind 1:1 translation' is the #1 Staff/Lead SDET differentiator.",
  },
  {
    category: "Playwright",
    difficulty: "SENIOR",
    question:
      "Explain Playwright `projects` dependencies and `teardown` vs. legacy `globalSetup`, and why `projects` is now preferred.",
    answerMd: `- Legacy **\`globalSetup\`** runs outside the Playwright test runner — meaning it gets **no HTML report entry, no fixtures, and no Trace Viewer recording** when login fails!
- Modern **Project Dependencies** define a \`setup\` project (running \`auth.setup.ts\`) and optional \`teardown: 'cleanup'\` project in \`playwright.config.ts\`, while \`chromium\` / \`mobile-chrome\` declare \`dependencies: ['setup']\`.
- Benefits: Full Trace Viewer forensics, screenshots, retries, and clean reporting for setup and cleanup!`,
  },

  // =========================================================================
  // API, POSTMAN & SWAGGER (+11 NEW — Total 14)
  // =========================================================================
  {
    category: "API, Postman & Swagger",
    difficulty: "FOUNDATIONAL",
    question:
      "Explain HTTP Idempotency across GET, POST, PUT, PATCH, and DELETE. Why does idempotency matter in mobile & payment APIs?",
    answerMd: `An operation is **idempotent** if executing the *exact same request* once or 5 times produces the **same final server state**.
- **Idempotent:** \`GET\` (read-only), \`PUT\` (full replace), \`DELETE\` (resource stays deleted; 2nd call returns \`404\`).
- **NOT Idempotent:** \`POST\` — retrying on a flaky mobile network can double-create orders or double-charge a credit card unless the API supports an **\`Idempotency-Key\`** header or DB unique constraint!
- **QA Check:** Send identical \`POST\` requests twice (and duplicate webhook deliveries with the same \`event_id\`) to verify safe deduplication or \`409 Conflict\`.`,
  },
  {
    category: "API, Postman & Swagger",
    difficulty: "SENIOR",
    question:
      "Explain OAuth 2.0 Authorization Code Flow with PKCE. Why did it replace the legacy Implicit Flow for SPAs and Mobile apps?",
    answerMd: `Public clients (browser SPAs & mobile apps) cannot safely hide a \`client_secret\`. The legacy Implicit Flow exposed access tokens directly in browser URL fragments (vulnerable to history/referrer leaks).
**How Authorization Code + PKCE fixes it:**
1. Client generates a random secret **\`code_verifier\`** and sends its SHA-256 hash (**\`code_challenge\`**) to \`/authorize\`.
2. Identity Provider redirects back with a short-lived single-use **\`authorization_code\`**.
3. Client exchanges \`authorization_code\` + original \`code_verifier\` at \`POST /token\` — an attacker who intercepted only the code cannot redeem it without the verifier!`,
  },
  {
    category: "API, Postman & Swagger",
    difficulty: "SENIOR",
    question:
      "What critical JWT (JSON Web Token) security vulnerabilities should a Senior SDET test automatically?",
    answerMd: `1. **Signature Tampering:** Modify a payload claim (e.g., change \`role: "LEARNER"\` → \`"ADMIN"\`) while keeping the original signature — assert API rejects with **\`401\`**.
2. **\`alg: "none"\` Attack:** Send a header with \`"alg": "none"\` and empty signature — must return **\`401\`**.
3. **Algorithm Confusion (\`RS256\` → \`HS256\`):** Ensure server strictly pins expected signing algorithm.
4. **Claim Validation:** Test expired \`exp\` tokens, wrong \`iss\`/\`aud\`, and verify **zero sensitive data** (passwords/PII) lives in Base64-decodable claims.
5. **Storage Security:** Prefer **\`HttpOnly; SameSite=Lax/Strict; Secure\`** cookies over \`localStorage\` on web clients to block XSS token theft.`,
  },
  {
    category: "API, Postman & Swagger",
    difficulty: "SENIOR",
    question:
      "How do you automate OWASP API Top 10 checks — specifically BOLA (IDOR), BFLA, and Mass Assignment?",
    answerMd: `- **BOLA / IDOR (Broken Object Level Authorization):** Authenticate as User A and request/modify User B's resource ID (\`GET /api/orders/{userB_orderId}\`) — assert **\`403\` or \`404\`**!
- **BFLA (Broken Function Level Authorization):** Authenticate as \`LEARNER\` and call every \`ADMIN\` endpoint (\`POST /api/admin/tracks\`, \`DELETE /api/admin/lessons/{id}\`) — assert **\`403 Forbidden\`** across the entire admin surface.
- **Mass Assignment:** Submit extra privileged fields (\`"role": "ADMIN"\`, \`"isVerified": true\`) inside \`POST /api/auth/register\` or \`PATCH /api/profile\` — assert the server strips/rejects them and persists \`role: "LEARNER"\`.`,
  },
  {
    category: "API, Postman & Swagger",
    difficulty: "SENIOR",
    question:
      "An API works cleanly in Postman and curl, but fails in Chrome with a CORS error. Explain why and how you test CORS properly.",
    answerMd: `**CORS (Cross-Origin Resource Sharing) is enforced ONLY by web browsers — never by Postman or \`curl\`!**
When a frontend at \`https://app.example.com\` sends a cross-origin \`POST\` with \`Authorization\` or JSON headers to \`https://api.example.com\`, the browser first sends an **\`OPTIONS\` preflight request**.
- **QA Checks:** Verify \`Access-Control-Allow-Origin\` matches explicit trusted origins (never blind wildcard \`*\` combined with \`Access-Control-Allow-Credentials: true\`), and send a forged \`Origin: https://evil.example\` header to confirm it is rejected!`,
  },
  {
    category: "API, Postman & Swagger",
    difficulty: "SENIOR",
    question:
      "How do you test Offset-based vs. Cursor-based API pagination thoroughly?",
    answerMd: `Never test only Page 1!
- **Boundary Limits:** Send \`limit=0\`, \`limit=-5\`, \`limit=99999\` (confirm server clamps safely, e.g., max 25/100, instead of dumping 1M rows!), and out-of-range \`page=9999\` (returns empty array \`[]\`, not \`500\`).
- **Consistency Across Pages:** Fetch Page 1 and Page 2 and assert **zero duplicate IDs** using a JS \`Set\`.
- **Cursor-Specific:** Verify opaque cursors reject tampered base64 strings with \`400 Bad Request\` (never \`500\`), and confirm the final page returns \`nextCursor: null\`.`,
  },
  {
    category: "API, Postman & Swagger",
    difficulty: "FOUNDATIONAL",
    question:
      "In Postman, what is the variable scope precedence order, and how do you chain requests dynamically with `pm.sendRequest()`?",
    answerMd: `**Postman Variable Precedence (Lowest → Highest):** Global → Collection → Environment → Data (CSV/JSON) → Local (\`pm.variables\`). Narrower scopes always override broader scopes!
- **Chaining:** Extract values in Post-response scripts (\`pm.environment.set('createdId', pm.response.json().id)\`) for downstream \`PATCH\`/\`DELETE\` calls.
- **\`pm.sendRequest()\`:** Fires an async HTTP request *inside* a Pre-request or Post-response script — ideal for auto-refreshing an expired OAuth/JWT token right before a request executes or deleting created test data in cleanup.`,
  },
  {
    category: "API, Postman & Swagger",
    difficulty: "SENIOR",
    question:
      "When would you choose Postman/Newman vs. code-native Playwright `APIRequestContext` (or REST Assured / Supertest) for API automation?",
    answerMd: `- **Postman + Newman / Postman CLI:** Best for **exploratory API testing**, quick contract sharing across PMs/Devs/QA, **Mock Servers**, and **scheduled cloud Monitors**.
- **Playwright \`APIRequestContext\` (TypeScript):** Best when you need **shared TypeScript/Zod types**, **Hybrid UI + API + PostgreSQL validation** in one repository, Git PR code reviews, complex loops/async logic, and unified sharded HTML reporting!
- **Senior Answer:** Use Swagger/Postman for fast exploration & documentation, and Playwright \`APIRequestContext\` for maintainable CI regression and hybrid E2E suites.`,
  },
  {
    category: "API, Postman & Swagger",
    difficulty: "SENIOR",
    question:
      "How do you test incoming Event Webhooks (Stripe, GitHub, n8n) for security, reliability, and duplicate delivery?",
    answerMd: `1. **HMAC Signature Verification:** Send requests with missing, expired, or tampered \`X-Hub-Signature-256\` / \`Stripe-Signature\` headers — assert **\`401\` / \`403\`**.
2. **Idempotency / Duplicate Replay:** Webhook providers retry on network hiccups — send the **exact same \`event_id\` payload twice** and assert only **1** database record / side effect is created!
3. **Fast Acknowledgement & Async Processing:** Confirm the webhook returns \`200\`/\`202\` quickly (< 2s) and handles out-of-order events gracefully.`,
  },
  {
    category: "API, Postman & Swagger",
    difficulty: "LEAD",
    question:
      "What is Consumer-Driven Contract Testing (e.g., Pact), and when does it outperform full end-to-end microservices testing?",
    answerMd: `In a 30-microservice architecture, spinning up all 30 services in a shared staging environment for every PR is slow and brittle.
- **Contract Testing (Pact):** Each **Consumer** (frontend or downstream service) generates a lightweight JSON contract of the exact API requests & responses it expects, publishes it to a Pact Broker, and the **Provider** verifies that contract in seconds inside its own CI pipeline — catching breaking field renames or type changes *before* merging, with zero flaky shared staging dependency!`,
  },
  {
    category: "API, Postman & Swagger",
    difficulty: "SENIOR",
    question:
      "How do you test API Rate Limiting (`429 Too Many Requests`) and HTTP Caching (`Cache-Control`, `ETag`) effectively?",
    answerMd: `- **Rate Limiting:** Fire a controlled burst (e.g., 25 rapid requests to \`POST /api/auth/login\` in Playwright or k6), verify the threshold triggers **\`429 Too Many Requests\`** with \`Retry-After\` / \`X-RateLimit-Remaining: 0\`, and verify legitimate traffic resumes after the window resets.
- **Caching:** On public GETs, send \`If-None-Match: <etag>\` and assert **\`304 Not Modified\`**. On authenticated endpoints (\`/api/auth/me\`, \`/api/admin/*\`), assert **\`Cache-Control: no-store\` / \`private\`** so CDNs never leak User A's session to User B!`,
  },

  // =========================================================================
  // DATABASE & POSTGRESQL (+11 NEW — Total 13)
  // =========================================================================
  {
    category: "Database & PostgreSQL",
    difficulty: "FOUNDATIONAL",
    question:
      "How do you find duplicate records in a PostgreSQL table and delete duplicates while keeping only the latest row?",
    answerMd: `1. **Find duplicates:** Group by the business key and filter with \`HAVING COUNT(*) > 1\`.
2. **Delete duplicates keeping the latest row:** Use a **CTE + \`ROW_NUMBER() OVER (PARTITION BY ... ORDER BY created_at DESC)\`** and delete rows where \`rn > 1\` using PostgreSQL's physical row identifier \`ctid\` (or primary key \`id\`)!`,
    codeExample: `-- 1. Find duplicate emails
SELECT email, COUNT(*) FROM users GROUP BY email HAVING COUNT(*) > 1;

-- 2. Delete older duplicates in PostgreSQL keeping the newest row
WITH ranked AS (
  SELECT ctid, ROW_NUMBER() OVER (PARTITION BY email ORDER BY created_at DESC) AS rn
  FROM user_logs
)
DELETE FROM user_logs USING ranked
WHERE user_logs.ctid = ranked.ctid AND ranked.rn > 1;`,
  },
  {
    category: "Database & PostgreSQL",
    difficulty: "SENIOR",
    question:
      "Explain the exact difference between `ROW_NUMBER()`, `RANK()`, and `DENSE_RANK()`, and write a query for the 2nd highest salary per department.",
    answerMd: `Given tied values \`[100, 90, 90, 80]\`:
- **\`ROW_NUMBER()\`:** \`1, 2, 3, 4\` (strictly unique sequential numbering).
- **\`RANK()\`:** \`1, 2, 2, 4\` (ties share rank, **leaves a gap** at 3).
- **\`DENSE_RANK()\`:** \`1, 2, 2, 3\` (ties share rank, **no gaps** — best for *"Nth highest distinct salary"*!).`,
    codeExample: `WITH ranked_salaries AS (
  SELECT
    department_id,
    employee_name,
    salary,
    DENSE_RANK() OVER (PARTITION BY department_id ORDER BY salary DESC) AS dr
  FROM employees
)
SELECT department_id, employee_name, salary
FROM ranked_salaries
WHERE dr = 2;`,
  },
  {
    category: "Database & PostgreSQL",
    difficulty: "SENIOR",
    question:
      "Can you use a Window Function directly in a `WHERE` clause? Explain using SQL's Logical Execution Order.",
    answerMd: `**No!** SQL does **not** execute in the order you write it. Logical execution order is:
**\`1. FROM / JOIN → 2. WHERE → 3. GROUP BY → 4. HAVING → 5. SELECT (Window Functions computed here!) → 6. DISTINCT → 7. ORDER BY → 8. LIMIT\`**.
Because \`WHERE\` executes *before* \`SELECT\`, window functions don't exist yet during \`WHERE\`. Wrap the window function inside a **CTE (\`WITH ... AS\`)** or subquery and filter in the outer \`WHERE\`.`,
  },
  {
    category: "Database & PostgreSQL",
    difficulty: "FOUNDATIONAL",
    question:
      "What is the exact difference between `DELETE`, `TRUNCATE`, and `DROP` in PostgreSQL?",
    answerMd: `- **\`DELETE\` (DML):** Removes specific rows matching a \`WHERE\` clause row-by-row, fires triggers, fully transactional/rollbackable, keeps schema.
- **\`TRUNCATE\` (DDL):** Empties **ALL rows** instantly (no \`WHERE\` clause), optionally resets sequences (\`RESTART IDENTITY\`), keeps table schema. *(PostgreSQL bonus fact: unlike MySQL/Oracle, PostgreSQL \`TRUNCATE\` IS transactional and can be rolled back inside \`BEGIN ... ROLLBACK\`!)*
- **\`DROP TABLE\` (DDL):** Permanently deletes both the data AND the table structure/indexes.`,
  },
  {
    category: "Database & PostgreSQL",
    difficulty: "SENIOR",
    question:
      "Why is `NOT EXISTS` (or `LEFT JOIN ... IS NULL`) strongly preferred over `NOT IN (subquery)` in SQL?",
    answerMd: `**The \`NOT IN\` + \`NULL\` Trap!** If the subquery inside \`NOT IN (SELECT track_id FROM ...)\` returns even **one \`NULL\` row**, SQL three-valued logic evaluates every comparison as \`UNKNOWN\`, causing the entire query to silently return **0 rows**!
- **Safe Fix:** Always use **\`WHERE NOT EXISTS (SELECT 1 FROM ... WHERE ...)\`** or **\`LEFT JOIN ... WHERE right.id IS NULL\`** — both handle \`NULL\`s safely and are optimized into fast Anti-Joins by PostgreSQL's planner!`,
  },
  {
    category: "Database & PostgreSQL",
    difficulty: "SENIOR",
    question:
      "What is the 'Join Fan-Out' trap in SQL validation queries, and how do you avoid inflated SUM/COUNT assertions?",
    answerMd: `Joining a parent table to two separate 1:N child tables (e.g., \`users\` → \`orders\` [3 rows] AND \`users\` → \`payments\` [2 rows]) multiplies the user into **3 × 2 = 6 rows**! Calling \`SUM(order_total)\` directly on that fanned-out join silently **doubles** the financial total!
- **Fix:** Pre-aggregate each child table in its own **CTE (\`WITH order_totals AS (...), payment_totals AS (...)\`)** to 1 row per \`user_id\` *before* joining them together.`,
  },
  {
    category: "Database & PostgreSQL",
    difficulty: "FOUNDATIONAL",
    question:
      "Explain `UNION` vs. `UNION ALL`, `INTERSECT`, and `EXCEPT` in PostgreSQL.",
    answerMd: `- **\`UNION ALL\`:** Stacks rows from Query A + Query B keeping duplicates — **faster** because PostgreSQL skips sorting/deduplication.
- **\`UNION\`:** Stacks rows and **removes duplicates** (extra sort/hash cost).
- **\`INTERSECT\`:** Returns only rows appearing in **both** queries.
- **\`EXCEPT\`:** Returns rows in Query A that are **missing** from Query B — fantastic for **ETL / data-migration validation** (comparing expected rows vs. actual DB rows)!`,
  },
  {
    category: "Database & PostgreSQL",
    difficulty: "SENIOR",
    question:
      "How do you use `EXPLAIN (ANALYZE, BUFFERS)` in PostgreSQL when an API fails your k6 performance threshold?",
    answerMd: `\`EXPLAIN\` shows the *estimated* planner tree; **\`EXPLAIN (ANALYZE, BUFFERS)\`** actually runs the query and prints real milliseconds, actual row counts, and disk/cache buffer reads!
- **What SDETs look for:**
  1. Expensive **\`Seq Scan\`** (full table scan) on a large table instead of an **\`Index Scan\` / \`Bitmap Index Scan\`**.
  2. Huge mismatch between \`estimated rows\` and \`actual rows\` (indicates stale table statistics — run \`ANALYZE\`).
  3. High \`Sort\` disk spill or nested-loop explosion on unindexed Foreign Keys.`,
  },
  {
    category: "Database & PostgreSQL",
    difficulty: "SENIOR",
    question:
      "Explain PostgreSQL ACID properties and MVCC Transaction Isolation Levels (Read Committed vs. Repeatable Read vs. Serializable).",
    answerMd: `- **ACID:** **A**tomicity (all-or-nothing), **C**onsistency (constraints obeyed), **I**solation (concurrent transactions don't corrupt each other), **D**urability (committed writes survive crashes).
- **PostgreSQL MVCC Isolation Levels:**
  - **Read Committed (Default):** Never allows Dirty Reads; each statement sees newly committed data.
  - **Repeatable Read:** Transaction sees one consistent snapshot from start to finish (prevents Non-Repeatable Reads AND Phantom Reads in Postgres!).
  - **Serializable (SSI):** Strictest level; detects write-skew anomalies and throws SQLSTATE **\`40001\`** so the application retries cleanly.`,
  },
  {
    category: "Database & PostgreSQL",
    difficulty: "FOUNDATIONAL",
    question:
      "Explain SQL `NULL` handling (`IS NULL`, `COALESCE`, `COUNT(*)` vs `COUNT(col)`).",
    answerMd: `- **Comparison:** \`col = NULL\` is always \`UNKNOWN\` (never \`TRUE\`); always use **\`IS NULL\`** or **\`IS NOT NULL\`**.
- **Fallback Defaults:** Use **\`COALESCE(quiz_score, 0)\`** to substitute the first non-\`NULL\` value.
- **Counting:** **\`COUNT(*)\`** counts every row including \`NULL\`s; **\`COUNT(quiz_score)\`** counts only rows where \`quiz_score IS NOT NULL\`; **\`COUNT(DISTINCT user_id)\`** counts unique non-\`NULL\` users.`,
  },
  {
    category: "Database & PostgreSQL",
    difficulty: "SENIOR",
    question:
      "How do you query and index `JSONB` columns (and `pgvector` embeddings) in PostgreSQL 16?",
    answerMd: `- **\`JSONB\`** stores binary parsed JSON supporting fast operators: \`payload -> 'triage'\` (returns \`jsonb\`), \`payload ->> 'rootCause'\` (returns \`text\`), and containment \`payload @> '{"shouldBlockRelease": true}'\`.
- **Indexing \`JSONB\`:** Standard B-Tree cannot index arbitrary keys — create a **GIN Index** (\`CREATE INDEX idx_payload_gin ON logs USING GIN (payload)\`).
- **Vector Search (\`pgvector\`):** Store \`vector(N)\` columns and query nearest neighbors via cosine distance \`ORDER BY embedding <=> $1::vector ASC LIMIT 5\`, accelerated on large tables with an **HNSW** index!`,
  },
];
