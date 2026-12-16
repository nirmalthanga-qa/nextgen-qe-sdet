import type { SeedTrack } from "./types";
import { track06PostgresqlSql } from "./track06-postgresql-sql";

export const phase3Tracks: SeedTrack[] = [
  {
    slug: "non-functional-a11y-performance",
    title: "Non-Functional Testing",
    description:
      "Complete 2-part Non-Functional Testing syllabus: Part 1 — Accessibility Testing (6 chapters: WCAG/POUR, axe-core, Keyboard, Contrast, Screen Readers & Shift-Left) and Part 2 — Performance Testing with k6 (7 chapters: Fundamentals, Lifecycle, Thresholds, Scenarios/Executors, SharedArray/Metrics, Hybrid Browser & CI/CD).",
    orderIndex: 6,
    isPublished: true,
    lessons: [
      {
        slug: "a11y-p1-ch1-standards-principles-semantics",
        title: "1. Standards, Principles & Semantics (Basics)",
        orderIndex: 1,
        isPublished: true,
        contentMd: `### WCAG 2.1 & 2.2 Guidelines & POUR
- **Conformance Levels:** Level **A**, Level **AA** (standard industry/legal target), and Level **AAA**.
- **POUR Principles:** **P**erceivable, **O**perable, **U**nderstandable, **R**obust.

### Semantic HTML & ARIA Fundamentals
- Native elements (\`<button>\`, \`<nav>\`, \`<main>\`, \`<label>\`, \`<h1>–<h6>\`) provide built-in keyboard and screen-reader behavior that generic \`<div>\`/\`<span>\` lack.
- **ARIA:** Roles (\`dialog\`, \`alert\`, \`tablist\`), states (\`aria-expanded\`, \`aria-disabled\`, \`aria-checked\`), properties (\`aria-label\`, \`aria-labelledby\`, \`aria-describedby\`).
- **First Rule of ARIA:** Never use ARIA when native semantic HTML already suffices.`,
        codeSnippet: `<!-- Prefer native <button> over clickable <div> -->
<button type="button" aria-expanded="false" aria-controls="comparison-table">
  Compare Tools
</button>`,
      },
      {
        slug: "a11y-p1-ch2-automated-scanning-axe-core",
        title: "2. Automated Scanning with axe-core (Basics to Intermediate)",
        orderIndex: 2,
        isPublished: true,
        contentMd: `### Scope, Limitations & Integration
- Automated scanners like **axe-core** catch ~30–50% of WCAG issues (missing alt text, invalid ARIA, color contrast, duplicate IDs) with a zero-false-positive philosophy — manual keyboard and screen reader testing remain essential.
- Integrate with **\`@axe-core/playwright\`**, \`cypress-axe\`, or \`@axe-core/webdriverio\`.
- Filter by WCAG tags (\`wcag2a\`, \`wcag2aa\`, \`wcag22aa\`), scope DOM regions via \`.include()\` / \`.exclude()\`, attach JSON/HTML reports, and gate CI builds on critical/serious violations.`,
        codeSnippet: `import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

test("homepage passes WCAG 2.1 AA", async ({ page }) => {
  await page.goto("/");
  const results = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
    .analyze();
  expect(results.violations).toEqual([]);
});`,
      },
      {
        slug: "a11y-p1-ch3-manual-keyboard-navigation",
        title: "3. Manual Keyboard Navigation (Intermediate)",
        orderIndex: 3,
        isPublished: true,
        contentMd: `### Focus Order, Visibility, Traps & Skip Links
- **Focus Order:** Verify logical \`Tab\` / \`Shift+Tab\` order and standard widget keys (\`Enter\`, \`Space\`, \`Esc\`, Arrow keys for tabs/menus/radios).
- **Focus Visibility:** Every interactive control must show a high-contrast \`:focus-visible\` ring — never set \`outline: none\` without a visible replacement.
- **Focus Management:** Modals/drawers must intentionally trap focus while open and return focus to the triggering button when closed; no unintentional traps anywhere else.
- **Bypass Blocks:** Verify a working **"Skip to main content"** link is reachable on the very first \`Tab\`.`,
        codeSnippet: `await page.goto("/");
await page.keyboard.press("Tab");
await expect(page.getByRole("link", { name: "Skip to main content" })).toBeFocused();`,
      },
      {
        slug: "a11y-p1-ch4-color-contrast-and-visual",
        title: "4. Color Contrast & Visual Accessibility (Intermediate)",
        orderIndex: 4,
        isPublished: true,
        contentMd: `### WCAG Contrast Ratios, Color Independence & Reflow
- **Minimum Contrast Ratios:** **4.5:1** for normal text, **3:1** for large text (18pt+ or 14pt+ bold), and **3:1** for UI components, focus rings, and graphical objects.
- **Color Independence:** Never convey meaning (errors, required fields, status badges) by color alone — pair with icons, text, or patterns.
- **Zoom & Preferences:** Test at **200% text resize** and **400% zoom (320px viewport)** with zero horizontal scroll or overlap, plus \`prefers-reduced-motion\` and color-blindness checks.`,
        codeSnippet: `// Emulate reduced-motion preference in Playwright
await page.emulateMedia({ reducedMotion: "reduce" });`,
      },
      {
        slug: "a11y-p1-ch5-screen-reader-testing",
        title: "5. Screen Reader Testing (Intermediate to Advanced)",
        orderIndex: 5,
        isPublished: true,
        contentMd: `### Core Pairings, Navigation Modes & Live Regions
- **Standard Pairings:** NVDA + Chrome/Firefox (Windows), VoiceOver + Safari (macOS/iOS), JAWS + Chrome (Windows), TalkBack + Chrome (Android).
- **Navigation Modes:** Navigate by landmarks, headings, links, and form controls (VoiceOver Rotor / NVDA Elements List) — not just \`Tab\`.
- **Accessible Names & Dynamic Updates:** Verify every control announces **Name, Role, and State**, and test \`aria-live="polite"\` vs. \`aria-live="assertive"\` for toasts, validation errors, and loading states.`,
        codeSnippet: `<div role="status" aria-live="polite">
  Saved 3 progress updates successfully.
</div>`,
      },
      {
        slug: "a11y-p1-ch6-shift-left-and-governance",
        title: "6. Shift-Left & Governance (Advanced)",
        orderIndex: 6,
        isPublished: true,
        contentMd: `### Hybrid Automation & Defect Triage
- **Hybrid Automation:** Pair automated \`axe-core\` scans with Playwright's **\`toMatchAriaSnapshot()\`** to catch structural accessibility regressions on every PR.
- **Defect Triage:** Prioritize a11y defects by real user impact (e.g., an unclickable checkout button is a P0 blocker; a minor skipped heading level is lower severity).`,
        codeSnippet: `await expect(page.getByRole("navigation", { name: "Primary navigation" }))
  .toMatchAriaSnapshot(\`
    - navigation "Primary navigation":
      - link "Home"
      - link "Learn"
      - link "Curriculum"
  \`);`,
      },
      {
        slug: "perf-p2-ch1-performance-fundamentals",
        title: "1. Performance Testing Fundamentals (Basics)",
        orderIndex: 7,
        isPublished: true,
        contentMd: `### Performance Test Types & Metrics
- **Test Types:** **Smoke** (sanity), **Load** (expected traffic), **Stress** (beyond capacity), **Spike** (sudden surge), **Soak / Endurance** (memory leaks over hours), **Breakpoint** (exact breaking limit).
- **Core Metrics:** Latency (response time), Throughput (RPS), Error Rate, and Concurrency (Virtual Users).
- **Percentiles vs. Averages:** Rely on **p90, p95, and p99** rather than averages, which hide slow tail-latency outliers experienced by real users.`,
        codeSnippet: `// Target SLO example: 95% of requests under 500ms, 99% under 1200ms
// http_req_duration: ["p(95)<500", "p(99)<1200"]`,
      },
      {
        slug: "perf-p2-ch2-k6-architecture-and-lifecycle",
        title: "2. k6 Architecture & Script Lifecycle (Basics)",
        orderIndex: 8,
        isPublished: true,
        contentMd: `### k6 Go Runtime & 4 Lifecycle Stages
- k6 is a **Go-based engine** executing ES6+ JavaScript — **not Node.js** (Node built-ins like \`fs\` are unavailable; use k6 native modules like \`k6/http\`).
- **4 Lifecycle Stages:**
  1. **Init:** Imports, loading data files, defining \`options\` (runs once per VU).
  2. **Setup (\`setup()\`):** Pre-test seeding or auth token generation (runs once before VUs start).
  3. **VU (\`export default function\`):** Core loop executed repeatedly by Virtual Users.
  4. **Teardown (\`teardown()\`):** Post-test cleanup (runs once after all VUs finish).`,
        codeSnippet: `import http from "k6/http";
export const options = { vus: 5, duration: "15s" };

export function setup() {
  return { baseUrl: __ENV.BASE_URL || "http://localhost:3000" };
}
export default function (data) {
  http.get(\`\${data.baseUrl}/api/health\`);
}
export function teardown() {}`,
      },
      {
        slug: "perf-p2-ch3-http-checks-and-thresholds",
        title: "3. HTTP Requests, Checks & Thresholds (Basics to Intermediate)",
        orderIndex: 9,
        isPublished: true,
        contentMd: `### \`k6/http\`, \`check()\`, \`thresholds\` & Pacing
- **HTTP Module:** \`http.get()\`, \`http.post()\`, \`http.put()\`, \`http.del()\`, and \`http.batch()\` (parallel requests).
- **Checks (\`check()\`):** Record pass/fail metrics without aborting or failing the CI exit code by themselves.
- **Thresholds (\`options.thresholds\`):** Enforce hard pass/fail SLAs that control the CI exit code (\`http_req_duration: ['p(95)<500']\`, \`http_req_failed: ['rate<0.01']\`).
- **Think Time:** Use \`sleep(1)\` to model realistic user pacing.`,
        codeSnippet: `import http from "k6/http";
import { check, sleep } from "k6";

export const options = {
  vus: 10,
  duration: "30s",
  thresholds: {
    http_req_duration: ["p(95)<500"],
    http_req_failed: ["rate<0.01"],
  },
};

export default function () {
  const res = http.get("http://localhost:3000/api/tracks");
  check(res, { "status is 200": (r) => r.status === 200 });
  sleep(1);
}`,
      },
      {
        slug: "perf-p2-ch4-scenarios-and-executors",
        title: "4. Scenarios & Executors (Intermediate)",
        orderIndex: 10,
        isPublished: true,
        contentMd: `### Workload Modeling: Open vs. Closed Models
- **Closed Model (\`constant-vus\`, \`ramping-vus\`):** New iterations only start after previous ones finish; throughput drops when the server slows down.
- **Open Model (\`constant-arrival-rate\`, \`ramping-arrival-rate\`):** Enforces a target RPS regardless of server response time — essential for realistic load & stress tests!
- **Iteration-Based Executors:** \`shared-iterations\` and \`per-vu-iterations\` for fixed batch workloads.`,
        codeSnippet: `export const options = {
  scenarios: {
    api_open_load: {
      executor: "constant-arrival-rate",
      rate: 50,
      timeUnit: "1s",
      duration: "2m",
      preAllocatedVUs: 20,
      maxVUs: 100,
    },
  },
};`,
      },
      {
        slug: "perf-p2-ch5-data-modularity-custom-metrics",
        title: "5. Data Parameterization, Modularity & Custom Metrics (Intermediate to Advanced)",
        orderIndex: 11,
        isPublished: true,
        contentMd: `### \`SharedArray\`, Custom Metrics & Tagging
- **\`SharedArray\`:** Load large JSON/CSV credentials once into shared read-only memory across all VUs instead of duplicating memory per VU.
- **Custom Metrics:** Track business KPIs with \`Trend\`, \`Rate\`, \`Counter\`, and \`Gauge\`.
- **Grouping & Tagging:** Organize flows with \`group()\`, slice results via custom tags, and pass environment config with \`__ENV\`.`,
        codeSnippet: `import { SharedArray } from "k6/data";
import { Trend } from "k6/metrics";

const users = new SharedArray("users", () => JSON.parse(open("./users.json")));
const checkoutTrend = new Trend("checkout_duration_ms");`,
      },
      {
        slug: "perf-p2-ch6-protocol-and-hybrid-browser",
        title: "6. Protocol & Hybrid Browser Testing (Advanced)",
        orderIndex: 12,
        isPublished: true,
        contentMd: `### Non-HTTP Protocols & k6 Browser Hybrid Testing
- **Non-HTTP Protocols:** Load-test microservices with \`k6/ws\` (WebSockets), \`k6/net/grpc\` (gRPC), and GraphQL payloads.
- **k6 Browser (Hybrid Testing):** Use k6's Playwright-compatible browser module to measure frontend **Core Web Vitals (LCP, CLS, INP)** in a real browser while protocol VUs generate heavy backend load simultaneously.`,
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
        contentMd: `### Dashboards, CI Regression Gating & Distributed Load
- **Real-Time Outputs:** Stream metrics to Prometheus + Grafana, InfluxDB, Datadog, or Grafana Cloud k6 to correlate load spikes with CPU, memory, and DB query latency.
- **CI/CD Gating:** Run lightweight smoke/load scripts in GitHub Actions or Docker on every release.
- **Distributed Execution:** Scale past a single load generator with \`k6-operator\` on Kubernetes or cloud load generators.`,
        codeSnippet: `# Run k6 smoke gate in CI and stream metrics to Prometheus Remote Write
k6 run --out experimental-prometheus-rw perf/smoke.js`,
        quiz: {
          title: "Non-Functional Testing (a11y & k6) Mastery Check",
          questions: [
            {
              question: "What is the minimum WCAG 2.1 AA contrast ratio for normal body text?",
              options: ["2.0:1", "3.0:1", "4.5:1", "7.0:1"],
              correctIndex: 2,
              explanation: "WCAG AA requires at least 4.5:1 for normal text and 3:1 for large text and UI components.",
            },
            {
              question: "In k6, what happens when a `check()` fails without a matching `threshold`?",
              options: [
                "The script exits with a non-zero CI code immediately",
                "The failed check is recorded as a metric, but the test run still exits 0 unless a threshold fails",
                "k6 restarts all VUs",
                "k6 switches to Node.js",
              ],
              correctIndex: 1,
              explanation: "Only `options.thresholds` determine k6's pass/fail CI exit code.",
            },
          ],
        },
      },
    ],
  },
  track06PostgresqlSql,
];
