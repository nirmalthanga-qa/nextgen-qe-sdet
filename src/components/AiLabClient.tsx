"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import {
  AlertCircle,
  ArrowRight,
  Bot,
  CheckCircle2,
  ChevronDown,
  Cpu,
  Database,
  Download,
  Loader2,
  ShieldCheck,
  Sparkles,
  Webhook,
} from "lucide-react";
import { CodeBlock } from "@/components/CodeBlock";
import type { LlmConfigStatus } from "@/lib/llm";

interface RagMatch {
  id: string;
  sourceType: string;
  title: string;
  href: string;
  content: string;
  similarityPct: number;
}

interface RagResponse {
  query: string;
  engine: string;
  providerUsed?: string;
  providerNote?: string;
  groundedAnswer: string;
  matches: RagMatch[];
}

interface GeneratedResponse {
  summary: string;
  providerUsed?: string;
  providerNote?: string;
  scenarios: {
    id: string;
    category: string;
    technique: string;
    title: string;
    expectedOutcome: string;
  }[];
  playwrightSpec: string;
  guardrails: string[];
  groundedSources: { title: string; href: string; sourceType: string }[];
}

interface TriageResponse {
  providerUsed?: string;
  providerNote?: string;
  triage: {
    rootCause: string;
    confidence: number;
    summary: string;
    suggestedFix: string;
    shouldBlockRelease: boolean;
    hitlAction: string;
  };
  n8nPayload: Record<string, unknown>;
  n8nDelivery: { forwarded: boolean; status: string };
}

interface EvalCheck {
  name: string;
  category: string;
  passed: boolean;
  score: number;
  reason: string;
}

interface EvalResponse {
  framework: "deepeval" | "promptfoo";
  providerUsed?: string;
  providerNote?: string;
  overallPass: boolean;
  overallScore: number;
  checks: EvalCheck[];
  generatedConfigSnippet: string;
}

const SAMPLE_RAG_QUERIES = [
  "How do I prevent flaky tests in Playwright CI?",
  "How does SAFe PI Planning connect to team Scrum?",
  "Difference between 401 and 403 RBAC authorization",
  "How do k6 thresholds differ from checks?",
];

const SAMPLE_FAILURE_LOGS = [
  {
    label: "Locator Drift (Strict Mode)",
    spec: "e2e/tests/ui/admin-cms.spec.ts",
    log: "Error: strict mode violation: getByRole('button', { name: 'Edit' }) resolved to 9 elements",
  },
  {
    label: "WCAG Contrast Failure",
    spec: "e2e/tests/a11y/wcag-aa.spec.ts",
    log: "Error: WCAG 2.1 AA color-contrast violation: ratio 2.51 < 4.5:1 on badge span",
  },
  {
    label: "Backend 500 / Prisma Error",
    spec: "e2e/tests/api/tracks.spec.ts",
    log: "HTTP 500 Internal Server Error — PrismaClientKnownRequestError P1001 database unreachable",
  },
  {
    label: "RBAC 403 Mismatch",
    spec: "e2e/tests/api/auth-and-rbac.spec.ts",
    log: "Expected HTTP 403 Forbidden for LEARNER role on POST /api/admin/tracks, received 200",
  },
];

