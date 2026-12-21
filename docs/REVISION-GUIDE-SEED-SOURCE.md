# Complete Senior QA / SDET Concept & Final Revision Guide

> [!TIP]
> **Format:** Every section uses a clean **Concept | Simple Definition | Example** table so you can understand each topic quickly on Day 1 and revise everything rapidly before interviews.

## Sections
1. [Types & Levels of Software Testing](#1-types--levels-of-software-testing)
2. [Software QA Foundations & ISTQB Core Concepts](#2-software-qa-foundations--istqb-core-concepts)
3. [When to Use Manual vs. Automation Testing](#3-when-to-use-manual-vs-automation-testing)
4. [ISTQB Test Design Techniques](#4-istqb-test-design-techniques)
5. [Agile, Scrum, SAFe, Jira & Zephyr](#5-agile-scrum-safe-jira--zephyr)
6. [UI Automation Concepts](#6-ui-automation-concepts)
7. [JavaScript Concepts](#7-javascript-concepts)
8. [TypeScript Concepts](#8-typescript-concepts)
9. [Playwright Automation Concepts](#9-playwright-automation-concepts)
10. [API Testing, REST, Postman & Swagger UI](#10-api-testing-rest-postman--swagger-ui)
11. [Database & PostgreSQL Concepts](#11-database--postgresql-concepts)
12. [Performance Testing & k6 Concepts](#12-performance-testing--k6-concepts)
13. [Accessibility (A11y) Concepts](#13-accessibility-a11y-concepts)
14. [Docker Concepts](#14-docker-concepts)
15. [CI/CD & GitHub Actions Concepts](#15-cicd--github-actions-concepts)
16. [AI-Driven Quality Engineering (LLM, RAG, MCP, Agents & n8n)](#16-ai-driven-quality-engineering-llm-rag-mcp-agents--n8n)

---

## 1. Types & Levels of Software Testing

| Concept | Simple Definition | Example |
| :--- | :--- | :--- |
| **Smoke Testing** | Quick, wide testing to verify a new build is stable enough for deeper testing. | Check login, search, and checkout right after a QA deployment. |
| **Sanity Testing** | Narrow, focused testing to verify a specific bug fix or small feature works as expected. | Test the password reset flow after a developer fixes its broken link. |
| **Regression Testing** | Re-running existing tests to ensure new changes haven't broken untouched functionality. | Run cart and payment suites after adding a new coupon feature. |
| **Retesting (Confirmation)** | Re-executing a previously failed test case after its defect is marked fixed. | Recheck invalid-OTP login after the developer fixes the validation bug. |
| **Functional Testing** | Checking *what* the application does against business requirements. | Verify entering valid credentials opens the user dashboard. |
| **Non-Functional Testing** | Checking *how well* the application performs under quality attributes like speed, security, or accessibility. | Check that checkout API responds under 500ms at 200 concurrent users. |
| **Unit Testing** | Testing an individual function or class in complete isolation. | Verify `calculateDiscount(100, 10)` returns `90`. |
| **Integration Testing** | Testing how two or more modules, services, or databases interact together. | Verify the Order API inserts a row into PostgreSQL and emits an event. |
| **System Testing** | Testing the complete, fully integrated application end-to-end against requirements. | Run full e-commerce journey from signup to order confirmation email. |
| **UAT (User Acceptance Testing)** | Final validation by business users or Product Owners to confirm production readiness. | Finance team validates real invoice totals in staging before go-live. |
| **Exploratory Testing** | Simultaneous learning, test design, and execution without rigid scripts to find edge-case bugs. | Spend 30 minutes testing checkout with back-button clicks, expired cards, and slow network. |
| **Ad-hoc Testing** | Informal, unstructured testing without documentation to randomly try breaking the app. | Quickly click around a new modal to see if anything crashes. |
| **Cross-Browser / Compatibility** | Verifying the app works consistently across browsers, OSs, and screen sizes. | Run Playwright suite on Chromium, Firefox, WebKit, and mobile viewports. |
| **Usability Testing** | Evaluating how intuitive and user-friendly the application is for real users. | Check whether first-time users can complete onboarding without confusion. |
| **Security Testing** | Finding vulnerabilities that expose data or allow unauthorized actions. | Try accessing `/api/admin/users` using a normal user's JWT token (expect `403`). |
| **Shift-Left Testing** | Moving testing earlier in the lifecycle to catch defects before code reaches QA. | Review acceptance criteria in refinement and run API/Playwright checks on every PR. |
| **Shift-Right Testing** | Validating software quality in production through monitoring and controlled rollouts. | Release a feature behind a flag to 5% of users and monitor error alerts. |

---

## 2. Software QA Foundations & ISTQB Core Concepts

| Concept | Simple Definition | Example |
| :--- | :--- | :--- |
| **Quality Assurance (QA)** | Process-focused, proactive activities designed to prevent defects from occurring. | Enforcing PR code reviews, Definition of Ready, and CI quality gates. |
| **Quality Control (QC)** | Product-focused, reactive activities designed to find defects in the built software. | Executing manual exploratory sessions and automated Playwright test runs. |
| **Verification** | Static checking ("are we building the product right?") without executing code. | Reviewing PRD documents, Figma designs, and OpenAPI specs before dev starts. |
| **Validation** | Dynamic checking ("are we building the right product?") by running the software. | Running E2E tests in staging to confirm the workflow solves user needs. |
| **Error vs. Defect vs. Failure** | A human mistake (error) puts a flaw in code (defect/bug), causing wrong runtime behavior (failure). | Dev types `>` instead of `>=` (error) in age check (defect), blocking 18-year-olds (failure). |
| **7 ISTQB Principles** | Seven foundational rules guiding realistic, risk-based testing rather than impossible exhaustive testing. | Focus regression on high-risk payment modules (Defect Clustering) instead of testing every text color. |
| **Pesticide Paradox** | Running the exact same tests repeatedly stops uncovering new bugs over time. | Update regression tests each sprint with new user flows and edge cases. |
| **STLC** | Structured 6-phase testing process: Requirement Analysis → Planning → Design → Env Setup → Execution → Closure. | Prepare test plan and data in sprint week 1; execute and sign off in week 2. |
| **Test Scope** | Clear boundary defining what is **In-Scope** to test and what is explicitly **Out-of-Scope**. | In-scope: Web checkout on Chrome/Safari; Out-of-scope: Legacy IE11 and native iOS app. |
| **Test Strategy** | Organization- or program-wide document defining overall QA approach, tools, and standards. | Company standard: 70% unit, 20% API, 10% Playwright UI + mandatory WCAG AA check. |
| **Test Plan** | Release- or sprint-specific document outlining scope, schedule, owners, environments, and risks. | Release 4.2 Test Plan listing staging URLs, QA owners, and go-live sign-off dates. |
| **Entry Criteria** | Preconditions that must be met before testing can officially begin. | Build deployed to QA, smoke tests green, and PostgreSQL seed data loaded. |
| **Exit Criteria** | Conditions that must be met before QA signs off a release. | 100% P0/P1 tests passed, zero open Blocker/Critical bugs, axe-core clean. |
| **Risk-Based Testing** | Prioritizing test effort based on likelihood of failure multiplied by business impact. | Test payment gateway thoroughly before testing the "About Us" page footer. |
| **Defect Life Cycle** | Stages a bug moves through from discovery to closure (`New → Open → Fixed → Retest → Closed`). | Log bug in Jira as `New`, dev moves to `Ready for QA`, QA retests and marks `Closed`. |
| **Severity** | Technical or business impact of a defect on the system (usually set by QA). | Checkout crash blocking all purchases = Critical Severity. |
| **Priority** | Business urgency of fixing a defect (decided with Product Owner / Dev). | Misspelled company name on homepage = Low Severity, High Priority. |
| **Defect Leakage (Escape Rate)** | Percentage of defects missed by QA and discovered in production. | 2 prod bugs out of 100 total bugs found = 2% defect leakage. |
| **Flakiness Rate** | Percentage of automated test runs failing inconsistently without any product bug. | 3 random failures out of 100 nightly runs = 3% flakiness rate. |

---

## 3. When to Use Manual vs. Automation Testing

| Scenario / Criterion | Simple Definition (Rule) | Example |
| :--- | :--- | :--- |
| **Smoke & Regression Suites** | **Automate** — repetitive checks run on every PR or nightly build deliver maximum ROI. | Run 150 Playwright UI+API regression tests automatically on GitHub Actions. |
| **Data-Driven / Parameterized Cases** | **Automate** — running identical steps across dozens of inputs is fast and error-free in code. | Test checkout tax calculation across 25 country/currency rows from a JSON file. |
| **API Chaining & DB Validation** | **Automate** — programmatic checks verify JSON payloads and Postgres rows in milliseconds. | Create order via API, validate DB row in PostgreSQL, then delete test data. |
| **Cross-Browser & Performance** | **Automate** — simulating 500 concurrent users or 3 browsers simultaneously is impossible manually. | Run k6 load tests for 500 VUs and Playwright matrix across Chromium/Firefox/WebKit. |
| **New / Rapidly Changing UI** | **Manual first** — automating unstable screens creates high script maintenance waste. | Manually test a brand-new prototype feature until requirements and UI stabilize. |
| **Exploratory & Usability Testing** | **Manual** — requires human creativity, intuition, and real-user judgment. | Explore weird user sequences like opening 3 tabs and editing the same cart. |
| **Visual Aesthetics & Layout Polish** | **Manual** (with optional visual snapshot aid) — humans judge design alignment and UX best. | Verify a redesigned marketing page feels clean and readable on a laptop. |
| **Assistive Tech / Screen Reader UX** | **Manual + Automated** — axe-core catches syntax/contrast issues, but humans verify real screen reader clarity. | Run `@axe-core/playwright` in CI and manually navigate key flows with JAWS + Keyboard. |
| **One-Time Ad-Hoc Checks** | **Manual** — writing a script takes longer than checking once and never needing it again. | Verify a one-off holiday banner displays on Dec 25 and disappears on Dec 26. |

---

## 4. ISTQB Test Design Techniques

| Concept | Simple Definition | Example |
| :--- | :--- | :--- |
| **Equivalence Partitioning (EP)** | Divide input data into valid and invalid groups where one test represents the entire group. | For valid age `18–60`, pick one from `<18` (`10`), one from `18–60` (`30`), one from `>60` (`70`). |
| **Boundary Value Analysis (BVA)** | Test values at and immediately around partition edges where off-by-one bugs hide. | For valid age `18–60`, test `17, 18, 19` and `59, 60, 61`. |
| **Decision Table Testing** | Map combinations of input conditions to expected outcomes in a truth table. | Grid testing `Logged In (Y/N)` × `Has Coupon (Y/N)` × `Cart > ₹1000 (Y/N)` → Free Shipping? |
| **State Transition Testing** | Verify valid and invalid transitions between system states based on events. | Order moves `Created → Paid → Shipped`; verify `Shipped → Cancelled` is rejected. |
| **Use Case Testing** | Design end-to-end tests from real user actor workflows including happy and exception paths. | ATM withdrawal: happy path (cash dispensed) + alternate paths (wrong PIN, insufficient funds). |
| **Statement Coverage (White-Box)** | Measure the percentage of executable lines of code exercised by tests. | Run enough tests so every line inside `calculateTax()` executes at least once. |
| **Branch Coverage (White-Box)** | Measure the percentage of `if/else` true and false paths exercised by tests. | Test both `isPremium === true` and `isPremium === false` branches. |
| **Error Guessing** | Use QA experience to guess inputs most likely to trigger failures. | Enter empty strings, emojis, SQL quotes `' OR 1=1`, leap-year dates, or double-click Submit. |
| **Checklist-Based Testing** | Execute testing guided by a curated list of quality checks rather than rigid step-by-step scripts. | Verify every new form against a WCAG 2.1 AA keyboard + contrast + error-label checklist. |

---

## 5. Agile, Scrum, SAFe, Jira & Zephyr

| Concept | Simple Definition | Example |
| :--- | :--- | :--- |
| **Agile** | Iterative software delivery focused on short feedback loops and adapting to change. | Ship working checkout increments every 2 weeks instead of waiting 6 months. |
| **Scrum** | Agile framework using fixed Sprints with PO, Scrum Master, and cross-functional Dev/QA team. | 2-week sprint with Planning, Daily Standup, Refinement, Sprint Review, and Retro. |
| **SAFe (Scaled Agile)** | Framework coordinating multiple Scrum teams on one large product via Program Increments (PIs). | 8 teams align dependencies during a 2-day PI Planning event for a 10-week PI. |
| **Definition of Ready (DoR)** | Checklist a story must satisfy before entering a sprint. | Story has clear acceptance criteria, Figma link, Swagger contract, and test data plan. |
| **Definition of Done (DoD)** | Checklist required before marking a story complete. | Code merged, Playwright UI+API tests passing, axe-core clean, deployed to staging. |
| **Three Amigos** | Quick pre-dev discussion between PO, Developer, and QA to align on edge cases. | Agree before coding how expired coupons behave on partial refunds. |
| **Jira Issue Hierarchy** | Structured work breakdown from big initiatives down to small tasks (`Epic → Story/Bug → Sub-task`). | Epic `Checkout v2` → Story `Apple Pay button` → Sub-task `Write Playwright specs`. |
| **Jira Workflow & Board** | Visual columns tracking ticket progress across statuses (`To Do → In Progress → In QA → Done`). | Drag story to `In QA` after PR merges to staging. |
| **JQL (Jira Query Language)** | Query syntax to search and build dashboards/filters in Jira. | `project = SHOP AND issuetype = Bug AND priority = High AND status != Done`. |
| **Zephyr Test Case** | Reusable documented test with preconditions, steps, expected results, and tags. | `TC-104: Verify PDF invoice download` linked to Story `SHOP-210`. |
| **Zephyr Test Cycle** | Scheduled execution batch grouping test cases for a specific sprint or release. | `Release 3.8 Regression Cycle` tracking Pass/Fail/Blocked status per tester. |
| **Zephyr Test Plan** | Release-level container combining multiple test cycles for final QA sign-off. | `PI-4 Release Test Plan` containing Smoke, Regression, and A11y cycles. |
| **RTM (Traceability Matrix)** | End-to-end link mapping Requirements → Test Cases → Executions → Defects. | Prove Story `SHOP-210` has 5 linked Zephyr tests, all Passed, with 0 open defects. |
| **Zephyr CI Integration** | Automatically pushing Playwright JUnit/JSON results into Zephyr via API after CI runs. | GitHub Actions uploads `results.xml` to auto-update the nightly Zephyr Test Cycle. |

---

## 6. UI Automation Concepts

| Concept | Simple Definition | Example |
| :--- | :--- | :--- |
| **DOM (Document Object Model)** | Tree representation of HTML elements the browser exposes to scripts. | Querying `<button id="pay">` inside the page DOM to click it. |
| **Shadow DOM** | Encapsulated sub-DOM inside a Web Component that isolates internal HTML/CSS. | A custom date-picker `<my-calendar>` whose internal `<input>` lives inside a shadow root. |
| **iFrame** | An embedded HTML document nested inside a parent web page. | Stripe card-number input hosted inside a secure payment `<iframe>`. |
| **Locator Strategy** | Priority rules for choosing resilient element selectors that survive UI refactors. | Prefer `getByRole('button', { name: 'Pay' })` or `data-testid` over `div > div:nth-child(3)`. |
| **Auto-Wait / Explicit Wait** | Waiting dynamically until a condition is true instead of pausing a fixed number of seconds. | Wait until spinner disappears and `Pay` button is enabled (never `sleep(5000)`). |
| **Page Object Model (POM)** | Design pattern organizing locators and user actions into reusable page classes. | `LoginPage.login(email, pass)` called cleanly by 40 different test specs. |
| **Component Object Model** | Breaking shared UI widgets (Header, Modal, Table) into reusable classes used across pages. | `NavbarComponent.logout()` shared by `DashboardPage` and `SettingsPage`. |
| **Data-Driven Testing (DDT)** | Running the same test logic across multiple external datasets (JSON/CSV). | Loop through `users.json` to test Admin, Editor, and Viewer permissions. |
| **Test Pyramid** | Strategy placing many fast Unit tests at base, API tests in middle, and lean UI E2E at top. | 500 unit tests, 150 API tests, 40 critical Playwright UI E2E journeys. |
| **Flaky Test** | A test that randomly passes and fails on the exact same code build. | A test failing only when an API takes 2.1s instead of 1.5s due to a hard wait. |
| **Parallel Execution & Sharding** | Running tests concurrently on multiple workers and splitting suites across CI machines. | Split 200 tests into 4 shards (`--shard=1/4..4/4`) to cut runtime from 20m to 5m. |

---

## 7. JavaScript Concepts

| Concept | Simple Definition | Example |
| :--- | :--- | :--- |
| **V8 Engine & Call Stack** | V8 runs JS code; the Call Stack tracks active function calls in Last-In-First-Out order. | `test()` calls `login()` which calls `fillForm()` — stacked and popped in reverse. |
| **Hoisting** | JS allocates variable and function declarations in memory before executing code line-by-line. | Calling `sayHi()` above `function sayHi() {}` works because declarations hoist. |
| **TDZ (Temporal Dead Zone)** | The gap between entering a block and initializing a `let`/`const` variable where access throws `ReferenceError`. | `console.log(x); let x = 5;` throws `ReferenceError`. |
| **`var` vs `let` vs `const`** | `var` is function-scoped (avoid); `let` and `const` are block-scoped; `const` prevents reassignment. | `const user = { id: 1 }; user.id = 2;` works, but `user = {}` throws `TypeError`. |
| **Primitives vs. Reference Types** | Primitives (`string`, `number`, `boolean`) copy by value; Objects/Arrays copy by memory reference. | `const b = a` on an object means mutating `b.name` also mutates `a.name`. |
| **`==` vs `===`** | `==` converts types before comparing; `===` checks both value and exact type (always prefer `===`). | `'200' == 200` is `true`, whereas `'200' === 200` is `false`. |
| **Optional Chaining (`?.`)** | Safely reads nested properties, returning `undefined` instead of crashing if a parent is nullish. | `const city = response?.data?.address?.city;` |
| **Nullish Coalescing (`??`)** | Returns the fallback value only when the left side is `null` or `undefined` (keeps `0` and `''`). | `const retries = config.retries ?? 2;` (keeps `0` if explicitly set to `0`). |
| **Scope & Closure** | A closure is an inner function that retains access to its outer function's variables after the outer finishes. | A `createCounter()` factory returning `() => ++count` with private state. |
| **`this` & Arrow Functions** | Regular functions bind `this` at call time; arrow functions inherit `this` from their surrounding scope. | Inside a class callback, `() => this.page.click(...)` preserves `this`. |
| **`call`, `apply`, `bind`** | Methods to explicitly set `this` (`call` takes comma args, `apply` takes array, `bind` returns a new function). | `greet.call(user, 'Hello')` invokes `greet` with `this = user`. |
| **ES6 `class` & Prototype** | Classes provide clean syntax over JS prototype inheritance for organizing Page Objects and helpers. | `class CheckoutPage extends BasePage { constructor(page) { super(page); } }` |
| **Destructuring & Spread (`...`)** | Unpack object/array values cleanly or clone/merge objects and arrays concisely. | `const { token } = await res.json();` and `const payload = { ...baseUser, role: 'admin' };` |
| **`map`, `filter`, `reduce`** | Functional array methods to transform items, keep matching items, or aggregate into one value. | `items.filter(i => i.inStock).map(i => i.price).reduce((a, b) => a + b, 0)` |
| **`slice` vs `splice`** | `slice` returns a shallow portion without modifying the original array; `splice` mutates the array in place. | `[1,2,3,4].slice(1,3)` returns `[2,3]` leaving original intact. |
| **Shallow vs. Deep Copy** | Shallow copy clones only top-level keys; Deep copy recursively clones all nested objects too. | `const clone = structuredClone(testOrder);` safely isolates nested items. |
| **`Map` & `Set`** | `Set` stores unique values; `Map` stores key-value pairs with fast lookups and any key type. | `const uniqueEmails = [...new Set(emailList)];` removes duplicates. |
| **Event Loop (Micro vs Macro)** | Single-threaded loop that runs **Microtasks** (Promises) completely before **Macrotasks** (`setTimeout`). | `Promise.resolve().then(...)` always logs before `setTimeout(..., 0)`. |
| **Promise & `async`/`await`** | A Promise represents a future async result; `async`/`await` lets you wait for it cleanly with `try/catch`. | `const data = await response.json();` |
| **Promise Combinators** | Utilities to run multiple Promises concurrently (`all`, `allSettled`, `race`, `any`). | `const [download] = await Promise.all([page.waitForEvent('download'), btn.click()]);` |
| **ESM vs. CommonJS** | Modern `import/export` (ESM) vs legacy Node `require()/module.exports` (CJS). | `import { test, expect } from '@playwright/test';` |

---

## 8. TypeScript Concepts

| Concept | Simple Definition | Example |
| :--- | :--- | :--- |
| **Static Typing** | Checking variable, parameter, and return types at compile time before tests run. | Passing a `number` where `login(email: string)` expects a `string` fails immediately in IDE. |
| **Type Inference** | TypeScript automatically deduces a variable's type from its initial value. | `const timeout = 5000;` is inferred as `number` without writing `: number`. |
| **`tsconfig.json`** | Configuration file defining TypeScript compiler rules, strictness, and module resolution. | Setting `"strict": true` catches null/undefined bugs before runtime. |
| **`any` vs `unknown`** | `any` disables type safety completely; `unknown` forces you to check the type before using it. | `const body: unknown = await res.json();` then validate before reading fields. |
| **`void` vs `never`** | `void` means a function returns no value; `never` means a function never finishes normally (throws). | `async clickSubmit(): Promise<void>` vs `function fail(msg: string): never { throw new Error(msg); }` |
| **Union (`\|`) & Literal Types** | Restricts a value to one of several specific allowed types or exact values. | `type Env = 'dev' \| 'qa' \| 'stage';` prevents typos like `'stag'`. |
| **Intersection (`&`)** | Combines multiple types into one type containing all properties of each. | `type AdminUser = BaseUser & { permissions: string[] };` |
| **Type Narrowing / Type Guard** | Runtime check that lets TypeScript narrow a broad union down to a specific type. | `if (typeof id === 'string') { id.toUpperCase(); }` |
| **`interface` vs `type`** | Both define object shapes; `interface` is extendable for contracts/classes, `type` also supports unions/tuples. | `interface OrderResponse { id: string; total: number; status: 'paid' \| 'pending'; }` |
| **Optional (`?`) & `readonly`** | `?` marks a property optional; `readonly` prevents reassigning it after creation. | `readonly submitBtn: Locator;` inside a Page Object class. |
| **Enums vs `as const`** | Named constant sets; `as const` objects are lighter and tree-shakable in modern TS. | `const Roles = { Admin: 'ADMIN', User: 'USER' } as const;` |
| **Access Modifiers** | Control class member visibility: `public` (anywhere), `private` (class only), `protected` (subclasses). | `private readonly page: Page;` hides raw page internals in a POM. |
| **Generics (`<T>`)** | Type placeholder allowing one reusable function or class to stay strongly typed for any data type. | `async function getJson<T>(url: string): Promise<T>` called as `getJson<User>('/me')`. |
| **`Partial<T>` / `Required<T>`** | Utility types making all fields of `T` optional or mandatory. | `function createUser(overrides: Partial<User> = {})` for clean test factories. |
| **`Pick<T, K>` / `Omit<T, K>`** | Utility types creating a new type by keeping or removing chosen keys from `T`. | `type CreateUserReq = Omit<User, 'id' \| 'createdAt'>;` |
| **`Record<K, V>`** | Creates a strongly-typed key-value dictionary mapping keys `K` to values `V`. | `const baseUrls: Record<Env, string> = { dev: '...', qa: '...', stage: '...' };` |
| **`ReturnType<F>` / `Awaited<T>`** | Extracts a function's return type or unwraps the resolved type inside a `Promise`. | `type Res = Awaited<ReturnType<typeof api.getOrder>>;` |

---

## 9. Playwright Automation Concepts

| Concept | Simple Definition | Example |
| :--- | :--- | :--- |
| **WebSocket / CDP Architecture** | Playwright runs tests in Node.js and controls browsers out-of-process via persistent WebSocket protocol. | Directly query PostgreSQL with `pg` inside the same test that clicks buttons in Chrome. |
| **Browser / Context / Page** | One Browser launches lightweight isolated BrowserContexts (incognito sessions), each holding one or more Pages (tabs). | Run Admin and Buyer simultaneously in two separate `BrowserContext`s in one test. |
| **`playwright.config.ts`** | Central config file controlling projects, browsers, retries, workers, `baseURL`, reporters, and traces. | Configure `retries: process.env.CI ? 2 : 0` and `trace: 'on-first-retry'`. |
| **User-Facing Locators** | Accessible locators matching how real users and screen readers find elements. | `page.getByRole('button', { name: 'Place Order' })` and `page.getByLabel('Email')`. |
| **Actionability & Auto-Waiting** | Playwright automatically waits until an element is visible, stable, enabled, and unobstructed before acting. | `await btn.click()` waits for animations and disabled state to clear automatically. |
| **Web-First Assertions** | Auto-retrying assertions that wait until UI state matches expected value or timeout expires. | `await expect(page.getByText('Order Confirmed')).toBeVisible();` |
| **Soft Assertions** | Assertions that record failures without immediately aborting the rest of the test. | `await expect.soft(subtotal).toHaveText('$50');` then still check tax and total. |
| **Custom Fixtures (`test.extend`)** | Dependency injection mechanism supplying pre-built POMs, auth pages, API clients, or DB pools with auto-cleanup. | `test('checkout', async ({ checkoutPage, db }) => { ... })` |
| **Test vs. Worker Scope** | Test-scoped fixtures reset per test for isolation; Worker-scoped fixtures initialize once per worker for speed. | Page Objects = `test`-scoped; PostgreSQL connection `Pool` = `worker`-scoped. |
| **`storageState` (Auth Reuse)** | Saves logged-in cookies and `localStorage` once in setup so all tests start authenticated instantly. | Setup project saves `.auth/user.json`; tests load it and skip the login screen. |
| **Network Interception (`page.route`)** | Intercepts browser HTTP calls to mock responses, simulate 500 errors, or inspect payloads. | `await page.route('**/api/payment', r => r.fulfill({ status: 500 }))` to test error UI. |
| **`APIRequestContext` & Chaining** | Built-in HTTP client for API testing and passing extracted tokens/IDs across sequential calls. | `POST /login` → get `token` → `POST /orders` → get `orderId` → verify on UI → `DELETE`. |
| **Parameterization & JSON** | Dynamically generating separate test cases from JSON/CSV files in a loop. | `for (const data of testUsers) { test(\`login as \${data.role}\`, ...); }` |
| **File Upload & Download** | Uploading files directly to `<input type="file">` and capturing downloaded files to verify contents. | `setInputFiles('invoice.pdf')` and `Promise.all([page.waitForEvent('download'), btn.click()])`. |
| **Multiple Tabs & iFrames** | Handling popups via `context.waitForEvent('page')` and embedded frames via `page.frameLocator()`. | Switch to a newly opened PDF receipt tab and verify its URL/title. |
| **Trace Viewer** | Interactive timeline recording DOM snapshots, network calls, console logs, and screenshots per step. | Open `trace.zip` from a failed CI run to inspect the exact millisecond a locator timed out. |
| **Sharding & Blob Reports** | Splitting a suite across CI machines (`--shard=1/4`) and merging their blob files into one HTML report. | `npx playwright merge-reports --reporter html ./all-blob-reports` |
| **Playwright CLI** | Command-line interface to filter, shard, record (`codegen`), debug, and view reports. | `npx playwright test --grep @smoke --project=chromium --trace=on` |
| **Playwright MCP (`@playwright/mcp`)** | Model Context Protocol server exposing structured browser accessibility snapshots and actions to AI agents. | Let an AI agent navigate staging, inspect real DOM/a11y tree, and draft accurate locators. |
| **Playwright Test Agents** | AI workflow (**Planner, Generator, Healer**) that drafts plans, writes TS specs, and repairs broken locators. | Run Healer on a UI redesign branch to propose updated role locators for human PR review. |
| **Regex: Case-Insensitive (`/i`)** | Matches locator text regardless of uppercase/lowercase differences. | `page.getByRole('button', { name: /save\|submit/i })` |
| **Regex: Anchors (`^` and `$`)** | Pins the match to the exact start (`^`) or end (`$`) of a string or URL. | `await expect(page).toHaveURL(/\/tracks\/[\w-]+$/)` |
| **Regex: Digits & Dynamic IDs (`\d+`)** | Matches variable numbers, row counts, timestamps, or order IDs without brittle hardcoding. | `await expect(badge).toHaveText(/Page \d+ of \d+/)` or `/ORD-\d{5}/` |
| **Regex: Alternation (`\|`) in `page.route()`** | Intercepts multiple matching API paths or button labels with a single pattern. | `await page.route(/\/api\/(tracks\|lessons)/, r => r.continue())` |
| **Regex: Escaping Special Chars** | Escapes `. * + ? ^ $ { } ( ) \| [ ] \` so dynamic strings don't break `new RegExp()`. | `str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')` before passing to `getByRole()` |

---

## 10. API Testing, REST, Postman & Swagger UI

| Concept | Simple Definition | Example |
| :--- | :--- | :--- |
| **API & REST** | Standardized HTTP interface letting clients create, read, update, and delete resources via URLs and JSON. | `GET https://api.shop.com/v1/orders/123` returns order details in JSON. |
| **HTTP Methods** | Standard verbs defining the action: `GET` (read), `POST` (create), `PUT` (replace), `PATCH` (partial update), `DELETE` (remove). | `PATCH /users/42` with `{ "phone": "9999999999" }` updates only the phone field. |
| **Idempotency** | Calling the same request multiple times produces the same server state as calling it once. | `PUT` and `DELETE` are idempotent; `POST` is not (creates duplicate orders if retried). |
| **HTTP Status Codes** | 3-digit codes signaling outcome: `2xx` Success, `3xx` Redirect, `4xx` Client Error, `5xx` Server Error. | `201 Created` on POST, `401 Unauthorized` (no token), `403 Forbidden` (wrong role), `500` crash. |
| **Path vs. Query Params** | Path params identify a specific resource; Query params filter, sort, or paginate results. | `/orders/987` (path param `987`) vs `/orders?status=paid&limit=20` (query params). |
| **AuthN vs. AuthZ** | Authentication proves *who you are*; Authorization verifies *what permissions you have*. | Valid JWT passes AuthN, but Admin-only endpoint returns `403` (AuthZ fail) for a Guest. |
| **JWT (Bearer Token)** | Digitally signed token sent in `Authorization: Bearer <token>` for stateless API authentication. | Login returns JWT; every subsequent Playwright `request` attaches it in headers. |
| **API Chaining** | Extracting data (token, ID) from one API response and feeding it into the next request. | `POST /auth` → extract `token` → `POST /cart` → extract `cartId` → `POST /checkout`. |
| **JSON Schema Validation** | Verifying that an API response matches exact expected structure, field types, and required properties. | Validate `order.total` is a `number`, `items` is an `array`, and `id` is a valid UUID. |
| **CORS** | Browser security rule deciding which frontend origins are allowed to call a backend API. | `https://app.site.com` calling `https://api.site.com` requires `Access-Control-Allow-Origin`. |
| **Postman Collection & Env** | Collections group related requests; Environments swap variables (`{{baseUrl}}`, `{{token}}`) across QA/Stage. | Switch dropdown from `QA` to `Staging` without editing a single request URL. |
| **Pre-request & Test Scripts** | JS scripts running before a call (prep data) or after a call (assert status/body & chain variables). | `pm.environment.set('orderId', pm.response.json().id);` in Post-response script. |
| **Newman** | Official CLI tool to run Postman collections headlessly in CI/CD pipelines. | `newman run collection.json -e qa.env.json --reporters cli,htmlextra` |
| **Swagger UI / OpenAPI** | Interactive API documentation showing all endpoints, schemas, auth headers, and error codes. | Use Swagger to identify required fields and design missing-field `400` negative tests. |

---

## 11. Database & PostgreSQL Concepts

| Concept | Simple Definition | Example |
| :--- | :--- | :--- |
| **RDBMS vs. NoSQL** | Relational DBs (PostgreSQL) store structured rows/tables with strict schemas; NoSQL (MongoDB) stores flexible documents. | Store financial orders in PostgreSQL; store session cache in Redis. |
| **Primary Key (PK)** | Column(s) uniquely identifying every row in a table (must be unique and `NOT NULL`). | `order_id` UUID uniquely identifying each row in `orders`. |
| **Foreign Key (FK)** | Column referencing a Primary Key in another table to enforce valid relationships. | `orders.user_id` references `users.id` so an order cannot belong to a non-existent user. |
| **ACID Properties** | Four guarantees keeping DB transactions reliable: Atomicity, Consistency, Isolation, Durability. | If payment debit fails midway, the order creation rolls back completely (Atomicity). |
| **Index** | Lookup structure speeding up `SELECT` queries on frequently searched columns. | Index on `users.email` makes login lookup instant across 10 million rows. |
| **`WHERE` vs. `HAVING`** | `WHERE` filters raw rows before grouping; `HAVING` filters aggregated groups after `GROUP BY`. | `SELECT user_id, COUNT(*) FROM orders GROUP BY user_id HAVING COUNT(*) > 5;` |
| **`INNER JOIN` vs. `LEFT JOIN`** | `INNER JOIN` returns only matching rows in both tables; `LEFT JOIN` returns all left rows plus matches (or `NULL`). | `LEFT JOIN` `users` with `orders` to find users who have never placed an order (`o.id IS NULL`). |
| **CTE (`WITH`)** | Named temporary result set making complex validation queries clean and readable. | `WITH recent_orders AS (SELECT * FROM orders WHERE created_at > NOW() - INTERVAL '1 day') ...` |
| **Parameterized Query** | Separating SQL syntax from user values (`$1, $2`) to prevent SQL injection and improve safety. | `pool.query('SELECT status FROM orders WHERE id = $1', [orderId])` |
| **PostgreSQL `pg` in Playwright** | Using Node's `pg` connection `Pool` inside a worker fixture to seed, assert, and clean up DB records. | Submit checkout on UI, then query Postgres `orders` table to confirm `status = 'PAID'`. |

---

## 12. Performance Testing & k6 Concepts

| Concept | Simple Definition | Example |
| :--- | :--- | :--- |
| **Smoke Test** | Light load test (1–5 VUs) confirming scripts work and system handles baseline traffic without errors. | Run 2 VUs for 30 seconds in CI to verify k6 script compiles and endpoints return `200`. |
| **Load Test** | Simulates expected normal and peak user traffic to verify response times meet SLAs. | Ramp up to 200 VUs over 5 min, hold 15 min, verify `p(95) < 500ms`. |
| **Stress Test** | Pushes traffic beyond normal peak to discover breaking points and test recovery. | Ramp from 200 → 1000 VUs until latency spikes or `503` errors appear. |
| **Spike Test** | Sudden sharp surge of traffic to test autoscaling and circuit breakers. | Jump from 20 VUs to 800 VUs in 10 seconds to simulate a flash-sale drop. |
| **Soak (Endurance) Test** | Runs steady moderate/high load for hours to uncover memory leaks or DB connection exhaustion. | Hold 150 VUs continuously for 4 hours and monitor memory/latency drift. |
| **VUs & Throughput (RPS)** | VUs are concurrent simulated users; RPS is how many HTTP requests the server handles per second. | 100 VUs each making 2 calls/sec generate ~200 RPS. |
| **Percentiles (`p95`, `p99`)** | Threshold below which 95% or 99% of requests completed — far more accurate than averages. | `p(95) = 320ms` means 95% of users got a response in ≤ 320ms. |
| **k6 Lifecycle** | Four phases: `init` (imports/options), `setup()` (once before load), `default()` (VU loop), `teardown()` (cleanup). | Fetch an auth token once in `setup()` and reuse it across 100 VUs in `default()`. |
| **`stages` & `scenarios`** | Config blocks controlling how VUs ramp up, sustain, and ramp down over time. | `stages: [{ duration: '1m', target: 50 }, { duration: '3m', target: 50 }, { duration: '1m', target: 0 }]` |
| **`checks` vs. `thresholds`** | `checks` validate individual responses without failing CI; `thresholds` are hard SLO gates that fail the run. | `thresholds: { http_req_duration: ['p(95)<500'], http_req_failed: ['rate<0.01'] }` |
| **`SharedArray`** | Read-only memory-efficient array in k6 shared across all VUs for large JSON test datasets. | Load 10,000 test user credentials once without multiplying RAM per VU. |

---

## 13. Accessibility (A11y) Concepts

| Concept | Simple Definition | Example |
| :--- | :--- | :--- |
| **WCAG 2.1 / 2.2 (A, AA, AAA)** | International web accessibility guidelines; **Level AA** is the standard target for enterprise MNC apps. | Ensuring color contrast, keyboard access, and labels meet WCAG 2.1 AA. |
| **POUR Principles** | Four pillars of accessible apps: **Perceivable, Operable, Understandable, Robust**. | Alt text (Perceivable), Keyboard access (Operable), Clear errors (Understandable), Valid HTML (Robust). |
| **Semantic HTML** | Using meaningful native HTML tags that automatically provide keyboard and screen-reader behavior. | Use `<button>` instead of `<div onClick={...}>` so `Enter`/`Space` and JAWS work natively. |
| **ARIA (First Rule of ARIA)** | Attributes (`role`, `aria-label`, `aria-expanded`) for assistive tech — only use when native HTML isn't enough. | Add `aria-label="Close modal"` on an icon-only `×` button. |
| **Keyboard Navigation & Focus** | Every interactive control must be reachable via `Tab`/`Shift+Tab`, operable via `Enter`/`Space`, with visible focus. | Complete an entire checkout form using only the keyboard, never touching a mouse. |
| **Focus Trap & Skip Link** | Modals must trap `Tab` focus inside until closed (and restore focus on `Esc`); Skip Links jump straight to `<main>`. | Pressing `Tab` on page load reveals "Skip to main content" above a 30-link navbar. |
| **Color Contrast Ratio** | Luminance difference between text and background: **4.5:1** normal text, **3:1** large text & UI borders. | Checking gray placeholder/label text with WAVE or contrast checker to verify ≥ 4.5:1. |
| **Screen Readers (JAWS / NVDA)** | Assistive software reading DOM semantics aloud for blind/low-vision users. | Navigate form errors with JAWS to confirm `aria-describedby` announces the exact error message. |
| **WAVE & `@axe-core/playwright`** | Automated tools scanning pages for WCAG rule violations (catch ~30–50% of issues fast). | `new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa']).analyze()` inside Playwright CI tests. |
| **Manual + Automated A11y Split** | Automated scans block syntax/contrast regressions in CI; manual JAWS/keyboard checks validate real UX clarity. | Automated axe-core checks alt attribute exists; manual QA checks the alt text actually makes sense. |

---

## 14. Docker Concepts

| Concept | Simple Definition | Example |
| :--- | :--- | :--- |
| **Container vs. Virtual Machine** | Containers share the host OS kernel (lightweight, fast boot), while VMs emulate a full separate OS (heavy). | Start a Playwright container in 2 seconds vs booting a 4GB Windows VM in 2 minutes. |
| **Docker Image vs. Container** | An Image is a read-only blueprint (like a class); a Container is a live running instance (like an object). | Pull `mcr.microsoft.com/playwright:v1.50.0` (image) and `docker run` it (container). |
| **`Dockerfile`** | Step-by-step recipe (`FROM`, `WORKDIR`, `COPY`, `RUN`, `CMD`) used to build a custom Docker image. | `FROM mcr.microsoft.com/playwright` → `COPY package*.json .` → `RUN npm ci` → `COPY . .`. |
| **Layer Caching & `.dockerignore`** | Copying `package.json` and installing deps before source code reuses cached layers; `.dockerignore` skips junk files. | Ignore `node_modules`, `.git`, and `playwright-report` so builds finish in seconds. |
| **Volume / Bind Mount** | Maps a host directory into a container so generated reports or DB data survive after the container stops. | `-v $(pwd)/playwright-report:/app/playwright-report` saves HTML report on your Mac. |
| **Port Mapping (`-p`)** | Connects a port inside the container to a port on your local machine. | `docker run -p 5432:5432 postgres` lets Playwright connect to `localhost:5432`. |
| **`docker-compose.yml`** | Single YAML file to start, link, and tear down multiple containers together on one shared network. | `docker compose up` launches App + PostgreSQL + Playwright test runner together. |
| **`--ipc=host` / `/dev/shm`** | Flag giving containerized Chromium full shared memory so large pages don't crash Docker's 64MB default limit. | `docker run --ipc=host my-playwright-tests` prevents random Chromium tab crashes. |

---

## 15. CI/CD & GitHub Actions Concepts

| Concept | Simple Definition | Example |
| :--- | :--- | :--- |
| **CI (Continuous Integration)** | Automatically building and testing every code change/PR to catch regressions within minutes. | Opening a GitHub PR automatically triggers lint, unit tests, and Playwright `@smoke` suite. |
| **Continuous Delivery vs. Deployment** | Delivery keeps code always release-ready with a manual deploy click; Deployment pushes passing builds to prod automatically. | Staging deploys automatically on merge to `main`; Production waits for Release Manager approval. |
| **Quality Gate** | Automated pass/fail rule that blocks merging or deploying if quality criteria fail. | Block PR merge if Playwright tests fail, axe-core reports a Serious issue, or k6 `p(95) > 500ms`. |
| **GitHub Workflow** | YAML pipeline file stored in `.github/workflows/` defining automated CI/CD jobs. | `.github/workflows/playwright.yml` running E2E tests on every PR and nightly cron. |
| **Events / Triggers (`on:`)** | Actions that start a workflow (`push`, `pull_request`, `schedule`, `workflow_dispatch`). | `schedule: - cron: '0 2 * * *'` triggers full regression automatically at 2 AM daily. |
| **Jobs, Steps & Runners** | A Workflow has Jobs running on VMs (**Runners** like `ubuntu-latest`), each executing sequential Steps (`uses:` / `run:`). | Job `e2e-tests` runs checkout → setup Node → `npm ci` → `npx playwright test`. |
| **Secrets vs. Variables** | `secrets` store encrypted sensitive credentials (masked in logs); `vars` store plain config values. | `${{ secrets.DB_PASSWORD }}` and `${{ vars.QA_BASE_URL }}`. |
| **Dependency Caching** | Reusing downloaded `npm` packages across workflow runs to speed up CI pipelines. | `actions/setup-node` with `cache: 'npm'` saves 1–2 minutes on every run. |
| **Artifacts** | Files saved from a CI job so engineers can download and inspect results after the runner shuts down. | Upload `playwright-report/` and `test-results/` traces with `if: always()` on failures. |
| **Matrix & Sharding in CI** | Running parallel CI jobs across browsers or shards and merging blob reports into one HTML report. | `strategy.matrix.shard: [1, 2, 3, 4]` runs 4 runners in parallel, then `merge-reports` job combines them. |

---

## 16. AI-Driven Quality Engineering (LLM, RAG, MCP, Agents & n8n)

| Concept | Simple Definition | Example |
| :--- | :--- | :--- |
| **LLM (Large Language Model)** | AI model trained on vast text and code that understands instructions and generates text, code, or structured data. | Use an LLM to convert a Jira user story and Swagger spec into Playwright TypeScript test cases. |
| **Prompt Engineering** | Structuring clear instructions, role, context, and examples (System/User/Few-Shot) to get reliable LLM outputs. | Give a system prompt: "Write Playwright TS tests using `getByRole` only and POM pattern" + 1 sample spec. |
| **Tokens & Context Window** | Tokens are text chunks (~3–4 chars); the Context Window is the max input+output size an LLM can read at once. | Sending a trimmed accessibility snapshot instead of a massive 50,000-line raw HTML DOM saves tokens and improves accuracy. |
| **Temperature** | Controls randomness of LLM output (`0` = deterministic/consistent, `1` = creative/varied). | Set `temperature: 0` when generating Playwright assertions or triaging CI failures for repeatable results. |
| **Structured Output (JSON / Zod)** | Forcing an LLM to reply in a strict JSON schema so test scripts and workflows can parse it reliably. | Return `{ "rootCause": "locator_changed", "confidence": 0.92, "suggestedFix": "..." }` for automated bug triage. |
| **Hallucination & Grounding** | Hallucination is when an LLM invents fake facts/selectors; Grounding anchors it to real docs, DOM, or logs. | Ground an agent with the live Playwright accessibility tree so it never invents fake `data-testid`s. |
| **Embeddings & Vector DB** | Embeddings turn text into numeric vectors capturing meaning; Vector DBs search similar content by meaning. | Store Jira specs, past bug reports, and framework conventions in pgvector/Qdrant for semantic lookup. |
| **RAG (Retrieval-Augmented Generation)** | Fetching relevant private docs from a knowledge base and injecting them into the LLM prompt before answering. | Retrieve your company's real POM helpers + API contract before asking the LLM to write a new Playwright test. |
| **Tool / Function Calling** | Letting an LLM invoke real external functions (run tests, query DB, call Jira API) instead of only replying with text. | Agent calls `run_playwright_test("checkout.spec.ts")`, reads the real error, and fixes the test. |
| **MCP (Model Context Protocol)** | Open standard protocol connecting AI hosts/agents to external tools, browsers, databases, and APIs cleanly. | Connect one MCP-compatible AI agent to Playwright MCP, Postgres MCP, and GitHub MCP without custom glue code. |
| **Playwright MCP (`@playwright/mcp`)** | Official MCP server exposing live browser navigation, clicks, network logs, and accessibility snapshots to AI agents. | Agent opens staging in Playwright MCP, explores checkout flow, inspects real roles/labels, and writes accurate specs. |
| **AI Agent (Observe → Think → Act)** | Autonomous LLM loop that plans steps, calls tools, inspects tool results, and iterates until a goal is met. | An agent runs a failing spec, reads the trace/DOM via MCP, patches the locator, and re-runs until green. |
| **Multi-Agent System (Planner / Generator / Healer)** | Splitting complex QA tasks across specialized agents with narrow responsibilities. | **Planner** drafts test scenarios → **Generator** writes Playwright TS code → **Healer** repairs broken tests. |
| **Agent Memory (Short vs. Long-Term)** | Short-term memory holds the current conversation/task steps; Long-term memory persists past learnings across runs. | Remember previously approved custom fixtures and known flaky endpoints across future test-generation runs. |
| **n8n (Workflow & AI Orchestration)** | Visual low-code/code workflow automation tool connecting webhooks, LLMs, AI agents, GitHub, Jira, Slack, and DBs. | GitHub Actions failure webhook → n8n reads error log + trace → LLM triages root cause → auto-posts summary to Slack & creates Jira draft. |
| **Guardrails & Human-in-the-Loop (HITL)** | Safety rules and human approval gates preventing AI agents from merging bad tests or mutating production data. | AI Healer opens a Draft PR with updated locators, but a Senior SDET reviews and approves before merge. |
| **AI Evals (Evaluating AI Agents)** | Systematic testing of LLM/agent accuracy, latency, cost, and hallucination rate using golden datasets. | Run 30 golden Jira stories through your test-generator agent and score % of generated specs that compile and pass. |
| **AI-Driven QE** | Embedding AI agents, RAG, and workflow automation across the full STLC — design, authoring, healing, and triage. | Auto-generating edge cases from PRDs, self-healing PR specs, and clustering nightly CI failures with n8n + LLM. |


---

## 17. Mobile Automation & Mobilewright Concepts

| Concept | Simple Definition | Example |
| :--- | :--- | :--- |
| **Driverless Architecture (`mobilecli`)** | Mobilewright talks directly to iOS/Android devices via a bundled `mobilecli` binary without Appium servers or capabilities JSON. | Run `npx mobilewright test` without starting an external Appium WebDriver server. |
| **`screen` & `device` Fixtures** | Core `@mobilewright/test` fixtures: `screen` interacts with native UI elements; `device` controls OS/hardware lifecycle. | `await device.launchApp("com.app")` then `await screen.getByRole("button", { name: "Login" }).tap()`. |
| **Accessibility-First Mobile Locators** | Semantic locators querying the native iOS/Android accessibility tree instead of brittle XPaths or pixel coordinates. | `screen.getByLabel("Email")`, `screen.getByRole("button")`, `screen.getByTestId("pay-btn")`. |
| **Hybrid WebView Switching** | Stepping from native mobile screens into embedded WKWebView / Android WebView using Playwright's standard web API. | `const webPage = await screen.getByWebView().page(); await webPage.getByRole("button").click();`. |
| **Deep Links & Device APIs** | Navigating straight to an internal mobile screen or mocking GPS/locale/orientation via `device`. | `await device.setGeolocation({ latitude: 13.08, longitude: 80.27 }); await device.goto("myapp://checkout");`. |
| **Mobilewright Inspector & Codegen** | Live browser-based native view tree inspector (`mobilewright inspect`) and interactive TS test recorder (`mobilewright codegen`). | Record taps, Home/Back presses, and assertions straight into a runnable `.spec.ts` file. |
| **Dockerized Android vs. macOS iOS CI** | Android Emulators run in KVM-accelerated Linux Docker containers; iOS Simulators require `macos-15` CI runners. | Run `android-docker` on `ubuntu-latest` + `ios-simulator` on `macos-15` in parallel, then `merge-reports`. |
| **Mobilewright MCP** | Model Context Protocol server exposing structured native accessibility trees to AI coding agents with minimal tokens. | Connect Cursor or Claude Code to a live simulator via Mobile MCP to emit commit-ready Mobilewright specs. |

---

## 18. Git Commands for Quality Engineers

| Concept | Simple Definition | Example |
| :--- | :--- | :--- |
| **Three Git States** | Working Directory (local edits) → Staging Area / Index (`git add`) → Local Repository (`git commit`). | Use `git add -p` to stage only clean test assertions while leaving debug logs unstaged. |
| **`git fetch` vs. `git pull`** | `fetch` downloads remote history safely without changing your files; `pull` fetches and immediately merges/rebases. | Run `git fetch --prune` and inspect `git diff main..origin/main` before merging. |
| **`git switch -c` & Atomic PRs** | Modern command to create and switch to a new branch; keep framework refactors separate from new test specs. | `git switch -c test/checkout-a11y` then `git push -u origin test/checkout-a11y`. |
| **`git bisect run`** | Automated binary search across commit history using a test command to find the exact commit that broke a test. | `git bisect start HEAD v1.0.0 && git bisect run npx playwright test login.spec.ts`. |
| **`git stash` & `git restore`** | Temporarily shelve uncommitted work (`stash -u`) or discard local edits (`restore`) without losing progress. | `git stash push -u -m "wip: api test"` before switching to `main` to reproduce a hotfix. |
| **`git reset` vs. `git revert`** | `reset` rewrites local unpushed commits; `revert` creates a safe inverse commit for shared/pushed branches. | Always use `git revert <sha>` on `main`; never force-push over team history. |
| **Interactive Rebase & `--force-with-lease`** | Clean up noisy local commits (`git rebase -i main`) and push safely without overwriting teammates' commits. | Squash 4 "fix CI typo" commits into 1 clean commit, then `git push --force-with-lease`. |
| **`git reflog` & `git worktree`** | `reflog` recovers accidentally deleted commits/branches; `worktree` checks out two branches into separate folders simultaneously. | Run a 30-minute regression on `main` worktree while writing new specs on your feature branch. |
| **`.gitignore` & Secret Hygiene** | Never commit `playwright-report/`, `test-results/`, `e2e/.auth/`, `node_modules/`, `.venv/`, or `.env` files. | Add Husky `pre-commit` hooks to run `tsc --noEmit`, ESLint, and secret scanners automatically. |

---

## 19. ISTQB AI Testing (CT-AI v2.0)

| Concept | Simple Definition | Example |
| :--- | :--- | :--- |
| **Non-Determinism & Probabilistic Output** | AI/LLM systems can produce different valid answers for the same prompt instead of one exact hardcoded string. | Test semantic groundedness and JSON schema compliance instead of brittle exact string equality. |
| **Train / Validation / Test Data Splits** | Separating data into training, hyperparameter tuning (validation), and unseen final evaluation (test) to prevent leakage. | Never evaluate an AI model on the exact examples it was trained on — metrics will look falsely high. |
| **Precision, Recall & F1-Score** | Precision = accuracy of positive predictions; Recall = % of actual positives caught; F1 = harmonic mean of both. | For fraud/defect detection, high Recall ensures real bugs/fraud aren't missed even if Precision is slightly lower. |
| **Data Drift & Concept Drift** | Data drift = input distribution changes over time; Concept drift = relationship between inputs and true labels shifts. | User slang or new product SKUs cause a support chatbot's retrieval accuracy to drop months after launch. |
| **Metamorphic Testing** | Testing AI systems without an exact oracle by checking known input-output relationships (metamorphic relations). | Translating a query to Spanish and back, or rephrasing politely, should preserve the same factual answer. |
| **Explainability, Bias & Fairness** | Ensuring AI decisions can be audited and do not systematically discriminate across protected demographic groups. | Audit resume-screening or loan-scoring models across gender/age slices for equal false-negative rates. |

---

## 20. Python for AI Evaluation

| Concept | Simple Definition | Example |
| :--- | :--- | :--- |
| **Mutable vs. Immutable & `deepcopy`** | `list`/`dict`/`set` are mutable; use `copy.deepcopy()` when mutating shared test payload templates across cases. | `payload = copy.deepcopy(BASE_PAYLOAD)` prevents test #1 from polluting test #2. |
| **Comprehensions** | Concise Python syntax for filtering and transforming lists, dicts, and sets in one readable expression. | `passing = [r["id"] for r in results if r["score"] >= 0.8]`. |
| **Generators & `yield` Fixtures** | Functions using `yield` pause to hand control to a test and resume afterward for guaranteed teardown in Pytest. | `@pytest.fixture` creates an `httpx.Client`, `yield client`, then closes it cleanly after the test. |
| **Decorators (`@decorator`)** | Reusable wrappers around functions/methods used extensively in Pytest and DeepEval tracing. | `@pytest.mark.parametrize`, `@observe(type="agent")`, or custom `@retry_on_flake(attempts=3)`. |
| **Pydantic Schema Validation** | Python's runtime type & JSON schema validator (equivalent to Zod in TypeScript) using `BaseModel`. | Validate LLM JSON output fields (`confidence: float = Field(ge=0, le=1)`) before running semantic evals. |
| **`asyncio.gather()`** | Runs multiple independent async coroutines (LLM calls, `httpx.AsyncClient` requests) concurrently on Python's event loop. | Evaluate 20 RAG endpoints concurrently in seconds instead of waiting sequentially. |
| **`pathlib`, `dotenv` & `uv`** | Modern cross-platform file paths (`Path`), `.env` secret loading (`os.getenv`), and fast virtual environment management (`uv`). | `Path(__file__).parent / "goldens.json"` works identically on macOS, Windows, and Linux CI. |
| **Pytest Scopes & `conftest.py`** | Sharing fixtures across tests at `function`, `class`, `module`, or `session` scope without manual imports. | Put a `session`-scoped API client and auth token fixture in `conftest.py`. |

---

## 21. AI Evaluation: DeepEval & Promptfoo

| Concept | Simple Definition | Example |
| :--- | :--- | :--- |
| **DeepEval `LLMTestCase` & `assert_test()`** | Python/Pytest unit testing for LLMs capturing `input`, `actual_output`, `expected_output`, `retrieval_context`, and `tools_called`. | Run `deepeval test run tests/evals/ -n 4 -c` in CI with parallel workers and caching. |
| **RAG Retriever vs. Generator Metrics** | Retriever: `ContextualPrecision`, `ContextualRecall`, `ContextualRelevancy`. Generator: `Faithfulness`, `AnswerRelevancy`, `Hallucination`. | High `ContextualRecall` + low `Faithfulness` proves the retriever worked, but the LLM hallucinated. |
| **G-Eval & DAGMetric** | `GEval` scores custom plain-English rubrics via Chain-of-Thought LLM judging; `DAGMetric` chains deterministic + LLM decision trees. | Check valid JSON deterministically first in a `DAGMetric`, then grade fresher clarity only if JSON is valid. |
| **Goldens & `Synthesizer`** | `Golden` separates static test inputs/expected outputs from runtime outputs; `Synthesizer` auto-generates Goldens from docs. | Generate 50 realistic RAG evaluation Goldens directly from Markdown docs and PDFs. |
| **Promptfoo Declarative Matrix (`promptfooconfig.yaml`)** | Node/TS CLI running the cartesian product of `prompts × providers × tests` with local disk caching and `promptfoo view`. | Compare `gemini-2.5-flash` vs. `gpt-4o-mini` across 30 prompts with `is-json`, `latency`, and `llm-rubric`. |
| **Promptfoo Programmatic TS SDK (`evaluate()`)** | Running Promptfoo directly inside TypeScript Vitest/Jest/Playwright suites with type-safe `TestSuite` and `EvaluateOptions`. | Call `const summary = await promptfoo.evaluate(suite, { maxConcurrency: 4 })` and assert `failures === 0`. |
| **Custom `ApiProvider` & `ProviderResponse`** | Implementing `id()` and `callApi()` in TypeScript to evaluate your own `/api/ai/rag` endpoint with cost & metadata telemetry. | Return `{ output, prompt, tokenUsage, metadata: { retrievedChunks } }` from your internal Next.js API. |
| **AI Red Teaming (OWASP LLM & Agents)** | Automated adversarial probing (`red_team()` in DeepEval / `promptfoo redteam run`) for prompt injection, jailbreaks & PII leakage. | Block PR merges if any `pii:direct` or `prompt-extraction` attack succeeds against your AI assistant. |
