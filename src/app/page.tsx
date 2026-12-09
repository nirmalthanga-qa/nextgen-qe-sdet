import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  Bot,
  CheckCircle2,
  Code2,
  FlaskConical,
  Gauge,
  Layers,
  Map as MapIcon,
  MessageSquareText,
  Network,
  PlayCircle,
  ShieldCheck,
  Sparkles,
  Terminal,
  Zap,
} from "lucide-react";
import { HomeSearch } from "@/components/HomeSearch";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

const FRAMEWORK_COMPARISON = [
  {
    dimension: "Browser Protocol & Execution Speed",
    selenium:
      "Stateless WebDriver HTTP JSON round-trips through a separate browser driver binary (slower, extra network hops).",
    playwright:
      "Persistent two-way WebSocket / CDP connection directly to Chromium, Firefox & WebKit — millisecond command execution.",
    cypress:
      "Runs directly inside the same browser JavaScript run-loop as your app, paired with a local Node.js proxy.",
  },
  {
    dimension: "Auto-Waiting & Flakiness Control",
    selenium:
      "Requires verbose manual WebDriverWait / ExpectedConditions; prone to StaleElementReferenceException & Thread.sleep().",
    playwright:
      "Automatic actionability checks + auto-retrying web-first assertions (expect(locator).toBeVisible()) out of the box.",
    cypress:
      "Built-in automatic retry-ability on DOM queries (cy.get().should(...)) eliminates manual waits and stale DOM errors.",
  },
  {
    dimension: "Multi-Tab, iFrames & Shadow DOM",
    selenium:
      "Clunky window handle switching, manual switchTo().frame(), and JavaScript executors for Shadow DOM.",
    playwright:
      "First-class multi-tab, popups, multi-user BrowserContexts, frameLocator(), and automatic open Shadow DOM piercing.",
    cypress:
      "Single-tab boundary (use removeAttr('target') + cy.origin() for cross-domain SSO) and built-in .shadow() support.",
  },
  {
    dimension: "Built-in API Testing & Network Mocking",
    selenium:
      "UI-only — requires bolting on RestAssured, WireMock, Jackson, and heavy Maven/Gradle XML dependencies.",
    playwright:
      "Native APIRequestContext for REST/GraphQL + page.route() to stub 500s/empty states in the same TypeScript suite.",
    cypress:
      "Native cy.request() for API checks + cy.intercept() to spy on or stub live network traffic deterministically.",
  },
  {
    dimension: "Debugging & Failure Evidence",
    selenium:
      "Long Java stack traces and static failure screenshots — hard to see what happened 2 seconds before the failure.",
    playwright:
      "Interactive Trace Viewer with step-by-step DOM snapshots, network waterfall, console errors, and source line highlight.",
    cypress:
      "Interactive Time-Travel Test Runner showing live before/after DOM snapshots for every command in the browser.",
  },
  {
    dimension: "Parallel CI Execution & Sharding",
    selenium:
      "Requires hosting and scaling Selenium Grid / Selenoid containers and juggling thread-safe WebDriver pools.",
    playwright:
      "100% free built-in parallel workers + native CI sharding (--shard=1/4) with merged HTML Blob Reports.",
    cypress:
      "Parallel spec execution via Cypress Cloud (paid SaaS) or free GitHub Actions matrix / community cypress-split.",
  },
  {
    dimension: "Developer Collaboration & Stack",
    selenium:
      "Separate Java repo isolated from React/Next.js/Node.js engineers — creates QA silos and duplicate DTO models.",
    playwright:
      "Single TypeScript codebase shared with frontend/backend devs — reuse Zod schemas, types, and review PRs together.",
    cypress:
      "JavaScript/TypeScript monorepo friendly, plus mature real-browser Component Testing (cy.mount()) for UI devs.",
  },
  {
    dimension: "2026+ AI-Driven QE & MCP Ecosystem",
    selenium:
      "Legacy WebDriver protocol lacks native structured accessibility-tree integration for modern AI coding agents.",
    playwright:
      "Industry-leading Playwright MCP (@playwright/mcp) lets AI agents inspect the live accessibility tree with zero hallucinations.",
    cypress:
      "Growing community tooling and strong component TDD, while enterprise AI-QE pipelines largely standardize on Playwright.",
  },
];

