import Link from "next/link";
import { FrameworkComparisonCollapse } from "@/components/FrameworkComparisonCollapse";
import {
  ArrowDown,
  ArrowRight,
  BookOpen,
  Bot,
  Code2,
  Container,
  Database,
  ExternalLink,
  FileCode2,
  FlaskConical,
  Gauge,
  GitBranch,
  Globe,
  Layers,
  Map as MapIcon,
  MessageSquareText,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Terminal,
} from "lucide-react";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const [tracks, revisionCount, interviewCount] = await Promise.all([
    prisma.track.findMany({
      where: { isPublished: true },
      orderBy: { orderIndex: "asc" },
      select: {
        id: true,
        slug: true,
        title: true,
        lessons: {
          where: { isPublished: true },
          select: { id: true, slug: true },
        },
      },
    }),
    prisma.revisionItem.count(),
    prisma.interviewQuestion.count(),
  ]);

  const totalLessons = tracks.reduce((sum, t) => sum + t.lessons.length, 0);
  const countBySlug = new Map(tracks.map((t) => [t.slug, t.lessons.length]));

  const traditionalSteps = [
    {
      num: "01",
      title: "Software Quality Engineering Concepts",
      subtitle: "ISTQB CTFL v4.0 & CTAL-TAE v2.0",
      href: "/tracks/qa-foundations",
      icon: ShieldCheck,
    },
    {
      num: "02",
      title: "Programming Language: TypeScript & JavaScript",
      subtitle: "JS/TS Fundamentals, Async, OOP & Zod",
      href: "/tracks/javascript-typescript",
      icon: Code2,
    },
    {
      num: "03",
      title: "Web Automation: Playwright",
      subtitle: "Locators, POM, Routes, Trace & MCP",
      href: "/tracks/playwright-e2e-automation",
      icon: Globe,
    },
    {
      num: "04",
      title: "Mobile Automation: Mobilewright",
      subtitle: "mobilecli, Device Testing, WebViews & CI",
      href: "/tracks/mobile-testing-mobilewright",
      icon: Smartphone,
    },
    {
      num: "05",
      title: "API Validation and Documentation",
      subtitle: "REST, GraphQL, Postman & Swagger UI",
      href: "/tracks/api-validation-postman-swagger",
      icon: FileCode2,
    },
    {
      num: "06",
      title: "Non-Functional Testing",
      subtitle: "WCAG 2.2 AA Accessibility & k6 Load",
      href: "/tracks/non-functional-a11y-performance",
      icon: Gauge,
    },
    {
      num: "07",
      title: "Database",
      subtitle: "PostgreSQL, Joins, CTEs, Window & EXPLAIN",
      href: "/tracks/database-qe-postgresql",
      icon: Database,
    },
    {
      num: "08",
      title: "Git Commands for Quality Engineers",
      subtitle: "Branches, PRs, Rebase, Bisect & Hygiene",
      href: "/tracks/git-for-quality-engineers",
      icon: GitBranch,
    },
    {
      num: "09",
      title: "Containerization and CI/CD",
      subtitle: "Docker, Compose & GitHub Actions",
      href: "/tracks/cicd-github-actions-docker",
      icon: Container,
    },
    {
      num: "10",
      title: "AI-Driven Quality Engineering",
      subtitle: "pgvector RAG, Agents, LangGraph & n8n",
      href: "/tracks/ai-driven-qe",
      icon: Sparkles,
    },
  ];

  const aiEvalSteps = [
    {
      num: "01",
      title: "ISTQB AI Testing (CT-AI v2.0)",
      subtitle: "AI Quality, ML Metrics, Data & Model Testing",
      href: "/tracks/istqb-ct-ai",
      lessons: countBySlug.get("istqb-ct-ai") ?? 0,
      icon: ShieldCheck,
    },
    {
      num: "02",
      title: "Programming Language: Python for AI Evaluation",
      subtitle: "Pytest, Pydantic, Yield Fixtures & Asyncio",
      href: "/tracks/python-for-ai-evaluation",
      lessons: countBySlug.get("python-for-ai-evaluation") ?? 0,
      icon: Code2,
    },
    {
      num: "03",
      title: "Python-based AI Evaluation Tool: DeepEval",
      subtitle: "LLMTestCase, RAG Metrics, G-Eval & Red Teaming",
      href: "/tracks/ai-evaluation-deepeval",
      lessons: countBySlug.get("ai-evaluation-deepeval") ?? 0,
      icon: Bot,
    },
    {
      num: "04",
      title: "TypeScript-based AI Evaluation Tool: Promptfoo",
      subtitle: "YAML/CLI, Node/TS SDK, ApiProvider & CI Gates",
      href: "/tracks/ai-evaluation-promptfoo",
      lessons: countBySlug.get("ai-evaluation-promptfoo") ?? 0,
      icon: Terminal,
    },
  ];

  const externalTools = [
    {
      title: "AI Lab",
      href: "/ai-lab",
      badge: "RAG · Agents · n8n",
      description:
        "Run pgvector semantic RAG search, generate Zod-grounded Playwright specs, and triage CI failures with n8n.",
      icon: Sparkles,
      accent:
        "border-indigo-200 hover:border-indigo-400 dark:border-indigo-900/70 dark:hover:border-indigo-500",
      iconBg:
        "bg-indigo-50 text-indigo-700 dark:bg-indigo-950/70 dark:text-indigo-300",
    },
    {
      title: "Playground",
      href: "/playground",
      badge: "8 Live Widgets",
      description:
        "Practice Playwright on real dynamic tables, iFrames, Shadow DOM, native dialogs, drag-and-drop & popups.",
      icon: FlaskConical,
      accent:
        "border-emerald-200 hover:border-emerald-400 dark:border-emerald-900/70 dark:hover:border-emerald-500",
      iconBg:
        "bg-emerald-50 text-emerald-700 dark:bg-emerald-950/70 dark:text-emerald-300",
    },
    {
      title: "API Docs",
      href: "/api/docs",
      badge: "OpenAPI 3.0 · Swagger",
      description:
        "Explore and test all 23 platform REST endpoints live with Bearer JWT & HttpOnly cookie RBAC.",
      icon: FileCode2,
      accent:
        "border-slate-200 hover:border-indigo-400 dark:border-slate-800 dark:hover:border-indigo-500",
      iconBg:
        "bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-200",
    },
  ];

  return (
    <main className="mx-auto w-full max-w-[1520px] space-y-10 px-4 py-8 sm:px-6 sm:py-12 lg:px-8 xl:px-10">
      {/* Compact Focused Hero */}
      <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-10 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-indigo-200 bg-indigo-50 px-3.5 py-1 text-xs font-semibold text-indigo-800 dark:border-indigo-800/80 dark:bg-indigo-950/70 dark:text-indigo-200">
              <Terminal className="h-3.5 w-3.5" aria-hidden="true" />
              2 Focused Learning Paths · Traditional QE &amp; AI Evaluation
            </div>

            <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl lg:text-5xl dark:text-white">
              Master Modern{" "}
              <span className="bg-gradient-to-r from-indigo-600 to-emerald-600 bg-clip-text text-transparent dark:from-indigo-400 dark:to-emerald-400">
                Quality Engineering
              </span>
              , Step by Step
            </h1>

            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
              Choose{" "}
              <strong className="font-semibold text-slate-900 dark:text-white">
                Traditional Quality Engineering
              </strong>{" "}
              (ISTQB, TypeScript, Playwright, Mobilewright, API, k6, PostgreSQL,
              Git, Docker &amp; AI-Driven QE) or{" "}
              <strong className="font-semibold text-slate-900 dark:text-white">
                AI Evaluation &amp; Agentic Quality
              </strong>{" "}
              (CT-AI v2.0, Python, DeepEval &amp; Promptfoo).
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <Link
                href="/roadmap"
                className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700 dark:bg-indigo-500 dark:hover:bg-indigo-400"
              >
                <MapIcon className="h-4 w-4" aria-hidden="true" />
                Start Learning Path
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <a
                href="https://sdetpracticehub.nirmal-thanga.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-800 transition hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 dark:hover:bg-slate-800"
              >
                Visit SDET Practice Lab
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Compact Platform Stats */}
          <dl className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:w-[340px] lg:grid-cols-2">
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-3.5 text-center dark:border-slate-800 dark:bg-slate-950">
              <dt className="flex items-center justify-center gap-1 text-xs font-medium text-slate-500 dark:text-slate-400">
                <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                Tracks
              </dt>
              <dd className="mt-1 text-2xl font-extrabold text-slate-900 dark:text-white">
                {tracks.length}
              </dd>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-3.5 text-center dark:border-slate-800 dark:bg-slate-950">
              <dt className="flex items-center justify-center gap-1 text-xs font-medium text-slate-500 dark:text-slate-400">
                <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                Lessons
              </dt>
              <dd className="mt-1 text-2xl font-extrabold text-slate-900 dark:text-white">
                {totalLessons}
              </dd>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-3.5 text-center dark:border-slate-800 dark:bg-slate-950">
              <dt className="flex items-center justify-center gap-1 text-xs font-medium text-slate-500 dark:text-slate-400">
                <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                Revision
              </dt>
              <dd className="mt-1 text-2xl font-extrabold text-slate-900 dark:text-white">
                {revisionCount}
              </dd>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-3.5 text-center dark:border-slate-800 dark:bg-slate-950">
              <dt className="flex items-center justify-center gap-1 text-xs font-medium text-slate-500 dark:text-slate-400">
                <MessageSquareText className="h-3.5 w-3.5" aria-hidden="true" />
                Interview Q&amp;A
              </dt>
              <dd className="mt-1 text-2xl font-extrabold text-slate-900 dark:text-white">
                {interviewCount}
              </dd>
            </div>
          </dl>
        </div>
      </section>

      {/* Collapsible Comparison Table (Selenium vs Cypress vs Playwright) */}
      <FrameworkComparisonCollapse />

      {/* Main Split Layout: Two-Path Structured Steps Roadmap Diagram (Left) + External Labs (Right) */}
      <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_340px] lg:items-start">
        <section
          aria-labelledby="structured-roadmap-heading"
          className="space-y-6 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8 dark:border-slate-800 dark:bg-slate-900"
        >
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
                Visual Learning Architecture
              </p>
              <h2
                id="structured-roadmap-heading"
                className="mt-1 text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white"
              >
                Structured Steps Roadmap
              </h2>
            </div>
            <Link
              href="/roadmap"
              className="inline-flex items-center gap-1.5 rounded-lg border border-indigo-200 bg-indigo-50 px-3.5 py-2 text-xs font-semibold text-indigo-700 transition hover:bg-indigo-100 dark:border-indigo-800 dark:bg-indigo-950/60 dark:text-indigo-300"
            >
              Open Full Learn View
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>

          {/* Path 1 Visual Flowchart Diagram */}
          <div className="rounded-2xl border border-indigo-200/80 bg-slate-50/80 p-4 sm:p-6 dark:border-indigo-900/60 dark:bg-slate-950/60">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className="rounded-full bg-indigo-600 px-3 py-0.5 text-xs font-bold text-white dark:bg-indigo-500">
                  Phase 01
                </span>
                <h3 className="text-base font-extrabold text-slate-900 sm:text-lg dark:text-white">
                  Traditional Quality Engineering (10 Topics)
                </h3>
              </div>
              <Link
                href="/roadmap?path=traditional"
                className="text-xs font-semibold text-indigo-700 hover:underline dark:text-indigo-300"
              >
                Explore Phase 01 →
              </Link>
            </div>

            {/* Row 1: Steps 01 -> 05 */}
            <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-5">
              {traditionalSteps.slice(0, 5).map((step, idx) => {
                const Icon = step.icon;
                return (
                  <div key={step.num} className="relative flex items-stretch">
                    <Link
                      href={step.href}
                      className="group flex w-full flex-col justify-between rounded-xl border border-indigo-200 bg-white p-3 shadow-xs transition hover:border-indigo-500 hover:shadow-md dark:border-slate-800 dark:bg-slate-900 dark:hover:border-indigo-500"
                    >
                      <div>
                        <div className="flex items-center justify-between">
                          <span className="font-mono text-[11px] font-bold text-indigo-600 dark:text-indigo-400">
                            Step {step.num}
                          </span>
                          <Icon
                            className="h-4 w-4 text-indigo-500"
                            aria-hidden="true"
                          />
                        </div>
                        <p className="mt-1.5 text-xs font-bold text-slate-900 group-hover:text-indigo-600 dark:text-white dark:group-hover:text-indigo-400">
                          {step.title}
                        </p>
                      </div>
                      <p className="mt-1.5 text-[11px] leading-snug text-slate-500 dark:text-slate-400">
                        {step.subtitle}
                      </p>
                    </Link>
                    {idx < 4 && (
                      <ArrowRight
                        className="hidden h-4 w-4 shrink-0 self-center text-indigo-400 lg:ml-1 lg:block"
                        aria-hidden="true"
                      />
                    )}
                  </div>
                );
              })}
            </div>

            {/* Connector Down to Row 2 */}
            <div className="flex justify-center py-2 lg:justify-end lg:pr-12" aria-hidden="true">
              <ArrowDown className="h-4 w-4 text-indigo-500" />
            </div>

            {/* Row 2: Steps 06 -> 10 */}
            <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-5">
              {traditionalSteps.slice(5, 10).map((step, idx) => {
                const Icon = step.icon;
                return (
                  <div key={step.num} className="relative flex items-stretch">
                    <Link
                      href={step.href}
                      className="group flex w-full flex-col justify-between rounded-xl border border-indigo-200 bg-white p-3 shadow-xs transition hover:border-indigo-500 hover:shadow-md dark:border-slate-800 dark:bg-slate-900 dark:hover:border-indigo-500"
                    >
                      <div>
                        <div className="flex items-center justify-between">
                          <span className="font-mono text-[11px] font-bold text-indigo-600 dark:text-indigo-400">
                            Step {step.num}
                          </span>
                          <Icon
                            className="h-4 w-4 text-indigo-500"
                            aria-hidden="true"
                          />
                        </div>
                        <p className="mt-1.5 text-xs font-bold text-slate-900 group-hover:text-indigo-600 dark:text-white dark:group-hover:text-indigo-400">
                          {step.title}
                        </p>
                      </div>
                      <p className="mt-1.5 text-[11px] leading-snug text-slate-500 dark:text-slate-400">
                        {step.subtitle}
                      </p>
                    </Link>
                    {idx < 4 && (
                      <ArrowRight
                        className="hidden h-4 w-4 shrink-0 self-center text-indigo-400 lg:ml-1 lg:block"
                        aria-hidden="true"
                      />
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Path 2 Visual Flowchart Diagram */}
          <div className="rounded-2xl border border-emerald-200/80 bg-emerald-50/40 p-4 sm:p-6 dark:border-emerald-900/60 dark:bg-emerald-950/20">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className="rounded-full bg-emerald-700 px-3 py-0.5 text-xs font-bold text-white dark:bg-emerald-700">
                  Phase 02
                </span>
                <h3 className="text-base font-extrabold text-slate-900 sm:text-lg dark:text-white">
                  AI Evaluation &amp; Agentic Quality (4 Topics)
                </h3>
              </div>
              <Link
                href="/roadmap?path=ai-eval"
                className="text-xs font-semibold text-emerald-700 hover:underline dark:text-emerald-300"
              >
                Explore Phase 02 →
              </Link>
            </div>

            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {aiEvalSteps.map((step, idx) => {
                const Icon = step.icon;
                return (
                  <div key={step.num} className="flex items-stretch">
                    <Link
                      href={step.href}
                      className="group flex w-full flex-col justify-between rounded-xl border border-emerald-200 bg-white p-4 shadow-xs transition hover:border-emerald-500 hover:shadow-md dark:border-emerald-900/70 dark:bg-slate-900 dark:hover:border-emerald-500"
                    >
                      <div>
                        <div className="flex items-center justify-between">
                          <span className="font-mono text-[11px] font-bold text-emerald-700 dark:text-emerald-400">
                            Step {step.num}
                          </span>
                          <Icon
                            className="h-4 w-4 text-emerald-600 dark:text-emerald-400"
                            aria-hidden="true"
                          />
                        </div>
                        <p className="mt-2 text-sm font-bold text-slate-900 group-hover:text-emerald-700 dark:text-white dark:group-hover:text-emerald-300">
                          {step.title}
                        </p>
                      </div>
                      <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                        {step.subtitle}
                      </p>
                    </Link>
                    {idx < 3 && (
                      <ArrowRight
                        className="hidden h-4 w-4 shrink-0 self-center text-emerald-500 lg:ml-1 lg:block"
                        aria-hidden="true"
                      />
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Right Side: External Links Panel (AI Lab, Playground, API Docs) */}
        <aside
          aria-labelledby="practice-tools-heading"
          className="space-y-4 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900"
        >
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
              Hands-On Workbenches
            </p>
            <h2
              id="practice-tools-heading"
              className="mt-1 text-xl font-extrabold tracking-tight text-slate-900 dark:text-white"
            >
              Interactive Labs &amp; Docs
            </h2>
            <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
              Launch any practice environment in a new tab while studying your
              lessons.
            </p>
          </div>

          <ul className="space-y-3">
            {externalTools.map((tool) => {
              const Icon = tool.icon;
              return (
                <li key={tool.href}>
                  <a
                    href={tool.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`group block rounded-2xl border bg-slate-50/70 p-4 transition hover:bg-white hover:shadow-sm dark:bg-slate-950/60 dark:hover:bg-slate-900 ${tool.accent}`}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <div
                          className={`inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${tool.iconBg}`}
                        >
                          <Icon className="h-5 w-5" aria-hidden="true" />
                        </div>
                        <div>
                          <span className="inline-flex items-center gap-1.5 text-base font-bold text-slate-900 group-hover:text-indigo-600 dark:text-white dark:group-hover:text-indigo-400">
                            {tool.title}
                            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                          </span>
                          <p className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                            {tool.badge}
                          </p>
                        </div>
                      </div>
                    </div>
                    <p className="mt-2.5 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                      {tool.description}
                    </p>
                  </a>
                </li>
              );
            })}
          </ul>
        </aside>
      </div>
    </main>
  );
}
