export interface VocabEntry {
  term: string;
  domain: string;
  meaning: string;
  analogy?: string;
  /** Case-insensitive phrases/patterns that trigger this entry inside a lesson */
  patterns: string[];
}

/**
 * Fresher-friendly technical vocabulary spanning Track 01 (QA Foundations)
 * through Track 09 (AI-Driven QE). Automatically matched to each lesson so
 * beginners never hit unexplained industry jargon like "Canary Release" or "DLQ".
 */
export const QE_GLOSSARY: VocabEntry[] = [
  // --- QA Foundations, ISTQB & Release Engineering ---
  {
    term: "Canary Release",
    domain: "Release & Cloud",
    meaning:
      "Rolling out a new software version to a tiny slice of real users (e.g., 5%) first to watch error rates and latency before releasing to 100%.",
    analogy:
      "Named after coal-mine canaries — if the 5% group sees errors, you roll back before 95% of users are affected.",
    patterns: ["canary release", "canary rollout", "canary deployment", "canary monitoring"],
  },
  {
    term: "Feature Flag (Feature Toggle)",
    domain: "Release & QA",
    meaning:
      "A remote on/off switch in code that lets teams deploy new code safely to production while keeping the feature hidden until QA enables it.",
    analogy: "Like installing a new light fixture with the wall switch turned off until inspection passes.",
    patterns: ["feature flag", "feature flags", "feature toggle"],
  },
  {
    term: "Hotfix",
    domain: "Release & QA",
    meaning:
      "An urgent, minimal code patch deployed directly to production outside the normal sprint cycle to stop a critical P1 incident.",
    patterns: ["hotfix", "hotfixes"],
  },
  {
    term: "Shift-Left Testing",
    domain: "QA Strategy",
    meaning:
      "Involving QA at the very start of the lifecycle (refinement, design, OpenAPI review, PR checks) to prevent bugs instead of finding them right before release.",
    patterns: ["shift-left", "shift left"],
  },
  {
    term: "Shift-Right Testing",
    domain: "QA Strategy",
    meaning:
      "Validating software quality after deployment in production using synthetic monitors, CloudWatch alarms, real-user telemetry, and canary checks.",
    patterns: ["shift-right", "shift right"],
  },
  {
    term: "Smoke Testing",
    domain: "QA Foundations",
    meaning:
      "A quick, wide-and-shallow health check right after a build deploys to verify core features (login, homepage, key APIs) aren't broken before deeper testing.",
    patterns: ["smoke test", "smoke testing", "@smoke"],
  },
  {
    term: "Sanity Testing",
    domain: "QA Foundations",
    meaning:
      "A narrow, focused check verifying that one specific bug fix or small change works cleanly without running the entire regression suite.",
    patterns: ["sanity test", "sanity testing"],
  },
  {
    term: "Regression Testing",
    domain: "QA Foundations",
    meaning:
      "Re-running existing tests across untouched features to prove new code changes didn't accidentally break something that already worked.",
    patterns: ["regression test", "regression testing", "regression suite"],
  },
  {
    term: "HAR File (HTTP Archive)",
    domain: "Browser Debugging",
    meaning:
      "A JSON recording exported from Chrome DevTools Network tab capturing every HTTP request, header, timing, and response payload for bug reports.",
    patterns: ["har file", "har files"],
  },
  {
    term: "Boundary Value Analysis (BVA)",
    domain: "ISTQB Design",
    meaning:
      "Testing inputs right at the edges of allowed ranges (e.g., 0, 1, 100, 101 for a 1–100 field) because developers most often make off-by-one (< vs <=) bugs there.",
    patterns: ["boundary value", "bva"],
  },
  {
    term: "Equivalence Partitioning (EP)",
    domain: "ISTQB Design",
    meaning:
      "Grouping inputs into valid and invalid buckets where every value inside a bucket should behave identically, so you test one representative instead of thousands.",
    patterns: ["equivalence partitioning"],
  },
  {
    term: "BDD / Gherkin",
    domain: "QA Collaboration",
    meaning:
      "Behavior-Driven Development — writing plain-English testable scenarios in Given / When / Then format so Product, Dev, and QA share one understanding.",
    patterns: ["gherkin", "bdd"],
  },
  {
    term: "Static Testing",
    domain: "ISTQB CTFL",
    meaning:
      "Finding defects in stories, API specs, or code WITHOUT running the program — through formal reviews, walkthroughs, linters, or TypeScript typechecking.",
    patterns: ["static testing", "static analysis"],
  },
  {
    term: "gTAA (Generic Test Automation Architecture)",
    domain: "ISTQB Automation",
    meaning:
      "ISTQB's 4-layer blueprint for organizing any test framework cleanly: Test Generation, Test Definition (POM/specs), Test Execution (runner), and Test Adaptation (drivers).",
    patterns: ["gtaa", "generic test automation architecture"],
  },
  {
    term: "False Positive vs. False Negative",
    domain: "Test Automation",
    meaning:
      "False Positive = a test fails even though the app is healthy (flaky test). False Negative = a test passes even though a real bug exists (dangerous!).",
    patterns: ["false positive", "false negative"],
  },
  {
    term: "SUT / AUT (System / Application Under Test)",
    domain: "QA Foundations",
    meaning:
      "The actual software product or website that your manual or automated tests are verifying.",
    patterns: ["sut", "aut", "application under test", "system under test"],
  },
  {
    term: "Observability & Controllability",
    domain: "Testability",
    meaning:
      "Controllability = how easily tests can set up state (API seeding, fake clock). Observability = how easily tests can inspect results (logs, ARIA roles, DB queries).",
    patterns: ["observability", "controllability"],
  },
  {
    term: "OWASP Top 10",
    domain: "Security QA",
    meaning:
      "The globally recognized catalog of the 10 most critical web & API security risks (such as broken access control, injection, and exposed secrets).",
    patterns: ["owasp"],
  },

  // --- Agile, Scrum, Kanban, Jira & SAFe ---
  {
    term: "WIP Limit (Work-In-Progress Limit)",
    domain: "Kanban & Agile",
    meaning:
      "A cap on how many tickets can sit in one Kanban column (e.g., max 2 in 'In QA') so the team finishes current work instead of creating bottlenecks.",
    patterns: ["wip limit", "wip limits", "work-in-progress"],
  },
  {
    term: "Story Points & Velocity",
    domain: "Scrum & Jira",
    meaning:
      "Story Points estimate relative size/complexity (Fibonacci: 1, 2, 3, 5, 8) instead of fixed hours. Velocity is the average completed points per sprint.",
    patterns: ["story points", "velocity"],
  },
  {
    term: "Definition of Ready (DoR) & Definition of Done (DoD)",
    domain: "Agile & Scrum",
    meaning:
      "DoR = entry checklist before a story enters a sprint (clear AC, designs, contracts). DoD = exit checklist before a story counts as finished (tested, CI green, demoed).",
    patterns: ["definition of ready", "definition of done", "dor", "dod"],
  },
  {
    term: "SAFe PI Planning & ART",
    domain: "Scaled Agile (SAFe)",
    meaning:
      "An Agile Release Train (ART) is a group of 5–12 Scrum teams aligned on one shared 8–12 week Program Increment (PI) planned together during 2-day PI Planning.",
    patterns: ["pi planning", "agile release train", "program increment"],
  },
  {
    term: "ROAM Risks",
    domain: "Scaled Agile (SAFe)",
    meaning:
      "SAFe's framework for handling program risks during PI Planning: Resolved, Owned, Accepted, or Mitigated.",
    patterns: ["roam"],
  },
  {
    term: "Three Amigos",
    domain: "Agile Shift-Left",
    meaning:
      "A short refinement huddle with Product Owner (What), Developer (How), and QA (What could break) to clarify edge cases before coding starts.",
    patterns: ["three amigos"],
  },

  // --- JavaScript & TypeScript ---
  {
    term: "Hoisting & Temporal Dead Zone (TDZ)",
    domain: "JavaScript",
    meaning:
      "JavaScript registers variable names in memory before executing code. Accessing `let`/`const` before their declaration line hits the TDZ and throws a ReferenceError.",
    patterns: ["hoisting", "temporal dead zone", "tdz"],
  },
  {
    term: "Closure",
    domain: "JavaScript",
    meaning:
      "An inner function that remembers and accesses variables from its outer function even after the outer function has finished running.",
    patterns: ["closure", "closures"],
  },
  {
    term: "Event Loop (Microtasks vs. Macrotasks)",
    domain: "JavaScript Runtime",
    meaning:
      "How single-threaded JS handles async work: synchronous stack runs first, then ALL Microtasks (Promise/await) drain before the next Macrotask (setTimeout).",
    patterns: ["event loop", "microtask", "macrotask"],
  },
  {
    term: "Shallow Copy vs. Deep Copy",
    domain: "JavaScript",
    meaning:
      "Shallow copy ({ ...obj }) duplicates only top-level keys (nested objects still share memory!). Deep copy (structuredClone) clones every nested level independently.",
    patterns: ["shallow copy", "deep copy", "structuredclone"],
  },
  {
    term: "Type Narrowing & Type Guards",
    domain: "TypeScript",
    meaning:
      "Proving to TypeScript at runtime (via typeof, instanceof, 'in', or Zod) that a broad type like `unknown` or `string | number` is one specific type inside an `if` branch.",
    patterns: ["narrowing", "type guard", "type guards"],
  },
  {
    term: "Discriminated Union",
    domain: "TypeScript",
    meaning:
      "A union of object types that all share one literal tag property (e.g., `status: 'ok' | 'error'`) so TypeScript automatically knows which fields exist in each `switch` case.",
    patterns: ["discriminated union", "discriminated unions"],
  },
  {
    term: "Generics (<T>)",
    domain: "TypeScript",
    meaning:
      "Type placeholders (like function parameters, but for types) letting one reusable helper work cleanly with any data type while keeping full autocomplete.",
    patterns: ["generics", "<t>"],
  },
  {
    term: "OOP Pillars (Encapsulation, Abstraction, Inheritance, Polymorphism)",
    domain: "TypeScript OOP",
    meaning:
      "Encapsulation hides internals (`private`), Abstraction exposes contracts (`abstract`/`interface`), Inheritance reuses parent code (`extends`), Polymorphism lets child classes share one interface.",
    patterns: ["encapsulation", "polymorphism", "abstract class"],
  },
  {
    term: "Zod (Runtime Schema Validation)",
    domain: "TypeScript & API",
    meaning:
      "A TypeScript library that validates real JSON data at runtime (because TypeScript types disappear after compilation!), catching broken API payloads immediately.",
    patterns: ["zod"],
  },

  // --- Playwright Automation ---
  {
    term: "CDP (Chrome DevTools Protocol) & WebSocket",
    domain: "Playwright",
    meaning:
      "A persistent two-way communication pipe directly into Chromium that lets Playwright send clicks, inspect network calls, and capture traces without slow HTTP polling.",
    patterns: ["cdp", "websocket", "devtools protocol"],
  },
  {
    term: "BrowserContext",
    domain: "Playwright",
    meaning:
      "An isolated incognito-like session inside a browser with its own cookies and localStorage — created in milliseconds so parallel tests never pollute each other.",
    patterns: ["browsercontext"],
  },
  {
    term: "Strict Mode (Playwright)",
    domain: "Playwright",
    meaning:
      "Playwright's safety rule that fails immediately if a locator matches 2+ elements instead of silently clicking the first match.",
    patterns: ["strict mode"],
  },
  {
    term: "Shadow DOM",
    domain: "Browser & Playwright",
    meaning:
      "An encapsulated mini-DOM tree attached to a Web Component so its CSS and markup stay isolated from the main page. Playwright pierces open Shadow DOM automatically.",
    patterns: ["shadow dom", "shadow root"],
  },
  {
    term: "iFrame (Inline Frame)",
    domain: "Browser & Playwright",
    meaning:
      "An entire separate HTML document embedded inside another web page (commonly used for payment fields or widgets). Targeted in Playwright via `page.frameLocator()`.",
    patterns: ["iframe", "iframes", "framelocator"],
  },
  {
    term: "Page Object Model (POM)",
    domain: "Test Architecture",
    meaning:
      "A design pattern wrapping each web page's locators and user actions inside a dedicated class so UI changes are updated in one place instead of 50 test files.",
    patterns: ["page object model", "pom"],
  },
  {
    term: "Playwright Fixtures",
    domain: "Playwright",
    meaning:
      "Reusable setup + guaranteed teardown helpers injected lazily into tests (`async ({ page, dbPool }) => ...`), replacing messy `beforeEach`/`afterEach` hooks.",
    patterns: ["custom fixture", "custom fixtures", "worker-scoped", "test-scoped"],
  },
  {
    term: "storageState",
    domain: "Playwright Auth",
    meaning:
      "A JSON snapshot of a browser's authenticated cookies and localStorage saved once during setup and reused across tests so you don't log in 50 times.",
    patterns: ["storagestate"],
  },
  {
    term: "SSR Hydration",
    domain: "Modern Web & QA",
    meaning:
      "When a server-rendered HTML page (like Next.js) finishes loading JavaScript in the browser and attaches click/submit event handlers so buttons become interactive.",
    patterns: ["hydration", "pre-hydration"],
  },
  {
    term: "Test Sharding & Blob Reports",
    domain: "Playwright CI",
    meaning:
      "Splitting one large test suite across multiple CI machines simultaneously (`--shard=1/4`), saving each machine's partial `.zip` blob, and merging them into 1 HTML report.",
    patterns: ["sharding", "--shard", "blob report", "merge-reports"],
  },

  // --- Cypress Automation ---
  {
    term: "Command Queue (Cypress)",
    domain: "Cypress",
    meaning:
      "Cypress commands don't return values immediately like `async/await`; instead they add steps to a serial queue that runs one-by-one, read via `.then()` or `.as()` aliases.",
    patterns: ["command queue", "chainable", "serial queue"],
  },
  {
    term: "Time-Travel Debugging",
    domain: "Cypress",
    meaning:
      "Cypress captures a live DOM snapshot before and after every command inside the browser runner, letting you hover any step to see exactly what the page looked like.",
    patterns: ["time-travel", "time travel"],
  },
  {
    term: "cy.intercept()",
    domain: "Cypress Network",
    meaning:
      "Cypress's built-in HTTP proxy command to spy on real backend API calls (`cy.wait('@alias')`) or stub custom responses (like `500` errors) without hitting external servers.",
    patterns: ["cy.intercept"],
  },
  {
    term: "cy.session()",
    domain: "Cypress Auth",
    meaning:
      "Caches authenticated browser cookies and `localStorage` once and restores them in milliseconds across tests — Cypress's equivalent of Playwright's `storageState`.",
    patterns: ["cy.session"],
  },
  {
    term: "cy.origin()",
    domain: "Cypress Cross-Domain",
    meaning:
      "Allows a Cypress test to safely interact with a second domain (like Okta, Auth0, or Stripe SSO) inside the same test by explicitly passing serializable `{ args }`.",
    patterns: ["cy.origin"],
  },
  {
    term: "cy.task()",
    domain: "Cypress & Node.js",
    meaning:
      "Bridges from a browser-side Cypress test into Node.js (`setupNodeEvents` in `cypress.config.ts`) so tests can run PostgreSQL queries, read files, or seed data.",
    patterns: ["cy.task", "setupnodeevents"],
  },
  {
    term: "Component Testing (cy.mount)",
    domain: "Cypress",
    meaning:
      "Mounts an isolated UI component (like a React button or modal) directly inside a real browser without starting your full backend or database.",
    patterns: ["cy.mount", "component testing"],
  },

  // --- Mobile Testing & Mobilewright ---
  {
    term: "Native vs. Hybrid / WebView App",
    domain: "Mobile QA",
    meaning:
      "A Native app renders real iOS/Android OS UI controls (SwiftUI, Jetpack Compose, React Native). A Hybrid app wraps an embedded mini-browser (WebView) inside a native shell.",
    patterns: ["webview", "hybrid app", "native mobile", "native view"],
  },
  {
    term: "IPA, APK & AAB",
    domain: "Mobile Packaging",
    meaning:
      "Installable mobile app package formats: `.ipa` for iOS App Store, `.apk` for direct Android install/testing, and `.aab` (Android App Bundle) for Google Play Store uploads.",
    patterns: [".ipa", ".apk", ".aab", "bundle id"],
  },
  {
    term: "iOS Simulator vs. Android Emulator",
    domain: "Mobile Devices",
    meaning:
      "An iOS Simulator runs iOS software APIs on macOS without imitating iPhone hardware; an Android Emulator (AVD) virtualizes both Android hardware and OS.",
    patterns: ["ios simulator", "android emulator", "avd", "simctl"],
  },
  {
    term: "ADB (Android Debug Bridge)",
    domain: "Android QA",
    meaning:
      "The official command-line tool for talking to Android phones and emulators — used to install APKs, reset app data (`pm clear`), stream crash logs (`logcat`), and drive Mobilewright.",
    patterns: ["adb", "logcat"],
  },
  {
    term: "Device Fragmentation",
    domain: "Mobile QA",
    meaning:
      "The huge variety of phone screen sizes, OS versions, RAM limits, and manufacturer skins (Samsung, Pixel, Xiaomi, iPhone) that mobile apps must work across.",
    patterns: ["device fragmentation", "fragmentation"],
  },
  {
    term: "Deep Link & Universal Link",
    domain: "Mobile QA",
    meaning:
      "A URL or custom URI (`myapp://...`) that opens a specific screen directly inside a mobile app — tested for both warm start (app running) and cold start (app closed).",
    patterns: ["deep link", "deep links", "universal link"],
  },
  {
    term: "Native Accessibility Tree",
    domain: "Mobilewright",
    meaning:
      "The structured hierarchy of roles, labels, and test IDs exposed by iOS and Android OS for screen readers — used by Mobilewright to find elements reliably without brittle XPaths.",
    patterns: ["native accessibility tree", "accessibility tree", "accessibilityidentifier"],
  },
  {
    term: "Mobilewright & Mobile MCP",
    domain: "Mobile Automation",
    meaning:
      "An open-source TypeScript mobile framework bringing Playwright's `getByRole`/auto-waiting DX to native iOS & Android without Appium — plus Mobile MCP for AI agents.",
    patterns: ["mobilewright", "mobile mcp"],
  },

  // --- API, Postman, GraphQL & Security ---
  {
    term: "Idempotency",
    domain: "REST & Webhooks",
    meaning:
      "A guarantee that sending the exact same request 1 time or 5 times leaves the server in the exact same final state (preventing duplicate orders or double charges on retry).",
    patterns: ["idempotency", "idempotent"],
  },
  {
    term: "AuthN vs. AuthZ (RBAC)",
    domain: "API Security",
    meaning:
      "AuthN (Authentication) proves WHO you are (`401` if missing/invalid). AuthZ (Authorization / Role-Based Access Control) checks WHAT you are allowed to do (`403` if forbidden).",
    patterns: ["authn", "authz", "rbac", "403 forbidden"],
  },
  {
    term: "JWT (JSON Web Token)",
    domain: "API Security",
    meaning:
      "A compact signed token (`Header.Payload.Signature`) proving user identity & role. Anyone can Base64-decode the payload, so never store secrets inside it — its signature prevents tampering.",
    patterns: ["jwt", "json web token"],
  },
  {
    term: "HttpOnly Cookie",
    domain: "Web Security",
    meaning:
      "A browser session cookie that JavaScript (`document.cookie`) cannot read, protecting logged-in sessions from Cross-Site Scripting (XSS) theft.",
    patterns: ["httponly"],
  },
  {
    term: "OAuth 2.0 & PKCE",
    domain: "API Security",
    meaning:
      "The modern SSO login standard (e.g., Sign in with Google/Okta). PKCE adds a cryptographic verifier proof so stolen login codes cannot be redeemed by attackers.",
    patterns: ["oauth 2.0", "pkce"],
  },
  {
    term: "CORS & Preflight (OPTIONS)",
    domain: "Browser Security",
    meaning:
      "Browser-only security rule controlling whether Website A can call API B on a different domain. Browsers send an automatic `OPTIONS` preflight check first (Postman skips CORS!).",
    patterns: ["cors", "preflight"],
  },
  {
    term: "ETag & Conditional Caching",
    domain: "HTTP Performance",
    meaning:
      "A version fingerprint header (`ETag`) letting browsers ask 'Did this data change?' — if unchanged, the server replies `304 Not Modified` with 0 body bytes.",
    patterns: ["etag", "304 not modified"],
  },
  {
    term: "BOLA / IDOR",
    domain: "OWASP API Security",
    meaning:
      "Broken Object Level Authorization (Insecure Direct Object Reference) — when User A changes an ID in a URL (`/orders/102`) and illegally accesses User B's private data.",
    patterns: ["bola", "idor"],
  },
  {
    term: "Mass Assignment",
    domain: "OWASP API Security",
    meaning:
      "A vulnerability where sending extra unexpected fields (like `\"role\": \"ADMIN\"` during signup) tricks an API into granting elevated privileges.",
    patterns: ["mass assignment"],
  },
  {
    term: "GraphQL (Query & Mutation)",
    domain: "API Testing",
    meaning:
      "An API query language over a single `POST /graphql` endpoint where clients ask for exact fields. Watch out: GraphQL often returns HTTP 200 even when `body.errors[]` failed!",
    patterns: ["graphql"],
  },
  {
    term: "Webhook & HMAC Signature",
    domain: "Event APIs",
    meaning:
      "An automated HTTP callback sent by one app to another when an event occurs (like a CI failure). An HMAC signature header proves the webhook really came from the trusted sender.",
    patterns: ["webhook", "hmac"],
  },
  {
    term: "Newman / Postman CLI",
    domain: "API CI/CD",
    meaning:
      "Command-line runners that execute exported Postman Collections headlessly inside GitHub Actions pipelines and generate HTML/JUnit quality reports.",
    patterns: ["newman", "postman cli"],
  },
  {
    term: "Consumer-Driven Contract Testing (Pact)",
    domain: "Microservices QA",
    meaning:
      "Testing microservices independently by having the frontend/consumer declare exact expected API shapes in a shared contract that the backend verifies in seconds without full staging.",
    patterns: ["contract testing", "pact"],
  },

  // --- Accessibility (WCAG) & Performance (k6) ---
  {
    term: "WCAG 2.1 / 2.2 AA & POUR",
    domain: "Accessibility",
    meaning:
      "Global accessibility standard built on 4 pillars — Perceivable, Operable, Understandable, Robust — requiring >= 4.5:1 text contrast, full keyboard navigation, and screen-reader support.",
    patterns: ["wcag", "pour"],
  },
  {
    term: "ARIA (Accessible Rich Internet Applications)",
    domain: "Accessibility",
    meaning:
      "HTML attributes (`aria-label`, `aria-expanded`, `role=\"alert\"`) that tell screen readers what custom UI widgets do when native semantic HTML alone isn't enough.",
    patterns: ["aria"],
  },
  {
    term: "Focus Trap",
    domain: "Accessibility",
    meaning:
      "Keeping keyboard `Tab` focus neatly inside an open modal dialog until the user presses `Escape` or Close, then returning focus to the button that opened it.",
    patterns: ["focus trap"],
  },
  {
    term: "Latency Percentiles (p95 / p99)",
    domain: "Performance (k6)",
    meaning:
      "p95 = 95% of all users got a response faster than this number. Far more honest than averages, which hide slow 6-second stalls affecting 1 in 20 customers.",
    patterns: ["p95", "p(95)", "p99", "percentiles"],
  },
  {
    term: "SLO (Service Level Objective)",
    domain: "Performance (k6)",
    meaning:
      "A concrete engineering reliability target (e.g., `p95 < 500ms` and `< 1%` errors) enforced automatically via k6 `thresholds` in CI.",
    patterns: ["slo", "sla"],
  },
  {
    term: "Virtual User (VU) & Think Time",
    domain: "Performance (k6)",
    meaning:
      "A VU is one simulated concurrent user running your k6 loop. Think time (`sleep(1)`) models realistic pauses a human takes between clicks.",
    patterns: ["virtual user", "vus", "think time"],
  },
  {
    term: "Coordinated Omission (Open vs. Closed Load Models)",
    domain: "Performance (k6)",
    meaning:
      "In a Closed model, slow responses naturally slow down VUs so they send fewer requests — hiding crashes! Open arrival-rate executors keep sending fixed RPS to expose true limits.",
    patterns: ["coordinated omission", "constant-arrival-rate", "open model"],
  },
  {
    term: "Core Web Vitals (LCP, CLS, INP)",
    domain: "Frontend Performance",
    meaning:
      "Google's 3 real-user UX metrics: LCP (main content load speed < 2.5s), CLS (visual layout jumpiness < 0.1), and INP (click responsiveness < 200ms).",
    patterns: ["core web vitals", "lcp", "cls", "inp"],
  },

  // --- PostgreSQL & SQL ---
  {
    term: "ACID Transactions",
    domain: "PostgreSQL",
    meaning:
      "Database reliability guarantees: Atomicity (all-or-nothing), Consistency (rules obeyed), Isolation (parallel writes don't corrupt each other), Durability (saved writes survive crashes).",
    patterns: ["acid"],
  },
  {
    term: "DDL vs. DML vs. DQL",
    domain: "SQL Basics",
    meaning:
      "DDL changes table structure (CREATE/ALTER/DROP/TRUNCATE), DML modifies row data (INSERT/UPDATE/DELETE), and DQL reads data (SELECT).",
    patterns: ["ddl", "dml", "dql"],
  },
  {
    term: "CTE (Common Table Expression / WITH)",
    domain: "SQL Intermediate",
    meaning:
      "A temporary named query block (`WITH active_users AS (...)`) that breaks complex SQL into clean, step-by-step readable pieces.",
    patterns: ["cte", "common table expression"],
  },
  {
    term: "Anti-Join",
    domain: "SQL QA Pattern",
    meaning:
      "A query (`LEFT JOIN ... WHERE right.id IS NULL` or `NOT EXISTS`) that finds rows in Table A with NO matching record in Table B — the #1 way QA catches orphaned rows!",
    patterns: ["anti-join", "orphaned"],
  },
  {
    term: "Window Function (OVER / PARTITION BY)",
    domain: "PostgreSQL Advanced",
    meaning:
      "Calculates rankings (`ROW_NUMBER`, `DENSE_RANK`) or running totals across related rows WITHOUT collapsing rows the way `GROUP BY` does.",
    patterns: ["window function", "window functions", "partition by"],
  },
  {
    term: "EXPLAIN ANALYZE",
    domain: "PostgreSQL Performance",
    meaning:
      "A diagnostic SQL command that runs a query and prints PostgreSQL's exact execution plan — showing whether it used a fast Index Scan or a slow full-table Seq Scan.",
    patterns: ["explain analyze", "explain (analyze"],
  },
  {
    term: "MVCC & Isolation Levels",
    domain: "PostgreSQL Internals",
    meaning:
      "Multi-Version Concurrency Control lets readers and writers work without blocking each other; Isolation Levels (Read Committed, Repeatable Read, Serializable) control what concurrent queries see.",
    patterns: ["mvcc", "isolation level", "serializable"],
  },
  {
    term: "JSONB & GIN Index",
    domain: "PostgreSQL",
    meaning:
      "JSONB stores structured JSON in fast binary format inside PostgreSQL; a GIN (Generalized Inverted) index makes searching inside nested JSON keys instantaneous.",
    patterns: ["jsonb", "gin index"],
  },
  {
    term: "Parameterized Query ($1, $2)",
    domain: "SQL Security",
    meaning:
      "Passing values separately from SQL syntax using placeholders (`$1`) so user input (even quotes or attack strings) can NEVER alter SQL structure (stops SQL Injection!).",
    patterns: ["parameterized", "sql injection"],
  },
  {
    term: "UPSERT (ON CONFLICT DO UPDATE)",
    domain: "PostgreSQL",
    meaning:
      "Insert a row if it doesn't exist yet, or cleanly update it if the unique key already exists — making database seed scripts safe to run repeatedly.",
    patterns: ["upsert", "on conflict"],
  },

  // --- Docker, CI/CD & AWS Cloud ---
  {
    term: "Docker Image vs. Container",
    domain: "Docker",
    meaning:
      "An Image is a read-only blueprint packaged with OS + runtime + code (like a class). A Container is a live running instance created from that image (like an object).",
    patterns: ["docker image", "docker container", "dockerfile"],
  },
  {
    term: "Layer Caching",
    domain: "Docker",
    meaning:
      "Docker saves each Dockerfile step as a cached layer. Copying `package.json` + running `npm ci` BEFORE `COPY . .` reuses dependencies in seconds whenever test files change.",
    patterns: ["layer caching"],
  },
  {
    term: "Service DNS (Docker Compose)",
    domain: "Docker Networking",
    meaning:
      "Inside Docker Compose, containers talk to each other using service names (`postgres:5432`, `n8n:5678`) rather than `localhost`.",
    patterns: ["service dns"],
  },
  {
    term: "Quality Gate",
    domain: "CI/CD",
    meaning:
      "An automated checkpoint in GitHub Actions (typecheck, API tests, Playwright smoke, WCAG scan, k6 SLO) that blocks merging broken code into `main`.",
    patterns: ["quality gate", "branch protection"],
  },
  {
    term: "OIDC (OpenID Connect) for Cloud CI",
    domain: "AWS & GitHub Security",
    meaning:
      "Lets GitHub Actions prove its identity cryptographically to AWS and receive temporary short-lived IAM permissions — eliminating risky permanent AWS Access Keys!",
    patterns: ["oidc"],
  },
  {
    term: "IAM Least Privilege",
    domain: "AWS Security",
    meaning:
      "Granting a user or CI pipeline ONLY the exact minimum permissions required (e.g., upload to 1 specific S3 report bucket) and denying everything else.",
    patterns: ["least privilege", "least-privilege", "iam role"],
  },
  {
    term: "VPC, Public & Private Subnets",
    domain: "AWS Networking",
    meaning:
      "Your isolated private cloud network on AWS. Public Subnets hold internet-facing Load Balancers; Private Subnets hide databases (RDS) safely off the public internet.",
    patterns: ["vpc", "private subnet", "public subnet"],
  },
  {
    term: "CDN (CloudFront) & Cache Invalidation",
    domain: "AWS Edge",
    meaning:
      "A Content Delivery Network caches copies of your site at edge servers worldwide for speed. Cache invalidation clears old copies right after a new deploy.",
    patterns: ["cloudfront", "cdn"],
  },
  {
    term: "SQS & Dead-Letter Queue (DLQ)",
    domain: "AWS Async",
    meaning:
      "SQS queues background jobs between services so traffic spikes don't crash servers. A DLQ catches 'poison' jobs that failed repeatedly so they can be debugged without infinite loops.",
    patterns: ["sqs", "dead-letter queue", "dlq"],
  },
  {
    term: "AWS SSM Port Forwarding",
    domain: "AWS Security",
    meaning:
      "Creates an encrypted, IAM-audited tunnel from your laptop to a private RDS database without opening public database ports or SSH port 22.",
    patterns: ["ssm"],
  },
  {
    term: "AWS X-Ray & CloudWatch Logs Insights",
    domain: "AWS Observability",
    meaning:
      "CloudWatch searches structured server logs by Request ID; X-Ray visualizes a request's exact latency hop-by-hop across API Gateway, Lambda/ECS, SQS, and RDS.",
    patterns: ["x-ray", "cloudwatch"],
  },

  // --- AI-Driven Quality Engineering ---
  {
    term: "Tokens & Context Window",
    domain: "AI-Driven QE",
    meaning:
      "LLMs read text in chunks called tokens (~3–4 characters). Context Window is the model's working memory limit — smaller, cleaner inputs (like an Accessibility Tree) cost less and hallucinate less.",
    patterns: ["tokens", "context window"],
  },
  {
    term: "Temperature (0 vs. 1)",
    domain: "AI-Driven QE",
    meaning:
      "Controls LLM randomness. Set `temperature: 0` in QE pipelines so test generation and CI failure triage stay consistent and repeatable instead of creative.",
    patterns: ["temperature"],
  },
  {
    term: "Embeddings & PostgreSQL pgvector",
    domain: "AI-Driven QE",
    meaning:
      "An embedding converts text into a list of numbers representing its meaning. `pgvector` lets PostgreSQL store those vectors and find the most semantically similar lessons/specs using Cosine Distance (`<=>`).",
    patterns: ["pgvector", "embedding", "cosine"],
  },
  {
    term: "RAG (Retrieval-Augmented Generation)",
    domain: "AI-Driven QE",
    meaning:
      "Searching your real docs, Page Objects, and OpenAPI specs first and pasting the top matches into the LLM prompt so the AI stays grounded in facts instead of guessing.",
    patterns: ["rag", "retrieval-augmented"],
  },
  {
    term: "Hallucination (AI)",
    domain: "AI-Driven QE",
    meaning:
      "When an LLM confidently invents things that do not exist — such as fake `data-testid` selectors, imaginary helper functions, or nonexistent API endpoints.",
    patterns: ["hallucinat"],
  },
  {
    term: "MCP (Model Context Protocol)",
    domain: "AI-Driven QE",
    meaning:
      "An open standard (like USB-C for AI) letting an AI agent connect cleanly to real tools like Playwright (`@playwright/mcp`), PostgreSQL, or GitHub to inspect live state.",
    patterns: ["mcp", "model context protocol"],
  },
  {
    term: "n8n Workflow Orchestration",
    domain: "AI-Driven QE",
    meaning:
      "A visual, self-hostable automation engine connecting Jira, GitHub Actions, LLMs, Slack, and webhooks into repeatable quality pipelines without writing glue servers from scratch.",
    patterns: ["n8n"],
  },
  {
    term: "Human-in-the-Loop (HITL) & Guardrails",
    domain: "AI Safety",
    meaning:
      "Safety rules preventing AI agents from auto-merging code or deleting failing assertions — agents open Draft PRs & Draft Jira tickets for human QA sign-off.",
    patterns: ["hitl", "human-in-the-loop", "guardrail"],
  },
  {
    term: "AI Evals & Golden Dataset",
    domain: "AI Quality",
    meaning:
      "Testing your AI agents like real software by scoring accuracy, schema validity, compile rate, latency, and cost against 20–50 human-verified example cases before shipping prompt changes.",
    patterns: ["ai eval", "golden dataset"],
  },
  {
    term: "LangChain & LangGraph",
    domain: "AI Agent Frameworks",
    meaning:
      "LangChain provides modular LLM/RAG wrappers; LangGraph adds stateful cyclic graphs (e.g., Plan → Generate → Execute → Heal with max retries & human checkpoints).",
    patterns: ["langchain", "langgraph", "langsmith"],
  },
  {
    term: "Planner / Generator / Executor / Healer Loop",
    domain: "Multi-Agent QE",
    meaning:
      "A 4-stage AI testing workflow: Planner explores the app, Generator writes code, deterministic Executor runs tsc & tests, and Healer patches broken locators up to a strict retry cap.",
    patterns: ["executor", "healer", "planner"],
  },
  {
    term: "LLM-as-a-Judge & RAG Faithfulness",
    domain: "Testing AI Apps",
    meaning:
      "Using a strict rubric-guided Judge LLM (via Promptfoo/DeepEval) to score probabilistic AI answers for Faithfulness (zero hallucinated facts outside retrieved RAG sources).",
    patterns: ["llm-as-a-judge", "faithfulness", "promptfoo", "deepeval"],
  },
  {
    term: "Prompt Injection & AI Red-Teaming",
    domain: "AI Security",
    meaning:
      "Adversarial QA testing where malicious text tries to hijack an AI app's instructions to leak hidden system prompts, secrets, or another user's private RAG data.",
    patterns: ["prompt injection", "red-teaming", "jailbreak", "red_team"],
  },
  {
    term: "Confusion Matrix, Precision & Recall",
    domain: "ISTQB CT-AI",
    meaning:
      "Precision measures how many positive predictions were actually right (avoids false alarms); Recall measures how many real positives were caught (avoids missed defects).",
    patterns: ["confusion matrix", "precision", "recall", "f1-score"],
  },
  {
    term: "Pydantic & Pytest Fixtures (yield)",
    domain: "Python QE",
    meaning:
      "Pydantic validates JSON payloads at runtime in Python (like Zod in TypeScript); Pytest `yield` fixtures run setup before `yield` and guaranteed teardown afterward.",
    patterns: ["pydantic", "conftest.py", "pytest"],
  },
  {
    term: "DeepEval (G-Eval & DAG Metrics)",
    domain: "AI Evaluation",
    meaning:
      "A Pytest-native LLM evaluation framework scoring `LLMTestCase` outputs using RAG metrics, plain-English `GEval` judges, `DAGMetric` trees, and OWASP Red Teaming.",
    patterns: ["deepeval", "g-eval", "geval", "dagmetric", "llmtestcase"],
  },
];

function escapeRegex(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

/**
 * Extracts fresher-friendly vocabulary entries whose technical terms appear in
 * a lesson's title, markdown body, or code example (deduplicated & capped cleanly).
 */
export function extractLessonVocabulary(
  title: string,
  contentMd: string,
  codeSnippet?: string | null,
  maxItems = 12
): VocabEntry[] {
  const haystack = `${title}\n${contentMd}\n${codeSnippet ?? ""}`.toLowerCase();
  const matched: VocabEntry[] = [];

  for (const entry of QE_GLOSSARY) {
    const found = entry.patterns.some((pattern) => {
      const p = pattern.toLowerCase();
      // For very short tokens (<= 4 chars like "sut", "aut", "cdp", "pom", "rag", "mcp", "sqs", "dlq", "vpc", "slo"),
      // enforce strict word boundaries so "aut" doesn't match "automation"!
      if (p.length <= 4 && /^[a-z0-9]+$/.test(p)) {
        const re = new RegExp(`\\b${escapeRegex(p)}\\b`, "i");
        return re.test(haystack);
      }
      return haystack.includes(p);
    });

    if (found) {
      matched.push(entry);
      if (matched.length >= maxItems) break;
    }
  }

  return matched;
}
