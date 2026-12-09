import type { SeedInterviewQuestion } from "./interview-questions";

export const interviewQuestionsCypress: SeedInterviewQuestion[] = [
  {
    category: "Cypress E2E Automation",
    difficulty: "FOUNDATIONAL",
    question:
      "How does Cypress's architecture differ from Selenium WebDriver and Playwright?",
    answerMd: `- **Selenium WebDriver:** Sends stateless HTTP commands over the network to a browser driver binary, which forwards them to the browser (extra network hops + explicit wait management).
- **Playwright:** Runs out-of-process in Node.js and communicates directly with Chromium, Firefox, and WebKit over a single persistent **WebSocket / CDP** connection (full multi-tab, multi-context, and native \`async/await\`).
- **Cypress:** Executes your test code **inside the exact same browser run-loop as your web app**, backed by a lightweight **Node.js proxy**. This enables instant **Time-Travel DOM snapshots** and native network interception, at the trade-off of single-tab boundaries and a custom Command Queue.`,
    followUpTip:
      "Always pair the architectural difference with one real-world pro (Time-Travel DOM snapshots / direct app access) and one trade-off (single-tab boundary / no native WebKit parity).",
  },
  {
    category: "Cypress E2E Automation",
    difficulty: "FOUNDATIONAL",
    question:
      "Why can't you use `async/await` or assign `const btn = cy.get('button')` directly in Cypress?",
    answerMd: `Cypress commands do **not** return DOM elements or standard ES6 Promises — they synchronously **enqueue** commands into Cypress's internal **serial Command Queue**.
- If you write \`let title = ""; cy.get("h1").then($el => title = $el.text()); console.log(title);\`, \`console.log\` runs immediately *before* the queue even starts, printing \`""\`!
- **Correct approach:** Chain assertions (\`.should()\`), process values inside \`.then()\`, or store reusable values with **Aliases (\`.as("title")\`)** and read them via \`cy.get("@title")\`.`,
    codeExample: `cy.get("h1").invoke("text").as("headingText");
cy.get<string>("@headingText").then((text) => {
  expect(text.trim()).to.equal("Learning Roadmap");
});`,
  },
  {
    category: "Cypress E2E Automation",
    difficulty: "SENIOR",
    question:
      "Explain Retry-ability in Cypress v12+: which commands retry automatically and which do NOT?",
    answerMd: `- **Queries retry (\`cy.get()\`, \`cy.contains()\`, \`.find()\`, \`.filter()\`, \`.its()\`, \`.invoke()\`):** If a chained \`.should()\` assertion fails, Cypress re-executes the entire query chain from the root until the assertion passes or \`defaultCommandTimeout\` expires — eliminating stale DOM detachment errors in React/Next.js apps.
- **Actions NEVER retry (\`.click()\`, \`.type()\`, \`.select()\`, \`cy.request()\`):** Actions can change application state (like submitting a payment!). Cypress waits until the target is actionable, performs the action once, and does not repeat it if a downstream assertion fails.`,
    followUpTip:
      "Mention the classic anti-pattern: splitting a query chain with `.then()` breaks automatic retry-ability — prefer `.should((el) => { ... })` when you need a custom retrying callback assertion!",
  },
  {
    category: "Cypress E2E Automation",
    difficulty: "SENIOR",
    question:
      "How does `cy.intercept()` work, and how do you avoid race conditions when spying vs. stubbing APIs?",
    answerMd: `- **Spying (Real Backend):** \`cy.intercept("GET", "/api/tracks").as("getTracks")\` lets the real HTTP request hit your server while letting your test wait deterministically via \`cy.wait("@getTracks")\` and assert \`response.statusCode\`.
- **Stubbing (Controlled Edge Cases):** Supply a mock status/body/fixture (\`{ statusCode: 500, delay: 400 }\`) to verify error banners, empty states, and spinners without breaking staging.
- **Preventing Race Conditions:** Always register \`cy.intercept()\` **before** calling \`cy.visit()\` or clicking the button that fires the network call.`,
    codeExample: `cy.intercept("POST", "/api/progress").as("saveProgress");
cy.get("[data-cy='complete-btn']").click();
cy.wait("@saveProgress").its("response.statusCode").should("eq", 200);`,
  },
  {
    category: "Cypress E2E Automation",
    difficulty: "SENIOR",
    question:
      "How do you speed up authenticated test suites in Cypress without logging in through the UI before every test?",
    answerMd: `Use **\`cy.session(id, setup, { validate, cacheAcrossSpecs })\`** combined with **API login (\`cy.request()\`)**:
1. Inside \`setup()\`, call \`cy.request("POST", "/api/auth/login", ...)\` to set the session cookie in ~50ms (skipping UI form rendering).
2. Cypress snapshots cookies, \`localStorage\`, and \`sessionStorage\` once and restores them in ~15ms for every subsequent test.
3. Add a \`validate()\` callback calling \`cy.request("/api/auth/me")\` so expired sessions automatically re-authenticate.
4. Always call \`cy.visit("/target-route")\` *after* \`cy.session()\` because Cypress clears the page to \`about:blank\` between cached sessions.`,
  },
  {
    category: "Cypress E2E Automation",
    difficulty: "SENIOR",
    question:
      "How do you handle Cross-Origin authentication (Okta, Auth0, Google SSO) or multi-domain redirects in Cypress?",
    answerMd: `Because Cypress runs inside the browser, same-origin browser security historically blocked interacting with a second domain. Modern Cypress solves this with **\`cy.origin(domain, { args }, callback)\`**:
- Pass dynamic test data explicitly through **\`{ args: { email, password } }\`** (standard JavaScript closures cannot serialize across origin boundaries).
- Wrap the entire SSO flow inside **\`cy.session()\`** so your suite only visits the external Identity Provider once per run instead of before every single spec.`,
  },
  {
    category: "Cypress E2E Automation",
    difficulty: "SENIOR",
    question:
      "How do you validate PostgreSQL database rows or run Node.js scripts from a Cypress test?",
    answerMd: `Because Cypress specs execute in the browser, you cannot import \`pg\` or \`fs\` directly inside \`*.cy.ts\`. Instead, use **\`cy.task()\`**:
1. Register async task handlers inside \`setupNodeEvents(on, config)\` in \`cypress.config.ts\` using a parameterized \`pg.Pool\`.
2. Call \`cy.task("db:findOrder", orderId)\` from your spec and assert the returned JSON row.
3. Always return a serializable value or \`null\` from a task handler (returning \`undefined\` causes Cypress to throw an error intentionally to catch forgotten returns!).`,
  },
  {
    category: "Cypress E2E Automation",
    difficulty: "FOUNDATIONAL",
    question:
      "How do you test a link with `target='_blank'` or a new browser tab flow in Cypress?",
    answerMd: `Cypress intentionally runs in a single browser tab and does **not** natively control multiple tabs/windows. Senior engineers handle \`target="_blank"\` links in two clean ways:
1. **Same-tab navigation:** Assert the link has the expected \`href\` and \`target="_blank"\`, then strip the attribute via \`.invoke("removeAttr", "target").click()\` to open and verify the destination in the same tab.
2. **Direct HTTP check:** Read the \`href\` attribute and verify the external URL returns HTTP \`200\` using \`cy.request(href)\` without navigating away.
*(Note: If your product truly requires simultaneous multi-tab or two-user real-time chat testing, that is a clear architectural reason to choose **Playwright**!)*`,
  },
  {
    category: "Cypress E2E Automation",
    difficulty: "SENIOR",
    question:
      "What is Cypress Component Testing (`cy.mount()`), and how does it complement E2E tests?",
    answerMd: `**Cypress Component Testing** mounts an isolated frontend component (React, Vue, Angular, Svelte) directly inside a **real browser** without booting your full backend or database:
- Unlike Jest/JSDOM (fake DOM with no real CSS layout or focus behavior), \`cy.mount()\` verifies real responsive CSS, Tailwind dark mode, keyboard accessibility, and interactive state transitions with full Time-Travel debugging.
- It shifts UI validation far left in the Test Pyramid so slow full-stack E2E specs only need to cover critical end-to-end business journeys.`,
  },
  {
    category: "Cypress E2E Automation",
    difficulty: "LEAD",
    question:
      "As a Senior SDET / QA Lead, when would you recommend Playwright over Cypress — and when would you keep Cypress?",
    answerMd: `- **Recommend Playwright (Playwright-First Default):**
  - Complex SaaS flows needing **multi-tab, popups, iFrames, or multi-user simultaneous sessions** (e.g., Admin + Learner in one test).
  - Cross-engine coverage including **WebKit (Safari)**.
  - **Free native CI sharding** (\`--shard=1/4\`) and Blob Report merging on GitHub Actions without paying for Cypress Cloud.
  - Full-stack **UI + API + direct PostgreSQL + Playwright MCP** AI agent workflows in pure TypeScript \`async/await\`.
- **Keep or Choose Cypress:**
  - Teams with a healthy, high-ROI existing Cypress suite where rewriting adds zero business value.
  - Frontend-heavy squads prioritizing mature **React/Vue Component Testing (\`cy.mount()\`)** and live interactive TDD inside the Cypress runner.`,
    followUpTip:
      "Avoid tool tribalism! Show you evaluate total cost of ownership (CI parallelization fees, WebKit needs, team skill set, migration ROI) like a Lead engineer.",
  },
];