export function AiLabClient({
  indexedChunks,
  llmStatus,
}: {
  indexedChunks: number;
  llmStatus: LlmConfigStatus;
}) {
  const [activeTab, setActiveTab] = useState<
    "rag" | "generator" | "triage" | "eval"
  >("rag");
  const [provider, setProvider] = useState<"local" | "gemini" | "openai">(
    "local"
  );

  // Tab 1: pgvector RAG state
  const [ragQuery, setRagQuery] = useState(SAMPLE_RAG_QUERIES[0]);
  const [ragSource, setRagSource] = useState<
    "ALL" | "LESSON" | "REVISION" | "INTERVIEW"
  >("ALL");
  const [ragLoading, setRagLoading] = useState(false);
  const [ragResult, setRagResult] = useState<RagResponse | null>(null);
  const [ragError, setRagError] = useState<string | null>(null);

  // Tab 2: Grounded Test Generator state
  const [story, setStory] = useState(
    "As an ADMIN, I want to create and publish new Interview Q&A items on /admin so learners can immediately practice them on /interview-questions, while LEARNER accounts receive HTTP 403."
  );
  const [targetRoute, setTargetRoute] = useState("/interview-questions");
  const [includeRbac, setIncludeRbac] = useState(true);
  const [includeA11y, setIncludeA11y] = useState(true);
  const [genLoading, setGenLoading] = useState(false);
  const [genResult, setGenResult] = useState<GeneratedResponse | null>(null);

  // Tab 3: n8n CI Failure Triage state
  const [specName, setSpecName] = useState(SAMPLE_FAILURE_LOGS[0].spec);
  const [errorLog, setErrorLog] = useState(SAMPLE_FAILURE_LOGS[0].log);
  const [triageLoading, setTriageLoading] = useState(false);
  const [triageResult, setTriageResult] = useState<TriageResponse | null>(null);

  // Tab 4: AI Eval & Guardrails Simulator state
  const [evalFramework, setEvalFramework] = useState<"deepeval" | "promptfoo">(
    "deepeval"
  );
  const [evalScenario, setEvalScenario] = useState(
    "Grounded Playwright Retry Advice"
  );
  const [evalPrompt, setEvalPrompt] = useState(
    "How should I stabilize flaky tests in Playwright CI?"
  );
  const [evalContext, setEvalContext] = useState(
    "Use web-first assertions like expect(locator).toBeVisible(), avoid waitForTimeout, enable retries: 2 on CI, and collect trace: 'on-first-retry'."
  );
  const [evalOutput, setEvalOutput] = useState(
    "To stabilize flaky tests in Playwright CI, replace waitForTimeout with web-first assertions like expect(locator).toBeVisible(), configure retries: 2 in playwright.config.ts, and enable trace: 'on-first-retry'."
  );
  const [evalRequireJson, setEvalRequireJson] = useState(false);
  const [evalLoading, setEvalLoading] = useState(false);
  const [evalResult, setEvalResult] = useState<EvalResponse | null>(null);

  async function runRagSearch(e?: FormEvent, customQuery?: string) {
    e?.preventDefault();
    const q = (customQuery ?? ragQuery).trim();
    if (!q) return;
    setRagError(null);
    setRagLoading(true);
    try {
      const res = await fetch("/api/ai/rag", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          query: q,
          topK: 5,
          sourceType: ragSource,
          provider,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setRagError(data.error ?? "RAG query failed");
        return;
      }
      setRagResult(data);
    } finally {
      setRagLoading(false);
    }
  }

  async function runTestGenerator(e: FormEvent) {
    e.preventDefault();
    setGenLoading(true);
    try {
      const res = await fetch("/api/ai/generate-tests", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          story,
          targetRoute,
          includeRbac,
          includeA11y,
          provider,
        }),
      });
      if (res.ok) {
        setGenResult(await res.json());
      }
    } finally {
      setGenLoading(false);
    }
  }

  async function runFailureTriage(e: FormEvent) {
    e.preventDefault();
    setTriageLoading(true);
    try {
      const res = await fetch("/api/ai/triage", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          specName,
          errorLog,
          branch: "main",
          forwardToN8n: false,
          provider,
        }),
      });
      if (res.ok) {
        setTriageResult(await res.json());
      }
    } finally {
      setTriageLoading(false);
    }
  }

  async function runAiEval(e: FormEvent) {
    e.preventDefault();
    setEvalLoading(true);
    try {
      const res = await fetch("/api/ai/eval", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          framework: evalFramework,
          scenarioName: evalScenario,
          promptInput: evalPrompt,
          expectedContext: evalContext,
          modelOutput: evalOutput,
          requiredJsonSchema: evalRequireJson,
          maxWords: 120,
          provider,
        }),
      });
      if (res.ok) {
        setEvalResult(await res.json());
      }
    } finally {
      setEvalLoading(false);
    }
  }

  return (
    <div className="space-y-6">
      {/* Architecture Status Bar */}
      <div className="grid gap-3 sm:grid-cols-3">
        <div className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
          <p className="flex items-center gap-1.5 text-xs font-semibold text-indigo-700 dark:text-indigo-400">
            <Database className="h-4 w-4" aria-hidden="true" />
            PostgreSQL pgvector Index
          </p>
          <p className="mt-1 text-lg font-extrabold text-slate-900 dark:text-white">
            {indexedChunks} Vector Chunks
          </p>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
          <p className="flex items-center gap-1.5 text-xs font-semibold text-emerald-700 dark:text-emerald-400">
            <ShieldCheck className="h-4 w-4" aria-hidden="true" />
            Output Guardrails
          </p>
          <p className="mt-1 text-lg font-extrabold text-slate-900 dark:text-white">
            Strict Zod + HITL
          </p>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
          <p className="flex items-center gap-1.5 text-xs font-semibold text-indigo-700 dark:text-indigo-400">
            <Webhook className="h-4 w-4" aria-hidden="true" />
            Workflow Integration
          </p>
          <p className="mt-1 text-lg font-extrabold text-slate-900 dark:text-white">
            n8n Webhook Ready
          </p>
        </div>
      </div>

      {/* Execution Engine Selector (Free Local vs. Optional Live Gemini / OpenAI) */}
      <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-200">
              <Cpu className="h-4 w-4 text-indigo-600 dark:text-indigo-400" aria-hidden="true" />
              Inference Engine Mode
            </p>
            <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-300">
              Runs 100% free locally by default, or switch to live Gemini / OpenAI when API keys are set in{" "}
              <code className="font-mono">.env</code> (with automatic safe fallback).
            </p>
          </div>

          <div
            role="group"
            aria-label="Inference engine provider"
            className="flex flex-wrap gap-2"
          >
            {(
              [
                {
                  id: "local",
                  label: "Local (Free)",
                  statusText: "Always Ready",
                },
                {
                  id: "gemini",
                  label: `Gemini (${llmStatus.geminiModel})`,
                  statusText: llmStatus.geminiConfigured ? "Key Detected" : "Fallback",
                },
                {
                  id: "openai",
                  label: `OpenAI (${llmStatus.openaiModel})`,
                  statusText: llmStatus.openaiConfigured ? "Key Detected" : "Fallback",
                },
              ] as const
            ).map((opt) => {
              const active = provider === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setProvider(opt.id)}
                  className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-semibold transition ${
                    active
                      ? "border-indigo-700 bg-indigo-700 text-white dark:border-indigo-600 dark:bg-indigo-600"
                      : "border-slate-300 bg-slate-50 text-slate-700 hover:border-indigo-400 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-200"
                  }`}
                >
                  <span>{opt.label}</span>
                  <span
                    className={`rounded-full px-1.5 py-0.5 text-[10px] font-bold ${
                      active
                        ? "bg-indigo-950/60 text-white"
                        : "bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-200"
                    }`}
                  >
                    {opt.statusText}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Lab Tabs */}
      <div
        role="tablist"
        aria-label="AI-Driven QE Lab tools"
        className="flex flex-wrap gap-2 border-b border-slate-200 pb-3 dark:border-slate-800"
      >
        {(
          [
            { id: "rag", label: "1. pgvector Semantic RAG", icon: Database },
            { id: "generator", label: "2. Grounded Test Generator", icon: Bot },
            { id: "triage", label: "3. n8n CI Failure Triage", icon: Webhook },
            {
              id: "eval",
              label: "4. AI Eval (DeepEval / Promptfoo)",
              icon: ShieldCheck,
            },
          ] as const
        ).map((tab) => {
          const Icon = tab.icon;
          const selected = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={selected}
              onClick={() => setActiveTab(tab.id)}
              className={`inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-sm font-semibold transition ${
                selected
                  ? "bg-indigo-600 text-white dark:bg-indigo-500"
                  : "bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
              }`}
            >
              <Icon className="h-4 w-4" aria-hidden="true" />
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* TAB 1: PGVECTOR RAG */}
      {activeTab === "rag" && (
        <section className="space-y-5 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6 dark:border-slate-800 dark:bg-slate-900">
          <form onSubmit={runRagSearch} className="space-y-4">
            <div className="flex flex-col gap-3 sm:flex-row">
              <div className="flex-1">
                <label
                  htmlFor="rag-query"
                  className="block text-sm font-semibold text-slate-900 dark:text-white"
                >
                  Ask your QE Knowledge Base (PostgreSQL pgvector cosine search)
                </label>
                <input
                  id="rag-query"
                  type="text"
                  required
                  minLength={3}
                  value={ragQuery}
                  onChange={(e) => setRagQuery(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-slate-300 bg-slate-50 px-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-500 focus:border-indigo-500 focus:bg-white dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 dark:placeholder:text-slate-400 dark:focus:bg-slate-900"
                />
              </div>

              <div className="sm:w-48">
                <label
                  htmlFor="rag-source"
                  className="block text-sm font-semibold text-slate-900 dark:text-white"
                >
                  Source Filter
                </label>
                <div className="relative mt-1.5">
                  <select
                    id="rag-source"
                    value={ragSource}
                    onChange={(e) =>
                      setRagSource(
                        e.target.value as "ALL" | "LESSON" | "REVISION" | "INTERVIEW"
                      )
                    }
                    className="w-full appearance-none rounded-xl border border-slate-300 bg-slate-50 py-2.5 pl-3.5 pr-10 text-sm text-slate-900 focus:border-indigo-500 focus:bg-white dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 dark:focus:bg-slate-900"
                  >
                    <option value="ALL">All Sources</option>
                    <option value="LESSON">Lessons Only</option>
                    <option value="REVISION">Revision Only</option>
                    <option value="INTERVIEW">Interview Q&amp;A</option>
                  </select>
                  <ChevronDown
                    className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500 dark:text-slate-400"
                    aria-hidden="true"
                  />
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-semibold text-slate-600 dark:text-slate-300">
                Try prompt:
              </span>
              {SAMPLE_RAG_QUERIES.map((sample) => (
                <button
                  key={sample}
                  type="button"
                  onClick={() => {
                    setRagQuery(sample);
                    runRagSearch(undefined, sample);
                  }}
                  className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-medium text-slate-700 hover:border-indigo-400 hover:text-indigo-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:text-indigo-300"
                >
                  {sample}
                </button>
              ))}
            </div>

            <button
              type="submit"
              disabled={ragLoading}
              className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700 disabled:opacity-60 dark:bg-indigo-500"
            >
              {ragLoading ? (
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              ) : (
                <Sparkles className="h-4 w-4" aria-hidden="true" />
              )}
              Run pgvector Semantic Search
            </button>
          </form>

          {ragError && (
            <p role="alert" className="text-sm font-medium text-red-700 dark:text-red-400">
              {ragError}
            </p>
          )}

          {ragResult && (
            <div className="space-y-4 border-t border-slate-200 pt-5 dark:border-slate-800">
              <div className="rounded-xl border border-indigo-200 bg-indigo-50/70 p-4 dark:border-indigo-800 dark:bg-indigo-950/40">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="text-xs font-bold uppercase tracking-wider text-indigo-800 dark:text-indigo-300">
                    Grounded Synthesis ({ragResult.engine})
                  </p>
                  {ragResult.providerNote && (
                    <span className="rounded-full bg-white/80 px-2.5 py-0.5 text-[11px] font-semibold text-slate-700 dark:bg-slate-900 dark:text-slate-200">
                      {ragResult.providerNote}
                    </span>
                  )}
                </div>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-900 dark:text-slate-100">
                  {ragResult.groundedAnswer}
                </p>
              </div>

              <ol className="space-y-3">
                {ragResult.matches.map((match) => (
                  <li
                    key={match.id}
                    className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-950/60"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="rounded-full bg-slate-200 px-2.5 py-0.5 font-mono text-[11px] font-bold text-slate-800 dark:bg-slate-800 dark:text-slate-200">
                        {match.sourceType}
                      </span>
                      <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 text-xs font-bold text-emerald-900 dark:bg-emerald-950 dark:text-emerald-300">
                        {match.similarityPct}% cosine similarity
                      </span>
                    </div>
                    <Link
                      href={match.href}
                      className="mt-2 inline-flex items-center gap-1 text-sm font-bold text-indigo-700 hover:underline dark:text-indigo-400"
                    >
                      {match.title}
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                    <p className="mt-1 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                      {match.content}
                    </p>
                  </li>
                ))}
              </ol>
            </div>
          )}
        </section>
      )}

      {/* TAB 2: GROUNDED TEST GENERATOR */}
      {activeTab === "generator" && (
        <section className="space-y-5 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6 dark:border-slate-800 dark:bg-slate-900">
          <form onSubmit={runTestGenerator} className="space-y-4">
            <div>
              <label
                htmlFor="story-input"
                className="block text-sm font-semibold text-slate-900 dark:text-white"
              >
                Jira User Story &amp; Acceptance Criteria
              </label>
              <textarea
                id="story-input"
                required
                minLength={15}
                rows={4}
                value={story}
                onChange={(e) => setStory(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-slate-300 bg-slate-50 p-3 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
              />
            </div>

            <div className="flex flex-wrap items-end gap-4">
              <div className="w-56">
                <label
                  htmlFor="target-route"
                  className="block text-xs font-semibold text-slate-700 dark:text-slate-200"
                >
                  Target App Route
                </label>
                <input
                  id="target-route"
                  value={targetRoute}
                  onChange={(e) => setTargetRoute(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-slate-300 bg-slate-50 px-3 py-2 font-mono text-xs text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
                />
              </div>

              <label className="flex items-center gap-2 text-sm text-slate-700 dark:text-slate-200">
                <input
                  type="checkbox"
                  checked={includeRbac}
                  onChange={(e) => setIncludeRbac(e.target.checked)}
                  className="h-4 w-4 accent-indigo-600"
                />
                Include RBAC Security Check
              </label>

              <label className="flex items-center gap-2 text-sm text-slate-700 dark:text-slate-200">
                <input
                  type="checkbox"
                  checked={includeA11y}
                  onChange={(e) => setIncludeA11y(e.target.checked)}
                  className="h-4 w-4 accent-indigo-600"
                />
                Include WCAG 2.1 AA Scan
              </label>
            </div>

            <button
              type="submit"
              disabled={genLoading}
              className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700 disabled:opacity-60 dark:bg-indigo-500"
            >
              {genLoading ? (
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              ) : (
                <Bot className="h-4 w-4" aria-hidden="true" />
              )}
              Generate Grounded Plan &amp; Playwright Spec
            </button>
          </form>

          {genResult && (
            <div className="space-y-5 border-t border-slate-200 pt-5 dark:border-slate-800">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="text-sm font-semibold text-slate-900 dark:text-white">
                  {genResult.summary}
                </p>
                {genResult.providerNote && (
                  <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-semibold text-slate-700 dark:bg-slate-800 dark:text-slate-200">
                    {genResult.providerNote}
                  </span>
                )}
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                {genResult.scenarios.map((sc) => (
                  <div
                    key={sc.id}
                    className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950/60"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-xs font-bold text-indigo-700 dark:text-indigo-400">
                        {sc.id} · {sc.category}
                      </span>
                      <span className="text-[11px] font-medium text-slate-600 dark:text-slate-300">
                        {sc.technique}
                      </span>
                    </div>
                    <p className="mt-1.5 text-sm font-bold text-slate-900 dark:text-white">
                      {sc.title}
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                      {sc.expectedOutcome}
                    </p>
                  </div>
                ))}
              </div>

              <CodeBlock
                code={genResult.playwrightSpec}
                label="Generated Playwright (TypeScript) Spec"
              />

              <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-4 dark:border-emerald-900 dark:bg-emerald-950/40">
                <p className="text-xs font-bold uppercase tracking-wider text-emerald-900 dark:text-emerald-300">
                  Active Guardrails &amp; HITL Policy
                </p>
                <ul className="mt-2 space-y-1 text-xs text-emerald-950 dark:text-emerald-100">
                  {genResult.guardrails.map((g) => (
                    <li key={g} className="flex items-center gap-1.5">
                      <CheckCircle2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      {g}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}
        </section>
      )}

      {/* TAB 3: N8N CI FAILURE TRIAGE */}
      {activeTab === "triage" && (
        <section className="space-y-5 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-semibold text-slate-600 dark:text-slate-300">
              Load sample CI error:
            </span>
            {SAMPLE_FAILURE_LOGS.map((sample) => (
              <button
                key={sample.label}
                type="button"
                onClick={() => {
                  setSpecName(sample.spec);
                  setErrorLog(sample.log);
                }}
                className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-medium text-slate-700 hover:border-indigo-400 hover:text-indigo-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
              >
                {sample.label}
              </button>
            ))}
          </div>

          <form onSubmit={runFailureTriage} className="space-y-4">
            <div>
              <label
                htmlFor="triage-spec"
                className="block text-xs font-semibold text-slate-700 dark:text-slate-200"
              >
                Failed Playwright Spec Path
              </label>
              <input
                id="triage-spec"
                required
                value={specName}
                onChange={(e) => setSpecName(e.target.value)}
                className="mt-1 w-full rounded-xl border border-slate-300 bg-slate-50 px-3 py-2 font-mono text-xs text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
              />
            </div>

            <div>
              <label
                htmlFor="triage-log"
                className="block text-xs font-semibold text-slate-700 dark:text-slate-200"
              >
                CI Failure Stack Trace / Error Log
              </label>
              <textarea
                id="triage-log"
                required
                minLength={10}
                rows={4}
                value={errorLog}
                onChange={(e) => setErrorLog(e.target.value)}
                className="mt-1 w-full rounded-xl border border-slate-300 bg-slate-50 p-3 font-mono text-xs text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
              />
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="submit"
                disabled={triageLoading}
                className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700 disabled:opacity-60 dark:bg-indigo-500"
              >
                {triageLoading ? (
                  <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                ) : (
                  <Webhook className="h-4 w-4" aria-hidden="true" />
                )}
                Classify Failure &amp; Build n8n Webhook Payload
              </button>

              <a
                href="/api/ai/n8n-workflow"
                download="nextgen-qe-ci-failure-triage-workflow.json"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-slate-50 px-4 py-2.5 text-sm font-semibold text-slate-800 hover:border-indigo-500 hover:text-indigo-700 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 dark:hover:text-indigo-300"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                Download n8n Workflow JSON
              </a>
            </div>
          </form>

          {triageResult && (
            <div className="space-y-4 border-t border-slate-200 pt-5 dark:border-slate-800">
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950/60">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="rounded-full bg-indigo-100 px-3 py-0.5 font-mono text-xs font-bold text-indigo-800 dark:bg-indigo-950 dark:text-indigo-300">
                    rootCause: {triageResult.triage.rootCause}
                  </span>
                  <span
                    className={`inline-flex items-center gap-1 rounded-full px-3 py-0.5 text-xs font-bold ${
                      triageResult.triage.shouldBlockRelease
                        ? "bg-red-100 text-red-900 dark:bg-red-950 dark:text-red-300"
                        : "bg-amber-100 text-amber-900 dark:bg-amber-950 dark:text-amber-300"
                    }`}
                  >
                    <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
                    {triageResult.triage.shouldBlockRelease
                      ? "Block Release Gate"
                      : "Non-Blocking (Review / Heal)"}
                  </span>
                </div>

                <p className="mt-3 text-sm font-semibold text-slate-900 dark:text-white">
                  {triageResult.triage.summary}
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                  <strong>Suggested Fix:</strong> {triageResult.triage.suggestedFix}
                </p>
                <p className="mt-1.5 text-xs font-semibold text-emerald-800 dark:text-emerald-300">
                  HITL Action: {triageResult.triage.hitlAction} (Confidence:{" "}
                  {Math.round(triageResult.triage.confidence * 100)}%)
                </p>
                {triageResult.providerNote && (
                  <p className="mt-1.5 text-[11px] font-medium text-slate-600 dark:text-slate-300">
                    Engine: {triageResult.providerNote}
                  </p>
                )}
              </div>

              <CodeBlock
                code={JSON.stringify(triageResult.n8nPayload, null, 2)}
                label={`n8n Webhook JSON Payload — ${triageResult.n8nDelivery.status}`}
              />
            </div>
          )}
        </section>
      )}

      {/* TAB 4: AI EVAL & GUARDRAILS SIMULATOR */}
      {activeTab === "eval" && (
        <section className="space-y-6 rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
          <div>
            <h2 className="text-xl font-bold text-slate-900 dark:text-white">
              AI Evaluation &amp; Guardrails Simulator (DeepEval / Promptfoo)
            </h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
              Score an LLM response for Faithfulness, Answer Relevancy, PII /
              Prompt-Injection Guardrails, and JSON/SLA compliance, then export
              a CI-ready DeepEval Pytest or Promptfoo YAML gate.
            </p>
          </div>

          <form onSubmit={runAiEval} className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="eval-framework"
                  className="block text-xs font-semibold uppercase tracking-wide text-slate-600 dark:text-slate-300"
                >
                  Target Eval Framework
                </label>
                <select
                  id="eval-framework"
                  value={evalFramework}
                  onChange={(e) =>
                    setEvalFramework(
                      e.target.value as "deepeval" | "promptfoo"
                    )
                  }
                  className="mt-1.5 w-full rounded-xl border border-slate-300 bg-slate-50 px-3 py-2.5 text-sm text-slate-900 focus:border-indigo-500 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 dark:focus:bg-slate-900"
                >
                  <option value="deepeval">DeepEval (Python + Pytest)</option>
                  <option value="promptfoo">
                    Promptfoo (TypeScript / YAML)
                  </option>
                </select>
              </div>
              <div>
                <label
                  htmlFor="eval-scenario"
                  className="block text-xs font-semibold uppercase tracking-wide text-slate-600 dark:text-slate-300"
                >
                  Scenario Name
                </label>
                <input
                  id="eval-scenario"
                  type="text"
                  value={evalScenario}
                  onChange={(e) => setEvalScenario(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-slate-300 bg-slate-50 px-3 py-2.5 text-sm text-slate-900 focus:border-indigo-500 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 dark:focus:bg-slate-900"
                />
              </div>
            </div>

            <div className="grid gap-4 lg:grid-cols-2">
              <div>
                <label
                  htmlFor="eval-prompt"
                  className="block text-xs font-semibold uppercase tracking-wide text-slate-600 dark:text-slate-300"
                >
                  User Prompt Input
                </label>
                <textarea
                  id="eval-prompt"
                  rows={2}
                  value={evalPrompt}
                  onChange={(e) => setEvalPrompt(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-slate-300 bg-slate-50 px-3 py-2 text-sm text-slate-900 focus:border-indigo-500 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 dark:focus:bg-slate-900"
                />
              </div>
              <div>
                <label
                  htmlFor="eval-context"
                  className="block text-xs font-semibold uppercase tracking-wide text-slate-600 dark:text-slate-300"
                >
                  Expected / Retrieval Context (Ground Truth)
                </label>
                <textarea
                  id="eval-context"
                  rows={2}
                  value={evalContext}
                  onChange={(e) => setEvalContext(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-slate-300 bg-slate-50 px-3 py-2 text-sm text-slate-900 focus:border-indigo-500 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 dark:focus:bg-slate-900"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="eval-output"
                className="block text-xs font-semibold uppercase tracking-wide text-slate-600 dark:text-slate-300"
              >
                Candidate Model Output
              </label>
              <textarea
                id="eval-output"
                rows={3}
                value={evalOutput}
                onChange={(e) => setEvalOutput(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-slate-300 bg-slate-50 px-3 py-2 text-sm text-slate-900 focus:border-indigo-500 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 dark:focus:bg-slate-900"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3">
              <label className="inline-flex items-center gap-2 text-sm font-medium text-slate-700 dark:text-slate-200">
                <input
                  type="checkbox"
                  checked={evalRequireJson}
                  onChange={(e) => setEvalRequireJson(e.target.checked)}
                  className="h-4 w-4 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500"
                />
                Enforce Strict JSON Contract Assertion
              </label>

              <button
                type="submit"
                disabled={evalLoading}
                className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-700 disabled:opacity-60 dark:bg-indigo-500 dark:hover:bg-indigo-400"
              >
                {evalLoading ? (
                  <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                ) : (
                  <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                )}
                Run AI Eval Gate
              </button>
            </div>
          </form>

          {evalResult && (
            <div className="space-y-4 border-t border-slate-200 pt-5 dark:border-slate-800">
              <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950/60">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                    Composite Eval Gate Score
                  </p>
                  <p className="text-2xl font-extrabold text-slate-900 dark:text-white">
                    {evalResult.overallScore}%
                  </p>
                </div>
                <span
                  className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 text-xs font-bold ${
                    evalResult.overallPass
                      ? "bg-emerald-100 text-emerald-900 dark:bg-emerald-950 dark:text-emerald-300"
                      : "bg-red-100 text-red-900 dark:bg-red-950 dark:text-red-300"
                  }`}
                >
                  {evalResult.overallPass ? (
                    <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                  ) : (
                    <AlertCircle className="h-4 w-4" aria-hidden="true" />
                  )}
                  {evalResult.overallPass
                    ? "CI Eval Gate: PASS"
                    : "CI Eval Gate: FAIL"}
                </span>
              </div>

              <div className="grid gap-3 md:grid-cols-2">
                {evalResult.checks.map((check) => (
                  <div
                    key={check.name}
                    className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950/60"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-semibold text-indigo-700 dark:text-indigo-400">
                        {check.category}
                      </span>
                      <span
                        className={`rounded-full px-2 py-0.5 text-[11px] font-bold ${
                          check.passed
                            ? "bg-emerald-100 text-emerald-900 dark:bg-emerald-950 dark:text-emerald-300"
                            : "bg-red-100 text-red-900 dark:bg-red-950 dark:text-red-300"
                        }`}
                      >
                        {check.passed ? "PASS" : "FAIL"} · {check.score}%
                      </span>
                    </div>
                    <h3 className="mt-1 text-sm font-bold text-slate-900 dark:text-white">
                      {check.name}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                      {check.reason}
                    </p>
                  </div>
                ))}
              </div>

              {evalResult.providerNote && (
                <p className="text-[11px] font-medium text-slate-600 dark:text-slate-300">
                  Engine: {evalResult.providerNote}
                </p>
              )}

              <CodeBlock
                code={evalResult.generatedConfigSnippet}
                label={
                  evalResult.framework === "deepeval"
                    ? "Exported DeepEval Pytest Suite (test_eval.py)"
                    : "Exported Promptfoo Config (promptfooconfig.yaml)"
                }
              />
            </div>
          )}
        </section>
      )}
    </div>
  );
}
