"use client";

import { useState } from "react";
import { ChevronDown, ChevronUp, GitCompare } from "lucide-react";

const COMPARISON_ROWS = [
  {
    dimension: "Architecture",
    playwright:
      "Out-of-process driverless native browser protocols (CDP, Firefox, WebKit)",
    cypress:
      "In-browser execution loop running alongside application JavaScript + Node proxy",
    selenium: "W3C WebDriver HTTP bridge via browser-specific drivers",
  },
  {
    dimension: "Browser & Tab Support",
    playwright:
      "Chromium, Firefox, WebKit · Native multi-tab, multi-origin & multi-user contexts",
    cypress:
      "Chromium & Firefox · Single-tab focus with cy.origin() for cross-origin",
    selenium: "All major desktop browsers · Multi-window supported",
  },
  {
    dimension: "Auto-Waiting & Isolation",
    playwright:
      "Built-in actionability checks, web-first assertions & millisecond BrowserContext isolation",
    cypress:
      "Automatic retry-ability on DOM queries & cy.session() caching",
    selenium: "Manual WebDriverWait / ExpectedConditions required",
  },
  {
    dimension: "Network, API & Mocking",
    playwright:
      "Native APIRequestContext, page.route() mocking & HAR replay in TypeScript",
    cypress: "cy.request() & built-in cy.intercept() network proxy",
    selenium: "UI-only (requires external RestAssured / WireMock libraries)",
  },
  {
    dimension: "Debugging & CI Sharding",
    playwright:
      "Interactive Trace Viewer, UI Mode, free native --shard=1/N & Blob Reports",
    cypress:
      "Time-Travel Test Runner; parallelization via Cypress Cloud or split plugins",
    selenium:
      "Stack traces & screenshots; requires Selenium Grid / Selenoid setup",
  },
  {
    dimension: "AI & Agentic Readiness",
    playwright:
      "Playwright MCP (@playwright/mcp), Playwright CLI & Planner/Generator/Healer agents",
    cypress: "Community wrappers",
    selenium: "Legacy WebDriver protocol",
  },
];

