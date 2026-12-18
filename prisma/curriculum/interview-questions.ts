import type { Difficulty } from "../../src/generated/prisma/client";
import { interviewQuestionsPart1 } from "./interview-questions-part1";
import { interviewQuestionsPart2 } from "./interview-questions-part2";
import { interviewQuestionsPart3 } from "./interview-questions-part3";
import { interviewQuestionsMobile } from "./interview-questions-mobile";
import { interviewQuestionsMnc } from "./interview-questions-mnc";
import { interviewQuestionsPhase2AndGit } from "./interview-questions-phase2-git";

export interface SeedInterviewQuestion {
  category: string;
  difficulty: Difficulty;
  question: string;
  answerMd: string;
  followUpTip?: string;
  codeExample?: string;
}

const coreInterviewQuestions: SeedInterviewQuestion[] = [
  // 1. QA Foundations & ISTQB
  {
    category: "QA Foundations & ISTQB",
    difficulty: "FOUNDATIONAL",
    question: "What is the real difference between QA, QC, Verification, and Validation?",
    answerMd: `- **QA (Quality Assurance)** is **proactive & process-focused** — preventing defects via Three Amigos refinement, Definition of Ready, code reviews, and CI quality gates.
- **QC (Quality Control)** is **reactive & product-focused** — finding defects in built software via exploratory and automated testing.
- **Verification** (*"Are we building the product right?"*) is static checking of PRDs, Figma designs, and OpenAPI contracts without executing code.
- **Validation** (*"Are we building the right product?"*) is dynamic testing of the running application against real user workflows.`,
    followUpTip:
      "Interviewers love when you give a concrete Shift-Left example: catching a missing negative status code in a Swagger spec during refinement (Verification/QA) before a single line of code is written.",
  },
  {
    category: "QA Foundations & ISTQB",
    difficulty: "FOUNDATIONAL",
    question: "Explain Smoke vs. Sanity vs. Retesting vs. Regression Testing with real examples.",
    answerMd: `- **Smoke Testing:** Quick, **wide & shallow** check right after a deployment to verify the build is stable enough for deeper QA (e.g., Homepage, Login, Search, Checkout load).
- **Sanity Testing:** **Narrow & deep** check on a specific bug fix or small feature change (e.g., testing only the password reset flow after its link fix).
- **Retesting (Confirmation):** Re-executing the exact previously failed test case after a defect is marked fixed.
- **Regression Testing:** Re-running existing suites across untouched modules to ensure new changes didn't break working features.`,
    followUpTip:
      "Be ready to explain which ones you automate first: Smoke (@smoke on every PR) and Regression (nightly CI), while Sanity is often quick targeted automation + manual check.",
  },
  {
    category: "QA Foundations & ISTQB",
    difficulty: "SENIOR",
    question: "A developer says 'It works on my machine' or marks a severe bug as 'Low Priority'. How do you handle it?",
    answerMd: `1. **For 'Works on my machine':** Bring objective evidence — exact build/commit SHA, browser/OS, console errors, failing API payload / **HAR file**, and environment/data differences (e.g., missing DB migration, cached cookie, or staging env var mismatch). Offer a 5-minute live pairing call to reproduce together.
2. **For Severity vs. Priority disagreement:** Separate **Severity** (technical/user impact — QA's domain) from **Priority** (business urgency — PO/release decision). Quantify risk (how many users hit it, workaround availability, revenue/security impact) and align transparently with the Product Owner in triage.`,
    followUpTip:
      "Never frame bug triage as QA vs. Dev. Frame it around shared customer risk and concrete evidence.",
  },
  {
    category: "QA Foundations & ISTQB",
    difficulty: "SENIOR",
    question: "How do you decide what to automate vs. what to test manually?",
    answerMd: `- **Automate (High ROI):** Repetitive \`@smoke\` and \`@regression\` suites, data-driven boundary/decision-table matrices, API contract & RBAC checks (\`401\`/\`403\`), PostgreSQL data assertions, cross-browser matrices, and k6 load tests.
- **Keep Manual / Exploratory:** Brand-new unstable UI prototypes, session-based exploratory charters probing unpredictable user sequences, visual polish, and manual screen-reader UX validation (complementing automated \`axe-core\`).`,
    followUpTip:
      "Mention the Test Pyramid (heavy Unit/API, lean critical UI E2E) and the Pesticide Paradox (continuously evolving tests from escaped bugs).",
  },

  // 2. Agile, Scrum, Kanban, Jira & SAFe
  {
    category: "Agile, Scrum, Jira & SAFe",
    difficulty: "FOUNDATIONAL",
    question: "What is the difference between Scrum and Kanban, and when would you pick each?",
    answerMd: `- **Scrum** runs on fixed time-boxed **Sprints** (1–2 weeks) with defined roles (PO, Scrum Master, Cross-Functional Team), ceremonies (Planning, Standup, Review, Retro), protected sprint scope, and **Velocity / Burndown** forecasting. Best for feature product teams delivering planned roadmap increments.
- **Kanban** uses **continuous pull-based flow** with no fixed sprints, strict **WIP (Work-In-Progress) limits** per board column to prevent bottlenecks, and tracks **Lead Time & Cycle Time**. Best for production support, incident triage, or continuous platform/QA tooling teams.`,
    followUpTip:
      "Explain how WIP limits help QA directly: if the 'In QA' column hits its WIP limit of 2, developers stop starting new features and swarm to help unblock testing/automation.",
  },
  {
    category: "Agile, Scrum, Jira & SAFe",
    difficulty: "SENIOR",
    question: "Explain Story Points, Velocity, and what happens if all stories reach QA on Day 9 of a 10-day sprint.",
    answerMd: `- **Story Points** (Fibonacci: \`1, 2, 3, 5, 8, 13\`) measure **relative complexity + effort + risk/uncertainty** across both Dev and QA — NOT fixed hours.
- **Velocity** is the rolling average of **completed** Story Points over the last 3–4 sprints (partially finished stories earn **0** points) used to forecast realistic sprint capacity.
- **Fixing Day-9 QA bottlenecks (Mini-Waterfall):**
  1. Split 8–13 point stories into smaller vertical slices during Refinement so QA gets testable increments by Day 2–3.
  2. Agree on API contracts & Acceptance Criteria upfront in Three Amigos so QA writes API/Playwright tests in parallel (Shift-Left).
  3. Surface the pattern constructively in **Sprint Retrospective** using Jira Cycle Time data.`,
    followUpTip:
      "Interviewers test whether you passively accept Day-9 handoffs or proactively fix team flow in Refinement and Retrospectives.",
  },
  {
    category: "Agile, Scrum, Jira & SAFe",
    difficulty: "LEAD",
    question: "How does SAFe PI Planning work, and how does it relate to team-level Scrum?",
    answerMd: `- **SAFe does NOT replace Scrum** — each squad still runs normal 2-week Scrum sprints day-to-day.
- Instead, SAFe aligns **5–12 Scrum teams** onto one synchronized **Agile Release Train (ART)** operating in **8–12 week Program Increments (PIs)** (typically 4 Dev/QA Iterations + 1 Innovation & Planning [IP] Sprint).
- During **2-Day PI Planning**, teams break Program Features into Stories, sequence them across Iterations 1–4 using team Velocity, map cross-team dependencies on the **Program Board**, classify risks using **ROAM** (Resolved, Owned, Accepted, Mitigated), and take a **Fist of Five** confidence vote.
- As QA/SDET, you highlight cross-team API/environment dependencies early and validate integrated bi-weekly **System Demos**.`,
    followUpTip:
      "Highlight how you handle a delayed dependency from another squad during a PI: contract-first OpenAPI agreement + Playwright route mocking until integration opens.",
  },

  // 3. JavaScript
  {
    category: "JavaScript",
    difficulty: "FOUNDATIONAL",
    question: "Explain the difference between var, let, const, Hoisting, and the Temporal Dead Zone (TDZ).",
    answerMd: `- **\`var\`:** Function-scoped (ignores \`if\`/\`for\` blocks), hoists initialized to \`undefined\`, allows re-declaration — avoid in modern JS.
- **\`let\` & \`const\`:** Block-scoped (\`{ ... }\`). They are hoisted in memory, but remain uninitialized in the **Temporal Dead Zone (TDZ)** until execution reaches their declaration line (accessing earlier throws \`ReferenceError\`).
- **\`const\`** prevents reassigning the variable binding, **not** mutating properties inside an object or array.`,
    codeExample: `const user = { role: 'LEARNER' };
user.role = 'ADMIN'; // Allowed (mutating property)
// user = {};        // TypeError: Assignment to constant variable`,
    followUpTip:
      "Follow-up trap: 'How do you make an object truly immutable?' Answer: Object.freeze() (shallow) or structuredClone() before mutating test fixtures.",
  },
  {
    category: "JavaScript",
    difficulty: "SENIOR",
    question: "Walk through the JavaScript Event Loop: Microtasks vs. Macrotasks and why it matters in Playwright.",
    answerMd: `JavaScript is single-threaded. Execution order follows three strict phases:
1. Run all synchronous code on the **Call Stack**.
2. Drain **ALL Microtasks** (\`Promise.then\`, \`await\` continuations, \`queueMicrotask\`) until the microtask queue is completely empty.
3. Run the next **Macrotask** (\`setTimeout\`, \`setInterval\`, I/O callbacks), then drain microtasks again.

**Why SDETs care:** Forgetting \`await\` on a Playwright action or using \`array.forEach(async ...)\` fires promises out of order, causing race conditions and intermittent flakiness.`,
    codeExample: `console.log('1: sync');
setTimeout(() => console.log('4: macrotask'), 0);
Promise.resolve().then(() => console.log('3: microtask'));
console.log('2: sync');
// Output: 1 -> 2 -> 3 -> 4`,
  },
  {
    category: "JavaScript",
    difficulty: "SENIOR",
    question: "Explain Closures and give a practical test automation use case.",
    answerMd: `A **Closure** is an inner function that retains access to variables from its outer lexical scope even after the outer function has finished executing.

**Practical SDET use case:** Building stateful unique test-data generators (auto-incrementing emails/slugs) or private retry counters without exposing mutable global variables.`,
    codeExample: `function createUniqueSlug(prefix) {
  let count = 0;
  return () => \`\${prefix}-\${Date.now()}-\${++count}\`;
}
const nextSlug = createUniqueSlug('qa-track');
nextSlug(); // qa-track-173...-1
nextSlug(); // qa-track-173...-2`,
  },
  {
    category: "JavaScript",
    difficulty: "FOUNDATIONAL",
    question: "Compare Promise.all, Promise.allSettled, Promise.race, and Promise.any.",
    answerMd: `- **\`Promise.all\`:** Runs in parallel; resolves when **all** succeed, **fails fast** on the first rejection. Essential in Playwright for race-free event capture (\`Promise.all([page.waitForEvent('download'), btn.click()])\`).
- **\`Promise.allSettled\`:** Waits for **every** promise and returns each status (\`fulfilled\` / \`rejected\`). Ideal for parallel test-data cleanup teardown!
- **\`Promise.race\`:** Settles with whichever promise finishes (resolves OR rejects) first — great for timeout wrappers.
- **\`Promise.any\`:** Resolves with the first **fulfilled** promise (ignores rejections unless all fail).`,
  },

  // 4. TypeScript
  {
    category: "TypeScript",
    difficulty: "FOUNDATIONAL",
    question: "What is the difference between `any` and `unknown`, and between `interface` and `type`?",
    answerMd: `- **\`any\` vs. \`unknown\`:** \`any\` disables TypeScript checking completely (hides bugs). \`unknown\` is the type-safe top type — TypeScript forces you to narrow (\`typeof\`, Type Guard, or Zod schema) before accessing properties.
- **\`interface\` vs. \`type\`:** Both describe object shapes. \`interface\` is ideal for extendable object contracts and \`class implements\`; \`type\` can also model **unions** (\`'ADMIN' | 'LEARNER'\`), tuples, and utility compositions.`,
    codeExample: `const raw: unknown = await response.json();
if (typeof raw === 'object' && raw !== null && 'token' in raw) {
  // safely narrowed!
}`,
  },
  {
    category: "TypeScript",
    difficulty: "SENIOR",
    question: "How do Generics (<T>) and Utility Types (Partial, Pick, Omit, Record) improve an SDET framework?",
    answerMd: `- **Generics (\`<T>\`)** let you write one reusable HTTP client (\`postJson<TReq, TRes>()\`) or retry helper (\`retryWithBackoff<T>()\`) while keeping full autocomplete for every API response type.
- **\`Partial<T>\`** powers clean test-data factories where tests only override the 1–2 fields they care about.
- **\`Omit<T, 'id' | 'createdAt'>\`** derives \`POST\` request payload types directly from DB/response interfaces.
- **\`Record<Env, string>\`** ensures every environment (\`'local' | 'qa' | 'staging'\`) has a configured base URL at compile time.`,
    codeExample: `interface TrackInput { slug: string; title: string; isPublished: boolean; }
function buildTrack(overrides: Partial<TrackInput> = {}): TrackInput {
  return { slug: \`t-\${Date.now()}\`, title: 'Sample', isPublished: true, ...overrides };
}`,
  },

  // 5. Playwright E2E Automation
  {
    category: "Playwright",
    difficulty: "FOUNDATIONAL",
    question: "Why is Playwright faster and less flaky than legacy Selenium WebDriver frameworks?",
    answerMd: `1. **Persistent WebSocket / CDP Protocol:** Eliminates HTTP request/response overhead per command.
2. **Built-in Actionability Auto-Waiting:** Automatically waits for elements to be attached, visible, stable, enabled, and unobscured before acting — eliminating arbitrary sleeps.
3. **Web-First Auto-Retrying Assertions:** \`await expect(locator).toBeVisible()\` retries seamlessly until timeout.
4. **Lightweight Isolated \`BrowserContext\`s:** Spins up fresh incognito sessions in milliseconds for true parallel isolation.
5. **All-in-One Capabilities:** Built-in \`APIRequestContext\`, network mocking (\`page.route\`), multi-tab/iFrame/Shadow DOM support, and forensic **Trace Viewer**.`,
  },
  {
    category: "Playwright",
    difficulty: "SENIOR",
    question: "How do you architect multi-role authentication (Admin vs. Learner) in Playwright without logging in before every test?",
    answerMd: `1. Create an **\`auth.setup.ts\`** setup project that signs in once as **Admin** and once as **Learner** (via API or UI) and saves session cookies + \`localStorage\` via \`page.context().storageState({ path: '.auth/admin.json' })\` and \`.auth/learner.json\`.
2. Add \`.auth/\` to \`.gitignore\` so session cookies are never committed.
3. Reference \`dependencies: ['setup']\` in \`playwright.config.ts\` and apply \`test.use({ storageState: '.auth/admin.json' })\` in Admin specs and \`.auth/learner.json\` in Learner specs.
4. For single-test multi-user flows (e.g., Admin publishes while Learner refreshes), open two isolated \`browser.newContext({ storageState })\` contexts inside the same test!`,
    followUpTip:
      "Always mention token expiry handling and keeping separate RBAC negative tests (e.g., Learner hitting /admin gets 403).",
  },
  {
    category: "Playwright",
    difficulty: "SENIOR",
    question: "How do you diagnose and permanently fix flaky tests in a large Playwright CI suite?",
    answerMd: `1. **Capture Forensics:** Enable \`trace: 'on-first-retry'\` and \`screenshot: 'only-on-failure'\` in CI; inspect the Trace Viewer timeline to separate **timing/race bugs**, **test-data collisions**, and **real intermittent app bugs**.
2. **Eliminate Anti-Patterns:** Remove all \`waitForTimeout()\`, replace boolean snapshots (\`expect(await loc.isVisible()).toBe(true)\`) with web-first assertions (\`await expect(loc).toBeVisible()\`), and wrap event triggers in \`Promise.all([page.waitForEvent(...), click()])\`.
3. **Isolate Parallel Data:** Generate unique per-worker slugs/emails and clean up strictly the IDs created by that test.
4. **Track Flakiness Rate:** Monitor CI flake rate (< 1–2%); quarantine & fix root causes instead of hiding them behind \`retries: 5\`.`,
  },
  {
    category: "Playwright",
    difficulty: "LEAD",
    question: "How do you scale a 30-minute Playwright suite down to under 5 minutes in GitHub Actions?",
    answerMd: `- **Split Tiers:** Run lean \`@smoke\` + API + A11y checks on every PR; schedule full cross-browser regression nightly.
- **Hybrid API Setup:** Seed test prerequisites via \`APIRequestContext\` instead of clicking through UI forms.
- **Reuse Auth (\`storageState\`):** Save login state once per run.
- **CI Matrix Sharding:** Fan out across 4–6 parallel GitHub Actions runners using \`--shard=1/4..4/4 --reporter=blob\`, then run a final \`merge-reports\` job (\`npx playwright merge-reports --reporter html\`) to produce one unified HTML report!`,
  },

  // 6. API Validation, Postman & Swagger
  {
    category: "API, Postman & Swagger",
    difficulty: "FOUNDATIONAL",
    question: "Explain HTTP 401 vs. 403 vs. 400 vs. 409 with real API testing examples.",
    answerMd: `- **\`400 Bad Request\`:** Client sent malformed JSON or failed input validation (e.g., invalid email format or missing required field).
- **\`401 Unauthorized\` (AuthN failure):** Missing, invalid, or expired authentication token/cookie — server doesn't know *who you are*.
- **\`403 Forbidden\` (AuthZ failure):** Server knows *who you are* (valid \`LEARNER\` JWT), but your role lacks permission to access an \`ADMIN\` route.
- **\`409 Conflict\`:** Request conflicts with current resource state (e.g., registering an already-taken email or duplicate track slug).`,
  },
  {
    category: "API, Postman & Swagger",
    difficulty: "SENIOR",
    question: "Beyond checking status 200, what makes a thorough enterprise API test suite?",
    answerMd: `1. **Strict Contract / JSON Schema Validation (Ajv / Zod):** Verify required keys, exact data types, enums, and no leaked fields (\`passwordHash\`).
2. **CRUD Chaining & Persistence:** \`POST\` → \`GET\` → \`PATCH\` → \`DELETE\` → second \`DELETE\` (\`404\`), plus DB state verification.
3. **Security & RBAC Matrix:** Unauthenticated (\`401\`), wrong role (\`403\`), mass assignment (injecting \`role: "ADMIN"\` on signup), SQLi/XSS payload probes.
4. **Boundary & Negative Cases:** Empty/huge payloads, pagination clamping, invalid UUIDs, wrong \`Content-Type\`, and rate-limit (\`429\`) checks.
5. **Latency & Headers:** Assert response time budgets, \`Content-Type\`, \`Cache-Control\`, and \`HttpOnly\` cookie flags.`,
  },
  {
    category: "API, Postman & Swagger",
    difficulty: "SENIOR",
    question: "What is the biggest testing gotcha when moving from REST APIs to GraphQL?",
    answerMd: `GraphQL exposes a single \`POST /graphql\` endpoint and frequently returns **HTTP \`200 OK\` even when authorization, validation, or resolvers fail**, placing error details inside the JSON \`errors[]\` array!
- Always assert **both** \`status === 200\` **and** \`body.errors === undefined\` on happy paths, and validate exact \`errors[0].extensions.code\` (e.g., \`FORBIDDEN\`) on negative security tests.`,
  },

  // 7. Non-Functional: Accessibility & k6
  {
    category: "Accessibility & Performance (k6)",
    difficulty: "FOUNDATIONAL",
    question: "What are the WCAG POUR principles, and why isn't automated axe-core scanning alone enough?",
    answerMd: `- **POUR:** **P**erceivable (alt text, ≥ 4.5:1 contrast), **O**perable (full keyboard access, focus traps, skip links), **U**nderstandable (clear labels & error messages), **R**obust (valid semantic HTML for assistive tech).
- **Why manual testing is still mandatory:** Automated scanners like \`@axe-core/playwright\` and WAVE catch only **~30–50%** of WCAG issues (missing labels, broken ARIA, low contrast). They *cannot* tell whether \`alt="image123.png"\` makes sense, whether Tab order feels logical, or whether screen readers (JAWS/NVDA/VoiceOver) announce modals and live errors intuitively.`,
  },
  {
    category: "Accessibility & Performance (k6)",
    difficulty: "SENIOR",
    question: "Why do performance engineers measure p95 and p99 instead of average response time, and how do k6 checks differ from thresholds?",
    answerMd: `- **Averages hide tail latency:** If 95 users get 80ms and 5 users wait 6,000ms, the average looks fine (~376ms), while 1 in 20 users suffers a 6-second stall. **\`p(95) < 500ms\`** guarantees 95% of requests stayed fast.
- **k6 \`checks\` vs. \`thresholds\`:** \`checks\` assert individual responses and report pass rates **without failing the process exit code**. \`thresholds\` (e.g., \`http_req_duration: ['p(95)<500']\`, \`http_req_failed: ['rate<0.01']\`) are **hard CI pass/fail SLO gates** that exit non-zero when breached.`,
    codeExample: `export const options = {
  thresholds: {
    http_req_duration: ['p(95)<500', 'p(99)<900'],
    http_req_failed: ['rate<0.01'],
    checks: ['rate>0.99'],
  },
};`,
  },
  {
    category: "Accessibility & Performance (k6)",
    difficulty: "SENIOR",
    question: "Distinguish between Load, Stress, Spike, and Soak testing.",
    answerMd: `- **Load Test:** Expected normal & peak traffic to validate SLAs (\`p95 < 500ms\`).
- **Stress Test:** Ramps well past peak to find breaking points (CPU, DB pool exhaustion) and verify recovery.
- **Spike Test:** Sudden sharp traffic burst (e.g., 20 → 800 VUs in 10s for a flash sale) testing autoscaling and circuit breakers.
- **Soak (Endurance) Test:** Sustained moderate/high traffic for hours to uncover memory leaks, unclosed DB connections, or gradual latency drift.`,
  },

  // 8. Database & PostgreSQL
  {
    category: "Database & PostgreSQL",
    difficulty: "FOUNDATIONAL",
    question: "Explain INNER JOIN vs. LEFT JOIN and WHERE vs. HAVING with a QA validation scenario.",
    answerMd: `- **\`INNER JOIN\`** returns only rows matching in **both** tables. **\`LEFT JOIN\`** returns all rows from the left table plus matches (or \`NULL\`) — ideal in QA for spotting **missing or orphaned records** (\`WHERE child.id IS NULL\`).
- **\`WHERE\`** filters raw rows *before* \`GROUP BY\`; **\`HAVING\`** filters aggregated groups *after* \`GROUP BY\`.`,
    codeExample: `-- Find tracks that have 0 published lessons (QA integrity check)
SELECT t.slug, COUNT(l.id) AS lesson_count
FROM tracks t
LEFT JOIN lessons l ON l.track_id = t.id AND l.is_published = true
GROUP BY t.id, t.slug
HAVING COUNT(l.id) = 0;`,
  },
  {
    category: "Database & PostgreSQL",
    difficulty: "SENIOR",
    question: "How do you safely validate PostgreSQL data inside automated Playwright tests without flakiness or SQL injection?",
    answerMd: `1. Create a **worker-scoped \`pg.Pool\` fixture** so connections are reused cleanly and closed in teardown (\`await pool.end()\`).
2. Always use **parameterized queries (\`$1, $2\`)** — never interpolate strings directly into SQL.
3. Assert against **unique per-test records** (e.g., unique email/slug created in that test) so parallel workers never collide.
4. Clean up only the specific UUIDs created by that test in \`finally\` / fixture teardown — never \`TRUNCATE\` shared staging tables!`,
  },

  // 9. CI/CD, Docker & AWS Cloud
  {
    category: "CI/CD & Docker",
    difficulty: "SENIOR",
    question: "Why do Playwright containers sometimes crash in Docker on heavy pages, and how do you optimize Dockerfile build speed?",
    answerMd: `- **Chromium Crashes in Docker:** Docker defaults shared memory \`/dev/shm\` to just **64MB**, which crashes Chromium tabs on complex pages. Fix it by passing **\`--ipc=host\`** (or \`shm_size: '1gb'\` in \`docker-compose.yml\`).
- **Fast Builds via Layer Caching:** Add \`.dockerignore\` (skip \`node_modules\`, \`.next\`, \`.git\`), and always \`COPY package*.json ./\` + \`RUN npm ci\` **before** \`COPY . .\` so editing test files reuses the cached dependency layer!`,
  },
  {
    category: "CI/CD & Docker",
    difficulty: "SENIOR",
    question: "In GitHub Actions, how do you guarantee test failure artifacts upload, keep secrets safe, and handle AWS permissions?",
    answerMd: `- **Always Upload Evidence:** Put **\`if: always()\`** on \`actions/upload-artifact\` so traces, screenshots, and HTML reports still upload when tests fail!
- **Secrets vs. Vars:** Store sensitive tokens/passwords in GitHub **Secrets** (masked in logs) and non-sensitive URLs/flags in **Variables (\`vars\`)**.
- **AWS Security:** Use **GitHub OIDC** to assume a short-lived, least-privilege **IAM Role** (scoped strictly to your S3 report bucket and staging CloudWatch logs) instead of committing static AWS Access Keys.`,
  },
  {
    category: "CI/CD & Docker",
    difficulty: "LEAD",
    question: "A staging API returns intermittent 500s on AWS during your Playwright/k6 run. How do you investigate as a Senior SDET?",
    answerMd: `1. Capture the failing HTTP status, endpoint, timestamp, and **\`x-amzn-requestid\` / \`x-request-id\`** header from Playwright trace or k6 logs.
2. Query **AWS CloudWatch Logs Insights** for that request ID and time window to inspect the exact Lambda/ECS stack trace, RDS connection pool errors, or IAM \`AccessDeniedException\`.
3. Check CloudWatch metrics (CPU, memory, RDS connections, API Gateway \`5XXError\` & \`IntegrationLatency\`).
4. Attach the exact root-cause log snippet + request ID to the bug report and verify a fix with a targeted k6/Playwright regression test.`,
  },

  // 10. AI-Driven QE (LLMs, RAG, MCP, Agents & n8n)
  {
    category: "AI-Driven QE (LLMs, RAG, MCP & n8n)",
    difficulty: "SENIOR",
    question: "Why do naive LLM prompts produce brittle Playwright tests, and how do RAG + Playwright MCP solve it?",
    answerMd: `Plain LLM prompts **hallucinate** fake \`data-testid\` attributes, wrong API fields, and non-existent helper functions because the model has never seen your live app or framework conventions.
- **RAG (using PostgreSQL \`pgvector\`):** Retrieves your real Page Objects, custom fixtures, and OpenAPI contract and injects them into the prompt.
- **Playwright MCP (\`@playwright/mcp\`):** Connects the AI agent directly to the running application's **live accessibility tree**, letting it observe real ARIA roles, labels, and network calls before authoring grounded, accurate TypeScript specs!`,
  },
  {
    category: "AI-Driven QE (LLMs, RAG, MCP & n8n)",
    difficulty: "LEAD",
    question: "How would you design a safe, production-grade AI CI Failure Triage Agent using n8n, Guardrails, and AI Evals?",
    answerMd: `1. **Orchestration (n8n):** GitHub Actions failure webhook triggers n8n with the failed spec name, error log, recent commit diff, and trace link.
2. **Deterministic Classification:** Call the LLM with **\`temperature: 0\`** and a strict **Zod / JSON Schema Structured Output** (\`rootCause\`, \`confidence\`, \`summary\`, \`suggestedFix\`).
3. **Guardrails & HITL:** Never let an AI Healer auto-merge code, delete assertions, or insert \`test.skip\` / \`waitForTimeout\`. Open a **Draft PR** or **Draft Jira Bug** + Slack summary for Senior SDET approval.
4. **AI Evals:** Maintain a **Golden Dataset** of 30 historical CI failures with human-labeled root causes, and score accuracy (≥ 85%), schema validity, latency, and cost on every prompt/model change!`,
    followUpTip:
      "Talking clearly about Guardrails, HITL, and Golden-Dataset AI Evals immediately signals Lead/Staff-level AI-Driven QE maturity in 2026+ interviews.",
  },
];

export const seedInterviewQuestionsList: SeedInterviewQuestion[] = [
  ...coreInterviewQuestions,
  ...interviewQuestionsPart1,
  ...interviewQuestionsPart2,
  ...interviewQuestionsMobile,
  ...interviewQuestionsPart3,
  ...interviewQuestionsPhase2AndGit,
  ...interviewQuestionsMnc,
];