const MODERN_JS_PROS = [
  {
    title: "One Language Across Full Stack",
    description:
      "Modern web apps run on JavaScript & TypeScript (React, Next.js, Node.js). Writing automation in TypeScript lets QA share types, Zod schemas, and pull requests directly with developers.",
    icon: Code2,
  },
  {
    title: "Zero Flaky Sleeps (Auto-Waiting)",
    description:
      "Playwright and Cypress automatically wait for elements to be attached, visible, stable, and enabled before clicking — replacing fragile Thread.sleep() and boilerplate WebDriverWait code.",
    icon: Zap,
  },
  {
    title: "All-in-One UI, API & Network Mocking",
    description:
      "No stitching together Selenium + TestNG + RestAssured + WireMock. One lightweight package.json gives you browser automation, API testing, network stubbing, and WCAG accessibility audits.",
    icon: Network,
  },
  {
    title: "Millisecond Isolation & Blazing CI Speed",
    description:
      "Playwright BrowserContexts and storageState (or Cypress cy.session()) isolate every test cleanly and cut 30-minute legacy regressions down to 2–3 minutes in CI.",
    icon: Gauge,
  },
  {
    title: "Time-Travel & Trace Viewer Debugging",
    description:
      "Instead of guessing from a 90-line Java stack trace, scrub through live DOM snapshots, exact HTTP payloads, and browser console logs to pinpoint root causes in seconds.",
    icon: PlayCircle,
  },
  {
    title: "AI-Ready with Playwright MCP & n8n",
    description:
      "TypeScript ecosystems plug natively into Playwright MCP, PostgreSQL pgvector RAG, LLM structured outputs (Zod), and n8n CI failure triage pipelines.",
    icon: Bot,
  },
];

