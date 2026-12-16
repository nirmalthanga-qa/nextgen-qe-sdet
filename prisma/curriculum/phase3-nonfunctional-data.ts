import type { SeedTrack } from "./types";
import { track06PostgresqlSql } from "./track06-postgresql-sql";

export const phase3Tracks: SeedTrack[] = [
  {
    slug: "non-functional-a11y-performance",
    title: "Non-Functional Testing",
    description:
      "Complete 2-part Non-Functional syllabus — Part 1: Accessibility Testing (a11y, 6 chapters) and Part 2: Performance Testing (k6 with JavaScript, 7 chapters) — with 4–5 practical examples per chapter.",
    orderIndex: 6,
    isPublished: true,
    lessons: [
      {
        slug: "a11y-p1-ch1-standards-principles-semantics",
        title: "1. Standards, Principles & Semantics (Basics)",
        orderIndex: 1,
        isPublished: true,
        contentMd: `### WCAG 2.1/2.2, POUR, Semantic HTML & ARIA
- **POUR:** Perceivable, Operable, Understandable, Robust — target **WCAG AA**.
- **Semantic HTML:** Native \`<button>\`, \`<nav>\`, \`<main>\`, \`<label>\`, \`<h1>–<h6>\` give free keyboard and screen-reader support.
- **First Rule of ARIA:** Never use ARIA when native HTML suffices.

### Practical Examples (4 Semantics & ARIA Patterns)
1. **Example 1 — Native \`<button>\` vs. Inaccessible \`<div onClick>\`.**
2. **Example 2 — Associating \`<label htmlFor>\` with Form Inputs.**
3. **Example 3 — Expandable Panel with \`aria-expanded\` & \`aria-controls\`.**
4. **Example 4 — Single \`<main>\` Landmark + Logical \`h1 → h2 → h3\` Hierarchy.**`,
        codeSnippet: `<button type="button" aria-expanded="false" aria-controls="comparison-table">
  Compare Tools
</button>`,
      },
      {
        slug: "a11y-p1-ch2-automated-scanning-axe-core",
        title: "2. Automated Scanning with axe-core (Basics to Intermediate)",
        orderIndex: 2,
        isPublished: true,
        contentMd: `### \`@axe-core/playwright\`, Scoping & CI Gating
- Automated scans catch ~30–50% of WCAG issues with zero false positives — always pair with manual keyboard & screen reader checks.

### Practical Examples (4 axe-core Patterns)
1. **Example 1 — Full-Page WCAG 2.1/2.2 AA Scan in Light & Dark Modes.**
2. **Example 2 — Scoping Scans to One Component (\`.include("main")\`).**
3. **Example 3 — Attaching JSON Violation Evidence via \`testInfo.attach()\`.**
4. **Example 4 — Blocking PR Merges on Critical/Serious Violations.**`,
        codeSnippet: `import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

test("passes WCAG 2.1 AA", async ({ page }) => {
  await page.goto("/curriculum");
  const results = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21aa"]).analyze();
  expect(results.violations).toEqual([]);
});`,
      },
      {
        slug: "a11y-p1-ch3-manual-keyboard-navigation",
        title: "3. Manual Keyboard Navigation (Intermediate)",
        orderIndex: 3,
        isPublished: true,
        contentMd: `### Focus Order, Focus Rings, Traps & Skip Links
Verify \`Tab\` / \`Shift+Tab\`, widget keys (\`Enter\`, \`Space\`, \`Esc\`, Arrows), visible \`:focus-visible\` rings, modal focus trapping + restoration, and "Skip to main content".

### Practical Examples (4 Keyboard Audit Checks)
1. **Example 1 — First-Tab Focus Lands on "Skip to main content".**
2. **Example 2 — Opening a Modal Traps Focus & \`Esc\` Restores Focus to Trigger.**
3. **Example 3 — Arrow-Key Navigation Across Tab Lists & Radio Groups.**
4. **Example 4 — Auditing for Missing \`:focus-visible\` Outlines.**`,
        codeSnippet: `await page.goto("/");
await page.keyboard.press("Tab");
await expect(page.getByRole("link", { name: "Skip to main content" })).toBeFocused();`,
      },
      {
        slug: "a11y-p1-ch4-color-contrast-and-visual",
        title: "4. Color Contrast & Visual Accessibility (Intermediate)",
        orderIndex: 4,
        isPublished: true,
        contentMd: `### Contrast Ratios, Color Independence & 400% Zoom Reflow
- **Ratios:** **4.5:1** normal text, **3:1** large text & UI components.
- Never convey state by color alone — pair with icons/text. Test 200% text resize, 400% zoom (320px), and \`prefers-reduced-motion\`.

### Practical Examples (4 Visual Accessibility Checks)
1. **Example 1 — Fixing Light-Mode Low-Contrast Muted Numbers (\`slate-400\` → \`slate-600\`).**
2. **Example 2 — Error Messages Using Red Border + Icon + Text (Not Red Alone).**
3. **Example 3 — Zero Horizontal Overflow Check at 320px Mobile Width.**
4. **Example 4 — Emulating \`reducedMotion: "reduce"\` in Playwright.**`,
        codeSnippet: `await page.emulateMedia({ reducedMotion: "reduce" });
const overflow = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth);
expect(overflow).toBe(false);`,
      },
      {
        slug: "a11y-p1-ch5-screen-reader-testing",
        title: "5. Screen Reader Testing (Intermediate to Advanced)",
        orderIndex: 5,
        isPublished: true,
        contentMd: `### Pairings, Landmarks, Accessible Names & Live Regions
- Pairings: NVDA + Chrome/Firefox, VoiceOver + Safari, JAWS + Chrome, TalkBack + Chrome.
- Navigate via landmarks/headings/links (Rotor / Elements List) and verify \`aria-live="polite"\` vs. \`"assertive"\`.

### Practical Examples (4 Screen Reader Checks)
1. **Example 1 — Icon-Only Buttons with \`aria-label="Close modal"\`.**
2. **Example 2 — Polite Toast Announcements (\`role="status" aria-live="polite"\`).**
3. **Example 3 — Assertive Form Error Alerts (\`role="alert"\`).**
4. **Example 4 — Marking Decorative Icons with \`aria-hidden="true"\`.**`,
        codeSnippet: `<div role="status" aria-live="polite">Saved 3 progress updates.</div>`,
      },
      {
        slug: "a11y-p1-ch6-shift-left-and-governance",
        title: "6. Shift-Left & Governance (Advanced)",
        orderIndex: 6,
        isPublished: true,
        contentMd: `### Hybrid Automation & Impact-Based Triage
Pair \`axe-core\` with Playwright \`toMatchAriaSnapshot()\` on every PR and triage bugs by real user impact (P0 blocked checkout vs. P3 heading skip).

### Practical Examples (4 Shift-Left Governance Patterns)
1. **Example 1 — PR Gate Running \`@a11y\` Suite Across All Core Routes.**
2. **Example 2 — ARIA Snapshot Protecting Navigation Landmarks.**
3. **Example 3 — Severity Matrix for A11y Defect Triage.**
4. **Example 4 — Design-Review Contrast Checklist Before Coding Starts.**`,
        codeSnippet: `await expect(page.getByRole("navigation", { name: "Primary navigation" })).toBeVisible();`,
      },
      {
        slug: "perf-p2-ch1-performance-fundamentals",
        title: "1. Performance Testing Fundamentals (Basics)",
        orderIndex: 7,
        isPublished: true,
        contentMd: `### Test Types, Core Metrics & Percentiles
- **Types:** Smoke, Load, Stress, Spike, Soak/Endurance, Breakpoint.
- **Metrics:** Latency, Throughput (RPS), Error Rate, Concurrency (VUs) — always track **p90 / p95 / p99**, never averages!

### Practical Examples (4 Performance Planning Scenarios)
1. **Example 1 — Smoke Test (1–3 VUs, 30s) on Every PR.**
2. **Example 2 — Load Test Matching Peak Business RPS.**
3. **Example 3 — Spike Test Simulating Flash-Sale 10x Surge.**
4. **Example 4 — Soak Test (4+ Hours) Catching Memory/Connection Leaks.**`,
        codeSnippet: `// Target SLO: p95 < 500ms, p99 < 1200ms, error rate < 1%`,
      },
      {
        slug: "perf-p2-ch2-k6-architecture-and-lifecycle",
        title: "2. k6 Architecture & Script Lifecycle (Basics)",
        orderIndex: 8,
        isPublished: true,
        contentMd: `### Go Runtime & 4 Lifecycle Stages
k6 runs ES6+ JS on a Go engine (not Node.js): **Init** → **Setup (\`setup()\`)** → **VU (\`default\`)** → **Teardown (\`teardown()\`)**.

### Practical Examples (4 Lifecycle Patterns)
1. **Example 1 — Init Stage Defining \`options\` & Importing \`k6/http\`.**
2. **Example 2 — \`setup()\` Authenticating Once and Passing JWT to All VUs.**
3. **Example 3 — VU Loop Executing Core User Journey.**
4. **Example 4 — \`teardown()\` Deleting Synthetic Load-Test Records.**`,
        codeSnippet: `import http from "k6/http";
export const options = { vus: 5, duration: "15s" };
export function setup() { return { baseUrl: __ENV.BASE_URL || "http://localhost:3000" }; }
export default function (data) { http.get(\`\${data.baseUrl}/api/health\`); }
export function teardown() {}`,
      },
      {
        slug: "perf-p2-ch3-http-checks-and-thresholds",
        title: "3. HTTP Requests, Checks & Thresholds (Basics to Intermediate)",
        orderIndex: 9,
        isPublished: true,
        contentMd: `### \`k6/http\`, \`check()\`, \`thresholds\` & \`sleep()\`
- \`check()\` records pass/fail metrics without failing CI; \`options.thresholds\` enforces hard pass/fail exit codes.

### Practical Examples (4 k6 HTTP & SLO Patterns)
1. **Example 1 — Parallel Page Assets with \`http.batch()\`.**
2. **Example 2 — Status + JSON Body \`check()\`.**
3. **Example 3 — Hard CI Thresholds (\`p(95)<500\`, \`rate<0.01\`).**
4. **Example 4 — Realistic User Think Time with \`sleep(1)\`.**`,
        codeSnippet: `import http from "k6/http";
import { check, sleep } from "k6";
export const options = {
  vus: 10, duration: "30s",
  thresholds: { http_req_duration: ["p(95)<500"], http_req_failed: ["rate<0.01"] },
};
export default function () {
  const res = http.get("http://localhost:3000/api/tracks");
  check(res, { "HTTP 200": (r) => r.status === 200 });
  sleep(1);
}`,
      },
      {
        slug: "perf-p2-ch4-scenarios-and-executors",
        title: "4. Scenarios & Executors (Intermediate)",
        orderIndex: 10,
        isPublished: true,
        contentMd: `### Open vs. Closed Workload Models
- **Closed (\`constant-vus\`, \`ramping-vus\`):** Waits for previous iteration to finish.
- **Open (\`constant-arrival-rate\`, \`ramping-arrival-rate\`):** Enforces target RPS regardless of server slowdown — essential for realistic load/stress tests!

### Practical Examples (4 Executor Configs)
1. **Example 1 — \`constant-arrival-rate\` Enforcing 50 RPS.**
2. **Example 2 — \`ramping-vus\` Gradual Ramp-Up / Hold / Ramp-Down.**
3. **Example 3 — Running Two Concurrent Personas (\`browsers\` + \`api_writers\`) in One Script.**
4. **Example 4 — \`shared-iterations\` for Fixed Batch Jobs.**`,
        codeSnippet: `export const options = {
  scenarios: {
    open_api_load: {
      executor: "constant-arrival-rate", rate: 50, timeUnit: "1s",
      duration: "2m", preAllocatedVUs: 20, maxVUs: 100,
    },
  },
};`,
      },
      {
        slug: "perf-p2-ch5-data-modularity-custom-metrics",
        title: "5. Data Parameterization, Modularity & Custom Metrics (Intermediate to Advanced)",
        orderIndex: 11,
        isPublished: true,
        contentMd: `### \`SharedArray\`, Custom Metrics, Grouping & \`__ENV\`
Load large datasets once into shared memory with \`SharedArray\`, track KPIs with \`Trend/Rate/Counter/Gauge\`, and organize with \`group()\` & tags.

### Practical Examples (4 Parameterization & Metric Patterns)
1. **Example 1 — Memory-Efficient \`SharedArray\` Loading 10,000 Users.**
2. **Example 2 — Custom \`Trend("search_latency_ms")\` with Per-Metric Threshold.**
3. **Example 3 — Tagging Requests by Endpoint (\`tags: { endpoint: "search" }\`).**
4. **Example 4 — Parameterizing Target Host via \`__ENV.BASE_URL\`.**`,
        codeSnippet: `import { SharedArray } from "k6/data";
import { Trend } from "k6/metrics";
const users = new SharedArray("users", () => JSON.parse(open("./users.json")));
const searchTrend = new Trend("search_latency_ms");`,
      },
      {
        slug: "perf-p2-ch6-protocol-and-hybrid-browser",
        title: "6. Protocol & Hybrid Browser Testing (Advanced)",
        orderIndex: 12,
        isPublished: true,
        contentMd: `### WebSockets, gRPC, GraphQL & k6 Browser Core Web Vitals
Load-test real-time services with \`k6/ws\` and \`k6/net/grpc\`, and pair protocol VUs with \`k6/browser\` to measure frontend **LCP, CLS, and INP** under live backend load!

### Practical Examples (4 Advanced Protocol & Hybrid Patterns)
1. **Example 1 — Hybrid Scenario: 50 Protocol VUs + 2 \`k6/browser\` VUs.**
2. **Example 2 — WebSocket Connection & Message Latency (\`k6/ws\`).**
3. **Example 3 — GraphQL Query Load Test Payload.**
4. **Example 4 — Thresholding Frontend \`browser_web_vital_lcp\`.**`,
        codeSnippet: `import { browser } from "k6/browser";
export default async function () {
  const page = await browser.newPage();
  await page.goto("http://localhost:3000/");
  await page.close();
}`,
      },
      {
        slug: "perf-p2-ch7-observability-scaling-cicd",
        title: "7. Observability, Scaling & CI/CD (Advanced)",
        orderIndex: 13,
        isPublished: true,
        contentMd: `### Dashboards, CI Regression Gates & Distributed Load
Stream metrics to Prometheus + Grafana / Datadog / Grafana Cloud k6, gate PR/release pipelines in GitHub Actions, and distribute heavy load via \`k6-operator\` on Kubernetes.

### Practical Examples (4 Observability & CI Patterns)
1. **Example 1 — Streaming Metrics to Prometheus Remote Write.**
2. **Example 2 — GitHub Actions Release Smoke Gate Failing on p95 Breach.**
3. **Example 3 — Exporting JSON Summary Artifacts via \`handleSummary()\`.**
4. **Example 4 — Distributed Kubernetes Execution with \`k6-operator\`.**`,
        codeSnippet: `k6 run --out experimental-prometheus-rw perf/smoke.js`,
      },
    ],
  },
  track06PostgresqlSql,
];
