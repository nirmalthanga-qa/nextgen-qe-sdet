import type { SeedTrack } from "./types";

export const track03bCypress: SeedTrack = {
  slug: "cypress-e2e-automation",
  title: "End-to-End Automation Engineering (Cypress Stream)",
  description:
    "Elective Step 03 stream for engineers working with or interviewing for Cypress teams: in-browser architecture, Command Queue & retry-ability, cy.intercept(), cy.session(), cy.origin(), cy.request() + cy.task() PostgreSQL checks, Component Testing, CI, and Playwright vs. Cypress.",
  orderIndex: 11,
  isPublished: true,
  lessons: [
    {
      slug: "cypress-architecture-setup-and-runner",
      title: "Cypress Architecture, Setup & Time-Travel Runner",
      orderIndex: 1,
      isPublished: true,
      contentMd: `### Why Learn Cypress in a Playwright-First Roadmap?
Our platform is **Playwright-first** because Playwright leads modern greenfield enterprise hiring (native \`async/await\`, multi-tab/multi-user isolation, WebKit support, and free CI sharding). However, **thousands of React, Angular, and Vue engineering teams still run production Cypress suites** — and Senior SDET interviews frequently ask you to compare **Cypress vs. Playwright** or maintain an existing Cypress repo.

This elective Step 03 stream teaches you **production Cypress (v13+/v14+)** accurately from official Cypress documentation so you can build, debug, and interview confidently on both frameworks!

---

### How Cypress Works Under the Hood (In-Browser Same-Loop Architecture)
Unlike legacy Selenium (which sends slow HTTP JSON commands over WebDriver) and unlike Playwright (which drives the browser externally via WebSocket/CDP), **Cypress executes your test code directly inside the same browser run-loop as your web application**, paired with a lightweight **Node.js backend proxy** sitting behind the browser.

\`\`\`mermaid
flowchart LR
  subgraph Browser["Single Browser Window"]
    App["Your Web App (iframe)"] <-->|"Same JS Run-Loop · Direct DOM & Window Access"| Spec["Cypress Spec Runner"]
  end
  Spec <-->|"WebSocket Bridge"| Node["Cypress Node.js Process (Proxy)"]
  Node <-->|"cy.intercept() / Network Layer"| API["Backend API Server"]
  Node <-->|"cy.task() / cy.exec()"| DB["PostgreSQL / Filesystem"]
\`\`\`

#### What This Architecture Gives You (and Its Trade-Offs)
| Capability | Why It Happens | Practical Impact for QA |
| :--- | :--- | :--- |
| **Time-Travel Debugging** | Cypress takes live DOM snapshots at every command inside the browser | Hover any step in the Command Log to inspect the exact DOM *before* and *after* a click |
| **Direct App Access** | Test code shares the browser runtime | You can inspect \`window\`, \`localStorage\`, network stubs, and Redux/Zustand store directly |
| **Native \`cy.intercept()\`** | Built-in Node.js HTTP proxy sees every request | Spy on real API calls or stub \`500\` errors deterministically with zero external proxy |
| **Single-Tab Boundary** | Cypress lives inside one browser tab's run-loop | Cannot natively drive 2 simultaneous browser tabs/windows (use \`cy.origin()\` or link inspection) |

---

### Project Structure & \`cypress.config.ts\`
Install Cypress with TypeScript support:

\`\`\`bash
npm install -D cypress typescript
npx cypress open   # Interactive Time-Travel Test Runner
npx cypress run    # Headless CLI execution for CI/CD
\`\`\`

Key folders created automatically:
- \`cypress.config.ts\` — Central config (\`baseUrl\`, timeouts, retries, \`setupNodeEvents\` for \`cy.task()\`).
- \`cypress/e2e/\` — End-to-End specs (\`*.cy.ts\`).
- \`cypress/support/commands.ts\` — Custom reusable commands (\`cy.loginAsLearner()\`).
- \`cypress/fixtures/\` — Static JSON mock payloads (\`tracks.json\`, \`user.json\`).`,
      codeSnippet: `// cypress.config.ts — Production TypeScript configuration
import { defineConfig } from "cypress";

export default defineConfig({
  e2e: {
    baseUrl: "http://localhost:3000",
    specPattern: "cypress/e2e/**/*.cy.ts",
    viewportWidth: 1280,
    viewportHeight: 800,
    defaultCommandTimeout: 8000,
    retries: {
      runMode: 2,   // Retry flaky CI runs up to 2 times
      openMode: 0,  // Fail immediately while debugging locally
    },
    video: false,
    screenshotOnRunFailure: true,
    setupNodeEvents(on, config) {
      // Register Node-side tasks (DB cleanup, seeding, log capture)
      on("task", {
        log(message: string) {
          console.log("[CYPRESS TASK]", message);
          return null;
        },
      });
      return config;
    },
  },
});`,
    },
    {
      slug: "cypress-command-queue-retryability-and-aliases",
      title: "The Asynchronous Command Queue, Retry-ability & Aliases",
      orderIndex: 2,
      isPublished: true,
      contentMd: `### The #1 Concept Every Cypress Engineer Must Master
Coming from JavaScript or Playwright, beginners often try to write \`const title = await cy.get("h1").text()\` in Cypress — **and it completely fails!**

Why? Because **Cypress commands are NOT standard JavaScript Promises**. Instead, every \`cy.*\` call synchronously **enqueues** a step into Cypress's internal **serial Command Queue**, and Cypress executes that queue one step at a time *after* your test function finishes queuing commands.

\`\`\`mermaid
flowchart LR
  S1["1. Spec runs synchronously"] --> Q["2. Enqueues commands into Serial Queue"]
  Q --> C1["cy.visit('/roadmap')"]
  C1 --> C2["cy.get('[data-cy=track-card]')"]
  C2 --> C3[".should('have.length.gte', 8)"]
  C3 -->|"Auto-retries query until true or timeout"| Pass["Test Passes"]
\`\`\`

---

### Mistake vs. Best Practice: Working with the Command Queue
| Mistake (Breaks in Cypress!) | Best Practice (Idiomatic Cypress) | Why It Matters |
| :--- | :--- | :--- |
| \`const btn = cy.get("button"); btn.click();\` | \`cy.get("button").click();\` | \`cy.get()\` returns a Chainable queue object, NOT a DOM element |
| \`await cy.visit("/roadmap")\` | Chain commands or use \`.then()\` / \`.as()\` | Mixing \`async/await\` with \`cy.*\` breaks Cypress's serial queue & logging |
| Putting \`let count = 0\` outside \`cy.get()\` and reading it immediately | Use \`.then(($el) => ...)\` or **Aliases** (\`.as("total")\`) | Plain JS variables execute *before* the queued \`cy.*\` commands run! |
| \`cy.wait(3000)\` to wait for UI updates | \`cy.get("[data-cy=status]").should("contain", "Saved")\` | Hard sleeps are slow and flaky; \`.should()\` auto-retries cleanly |

---

### Understanding Automatic Retry-ability (Queries vs. Actions)
In Cypress v12+, commands are cleanly split into **Queries** and **Actions**:
1. **Queries** (\`cy.get()\`, \`cy.contains()\`, \`.find()\`, \`.filter()\`, \`.its()\`, \`.invoke()\`): Safe to re-run! If a following \`.should()\` assertion fails, Cypress automatically **re-runs the entire chain of queries from the start** until the assertion passes or \`defaultCommandTimeout\` expires. This eliminates stale-element errors in React/Next.js re-renders!
2. **Actions** (\`.click()\`, \`.type()\`, \`.clear()\`, \`.select()\`, \`cy.request()\`): **Never retried** because clicking "Submit Order" twice could charge a customer twice! Cypress waits for the element to become **actionable** (visible, not disabled, not covered, not animating), executes the action once, and moves on.

### Sharing Values Safely with Aliases (\`.as()\`)
Use \`.as("aliasName")\` to store DOM queries, fixture JSON, or intercepted API calls so you can reuse them via \`@aliasName\` (notice: use classic \`function () {}\` instead of arrow functions if reading \`this.aliasName\`, or read via \`cy.get("@aliasName")\`).`,
      codeSnippet: `// cypress/e2e/command-queue-and-aliases.cy.ts
describe("Command Queue, Retry-ability & Aliases", () => {
  it("reads dynamic DOM values safely without breaking the queue", () => {
    cy.visit("/roadmap");

    // 1. Queries + assertions retry together cleanly (no stale DOM errors)
    cy.get("[data-cy='roadmap-track-card']")
      .should("have.length.at.least", 8)
      .first()
      .find("h3")
      .invoke("text")
      .as("firstTrackTitle");

    // 2. Consume the stored alias later in the queue
    cy.get<string>("@firstTrackTitle").then((title) => {
      expect(title.trim()).to.not.be.empty;
      cy.log(\`Verified first milestone: \${title.trim()}\`);
    });

    // 3. Scope nested assertions cleanly using .within()
    cy.get("[data-cy='step-03-card']").within(() => {
      cy.contains("button", "Playwright").should("have.attr", "aria-pressed", "true");
      cy.contains("button", "Cypress").click();
      cy.contains("button", "Cypress").should("have.attr", "aria-pressed", "true");
    });
  });
});`,
    },
    {
      slug: "cypress-locators-interactions-shadowdom-and-origin",
      title: "Resilient Locators, Forms, Shadow DOM & cy.origin()",
      orderIndex: 3,
      isPublished: true,
      contentMd: `### Locator Priority in Production Cypress Suites
Just like in Playwright, brittle auto-generated CSS selectors (\`.btn-indigo-600 > div:nth-child(2)\`) break every time a designer tweaks Tailwind utility classes. Official Cypress best practices recommend:

1. **Dedicated test hooks:** \`data-cy="submit-login"\` or \`data-testid="submit-login"\` (completely decoupled from CSS styling and copy changes).
2. **Accessible Testing Library queries (\`@testing-library/cypress\`):** \`cy.findByRole("button", { name: /sign in/i })\` and \`cy.findByLabelText(/email/i)\` — tests accessibility and user-facing labels just like Playwright!
3. **Scoped text matching:** \`cy.contains("button", "Save Track")\` (always include the element tag or parent container so you don't match unrelated paragraphs).

---

### Handling Modern UI Edge Cases in Cypress
| Edge Case | Official Cypress Solution | Fresher-Friendly Explanation |
| :--- | :--- | :--- |
| **Shadow DOM (Web Components)** | Enable \`includeShadowDom: true\` in \`cypress.config.ts\` or chain \`.shadow().find(...)\` | Tells Cypress to look inside encapsulated Web Component shadow roots |
| **Cross-Origin SSO (Auth0 / Okta / Stripe)** | \`cy.origin("https://auth.example.com", () => { ... })\` | Browser security normally blocks scripts on Domain A from touching Domain B; \`cy.origin()\` injects Cypress cleanly into Domain B |
| **Links Opening New Tabs (\`target="_blank"\`)** | Assert \`have.attr("href")\` + \`invoke("removeAttr", "target").click()\` | Because Cypress runs inside 1 tab, removing \`target="_blank"\` opens the destination in the same tab so you can test it |
| **Native \`alert()\` / \`confirm()\` Dialogs** | \`cy.on("window:confirm", (text) => { expect(text)...; return true; })\` | Cypress auto-accepts alerts/confirms; register a listener *before* clicking to assert the message or return \`false\` to cancel |
| **File Uploads** | Built-in \`.selectFile("cypress/fixtures/report.json")\` | Native Cypress command supporting single files, drag-and-drop (\`action: "drag-drop"\`), and in-memory buffers |

---

### Deep Dive: \`cy.origin()\` for Cross-Domain Flows
Historically, Cypress could only visit one superdomain per test — a major headache for **SSO Login (Okta / Auth0 / Google OAuth)** and external payment redirects. Modern Cypress solves this with **\`cy.origin()\`**:
- Pass any dynamic variables from your main test into the \`cy.origin()\` callback using the **\`{ args: { email, password } }\`** option (closures cannot cross origin boundaries!).
- Combine \`cy.origin()\` inside \`cy.session()\` so external SSO login runs **once** and gets cached for the entire spec.`,
      codeSnippet: `// cypress/e2e/locators-shadow-and-origin.cy.ts
describe("Resilient Locators, Shadow DOM & Cross-Origin SSO", () => {
  it("handles Shadow DOM, file upload, and same-tab external link verification", () => {
    cy.visit("/playground");

    // 1. Shadow DOM traversal
    cy.get("[data-testid='shadow-host']")
      .shadow()
      .find("button")
      .click();

    // 2. Native confirm dialog verification
    cy.on("window:confirm", (message) => {
      expect(message).to.include("Confirm");
      return true;
    });

    // 3. New-tab link workaround (single-tab Cypress rule)
    cy.get("a[target='_blank']")
      .first()
      .should("have.attr", "href")
      .and("match", /^https?:\\/\\//);

    // 4. Native file upload using Buffer or fixture path
    cy.get("input[type='file']").selectFile(
      {
        contents: Cypress.Buffer.from("qe-sample-upload"),
        fileName: "evidence.txt",
        mimeType: "text/plain",
      },
      { force: true }
    );
  });

  it("completes third-party SSO login using cy.origin()", () => {
    const creds = { email: "learner@nextgenqe.dev", pass: "Learner@1234" };
    cy.visit("/login");
    cy.get("[data-cy='sso-login-btn']").click();

    // Pass variables explicitly via args — JS closures cannot cross browser origins
    cy.origin("https://sso.example-idp.test", { args: creds }, ({ email, pass }) => {
      cy.get("input[name='email']").type(email);
      cy.get("input[name='password']").type(pass, { log: false });
      cy.contains("button", "Continue").click();
    });

    cy.url().should("include", "/roadmap");
  });
});`,
    },
    {
      slug: "cypress-custom-commands-pom-fixtures-and-sessions",
      title: "Custom Commands, App Actions, Fixtures & cy.session()",
      orderIndex: 4,
      isPublished: true,
      contentMd: `### Scaling a Cypress Framework Cleanly
When your suite grows past 30 specs, copy-pasting login forms and locator chains into every test makes maintenance painful. Senior Cypress SDETs combine **three proven patterns**:

1. **Typed Custom Commands (\`Cypress.Commands.add\`):** Great for cross-cutting capabilities used everywhere (\`cy.loginByApi()\`, \`cy.getBySel("submit")\`, \`cy.seedTrack()\`). Always declare TypeScript signatures in \`cypress/support/index.d.ts\` so IntelliSense works across your IDE!
2. **Page Objects vs. App Actions:**
   - **Page Object Model (POM)** wraps page locators and user steps in clean classes (\`LoginPage.submit()\`) — familiar across teams and easy for freshers to navigate.
   - **App Actions** (a Cypress-specific pattern) bypass slow UI setup steps by calling your app's API or state layer directly (e.g., logging in via \`cy.request("POST", "/api/auth/login")\` instead of typing into the login form 50 times!).
3. **Test Data Fixtures (\`cy.fixture()\`):** Keep reusable JSON payloads inside \`cypress/fixtures/\` rather than hardcoding 100-line JSON blobs inside spec files.

---

### Fast, Isolated Auth Caching with \`cy.session()\`
Cypress automatically clears cookies, \`localStorage\`, and \`sessionStorage\` before every \`it()\` test (test isolation). Typing into a login form in \`beforeEach()\` for 60 tests wastes minutes!

**\`cy.session(id, setup, { validate, cacheAcrossSpecs })\`** solves this cleanly (Cypress's equivalent of Playwright's \`storageState\`):

\`\`\`mermaid
flowchart TD
  Start["Test calls cy.loginAs('learner')"] --> Check{"Cached session exists for 'learner'?"}
  Check -->|"No (First Test)"| Setup["Run setup(): POST /api/auth/login"]
  Setup --> Save["Snapshot cookies & localStorage"]
  Check -->|"Yes (Tests 2..60)"| Restore["Restore cookies in ~15ms!"]
  Restore --> Validate["validate(): GET /api/auth/me === 200"]
  Validate -->|"Valid"| Ready["Test starts authenticated immediately"]
  Validate -->|"Expired (401)"| Setup
\`\`\`

> **Important Rule:** Always navigate with \`cy.visit("/roadmap")\` *after* \`cy.session()\` finishes, because \`cy.session()\` intentionally clears the page to \`about:blank\` after saving/restoring so no stale DOM leaks between tests!`,
      codeSnippet: `// cypress/support/commands.ts — Typed Custom Commands + cy.session()
declare global {
  namespace Cypress {
    interface Chainable {
      getBySel(selector: string): Chainable<JQuery<HTMLElement>>;
      loginBySession(email: string, password: string): Chainable<void>;
    }
  }
}

Cypress.Commands.add("getBySel", (selector: string) => {
  return cy.get(\`[data-cy="\${selector}"]\`);
});

Cypress.Commands.add("loginBySession", (email: string, password: string) => {
  cy.session(
    ["auth-session", email],
    () => {
      // Fast API login inside setup — no UI form typing needed!
      cy.request({
        method: "POST",
        url: "/api/auth/login",
        body: { email, password },
      })
        .its("status")
        .should("eq", 200);
    },
    {
      // Verify the cached HttpOnly cookie is still valid before restoring
      validate() {
        cy.request("/api/auth/me").its("status").should("eq", 200);
      },
      cacheAcrossSpecs: true,
    }
  );
});

export {};`,
    },
    {
      slug: "cypress-network-intercept-stubbing-and-spying",
      title: "Network Control with cy.intercept(): Spying, Stubbing & Aliasing",
      orderIndex: 5,
      isPublished: true,
      contentMd: `### Why \`cy.intercept()\` Is Cypress's Superpower
Because Cypress routes browser traffic through its built-in Node.js proxy, **\`cy.intercept()\`** gives you complete deterministic control over every \`fetch\` and \`XHR\` request — both **spying** on real backend calls AND **stubbing** edge-case responses.

#### 3 Core Modes of \`cy.intercept()\`
| Mode | Syntax | When Senior SDETs Use It |
| :--- | :--- | :--- |
| **1. Spying (Real Backend)** | \`cy.intercept("GET", "/api/tracks").as("getTracks")\` | Wait deterministically for real API completion (\`cy.wait("@getTracks")\`) instead of \`cy.wait(3000)\`, AND assert both HTTP status and UI render! |
| **2. Stubbing (Mock Response)** | \`cy.intercept("GET", "/api/tracks", { statusCode: 500, body: { error: "DB down" } })\` | Test error banners, empty states, loading spinners (\`delay: 1500\`), and rate-limit (\`429\`) UX without breaking staging |
| **3. Response Modification** | \`cy.intercept("GET", "/api/tracks", (req) => { req.continue((res) => { ... }); })\` | Let the real server respond, then tweak a single field (e.g., inject a feature flag or edge-case title) before it hits the browser |

---

### Golden Rules to Avoid Flaky \`cy.intercept()\` Tests
1. **Always register \`cy.intercept()\` BEFORE the action that triggers the request** (e.g., *before* \`cy.visit()\` or *before* \`cy.click()\`). Registering it afterward creates a race condition!
2. **Inspect the full interception object** via \`cy.wait("@createTrack").then((interception) => { ... })\` to verify both the outgoing request payload (\`interception.request.body\`) AND the server response (\`interception.response?.statusCode\`).
3. **Never stub everything in E2E tests:** Use **stubbing** for negative UI states (\`500\`, \`403\`, empty lists, slow networks), and use **spying** against the real backend + database for critical End-to-End happy paths so you catch real API contract breaks!`,
      codeSnippet: `// cypress/e2e/network-intercept.cy.ts
describe("Deterministic Network Control with cy.intercept()", () => {
  it("spies on real search API and asserts both payload and UI", () => {
    // 1. Register BEFORE triggering the request
    cy.intercept("GET", "/api/search?q=*").as("searchApi");

    cy.visit("/");
    cy.get("input[type='search']").type("PostgreSQL");

    // 2. Wait deterministically for the real HTTP response
    cy.wait("@searchApi").then(({ request, response }) => {
      expect(request.url).to.include("q=PostgreSQL");
      expect(response?.statusCode).to.eq(200);
      expect(response?.body.lessons.length).to.be.greaterThan(0);
    });
  });

  it("stubs a 500 server failure to verify graceful error UX", () => {
    cy.intercept("POST", "/api/ai/rag", {
      statusCode: 500,
      delay: 300,
      body: { error: "Vector store temporarily unavailable" },
    }).as("ragFailure");

    cy.visit("/ai-lab");
    cy.get("input[placeholder*='Ask']").type("What is ACID?");
    cy.contains("button", /Search|Ask/i).click();

    cy.wait("@ragFailure");
    cy.get("[role='alert']").should("contain.text", "Vector store temporarily unavailable");
  });
});`,
    },
    {
      slug: "cypress-api-request-and-task-db-validation",
      title: "API Testing (cy.request) & PostgreSQL Validation via cy.task()",
      orderIndex: 6,
      isPublished: true,
      contentMd: `### Full-Stack Hybrid Testing in Cypress (UI + API + PostgreSQL)
A common myth is that *"Cypress can only do UI tests."* In reality, Senior SDETs build full-stack Cypress checks combining:
1. **\`cy.request()\`** — Sends direct HTTP requests (REST & GraphQL) from the Cypress Node process (automatically attaches browser cookies and ignores CORS!).
2. **\`cy.task()\`** — Bridges from the browser spec into **Node.js** inside \`cypress.config.ts\`, letting you run real **\`pg.Pool\` PostgreSQL queries**, seed test rows, assert DB persistence, and clean up test artifacts!

\`\`\`mermaid
sequenceDiagram
  participant Spec as Cypress Spec (Browser)
  participant API as Next.js API (/api/tracks)
  participant Node as setupNodeEvents (Node.js)
  participant DB as PostgreSQL 16
  Spec->>API: cy.request("POST", "/api/tracks") -> 201 Created
  Spec->>Node: cy.task("db:findTrackBySlug", slug)
  Node->>DB: SELECT id, slug, is_published FROM tracks WHERE slug = $1
  DB-->>Node: Row returned
  Node-->>Spec: Returns row JSON to Cypress assertion
  Spec->>Node: cy.task("db:deleteTrackBySlug", slug)
\`\`\`

---

### Crucial \`cy.request()\` Rule for Negative & RBAC Tests (\`401\` / \`403\` / \`400\`)
By default, **\`cy.request()\` automatically fails the test on any non-2xx/3xx status code**. When testing negative validation (\`400\`), unauthenticated access (\`401\`), or Learner-vs-Admin RBAC (\`403\`), you **must** pass **\`failOnStatusCode: false\`**!

### Why You MUST Use \`cy.task()\` for PostgreSQL (Never \`import pg\` in a Spec!)
Because your Cypress spec compiles and runs **inside the browser**, you cannot import Node-only modules like \`pg\` or \`fs\` directly inside \`*.cy.ts\`. Instead:
- Define parameterized PostgreSQL queries inside \`setupNodeEvents(on)\` in \`cypress.config.ts\`.
- Call them cleanly from any test via \`cy.task("db:queryTrack", slug)\`!`,
      codeSnippet: `// 1. Inside cypress.config.ts -> setupNodeEvents(on, config)
/*
import { Pool } from "pg";
const pool = new Pool({ connectionString: process.env.DATABASE_URL });

on("task", {
  async "db:findTrackBySlug"(slug: string) {
    const res = await pool.query(
      "SELECT id, slug, title, is_published FROM tracks WHERE slug = $1",
      [slug]
    );
    return res.rows[0] ?? null;
  },
  async "db:deleteTrackBySlug"(slug: string) {
    await pool.query("DELETE FROM tracks WHERE slug = $1", [slug]);
    return null; // cy.task MUST return a serializable value or null (never undefined!)
  },
});
*/

// 2. Inside cypress/e2e/api-and-db.cy.ts
describe("Hybrid API RBAC + PostgreSQL Verification", () => {
  it("blocks unauthenticated POST /api/tracks with 401", () => {
    cy.request({
      method: "POST",
      url: "/api/tracks",
      failOnStatusCode: false, // Required for 4xx/5xx negative tests!
      body: { slug: "unauth-test", title: "Should Fail", description: "RBAC test" },
    }).then((res) => {
      expect(res.status).to.eq(401);
    });
  });

  it("verifies Admin-created track persists in PostgreSQL via cy.task()", () => {
    const slug = \`cy-track-\${Date.now()}\`;
    cy.loginBySession("admin@nextgenqe.dev", Cypress.env("ADMIN_PASSWORD"));

    cy.request("POST", "/api/tracks", {
      slug,
      title: "Cypress Hybrid Track",
      description: "Created via API and verified in PostgreSQL",
      orderIndex: 99,
      isPublished: true,
    })
      .its("status")
      .should("eq", 201);

    // Bridge to Node.js pg.Pool to confirm database row exists
    cy.task<{ slug: string; is_published: boolean } | null>("db:findTrackBySlug", slug).then(
      (row) => {
        expect(row).to.not.be.null;
        expect(row?.slug).to.eq(slug);
        expect(row?.is_published).to.eq(true);
      }
    );

    // Deterministic teardown
    cy.task("db:deleteTrackBySlug", slug);
  });
});`,
    },
    {
      slug: "cypress-component-a11y-and-ci",
      title: "Component Testing (cy.mount), Accessibility (cypress-axe) & CI/CD",
      orderIndex: 7,
      isPublished: true,
      contentMd: `### Where Cypress Shines Brightest: Component Testing (\`cy.mount()\`)
One of Cypress's standout strengths is **real-browser Component Testing**. Instead of testing a React button or search bar inside a fake JSDOM environment (like Jest) or spinning up an entire Next.js server + database, **\`cy.mount(<Component />)\`** mounts a single React, Vue, or Angular component inside a **real Chrome/Firefox browser** in milliseconds!

- Verify real CSS layout, Tailwind dark mode, focus rings, keyboard navigation, and click handlers with the full **Time-Travel Debugger**.
- Ideal for Shift-Left collaboration with frontend engineers on Design Systems and complex form widgets.

---

### Automated WCAG 2.1 AA Accessibility with \`cypress-axe\`
Just like \`@axe-core/playwright\`, Cypress integrates with Deque's **\`axe-core\`** via **\`cypress-axe\`**:
1. Visit the route (\`cy.visit("/roadmap")\`).
2. Call \`cy.injectAxe()\` once the page renders.
3. Call \`cy.checkA11y(undefined, { runOnly: { type: "tag", values: ["wcag2a", "wcag2aa", "wcag21aa"] } })\`.

---

### Running Cypress in Docker & GitHub Actions CI
Official Cypress Docker images (**\`cypress/included:14.0.0\`**) bundle Node.js, Chromium, Firefox, Edge, and OS display libraries (\`xvfb\`) pre-installed so you never fight missing Linux shared libraries in CI!

#### Parallelization Reality Check in CI
| Parallelization Strategy | How It Works | Cost / Note |
| :--- | :--- | :--- |
| **Cypress Cloud (\`--record --parallel\`)** | Official managed orchestration, smart spec load-balancing, Flake Detection & Replay | Paid SaaS beyond free tier |
| **Free GitHub Actions Matrix** | Split specs manually across matrix jobs (e.g., \`--spec "cypress/e2e/auth/**"\` vs. \`"cypress/e2e/ui/**"\`) or use open-source \`cypress-split\` | $0 extra SaaS cost! |`,
      codeSnippet: `// 1. Component Test: src/components/BrandLogo.cy.tsx
/*
import { BrandLogo } from "./BrandLogo";

describe("<BrandLogo /> Component", () => {
  it("renders accessible SVG artwork", () => {
    cy.mount(<BrandLogo className="h-10 w-10" />);
    cy.get("svg").should("be.visible").and("have.attr", "aria-hidden", "true");
  });
});
*/

// 2. Accessibility Test: cypress/e2e/a11y.cy.ts
/*
import "cypress-axe";

describe("WCAG 2.1 AA Audit", () => {
  it("has zero critical accessibility violations on /roadmap", () => {
    cy.visit("/roadmap");
    cy.injectAxe();
    cy.checkA11y(undefined, {
      runOnly: { type: "tag", values: ["wcag2a", "wcag2aa", "wcag21aa"] },
    });
  });
});
*/

// 3. GitHub Actions Workflow Snippet (.github/workflows/cypress.yml)
const githubActionsYaml = \`name: Cypress E2E Gate
on: [pull_request]
jobs:
  cypress-e2e:
    runs-on: ubuntu-latest
    container:
      image: cypress/included:14.0.0
    steps:
      - uses: actions/checkout@v4
      - run: npm ci
      - run: npx cypress run --browser chrome --spec "cypress/e2e/**/*.cy.ts"
      - uses: actions/upload-artifact@v4
        if: failure()
        with:
          name: cypress-screenshots
          path: cypress/screenshots
\`;
export { githubActionsYaml };`,
    },
    {
      slug: "playwright-vs-cypress-decision-and-migration",
      title: "Playwright vs. Cypress: Architecture Trade-Offs & Migration Guide",
      orderIndex: 8,
      isPublished: true,
      contentMd: `### The Senior SDET Decision Matrix: Playwright vs. Cypress
In 2025–2026 interviews, **"Why would you choose Playwright over Cypress (or vice versa)?"** is one of the top architectural questions asked to Senior SDET and QA Lead candidates. Never give a fanboy answer — give an **objective engineering trade-off analysis**!

| Criterion | Playwright (Primary · Recommended) | Cypress (Elective Stream) |
| :--- | :--- | :--- |
| **Execution Architecture** | Out-of-process over persistent **WebSocket / CDP** | In-browser same run-loop + **Node.js proxy** |
| **Async Coding Style** | Standard JS/TS **\`async/await\`** & Promises | Custom serial **Command Queue** (\`.then()\` / \`.as()\`) |
| **Multi-Tab, Popups & Multi-User** | **Native first-class** (multiple \`BrowserContext\`s in 1 test!) | Single-tab limitation (workarounds required) |
| **Browser Engine Coverage** | Chromium, Firefox, **WebKit (Safari)**, Mobile emulation | Chromium, Firefox, Electron (no real WebKit/Safari parity) |
| **Parallelism & CI Sharding** | **100% Free built-in** (\`--workers\`, \`--shard=1/4\`, blob merge) | Official dynamic parallelization requires **Cypress Cloud** (or community \`cypress-split\`) |
| **Component Testing** | Experimental CT | **Mature, battle-tested** \`cy.mount()\` for React/Vue/Angular |
| **Debugging Experience** | **Trace Viewer** (DOM snapshots, network, console, source timeline) | **Interactive Time-Travel Runner** (instant live reload while authoring) |
| **API & DB Testing** | Native \`APIRequestContext\` + direct \`import { Pool } from "pg"\` in spec | \`cy.request()\` + \`cy.task()\` bridge to Node.js |
| **AI Ecosystem (2026)** | Native **Playwright MCP (\`@playwright/mcp\`)** accessibility-tree automation | Community MCP wrappers; smaller native AI agent ecosystem |

---

### When to Choose Which?
- **Choose Playwright (Default for Modern Teams):** Multi-role SaaS apps (Admin + Learner simultaneously), Safari/WebKit compliance, heavy API + DB + UI hybrid testing, cost-efficient CI sharding on GitHub Actions, and AI-Driven QE with Playwright MCP.
- **Keep or Choose Cypress:** Frontend teams heavily invested in **React/Vue Component Testing**, mature existing Cypress codebases with high ROI where a rewrite isn't justified, or frontend developers who love live interactive TDD inside the Cypress browser runner.

---

### Quick Translation Cheat Sheet (Migrating Cypress → Playwright)
| Cypress Command | Playwright Equivalent |
| :--- | :--- |
| \`cy.visit("/roadmap")\` | \`await page.goto("/roadmap")\` |
| \`cy.get("[data-cy='save']").click()\` | \`await page.getByTestId("save").click()\` |
| \`cy.contains("button", "Submit")\` | \`page.getByRole("button", { name: "Submit" })\` |
| \`cy.get("h1").should("be.visible")\` | \`await expect(page.locator("h1")).toBeVisible()\` |
| \`cy.intercept("GET", "/api/tracks").as("t")\` + \`cy.wait("@t")\` | \`const resPromise = page.waitForResponse("**/api/tracks"); ... await resPromise;\` |
| \`cy.session("admin", ...)\` | \`storageState: "playwright/.auth/admin.json"\` |
| \`cy.task("db:findTrack", slug)\` | Direct \`await dbPool.query(...)\` inside Playwright fixture! |`,
      codeSnippet: `// Side-by-side translation: Same E2E flow in Cypress vs. Playwright

// --- CYPRESS ---
/*
it("searches and verifies track via real API", () => {
  cy.intercept("GET", "/api/search*").as("search");
  cy.visit("/");
  cy.get("input[type='search']").type("Docker");
  cy.wait("@search").its("response.statusCode").should("eq", 200);
  cy.contains("Docker").should("be.visible");
});
*/

// --- PLAYWRIGHT ---
/*
test("searches and verifies track via real API", async ({ page }) => {
  await page.goto("/");
  const responsePromise = page.waitForResponse(
    (res) => res.url().includes("/api/search") && res.status() === 200
  );
  await page.getByRole("searchbox").fill("Docker");
  await responsePromise;
  await expect(page.getByText("Docker").first()).toBeVisible();
});
*/`,
      quiz: {
        title: "Cypress Architecture & Patterns Quiz",
        questions: [
          {
            question:
              "Why does `const text = cy.get('h1').text()` fail in Cypress?",
            options: [
              "Because Cypress does not support reading text from heading tags",
              "Because Cypress commands are NOT synchronous return values or standard Promises — they enqueue steps into a serial Command Queue consumed via `.then()` or aliases",
              "Because `h1` elements are always inside Shadow DOM",
              "Because `cy.get()` only works inside `cy.origin()`",
            ],
            correctIndex: 1,
            explanation:
              "Cypress commands return a Chainable object that queues execution serially. Read values asynchronously using `.invoke('text').then(...)` or `.as('alias')`.",
          },
          {
            question:
              "How should a Cypress test query PostgreSQL directly using the `pg` library?",
            options: [
              "Import `pg` directly at the top of `cypress/e2e/orders.cy.ts`",
              "Use `cy.intercept('SQL', ...)` to intercept PostgreSQL TCP packets",
              "Register a Node-side handler in `setupNodeEvents(on)` inside `cypress.config.ts` and invoke it via `cy.task()`",
              "Store SQL credentials in `window.localStorage` and run `fetch()`",
            ],
            correctIndex: 2,
            explanation:
              "Cypress specs execute inside the browser where Node modules like `pg` cannot run. `cy.task()` bridges safely into Node.js inside `cypress.config.ts`.",
          },
          {
            question:
              "When testing an unauthenticated `POST /api/tracks` request expecting HTTP `401` with `cy.request()`, which option is required?",
            options: [
              "`retryOnStatusCodeFailure: true`",
              "`failOnStatusCode: false`",
              "`includeShadowDom: true`",
              "`cacheAcrossSpecs: true`",
            ],
            correctIndex: 1,
            explanation:
              "By default, `cy.request()` fails on any non-2xx/3xx status. Passing `failOnStatusCode: false` lets your test assert `400`, `401`, `403`, or `404` responses cleanly.",
          },
        ],
      },
    },
  ],
};