export default async function HomePage() {
  const [tracks, revisionCount, interviewCount] = await Promise.all([
    prisma.track.findMany({
      where: { isPublished: true },
      orderBy: { orderIndex: "asc" },
      select: {
        id: true,
        slug: true,
        lessons: {
          where: { isPublished: true },
          orderBy: { orderIndex: "asc" },
          select: { id: true, slug: true },
        },
      },
    }),
    prisma.revisionItem.count(),
    prisma.interviewQuestion.count(),
  ]);

  const totalLessons = tracks.reduce((sum, t) => sum + t.lessons.length, 0);
  const playwrightTrack = tracks.find(
    (t) => t.slug === "playwright-e2e-automation"
  );
  const cypressTrack = tracks.find((t) => t.slug === "cypress-e2e-automation");
  const firstTrack = tracks[0];
  const firstLessonHref =
    firstTrack && firstTrack.lessons[0]
      ? `/tracks/${firstTrack.slug}/${firstTrack.lessons[0].slug}`
      : "/roadmap";

  return (
    <main className="space-y-14 px-4 py-10 sm:px-6 sm:py-14">
      {/* Focused Hero */}
      <section className="mx-auto max-w-4xl text-center">
        <div className="inline-flex items-center gap-2 rounded-full border border-indigo-200 bg-indigo-50 px-3.5 py-1 text-xs font-semibold text-indigo-800 dark:border-indigo-800/80 dark:bg-indigo-950/70 dark:text-indigo-200">
          <Terminal className="h-3.5 w-3.5" aria-hidden="true" />
          Modern JS/TS Quality Engineering · Playwright-First + Cypress Elective
        </div>

        <h1 className="mt-5 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-5xl dark:text-white">
          Why Modern Quality Engineering Runs on{" "}
          <span className="bg-gradient-to-r from-indigo-600 to-emerald-600 bg-clip-text text-transparent dark:from-indigo-400 dark:to-emerald-400">
            JavaScript &amp; TypeScript
          </span>
        </h1>

        <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-300">
          Understand the shift from legacy{" "}
          <strong className="font-semibold text-slate-900 dark:text-white">
            Selenium + Java
          </strong>{" "}
          to fast, reliable{" "}
          <strong className="font-semibold text-indigo-700 dark:text-indigo-300">
            Playwright
          </strong>{" "}
          &amp;{" "}
          <strong className="font-semibold text-emerald-700 dark:text-emerald-300">
            Cypress
          </strong>{" "}
          frameworks — plus native iOS &amp; Android automation with{" "}
          <strong className="font-semibold text-slate-900 dark:text-white">
            Mobilewright
          </strong>{" "}
          — then follow our hands-on roadmap across UI, Mobile, API,
          PostgreSQL, k6, WCAG, CI/CD, AWS, and AI-Driven QE.
        </p>

        <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/roadmap"
            className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700 dark:bg-indigo-500 dark:hover:bg-indigo-400"
          >
            <MapIcon className="h-4 w-4" aria-hidden="true" />
            Explore Learning Roadmap
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
          <Link
            href="/revision"
            className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-800 transition hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:bg-slate-800"
          >
            <BookOpen className="h-4 w-4" aria-hidden="true" />
            Revision Hub ({revisionCount})
          </Link>
          <Link
            href="/interview-questions"
            className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-800 transition hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:bg-slate-800"
          >
            <MessageSquareText className="h-4 w-4" aria-hidden="true" />
            Interview Q&amp;A ({interviewCount})
          </Link>
        </div>

        {/* Live Platform Metrics Strip */}
        <ul className="mx-auto mt-8 grid max-w-3xl grid-cols-2 gap-3 rounded-2xl border border-slate-200 bg-white/80 p-4 sm:grid-cols-4 dark:border-slate-800 dark:bg-slate-900/70">
          <li>
            <p className="flex items-center justify-center gap-1 text-xs font-medium text-slate-500 dark:text-slate-400">
              <Layers className="h-3.5 w-3.5" aria-hidden="true" />
              Tracks
            </p>
            <p className="mt-1 text-xl font-bold text-slate-900 dark:text-white">
              {tracks.length}
            </p>
          </li>
          <li className="sm:border-l sm:border-slate-200 sm:dark:border-slate-800">
            <p className="flex items-center justify-center gap-1 text-xs font-medium text-slate-500 dark:text-slate-400">
              <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
              Lessons
            </p>
            <p className="mt-1 text-xl font-bold text-slate-900 dark:text-white">
              {totalLessons}
            </p>
          </li>
          <li className="sm:border-l sm:border-slate-200 sm:dark:border-slate-800">
            <p className="flex items-center justify-center gap-1 text-xs font-medium text-slate-500 dark:text-slate-400">
              <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
              Revision Cards
            </p>
            <p className="mt-1 text-xl font-bold text-slate-900 dark:text-white">
              {revisionCount}
            </p>
          </li>
          <li className="sm:border-l sm:border-slate-200 sm:dark:border-slate-800">
            <p className="flex items-center justify-center gap-1 text-xs font-medium text-slate-500 dark:text-slate-400">
              <MessageSquareText className="h-3.5 w-3.5" aria-hidden="true" />
              Interview Q&amp;A
            </p>
            <p className="mt-1 text-xl font-bold text-slate-900 dark:text-white">
              {interviewCount}
            </p>
          </li>
        </ul>
      </section>

      {/* Centralized Live Search */}
      <HomeSearch revisionCount={revisionCount} />

      {/* Section 1: Selenium + Java vs. Modern JS/TS Frameworks (Playwright & Cypress) */}
      <section
        aria-labelledby="comparison-heading"
        className="mx-auto max-w-6xl"
      >
        <div className="max-w-3xl">
          <p className="text-xs font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
            Architecture &amp; Career Comparison
          </p>
          <h2
            id="comparison-heading"
            className="mt-1.5 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl dark:text-white"
          >
            Legacy Selenium + Java vs. Modern JS/TS Frameworks (Playwright &amp;
            Cypress)
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
            Selenium pioneered browser automation in 2004, but modern SPAs
            (React, Next.js, Angular) demand native auto-waiting, network
            control, fast CI sharding, and TypeScript alignment. Here is how the
            three stacks actually compare in production:
          </p>
        </div>

        <div
          tabIndex={0}
          aria-label="Selenium Java versus Playwright and Cypress comparison table"
          className="mt-6 overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900"
        >
          <table className="w-full min-w-[760px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-800/70">
                <th
                  scope="col"
                  className="w-[18%] px-4 py-3.5 text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-200"
                >
                  Dimension
                </th>
                <th
                  scope="col"
                  className="w-[27%] px-4 py-3.5 text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300"
                >
                  Selenium + Java
                  <span className="ml-1.5 rounded bg-slate-200 px-1.5 py-0.5 text-[10px] font-semibold text-slate-800 dark:bg-slate-700 dark:text-slate-200">
                    Legacy
                  </span>
                </th>
                <th
                  scope="col"
                  className="w-[28%] border-x border-indigo-200/80 bg-indigo-50/70 px-4 py-3.5 text-xs font-bold uppercase tracking-wider text-indigo-900 dark:border-indigo-900/70 dark:bg-indigo-950/50 dark:text-indigo-200"
                >
                  Playwright + TypeScript
                  <span className="ml-1.5 rounded bg-indigo-600 px-1.5 py-0.5 text-[10px] font-bold text-white dark:bg-indigo-500">
                    Primary
                  </span>
                </th>
                <th
                  scope="col"
                  className="w-[27%] px-4 py-3.5 text-xs font-bold uppercase tracking-wider text-emerald-900 dark:text-emerald-200"
                >
                  Cypress + TypeScript
                  <span className="ml-1.5 rounded bg-emerald-100 px-1.5 py-0.5 text-[10px] font-bold text-emerald-900 dark:bg-emerald-950 dark:text-emerald-200">
                    Elective
                  </span>
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
              {FRAMEWORK_COMPARISON.map((row) => (
                <tr
                  key={row.dimension}
                  className="align-top transition hover:bg-slate-50/60 dark:hover:bg-slate-800/30"
                >
                  <th
                    scope="row"
                    className="px-4 py-3.5 font-semibold text-slate-900 dark:text-white"
                  >
                    {row.dimension}
                  </th>
                  <td className="px-4 py-3.5 leading-relaxed text-slate-600 dark:text-slate-300">
                    {row.selenium}
                  </td>
                  <td className="border-x border-indigo-100 bg-indigo-50/30 px-4 py-3.5 leading-relaxed text-slate-800 dark:border-indigo-950/80 dark:bg-indigo-950/20 dark:text-slate-100">
                    {row.playwright}
                  </td>
                  <td className="px-4 py-3.5 leading-relaxed text-slate-700 dark:text-slate-200">
                    {row.cypress}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Section 2: Pros of Modern JavaScript/TypeScript Automation Tools */}
      <section aria-labelledby="js-pros-heading" className="mx-auto max-w-6xl">
        <div className="max-w-3xl">
          <p className="text-xs font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
            Key Advantages for Modern SDETs
          </p>
          <h2
            id="js-pros-heading"
            className="mt-1.5 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl dark:text-white"
          >
            6 Pros of Modern JavaScript &amp; TypeScript Automation Tools
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
            Whether you are a fresher entering QA or an experienced Selenium
            Java engineer upgrading your toolkit, here is why modern JS/TS
            automation unlocks higher engineering velocity:
          </p>
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {MODERN_JS_PROS.map((pro) => {
            const Icon = pro.icon;
            return (
              <article
                key={pro.title}
                className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:border-indigo-300 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-indigo-700"
              >
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 text-indigo-700 dark:bg-indigo-950/80 dark:text-indigo-300">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="mt-3.5 text-base font-bold text-slate-900 dark:text-white">
                  {pro.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {pro.description}
                </p>
              </article>
            );
          })}
        </div>
      </section>

      {/* Section 3: Choose Your Step 03 Stream Preview (Playwright-First + Cypress Elective) */}
      <section
        aria-labelledby="dual-stream-heading"
        className="mx-auto max-w-6xl"
      >
        <div className="max-w-3xl">
          <p className="text-xs font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
            Flexible Step 03 Curriculum
          </p>
          <h2
            id="dual-stream-heading"
            className="mt-1.5 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl dark:text-white"
          >
            Playwright-First Curriculum — Plus a Dedicated Cypress Stream
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
            At Step 03 of the Roadmap, switch effortlessly between our primary{" "}
            <strong className="font-semibold text-slate-900 dark:text-white">
              Playwright
            </strong>{" "}
            engineering stream and our{" "}
            <strong className="font-semibold text-slate-900 dark:text-white">
              Cypress
            </strong>{" "}
            elective stream — ideal if you already work on Cypress or want to
            ace Senior SDET framework trade-off interviews.
          </p>
        </div>

        <div className="mt-6 grid gap-5 md:grid-cols-2">
          {/* Playwright Primary Card */}
          <article className="flex flex-col justify-between rounded-2xl border-2 border-indigo-400/80 bg-gradient-to-br from-indigo-50/80 via-white to-white p-6 shadow-sm dark:border-indigo-500/70 dark:from-indigo-950/50 dark:via-slate-900 dark:to-slate-900">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-indigo-600 px-3 py-1 text-xs font-bold text-white dark:bg-indigo-500">
                  <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                  Primary Stream · Recommended
                </span>
                <span className="text-xs font-semibold text-slate-600 dark:text-slate-300">
                  {playwrightTrack?.lessons.length ?? 14} Lessons · 6 Pillars
                </span>
              </div>
              <h3 className="mt-4 text-xl font-extrabold text-slate-900 dark:text-white">
                Playwright End-to-End Automation
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                Our flagship industry-standard track covering UI locators,
                iFrames/Shadow DOM/multi-tab, REST &amp; GraphQL API, WCAG
                accessibility, PostgreSQL DB validation, Hybrid specs, Docker,
                and GitHub Actions sharding.
              </p>
              <ul className="mt-4 space-y-2 text-sm text-slate-700 dark:text-slate-200">
                <li className="flex items-center gap-2">
                  <CheckCircle2
                    className="h-4 w-4 shrink-0 text-indigo-600 dark:text-indigo-400"
                    aria-hidden="true"
                  />
                  Native multi-tab, WebKit &amp; free CI sharding
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2
                    className="h-4 w-4 shrink-0 text-indigo-600 dark:text-indigo-400"
                    aria-hidden="true"
                  />
                  Interactive Playwright Practice Playground included
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2
                    className="h-4 w-4 shrink-0 text-indigo-600 dark:text-indigo-400"
                    aria-hidden="true"
                  />
                  Directly powers AI-Driven QE &amp; Playwright MCP Capstone
                </li>
              </ul>
            </div>
            <div className="mt-6">
              <Link
                href="/tracks/playwright-e2e-automation"
                className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-700 dark:bg-indigo-500 dark:hover:bg-indigo-400"
              >
                Open Playwright Stream
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </article>

          {/* Cypress Elective Card */}
          <article className="flex flex-col justify-between rounded-2xl border border-emerald-300 bg-gradient-to-br from-emerald-50/70 via-white to-white p-6 shadow-sm dark:border-emerald-800/80 dark:from-emerald-950/40 dark:via-slate-900 dark:to-slate-900">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-700 px-3 py-1 text-xs font-bold text-white dark:bg-emerald-700">
                  Elective Stream · Step 03 Option
                </span>
                <span className="text-xs font-semibold text-slate-600 dark:text-slate-300">
                  {cypressTrack?.lessons.length ?? 8} Lessons + 10 Interview Q&amp;As
                </span>
              </div>
              <h3 className="mt-4 text-xl font-extrabold text-slate-900 dark:text-white">
                Cypress End-to-End Automation
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                Built from official Cypress documentation for engineers working
                with or interviewing at Cypress shops — mastering the Command
                Queue, retry-ability,{" "}
                <code className="font-mono text-xs">cy.intercept()</code>,{" "}
                <code className="font-mono text-xs">cy.session()</code>,{" "}
                <code className="font-mono text-xs">cy.origin()</code>, and{" "}
                <code className="font-mono text-xs">cy.task()</code> DB checks.
              </p>
              <ul className="mt-4 space-y-2 text-sm text-slate-700 dark:text-slate-200">
                <li className="flex items-center gap-2">
                  <CheckCircle2
                    className="h-4 w-4 shrink-0 text-emerald-700 dark:text-emerald-400"
                    aria-hidden="true"
                  />
                  Time-Travel Runner &amp; React Component Testing (
                  <code className="font-mono text-xs">cy.mount</code>)
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2
                    className="h-4 w-4 shrink-0 text-emerald-700 dark:text-emerald-400"
                    aria-hidden="true"
                  />
                  Full Cypress-to-Playwright side-by-side migration guide
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2
                    className="h-4 w-4 shrink-0 text-emerald-700 dark:text-emerald-400"
                    aria-hidden="true"
                  />
                  10 dedicated Senior SDET Cypress interview questions
                </li>
              </ul>
            </div>
            <div className="mt-6">
              <Link
                href="/tracks/cypress-e2e-automation"
                className="inline-flex items-center gap-2 rounded-xl border border-emerald-700 bg-white px-4 py-2.5 text-sm font-semibold text-emerald-800 transition hover:bg-emerald-50 dark:border-emerald-600 dark:bg-slate-900 dark:text-emerald-300 dark:hover:bg-emerald-950/60"
              >
                Open Cypress Stream
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </article>
        </div>
      </section>

      {/* Bottom Roadmap Call-to-Action */}
      <section
        aria-labelledby="roadmap-cta-heading"
        className="mx-auto max-w-5xl rounded-3xl border border-indigo-200 bg-gradient-to-br from-indigo-50 via-white to-emerald-50 p-8 text-center shadow-sm sm:p-10 dark:border-indigo-800/80 dark:from-indigo-950/60 dark:via-slate-900 dark:to-emerald-950/40"
      >
        <p className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-indigo-700 dark:text-indigo-300">
          <MapIcon className="h-3.5 w-3.5" aria-hidden="true" />
          Structured Career Path
        </p>
        <h2
          id="roadmap-cta-heading"
          className="mt-2 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl dark:text-white"
        >
          Ready to Follow the Step-by-Step QE &amp; SDET Roadmap?
        </h2>
        <p className="mx-auto mt-2.5 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
          Progress from QA Foundations &amp; ISTQB through JS/TS, Playwright or
          Cypress (Web), Mobilewright (Native iOS &amp; Android), API
          Validation, Accessibility &amp; k6, PostgreSQL, Docker &amp; CI/CD,
          AWS Cloud, and the AI-Driven QE Capstone.
        </p>

        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/roadmap"
            className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-6 py-3.5 text-base font-semibold text-white shadow-sm transition hover:bg-indigo-700 dark:bg-indigo-500 dark:hover:bg-indigo-400"
          >
            <MapIcon className="h-5 w-5" aria-hidden="true" />
            Explore the Full Learning Roadmap
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
          <Link
            href={firstLessonHref}
            className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3.5 text-sm font-semibold text-slate-800 transition hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:bg-slate-800"
          >
            Start Track 01 Directly
          </Link>
          <Link
            href="/playground"
            className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3.5 text-sm font-semibold text-slate-800 transition hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:bg-slate-800"
          >
            <FlaskConical className="h-4 w-4" aria-hidden="true" />
            Practice Playground
          </Link>
        </div>
      </section>
    </main>
  );
}
