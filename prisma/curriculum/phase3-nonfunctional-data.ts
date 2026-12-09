import type { SeedTrack } from "./types";
import { track06PostgresqlSql } from "./track06-postgresql-sql";

export const phase3Tracks: SeedTrack[] = [
  {
    slug: "non-functional-a11y-performance",
    title: "Non-Functional Testing: Accessibility & Performance (k6)",
    description:
      "Ensure inclusive WCAG 2.1/2.2 AA experiences using POUR principles, semantic HTML, keyboard/screen-reader audits, WAVE & axe-core—paired with k6 smoke, load, stress, spike, and soak SLO gates.",
    orderIndex: 6,
    isPublished: true,
    lessons: [
      {
        slug: "wcag-pour-and-a11y-tooling",
        title: "WCAG 2.1 / 2.2 AA, POUR Principles, Semantic HTML & ARIA",
        orderIndex: 1,
        isPublished: true,
        contentMd: `# WCAG 2.1 / 2.2 AA, POUR Principles & Semantic HTML

Enterprise web applications must meet **WCAG 2.1 / 2.2 Level AA** — both for legal compliance (**ADA**, **European Accessibility Act**, **Section 508**) and to ensure people using keyboards, screen readers, zoom, or high-contrast displays can navigate independently.

## Visual Architecture: The 4 WCAG POUR Pillars

\`\`\`mermaid
flowchart TD
  WCAG["WCAG 2.1 / 2.2 Level AA"] --> P["Perceivable<br/>alt text · captions · >= 4.5:1 contrast"]
  WCAG --> O["Operable<br/>Full keyboard nav · Skip link · No focus traps"]
  WCAG --> U["Understandable<br/>Explicit labels · role='alert' errors · lang='en'"]
  WCAG --> R["Robust<br/>Valid semantic HTML · Clean ARIA for JAWS/NVDA/VoiceOver"]
\`\`\`

## WCAG Conformance Levels Compared

| Level | Meaning | Enterprise Expectation |
| :--- | :--- | :--- |
| **Level A** | Bare minimum baseline (e.g., images have \`alt\`, keyboard doesn't trap) | Mandatory floor — failing A makes pages unusable |
| **Level AA** | **Global industry & legal standard** (4.5:1 text contrast, 200% zoom, visible focus rings, proper heading hierarchy) | **Our CI Quality Gate target** via \`@axe-core/playwright\` |
| **Level AAA** | Strictest specialized standard (7:1 contrast, sign-language interpretation) | Applied selectively for government / specialized portals |

## The First Rule of ARIA: Semantic HTML Always Wins

> [!IMPORTANT]
> **Never reach for ARIA when a native HTML element already provides the behavior!** Native semantic elements give keyboard focus, \`Enter\`/\`Space\` activation, and screen-reader roles automatically.

| Anti-Pattern (Inaccessible) | Accessible Semantic Alternative | Why It Matters |
| :--- | :--- | :--- |
| \`<div onClick={save}>Save</div>\` | \`<button type="button" onClick={save}>Save</button>\` | Native \`<button>\` is focusable via \`Tab\` and activates on \`Enter\` + \`Space\` |
| \`<span class="title">Tracks</span>\` | \`<h2>Tracks</h2>\` | Screen readers jump between sections using heading landmarks (\`H1 → H2 → H3\`) |
| \`<input placeholder="Email" />\` | \`<label htmlFor="email">Email</label><input id="email" />\` | Placeholders vanish when typing; explicit \`<label>\` stays announced & clickable |
| Icon-only \`<button><Moon /></button>\` | \`<button aria-label="Switch to dark mode"><Moon aria-hidden="true" /></button>\` | Gives screen readers a clear name while hiding decorative SVG icons |

## What's New in Official W3C WCAG 2.2 (Key Criteria QA Must Check!)

WCAG 2.2 removed obsolete \`4.1.1 Parsing\` and added **9 new criteria** — these 6 Level A/AA rules are high-priority checks on modern responsive web apps:

| Criterion | Level | What QA Must Verify |
| :--- | :--- | :--- |
| **\`2.4.11 Focus Not Obscured\`** | **AA** | Focused element must NOT be completely hidden behind sticky headers, cookie banners, or floating Back-to-Top / chat buttons |
| **\`2.5.7 Dragging Movements\`** | **AA** | Any drag-and-drop or slider control must also offer a single-pointer click/button alternative |
| **\`2.5.8 Target Size (Minimum)\`** | **AA** | Interactive buttons, icons, and touch controls must be at least **\`24 × 24 CSS px\`** (or have equivalent spacing) |
| **\`3.2.6 Consistent Help\`** | **A** | Help links / contact / support widgets appear in the same relative navigation order across pages |
| **\`3.3.7 Redundant Entry\`** | **A** | Multi-step flows auto-populate or remember previously entered info instead of forcing users to re-type it |
| **\`3.3.8 Accessible Authentication\`** | **AA** | Login must NOT block password managers / copy-paste or require cognitive memory puzzles without an alternative |`,
        codeSnippet: `// Automated WCAG 2.1 AA scan across BOTH Light and Dark themes
import AxeBuilder from '@axe-core/playwright';
import { test, expect } from '@playwright/test';

test('Revision Hub meets WCAG 2.1 AA in Light and Dark modes', async ({ page }) => {
  await page.goto('/revision');

  for (const theme of ['light', 'dark'] as const) {
    await page.evaluate((mode) => {
      document.documentElement.classList.toggle('dark', mode === 'dark');
    }, theme);

    const results = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21aa'])
      .analyze();

    expect(results.violations, \`Violations in \${theme} mode\`).toEqual([]);
  }
});`,
      },
      {
        slug: "keyboard-focus-contrast-and-screen-readers",
        title: "Keyboard Navigation, Focus Traps, Contrast & Screen Reader Audits",
        orderIndex: 2,
        isPublished: true,
        contentMd: `# Keyboard Navigation, Contrast & Screen Reader Audits

Automated scanners like **WAVE**, **Lighthouse**, and **\`@axe-core/playwright\`** are fast and essential in CI, but they only catch **~30–50%** of real accessibility bugs (like missing labels or low contrast). **Manual keyboard & screen-reader testing** catches the remaining **50–70%** (logical reading order, broken modal focus traps, confusing announcements).

## Visual Flow: Accessible Modal / Drawer Focus Lifecycle

\`\`\`mermaid
flowchart LR
  Trigger["1. User presses Enter<br/>on 'Open Menu' Button"] --> Open["2. Modal / Drawer Opens<br/>Focus moves inside dialog"]
  Open --> Trap["3. Focus Trap Active<br/>Tab cycles ONLY inside modal"]
  Trap --> Esc["4. User presses Escape<br/>or clicks Close"]
  Esc --> Restore["5. Focus Restores<br/>Back to original Trigger Button!"]
\`\`\`

## Automated vs. Manual Accessibility Testing Split

| Check Area | Automated (\`axe-core\` / WAVE) | Manual QA (Keyboard / Screen Reader) |
| :--- | :--- | :--- |
| **Color Contrast (\`>= 4.5:1\`)** | Caught automatically (including Light & Dark modes!) | Verify text overlaid on gradients or images |
| **Missing \`alt\` / \`<label>\`** | Caught automatically | Verify \`alt\` text is actually *meaningful*, not \`"image123.png"\` |
| **Tab Order & Skip Link** | Partial | Press \`Tab\` from top to bottom — confirm logical visual order & zero keyboard traps |
| **Dynamic Announcements** | Missed | Confirm \`role="alert"\` form errors & \`aria-live="polite"\` search counts announce in VoiceOver / NVDA |

## Color Contrast Rules (Must Pass in BOTH Light & Dark Modes!)
- **Normal text (< 18pt / 24px):** Minimum **4.5:1** contrast ratio (e.g., avoid faint \`text-slate-400\` on white cards — use \`text-slate-600\` or darker!).
- **Large text (>= 18pt bold or >= 24pt) & UI borders/icons:** Minimum **3.0:1** contrast ratio.
- **Never rely on color alone:** Pair red/green pass-fail badges with clear text labels and icons (\`CheckCircle2\`, \`AlertCircle\`) so color-blind users never lose meaning.

> [!TIP]
> **Real Bug Caught on This Very Platform:** When we first ran \`@axe-core/playwright\` on our tracks and interview pages, it caught \`text-slate-400\` badges scoring **2.51:1** in Light mode — upgrading them to \`text-slate-600 dark:text-slate-300\` pushed contrast past **6.5:1** and achieved **0 violations**!`,
        codeSnippet: `// Keyboard-only WCAG verification: Skip link, Tab order & Escape dismissal
import { test, expect } from '@playwright/test';

test('keyboard user can navigate via Skip Link and toggle Light/Dark theme', async ({ page }) => {
  await page.goto('/');

  // 1. First Tab press reveals the WCAG Skip-to-Main-Content link
  await page.keyboard.press('Tab');
  const skipLink = page.getByRole('link', { name: 'Skip to main content' });
  await expect(skipLink).toBeFocused();

  // 2. Activate theme toggle strictly via keyboard Enter (no mouse click)
  const themeBtn = page.getByRole('button', {
    name: /Switch to (dark|light) mode/i,
  });
  await themeBtn.focus();
  await expect(themeBtn).toBeFocused();
  await page.keyboard.press('Enter');
});`,
        quiz: {
          title: "Accessibility (WCAG 2.1 AA & Manual Audits) Check",
          questions: [
            {
              question:
                "Why isn't running `@axe-core/playwright` alone sufficient to certify WCAG 2.1 AA compliance?",
              options: [
                "axe-core cannot check color contrast",
                "Automated tools detect only ~30–50% of accessibility defects; manual keyboard, focus-trap, meaningful alt-text, and screen-reader audits are still required",
                "axe-core only works on Safari",
                "WCAG 2.1 AA prohibits automated testing",
              ],
              correctIndex: 1,
              explanation:
                "Automated scans catch structural and contrast rules fast in CI, while manual keyboard and screen-reader testing catches logical tab order, focus restoration, and meaningful announcements.",
            },
            {
              question:
                "When a keyboard user closes an open modal dialog by pressing `Escape`, where should keyboard focus go?",
              options: [
                "Reset to the browser address bar",
                "Disappear completely (`document.body`)",
                "Restore back to the button or link that originally opened the modal",
                "Jump to the page footer",
              ],
              correctIndex: 2,
              explanation:
                "Restoring focus to the triggering element prevents keyboard and screen-reader users from losing their place on the page.",
            },
          ],
        },
      },
      {
        slug: "performance-testing-types-and-metrics",
        title: "Performance Testing Types (Smoke, Load, Stress, Spike, Soak) & Percentiles",
        orderIndex: 3,
        isPublished: true,
        contentMd: `# Performance Testing Types & Latency Percentiles

Functional tests prove a feature works for **1 user**. Performance engineering proves it stays fast, accurate, and resilient when **hundreds or thousands of users** hit your APIs and PostgreSQL database simultaneously.

## Visual Map: The 5 Performance Test Profiles

\`\`\`mermaid
flowchart LR
  Smoke["1. Smoke Test<br/>1–5 VUs · 30s<br/>Every PR Sanity Check"] --> Load["2. Load Test<br/>Expected Peak VUs · 5–15m<br/>Validate p95 SLOs"]
  Load --> Stress["3. Stress Test<br/>Ramp Past Peak<br/>Find Breaking Point & Recovery"]
  Stress --> Spike["4. Spike Test<br/>20 -> 500 VUs in 10s<br/>Test Autoscaling & Rate Limits"]
  Spike --> Soak["5. Soak / Endurance<br/>Steady Load · 4–12 Hours<br/>Catch Memory & DB Pool Leaks"]
\`\`\`

## Choosing the Right Performance Test

| Test Type | Traffic Shape | Primary Goal | Common Defects Uncovered |
| :--- | :--- | :--- | :--- |
| **Smoke** | Flat, tiny (1–5 VUs, 30s) | Verify script + endpoints pass baseline | Broken auth token, misconfigured URL, basic 500s |
| **Load** | Gradual ramp → steady peak → ramp down | Confirm system meets **SLA/SLO** under expected peak | Missing DB indexes, N+1 queries, slow JSON serialization |
| **Stress** | Continuous step-ups beyond peak capacity | Discover max breaking point & graceful degradation | PostgreSQL connection pool exhaustion, \`503\` cascading failures |
| **Spike** | Sudden vertical jump (10x traffic in seconds) | Verify autoscaling, CDN caching & \`429\` rate limiters | Cold-start timeouts, thundering-herd DB crashes |
| **Soak** | Moderate sustained load for hours | Verify long-term resource stability | Memory leaks, unclosed DB connections, disk-full log files |

## Why Averages Lie — Always Gate on \`p95\` and \`p99\`!

> [!WARNING]
> Imagine **95 requests** finish in **80ms**, and **5 requests** hang for **6,000ms** (6 seconds!):
> - **Average (Mean):** \`376ms\` — looks misleadingly "fast"!
> - **\`p95\` / \`p99\`:** Exposes that 1 in 20 users is staring at a frozen 6-second spinner!

Always evaluate **4 Golden Performance Signals** together:
1. **Latency Percentiles:** \`p(95)\` and \`p(99)\` response duration (ms).
2. **Throughput:** Requests per Second (**RPS**) achieved under target concurrency.
3. **Error Rate:** \`http_req_failed\` (e.g., \`< 1%\` under peak load).
4. **Infrastructure Saturation:** CPU, RAM, and PostgreSQL active connections during the run.`,
        codeSnippet: `// Performance SLO Budget Matrix for NextGen QE APIs
/*
Endpoint                      | Smoke (5 VUs) | Load (50–100 VUs) | Max Error Rate
------------------------------|---------------|-------------------|---------------
GET  /api/health              | p95 < 100ms   | p95 < 150ms       | < 0.1%
GET  /api/tracks              | p95 < 200ms   | p95 < 400ms       | < 0.5%
GET  /api/search?q=Playwright | p95 < 250ms   | p95 < 500ms       | < 1.0%
POST /api/ai/rag (pgvector)   | p95 < 300ms   | p95 < 600ms       | < 1.0%
POST /api/auth/login (scrypt) | p95 < 400ms   | p95 < 800ms       | < 1.0%
*/

// Run our repo's built-in k6 smoke test against your local server:
// k6 run perf/k6-smoke.js
// Run the staged load test with custom BASE_URL:
// BASE_URL=http://127.0.0.1:3000 k6 run perf/k6-load.js`,
      },
      {
        slug: "k6-thresholds-and-slo-gates",
        title: "k6 Lifecycle, Stages, Checks vs. Thresholds & CI SLO Gates",
        orderIndex: 4,
        isPublished: true,
        contentMd: `# k6 Lifecycle, Stages & Automated CI SLO Gates

**Grafana k6** lets SDETs write performance scripts in clean JavaScript/TypeScript while executing on a high-throughput **Go runtime**—meaning a single laptop or CI runner can simulate hundreds of Virtual Users (VUs) smoothly, and scripts live right in Git alongside Playwright!

## Visual Flow: The 4-Phase k6 Execution Lifecycle

\`\`\`mermaid
flowchart LR
  Init["1. init (Top-Level)<br/>Import modules · Load SharedArray<br/>Declare options & thresholds"] --> Setup["2. setup() — Runs ONCE<br/>Login / Seed test data<br/>Return { token } to VUs"]
  Setup --> VU["3. default(data) — VU Loop<br/>Runs concurrently across N VUs<br/>HTTP calls + check() + sleep()"]
  VU --> Teardown["4. teardown(data) — Runs ONCE<br/>Delete created test data<br/>Evaluate Thresholds -> Exit Code"]
\`\`\`

## \`checks\` vs. \`thresholds\` (Top SDET Performance Interview Question!)

| Feature | Purpose | Fails the k6 Process Exit Code? | When to Use |
| :--- | :--- | :--- | :--- |
| **\`check(res, ...)\`** | Validates each HTTP response (status \`200\`, JSON body, payload length) and logs pass % | **NO!** Even 0% passing checks still exits \`0\` unless paired with a threshold! | Per-request functional assertions during load |
| **\`thresholds\`** | Enforces hard **Pass/Fail SLO Gates** (\`http_req_duration: ['p(95)<500']\`, \`checks: ['rate>0.99']\`) | **YES — exits non-zero (code 99) and fails GitHub Actions CI!** | Automated PR/nightly performance regression gates |

> [!TIP]
> Always pair realistic **\`sleep(1)\` think time** inside your VU loop so you simulate real human browsing cadence instead of a synthetic DDoS loop—unless you explicitly use a \`constant-arrival-rate\` executor to target fixed RPS!`,
        codeSnippet: `// perf/k6-load.js — Staged ramp-up load test with hard CI SLO thresholds
import http from 'k6/http';
import { check, sleep } from 'k6';

export const options = {
  stages: [
    { duration: '30s', target: 30 }, // Ramp up to 30 concurrent Virtual Users
    { duration: '1m', target: 30 },  // Hold sustained peak load
    { duration: '20s', target: 0 },  // Graceful ramp-down
  ],
  thresholds: {
    http_req_duration: ['p(95)<500', 'p(99)<900'], // Hard latency SLO gate
    http_req_failed: ['rate<0.01'],                // < 1% HTTP error budget
    checks: ['rate>0.99'],                         // > 99% functional checks pass
  },
};

export default function () {
  const baseUrl = __ENV.BASE_URL || 'http://127.0.0.1:3000';
  const res = http.get(\`\${baseUrl}/api/revision-items?q=Playwright\`);

  check(res, {
    'status is 200': (r) => r.status === 200,
    'returns matching concepts': (r) => Number(r.json('count')) > 0,
  });

  sleep(1); // Realistic user think time between requests
}`,
      },
      {
        slug: "k6-data-driven-and-ci-integration",
        title: "k6 SharedArray, Authenticated VU Flows & Custom Trend Metrics",
        orderIndex: 5,
        isPublished: true,
        contentMd: `# k6 SharedArray, Authenticated Flows & Custom Trend Metrics

Scaling from 10 VUs to 500 VUs exposes two classic performance-scripting mistakes: **RAM bloat from naive file loading** and **misleading blended latency metrics**.

## Visual Comparison: Naive \`open()\` vs. \`SharedArray\` Memory Footprint

\`\`\`mermaid
flowchart TD
  Naive["Naive JSON.parse(open('users.json'))<br/>Inside init -> Duplicated 500x in RAM!"] --> OOM["500 VUs x 10MB = 5 GB RAM<br/>Load Generator Crashes!"]
  Shared["new SharedArray('users', () => ...)<br/>Single Read-Only Copy in Memory"] --> Lean["500 VUs share 10 MB Total<br/>Fast & Stable CI Runner!"]
\`\`\`

## Custom Metrics for Per-Endpoint SLO Enforcement
In a mixed user journey calling \`/api/tracks\`, \`/api/search\`, and \`/api/ai/rag\`, the global \`http_req_duration\` averages them all together—hiding a slow \`/api/search\` query behind a fast \`/api/health\` call!
- Create dedicated **\`Trend\`** metrics (e.g., \`const searchLatency = new Trend('search_api_duration', true)\`) and attach separate thresholds per endpoint (\`search_api_duration: ['p(95)<400']\`).
- Authenticate **once** in \`setup()\` (or pick a unique user per VU via \`users[__VU % users.length]\`) to test protected endpoints like \`/api/auth/me\` and \`/api/progress\` without overwhelming login rate limiters.`,
        codeSnippet: `// Memory-safe data-driven k6 test with SharedArray + per-endpoint custom Trend SLO
import http from 'k6/http';
import { check, sleep } from 'k6';
import { SharedArray } from 'k6/data';
import { Trend } from 'k6/metrics';

const searchLatency = new Trend('search_api_duration', true);
const keywords = new SharedArray('keywords', () => [
  'Playwright',
  'TypeScript',
  'WCAG',
  'k6',
  'pgvector',
  'Docker',
]);

export const options = {
  vus: 20,
  duration: '45s',
  thresholds: {
    search_api_duration: ['p(95)<400'],
    http_req_failed: ['rate<0.01'],
    checks: ['rate>0.99'],
  },
};

export default function () {
  const baseUrl = __ENV.BASE_URL || 'http://127.0.0.1:3000';
  const q = keywords[(__VU + __ITER) % keywords.length];
  const res = http.get(\`\${baseUrl}/api/search?q=\${encodeURIComponent(q)}\`);

  searchLatency.add(res.timings.duration);
  check(res, {
    'search returns 200': (r) => r.status === 200,
    'json includes tracks array': (r) => Array.isArray(r.json('tracks')),
  });
  sleep(0.5);
}`,
        quiz: {
          title: "Accessibility (WCAG) & k6 Performance Check",
          questions: [
            {
              question:
                "What is the minimum WCAG 2.1 Level AA color contrast ratio for normal body text?",
              options: ["2.5:1", "3.0:1", "4.5:1", "7.0:1"],
              correctIndex: 2,
              explanation:
                "WCAG 2.1 Level AA requires at least 4.5:1 contrast for normal text and 3.0:1 for large text and UI components.",
            },
            {
              question:
                "In Grafana k6, what is the key difference between `checks` and `thresholds`?",
              options: [
                "checks run only in setup(); thresholds run in teardown()",
                "checks record pass/fail assertions without failing the run; thresholds are hard SLO gates that exit non-zero and fail CI when breached",
                "thresholds only measure CPU usage",
                "checks cannot inspect JSON response bodies",
              ],
              correctIndex: 1,
              explanation:
                "checks give visibility into per-request validations, while thresholds enforce pass/fail SLO gates for CI/CD pipelines.",
            },
            {
              question:
                "Why should large CSV/JSON test-data files in k6 be loaded inside a `SharedArray` instead of a plain `JSON.parse(open(...))`?",
              options: [
                "SharedArray automatically encrypts passwords",
                "SharedArray stores one read-only copy in memory shared across all VUs instead of duplicating the file per VU",
                "open() does not work with JSON files",
                "SharedArray disables sleep() think time",
              ],
              correctIndex: 1,
              explanation:
                "Without SharedArray, each Virtual User loads its own copy of the dataset, which quickly exhausts RAM at high VU counts.",
            },
          ],
        },
      },
      {
        slug: "k6-scenarios-executors-and-browser-vitals",
        title: "k6 Official Deep Dive: Scenarios, Open vs. Closed Executors & k6/browser Core Web Vitals",
        orderIndex: 6,
        isPublished: true,
        contentMd: `# k6 Official Deep Dive: Scenarios, Executors & \`k6/browser\` Core Web Vitals

From the official **Grafana k6 Documentation (\`grafana.com/docs/k6/\`)**, **Scenarios** let you run multiple realistic traffic profiles concurrently inside one script — even combining **high-volume backend API load** with **real Chromium Core Web Vitals (\`k6/browser\`)**!

## Visual Comparison: Closed Model (VU-Driven) vs. Open Model (Arrival-Rate) Executors

\`\`\`mermaid
flowchart TD
  Exec["k6 Scenario Executors"] --> Closed["Closed Model (VU-Driven)<br/>New iteration starts ONLY after previous finishes<br/>shared-iterations · per-vu-iterations · constant-vus · ramping-vus"]
  Exec --> Open["Open Model (Arrival-Rate)<br/>Fixed RPS regardless of slow backend!<br/>constant-arrival-rate · ramping-arrival-rate"]
  Closed --> UseC["Best for: Simulating N logged-in users browsing with think time"]
  Open --> UseO["Best for: Enforcing exact Throughput SLAs (e.g. 100 RPS) without Coordinated Omission"]
\`\`\`

## Official k6 Executors Reference

| Executor | Model | When to Choose It |
| :--- | :--- | :--- |
| **\`shared-iterations\`** | Closed | Fixed total requests split across VUs (smoke/batch checks) |
| **\`per-vu-iterations\`** | Closed | Every VU runs the exact same iteration count (1-to-1 user data tests) |
| **\`constant-vus\`** | Closed | Steady VU count for a fixed duration (Soak / Endurance tests) |
| **\`ramping-vus\`** | Closed | Multi-stage ramp-up → peak → ramp-down (Load / Stress / Spike tests) |
| **\`constant-arrival-rate\`** | **Open** | Guarantees exact RPS (e.g., 50 req/sec) even when the server slows down! |
| **\`ramping-arrival-rate\`** | **Open** | Ramps target RPS across stages to find exact throughput limits |

## Hybrid Frontend + Backend Load Testing with \`k6/browser\`
While 50 API VUs hammer your PostgreSQL backend, a parallel \`k6/browser\` Chromium scenario measures real user **Core Web Vitals** under load:
- **LCP (Largest Contentful Paint):** Target **\`p(95) < 2500ms\`** (\`browser_web_vital_lcp\`)
- **CLS (Cumulative Layout Shift):** Target **\`p(95) < 0.1\`** (\`browser_web_vital_cls\`)
- **INP (Interaction to Next Paint):** Target **\`p(95) < 200ms\`** (\`browser_web_vital_inp\`)`,
        codeSnippet: `// Combining an Open-Model API scenario + k6/browser Core Web Vitals scenario in one script!
import http from 'k6/http';
import { browser } from 'k6/browser';
import { check } from 'k6';

export const options = {
  scenarios: {
    api_constant_rps: {
      executor: 'constant-arrival-rate',
      rate: 25,              // 25 iterations per second (Open Model)
      timeUnit: '1s',
      duration: '30s',
      preAllocatedVUs: 20,
      maxVUs: 60,
      exec: 'apiTraffic',
    },
    frontend_vitals: {
      executor: 'shared-iterations',
      vus: 1,
      iterations: 3,
      options: { browser: { type: 'chromium' } },
      exec: 'browserVitals',
    },
  },
  thresholds: {
    'http_req_duration{scenario:api_constant_rps}': ['p(95)<400'],
    browser_web_vital_lcp: ['p(95)<2500'],
  },
};

export function apiTraffic() {
  const res = http.get('http://127.0.0.1:3000/api/tracks');
  check(res, { 'tracks 200': (r) => r.status === 200 });
}

export async function browserVitals() {
  const page = await browser.newPage();
  try {
    await page.goto('http://127.0.0.1:3000/');
    const h1 = await page.locator('h1').textContent();
    check(h1, { 'homepage heading rendered': (t) => Boolean(t && t.length > 0) });
  } finally {
    await page.close();
  }
}`,
      },
    ],
  },
  track06PostgresqlSql,
];