export function FrameworkComparisonCollapse() {
  const [expanded, setExpanded] = useState(false);

  return (
    <section
      aria-labelledby="comparison-collapse-heading"
      className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6 dark:border-slate-800 dark:bg-slate-900"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-indigo-700 dark:bg-indigo-950/70 dark:text-indigo-300">
            <GitCompare className="h-5 w-5" aria-hidden="true" />
          </div>
          <div>
            <h2
              id="comparison-collapse-heading"
              className="text-base font-extrabold tracking-tight text-slate-900 sm:text-lg dark:text-white"
            >
              Comparison of Selenium vs. Cypress vs. Playwright
            </h2>
            <p className="text-xs text-slate-600 dark:text-slate-300">
              See why this platform standardizes on Playwright for modern web automation.
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => setExpanded((prev) => !prev)}
          aria-expanded={expanded}
          aria-controls="framework-comparison-table"
          aria-describedby="comparison-collapse-heading"
          className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-2 text-xs font-semibold text-slate-800 transition hover:border-indigo-400 hover:bg-indigo-50 hover:text-indigo-900 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:hover:border-indigo-400 dark:hover:bg-indigo-950/80 dark:hover:text-indigo-200"
        >
          {expanded ? (
            <>
              Hide Comparison
              <ChevronUp className="h-4 w-4" aria-hidden="true" />
            </>
          ) : (
            <>
              Compare Tools
              <ChevronDown className="h-4 w-4" aria-hidden="true" />
            </>
          )}
        </button>
      </div>

      {expanded && (
        <div id="framework-comparison-table" className="mt-5 space-y-4">
          <div
            tabIndex={0}
            aria-label="Comparison of Selenium, Cypress, and Playwright"
            className="overflow-x-auto rounded-2xl border border-slate-200 dark:border-slate-800"
          >
            <table className="w-full min-w-[700px] border-collapse text-left text-xs sm:text-sm">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-800/70">
                  <th
                    scope="col"
                    className="w-[18%] px-4 py-3 font-bold uppercase tracking-wider text-slate-700 dark:text-slate-200"
                  >
                    Dimension
                  </th>
                  <th
                    scope="col"
                    className="w-[27%] px-4 py-3 font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300"
                  >
                    Selenium
                  </th>
                  <th
                    scope="col"
                    className="w-[27%] px-4 py-3 font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300"
                  >
                    Cypress
                  </th>
                  <th
                    scope="col"
                    className="w-[28%] border-l border-indigo-200 bg-indigo-50/70 px-4 py-3 font-bold uppercase tracking-wider text-indigo-900 dark:border-indigo-900/70 dark:bg-indigo-950/50 dark:text-indigo-200"
                  >
                    Playwright (Platform Standard)
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                {COMPARISON_ROWS.map((row) => (
                  <tr key={row.dimension} className="align-top">
                    <th
                      scope="row"
                      className="px-4 py-3 font-semibold text-slate-900 dark:text-white"
                    >
                      {row.dimension}
                    </th>
                    <td className="px-4 py-3 leading-relaxed text-slate-600 dark:text-slate-300">
                      {row.selenium}
                    </td>
                    <td className="px-4 py-3 leading-relaxed text-slate-600 dark:text-slate-300">
                      {row.cypress}
                    </td>
                    <td className="border-l border-indigo-100 bg-indigo-50/30 px-4 py-3 leading-relaxed font-medium text-slate-900 dark:border-indigo-950/70 dark:bg-indigo-950/20 dark:text-slate-100">
                      {row.playwright}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="rounded-2xl border border-indigo-200/80 bg-indigo-50/40 p-4 sm:p-5 dark:border-indigo-900/60 dark:bg-indigo-950/25">
            <h3 className="text-sm font-extrabold text-slate-900 sm:text-base dark:text-white">
              Why Playwright Is Better Than Selenium in the Modern Automation Era
            </h3>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-700 sm:text-sm dark:text-slate-300">
              Modern web apps rely on asynchronous React/Next.js hydration,
              REST/GraphQL APIs, Shadow DOM, multi-user sessions, and fast CI/CD
              pipelines. Selenium was built around the older W3C WebDriver HTTP
              bridge, whereas Playwright was engineered from the ground up for
              modern full-stack Quality Engineering:
            </p>
            <ul className="mt-3 grid gap-2.5 text-xs leading-relaxed text-slate-700 sm:grid-cols-2 sm:text-sm dark:text-slate-300">
              <li className="rounded-xl border border-indigo-100 bg-white/90 p-3 dark:border-indigo-900/50 dark:bg-slate-900/80">
                <strong className="font-bold text-slate-900 dark:text-white">
                  Driverless Speed &amp; Auto-Waiting:
                </strong>{" "}
                Speaks directly to Chromium, Firefox, and WebKit over native
                WebSocket protocols with automatic actionability checks —
                eliminating driver version mismatches and flaky{" "}
                <code>WebDriverWait</code> boilerplate.
              </li>
              <li className="rounded-xl border border-indigo-100 bg-white/90 p-3 dark:border-indigo-900/50 dark:bg-slate-900/80">
                <strong className="font-bold text-slate-900 dark:text-white">
                  All-in-One Full-Stack QE:
                </strong>{" "}
                Combines UI, pure API (<code>APIRequestContext</code>), network
                mocking (<code>page.route</code>), millisecond{" "}
                <code>BrowserContext</code> isolation, and WCAG{" "}
                <code>@axe-core/playwright</code> scans in one TypeScript repo —
                no separate RestAssured or WireMock stack needed.
              </li>
              <li className="rounded-xl border border-indigo-100 bg-white/90 p-3 dark:border-indigo-900/50 dark:bg-slate-900/80">
                <strong className="font-bold text-slate-900 dark:text-white">
                  Time-Travel Debugging &amp; Free CI Sharding:
                </strong>{" "}
                Interactive Trace Viewer (DOM snapshots, network waterfall,
                console logs) and built-in <code>--shard=1/N</code> + Blob
                Report merging replace complex Selenium Grid maintenance.
              </li>
              <li className="rounded-xl border border-indigo-100 bg-white/90 p-3 dark:border-indigo-900/50 dark:bg-slate-900/80">
                <strong className="font-bold text-slate-900 dark:text-white">
                  Ready for AI &amp; Agentic Workflows:
                </strong>{" "}
                Official Playwright MCP (<code>@playwright/mcp</code>),
                Playwright CLI, and Planner/Generator/Healer agents expose
                structured accessibility snapshots directly to AI coding agents
                for grounded, self-healing automation.
              </li>
            </ul>
          </div>
        </div>
      )}
    </section>
  );
}
