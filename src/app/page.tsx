import Link from "next/link";
import {
  ArrowDown,
  ArrowRight,
  BookOpen,
  Bot,
  Cloud,
  Code2,
  Container,
  Database,
  ExternalLink,
  FileCode2,
  FlaskConical,
  Gauge,
  Globe,
  Layers,
  Map as MapIcon,
  MessageSquareText,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Terminal,
  Trophy,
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
  const firstTrack = tracks[0];
  const firstLessonHref =
    firstTrack && firstTrack.lessons[0]
      ? `/tracks/${firstTrack.slug}/${firstTrack.lessons[0].slug}`
      : "/roadmap";

  const countBySlug = new Map(tracks.map((t) => [t.slug, t.lessons.length]));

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

  const downstreamSteps = [
    {
      step: "Step 4",
      title: "API Validation & Contracts",
      tools: "REST · OpenAPI · GraphQL · Postman",
      href: "/tracks/api-validation-postman-swagger",
      lessons: countBySlug.get("api-validation-postman-swagger") ?? 0,
      icon: Globe,
    },
    {
      step: "Step 5",
      title: "Accessibility & Performance",
      tools: "WCAG 2.2 AA · axe-core · k6 Load",
      href: "/tracks/non-functional-a11y-performance",
      lessons: countBySlug.get("non-functional-a11y-performance") ?? 0,
      icon: Gauge,
    },
    {
      step: "Step 6",
      title: "Database QE & PostgreSQL",
      tools: "SQL · Joins · CTEs · Window · EXPLAIN",
      href: "/tracks/database-qe-postgresql",
      lessons: countBySlug.get("database-qe-postgresql") ?? 0,
      icon: Database,
    },
    {
      step: "Step 7",
      title: "CI/CD & Containerization",
      tools: "Docker · Compose · GitHub Actions",
      href: "/tracks/cicd-github-actions-docker",
      lessons: countBySlug.get("cicd-github-actions-docker") ?? 0,
      icon: Container,
    },
    {
      step: "Step 8",
      title: "Cloud QE & AWS Observability",
      tools: "IAM · S3 · CloudWatch · RDS · Lambda",
      href: "/tracks/cloud-qe-aws",
      lessons: countBySlug.get("cloud-qe-aws") ?? 0,
      icon: Cloud,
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
              ISTQB · TypeScript &amp; Python · Playwright · Mobilewright · DeepEval
            </div>

            <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl lg:text-5xl dark:text-white">
              Master Modern{" "}
              <span className="bg-gradient-to-r from-indigo-600 to-emerald-600 bg-clip-text text-transparent dark:from-indigo-400 dark:to-emerald-400">
                Quality Engineering
              </span>
              , Step by Step
            </h1>

            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
              Follow a clear, structured curriculum from{" "}
              <strong className="font-semibold text-slate-900 dark:text-white">
                ISTQB Foundations &amp; AI Testing
              </strong>{" "}
              to{" "}
              <strong className="font-semibold text-slate-900 dark:text-white">
                TypeScript, Python, Playwright, Mobilewright, DeepEval, Cloud &amp; AI Agents
              </strong>{" "}
              — backed by live hands-on labs.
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
              <Link
                href={firstLessonHref}
                className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-800 transition hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 dark:hover:bg-slate-800"
              >
                Jump to Step 1
              </Link>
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

      {/* Main Split Layout: Visual Structured Steps Roadmap Diagram (Left) + External Practice Tools (Right) */}
      <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_340px] lg:items-start">
        {/* Left: Visual Structured Steps Roadmap Flowchart Diagram */}
        <section
          aria-labelledby="structured-roadmap-heading"
          className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8 dark:border-slate-800 dark:bg-slate-900"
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
              Open Detailed Curriculum
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>

          {/* Visual Diagram Canvas */}
          <div className="mt-6 rounded-2xl border border-slate-200/80 bg-slate-50/70 p-4 sm:p-6 dark:border-slate-800 dark:bg-slate-950/60">
            {/* Step 1 Node */}
            <Link
              href="/tracks/qa-foundations"
              className="group block rounded-2xl border-2 border-indigo-300 bg-white p-4 shadow-xs transition hover:border-indigo-500 hover:shadow-md dark:border-indigo-800 dark:bg-slate-900 dark:hover:border-indigo-500"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="rounded-full bg-indigo-600 px-3 py-0.5 text-xs font-bold text-white dark:bg-indigo-500">
                  Step 1
                </span>
                <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                  {countBySlug.get("qa-foundations") ?? 0} Lessons · 3 ISTQB Sections
                </span>
              </div>
              <h3 className="mt-2 text-base font-extrabold text-slate-900 group-hover:text-indigo-600 sm:text-lg dark:text-white dark:group-hover:text-indigo-400">
                Software Quality Engineering Concepts
              </h3>
              <div className="mt-2.5 grid gap-2 sm:grid-cols-3">
                <span className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs font-medium text-slate-700 dark:border-slate-800 dark:bg-slate-800/70 dark:text-slate-200">
                  ISTQB CTFL v4.0
                </span>
                <span className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs font-medium text-slate-700 dark:border-slate-800 dark:bg-slate-800/70 dark:text-slate-200">
                  ISTQB CTAL-TAE v2.0
                </span>
                <span className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs font-medium text-slate-700 dark:border-slate-800 dark:bg-slate-800/70 dark:text-slate-200">
                  ISTQB CT-AI v2.0
                </span>
              </div>
            </Link>

            {/* Connector Arrow */}
            <div className="flex justify-center py-2" aria-hidden="true">
              <div className="flex flex-col items-center">
                <div className="h-4 w-0.5 bg-indigo-400 dark:bg-indigo-600" />
                <ArrowDown className="h-4 w-4 -mt-1 text-indigo-500 dark:text-indigo-400" />
              </div>
            </div>

            {/* Step 2 Node (Splits into 2 Languages) */}
            <Link
              href="/tracks/javascript-typescript"
              className="group block rounded-2xl border-2 border-indigo-300 bg-white p-4 shadow-xs transition hover:border-indigo-500 hover:shadow-md dark:border-indigo-800 dark:bg-slate-900 dark:hover:border-indigo-500"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1 rounded-full bg-indigo-600 px-3 py-0.5 text-xs font-bold text-white dark:bg-indigo-500">
                  <Code2 className="h-3 w-3" aria-hidden="true" />
                  Step 2
                </span>
                <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                  {countBySlug.get("javascript-typescript") ?? 0} Lessons · 2 Languages
                </span>
              </div>
              <h3 className="mt-2 text-base font-extrabold text-slate-900 group-hover:text-indigo-600 sm:text-lg dark:text-white dark:group-hover:text-indigo-400">
                Pick a Programming Language
              </h3>
              <div className="mt-2.5 grid gap-2 sm:grid-cols-2">
                <div className="rounded-xl border border-indigo-200 bg-indigo-50/60 p-2.5 dark:border-indigo-900/70 dark:bg-indigo-950/40">
                  <p className="text-xs font-bold text-indigo-800 dark:text-indigo-300">
                    JavaScript &amp; TypeScript
                  </p>
                  <p className="mt-0.5 text-[11px] text-slate-600 dark:text-slate-300">
                    Playwright (Web) · Mobilewright (Mobile) · Promptfoo
                  </p>
                </div>
                <div className="rounded-xl border border-emerald-200 bg-emerald-50/60 p-2.5 dark:border-emerald-900/70 dark:bg-emerald-950/40">
                  <p className="text-xs font-bold text-emerald-800 dark:text-emerald-300">
                    Python (Primary for AI Eval)
                  </p>
                  <p className="mt-0.5 text-[11px] text-slate-600 dark:text-slate-300">
                    Pytest · Pydantic · Asyncio · DeepEval LLM Evals
                  </p>
                </div>
              </div>
            </Link>

            {/* Branching Connector into Step 3 (3 Automation Tools) */}
            <div className="flex flex-col items-center py-2" aria-hidden="true">
              <div className="h-3 w-0.5 bg-indigo-400 dark:bg-indigo-600" />
              <div className="hidden h-0.5 w-2/3 bg-indigo-300 sm:block dark:bg-indigo-700" />
              <div className="hidden w-2/3 justify-between sm:flex">
                <ArrowDown className="h-4 w-4 text-indigo-500 dark:text-indigo-400" />
                <ArrowDown className="h-4 w-4 text-indigo-500 dark:text-indigo-400" />
                <ArrowDown className="h-4 w-4 text-emerald-500 dark:text-emerald-400" />
              </div>
              <ArrowDown className="h-4 w-4 text-indigo-500 sm:hidden dark:text-indigo-400" />
            </div>

            {/* Step 3: Automation Tools Triad */}
            <div className="rounded-2xl border border-indigo-200 bg-indigo-50/30 p-3.5 dark:border-indigo-900/70 dark:bg-indigo-950/20">
              <div className="mb-2.5 flex items-center justify-between">
                <span className="rounded-full bg-indigo-600 px-3 py-0.5 text-xs font-bold text-white dark:bg-indigo-500">
                  Step 3 · Automation Tools
                </span>
                <span className="text-[11px] font-semibold text-slate-600 dark:text-slate-300">
                  Web · Mobile · AI Evaluation
                </span>
              </div>
              <div className="grid gap-3 sm:grid-cols-3">
                <Link
                  href="/tracks/playwright-e2e-automation"
                  className="group rounded-xl border border-slate-200 bg-white p-3.5 transition hover:border-indigo-500 hover:shadow-sm dark:border-slate-800 dark:bg-slate-900 dark:hover:border-indigo-500"
                >
                  <div className="flex items-center justify-between">
                    <Globe className="h-4 w-4 text-indigo-600 dark:text-indigo-400" aria-hidden="true" />
                    <span className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                      {countBySlug.get("playwright-e2e-automation") ?? 0} lessons
                    </span>
                  </div>
                  <p className="mt-2 text-sm font-bold text-slate-900 group-hover:text-indigo-600 dark:text-white dark:group-hover:text-indigo-400">
                    Web: Playwright
                  </p>
                  <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">
                    Locators, POM, Routes, Trace, A11y &amp; MCP
                  </p>
                </Link>

                <Link
                  href="/tracks/mobile-testing-mobilewright"
                  className="group rounded-xl border border-slate-200 bg-white p-3.5 transition hover:border-indigo-500 hover:shadow-sm dark:border-slate-800 dark:bg-slate-900 dark:hover:border-indigo-500"
                >
                  <div className="flex items-center justify-between">
                    <Smartphone className="h-4 w-4 text-indigo-600 dark:text-indigo-400" aria-hidden="true" />
                    <span className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                      {countBySlug.get("mobile-testing-mobilewright") ?? 0} lessons
                    </span>
                  </div>
                  <p className="mt-2 text-sm font-bold text-slate-900 group-hover:text-indigo-600 dark:text-white dark:group-hover:text-indigo-400">
                    Mobile: Mobilewright
                  </p>
                  <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">
                    mobilecli, screen/device, WebViews &amp; MCP
                  </p>
                </Link>

                <Link
                  href="/tracks/ai-evaluation-deepeval"
                  className="group rounded-xl border border-slate-200 bg-white p-3.5 transition hover:border-emerald-500 hover:shadow-sm dark:border-slate-800 dark:bg-slate-900 dark:hover:border-emerald-500"
                >
                  <div className="flex items-center justify-between">
                    <Bot className="h-4 w-4 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                    <span className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                      {countBySlug.get("ai-evaluation-deepeval") ?? 0} lessons
                    </span>
                  </div>
                  <p className="mt-2 text-sm font-bold text-slate-900 group-hover:text-emerald-600 dark:text-white dark:group-hover:text-emerald-400">
                    AI Eval: DeepEval
                  </p>
                  <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">
                    RAG Metrics, G-Eval, Red Teaming &amp; CI
                  </p>
                </Link>
              </div>
            </div>

            {/* Connector Arrow */}
            <div className="flex justify-center py-2" aria-hidden="true">
              <div className="flex flex-col items-center">
                <div className="h-4 w-0.5 bg-indigo-400 dark:bg-indigo-600" />
                <ArrowDown className="h-4 w-4 -mt-1 text-indigo-500 dark:text-indigo-400" />
              </div>
            </div>

            {/* Steps 4 -> 8 Grid Flow */}
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
              {downstreamSteps.map((item) => {
                const Icon = item.icon;
                return (
                  <Link
                    key={item.step}
                    href={item.href}
                    className="group rounded-xl border border-slate-200 bg-white p-3 transition hover:border-indigo-400 hover:shadow-sm dark:border-slate-800 dark:bg-slate-900 dark:hover:border-indigo-500"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[11px] font-bold text-indigo-600 dark:text-indigo-400">
                        {item.step}
                      </span>
                      <Icon className="h-3.5 w-3.5 text-slate-400 group-hover:text-indigo-500" aria-hidden="true" />
                    </div>
                    <p className="mt-1.5 text-xs font-bold text-slate-900 group-hover:text-indigo-600 dark:text-white dark:group-hover:text-indigo-400">
                      {item.title}
                    </p>
                    <p className="mt-1 text-[11px] leading-snug text-slate-500 dark:text-slate-400">
                      {item.tools}
                    </p>
                  </Link>
                );
              })}
            </div>

            {/* Final Connector Arrow */}
            <div className="flex justify-center py-2" aria-hidden="true">
              <div className="flex flex-col items-center">
                <div className="h-4 w-0.5 bg-emerald-500 dark:bg-emerald-400" />
                <ArrowDown className="h-4 w-4 -mt-1 text-emerald-600 dark:text-emerald-400" />
              </div>
            </div>

            {/* Final Capstone Goal Node */}
            <Link
              href="/tracks/ai-driven-qe"
              className="group flex flex-wrap items-center justify-between gap-4 rounded-2xl border-2 border-emerald-400/80 bg-gradient-to-r from-indigo-50 via-white to-emerald-50 p-4 shadow-xs transition hover:border-emerald-500 hover:shadow-md dark:border-emerald-700 dark:from-indigo-950/60 dark:via-slate-900 dark:to-emerald-950/40"
            >
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-600 to-emerald-600 text-white">
                  <Trophy className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-300">
                    Final Capstone · {countBySlug.get("ai-driven-qe") ?? 0} Lessons
                  </span>
                  <h3 className="text-base font-extrabold text-slate-900 group-hover:text-indigo-600 dark:text-white dark:group-hover:text-indigo-400">
                    AI-Driven Quality Engineering (RAG, MCP, LangGraph &amp; n8n)
                  </h3>
                </div>
              </div>
              <ArrowRight className="h-5 w-5 shrink-0 text-emerald-700 dark:text-emerald-300" aria-hidden="true" />
            </Link>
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
