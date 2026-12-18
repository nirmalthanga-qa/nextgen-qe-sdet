"use client";

import { useEffect, useMemo, useState } from "react";
import {
  Bot,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Circle,
  Lightbulb,
  Search,
  ShieldCheck,
  X,
} from "lucide-react";
import { CodeBlock } from "@/components/CodeBlock";
import { MarkdownContent } from "@/components/MarkdownContent";

export interface InterviewQuestionItem {
  id: string;
  category: string;
  difficulty: "FOUNDATIONAL" | "SENIOR" | "LEAD";
  question: string;
  answerMd: string;
  followUpTip: string | null;
  codeExample: string | null;
  orderIndex: number;
}

interface InterviewQuestionsClientProps {
  questions: InterviewQuestionItem[];
  categories: string[];
  initialQuery: string;
  initialCategory: string;
}

const PRACTICED_STORAGE_KEY = "nextgen-practiced-interview-ids";

const DIFFICULTY_STYLES: Record<
  InterviewQuestionItem["difficulty"],
  { label: string; badge: string }
> = {
  FOUNDATIONAL: {
    label: "Foundational",
    badge:
      "border-emerald-200 bg-emerald-50 text-emerald-800 dark:border-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300",
  },
  SENIOR: {
    label: "Senior",
    badge:
      "border-indigo-200 bg-indigo-50 text-indigo-800 dark:border-indigo-800 dark:bg-indigo-950/60 dark:text-indigo-300",
  },
  LEAD: {
    label: "Lead / Staff",
    badge:
      "border-amber-200 bg-amber-50 text-amber-900 dark:border-amber-800 dark:bg-amber-950/60 dark:text-amber-300",
  },
};

function getCodeLabel(category: string): string {
  const lower = category.toLowerCase();
  if (lower.includes("javascript")) return "JavaScript Example";
  if (lower.includes("typescript")) return "TypeScript Example";
  if (lower.includes("playwright")) return "Playwright Example";
  if (lower.includes("postgres") || lower.includes("database"))
    return "PostgreSQL / SQL Example";
  if (lower.includes("k6") || lower.includes("performance"))
    return "k6 Script Example";
  return "Practical Code Example";
}

function isAiEvalInterviewCategory(category: string): boolean {
  return /CT-AI|Python for AI|DeepEval|Promptfoo/i.test(category);
}

export function InterviewQuestionsClient({
  questions,
  categories,
  initialQuery,
  initialCategory,
}: InterviewQuestionsClientProps) {
  const [activePath, setActivePath] = useState<"traditional" | "ai-eval">(
    initialCategory && isAiEvalInterviewCategory(initialCategory)
      ? "ai-eval"
      : "traditional"
  );
  const [query, setQuery] = useState(initialQuery);
  const [activeCategory, setActiveCategory] = useState(initialCategory);
  const [difficulty, setDifficulty] = useState<
    "ALL" | "FOUNDATIONAL" | "SENIOR" | "LEAD"
  >("ALL");
  const [openIds, setOpenIds] = useState<Set<string>>(() =>
    initialQuery && questions[0] ? new Set([questions[0].id]) : new Set()
  );
  const [practicedIds, setPracticedIds] = useState<Set<string>>(new Set());

  useEffect(() => {
    try {
      const saved = localStorage.getItem(PRACTICED_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) {
          setPracticedIds(new Set(parsed.map(String)));
        }
      }
    } catch {
      // ignore storage errors
    }
  }, []);

  function togglePracticed(id: string) {
    setPracticedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      try {
        localStorage.setItem(
          PRACTICED_STORAGE_KEY,
          JSON.stringify(Array.from(next))
        );
      } catch {
        // ignore storage errors
      }
      return next;
    });
  }

  function toggleOpen(id: string) {
    setOpenIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  }

  const traditionalQuestions = useMemo(
    () => questions.filter((q) => !isAiEvalInterviewCategory(q.category)),
    [questions]
  );
  const aiEvalQuestions = useMemo(
    () => questions.filter((q) => isAiEvalInterviewCategory(q.category)),
    [questions]
  );

  const pathQuestions =
    activePath === "traditional" ? traditionalQuestions : aiEvalQuestions;
  const pathCategories = useMemo(
    () =>
      categories.filter((c) =>
        activePath === "traditional"
          ? !isAiEvalInterviewCategory(c)
          : isAiEvalInterviewCategory(c)
      ),
    [categories, activePath]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return pathQuestions.filter((item) => {
      if (activeCategory && item.category !== activeCategory) return false;
      if (difficulty !== "ALL" && item.difficulty !== difficulty) return false;
      if (!q) return true;
      return (
        item.question.toLowerCase().includes(q) ||
        item.answerMd.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        (item.followUpTip?.toLowerCase().includes(q) ?? false)
      );
    });
  }, [pathQuestions, query, activeCategory, difficulty]);

  const categoryCounts = useMemo(() => {
    const map = new Map<string, number>();
    for (const q of questions) {
      map.set(q.category, (map.get(q.category) ?? 0) + 1);
    }
    return map;
  }, [questions]);

  const practicedCount = questions.filter((q) => practicedIds.has(q.id)).length;
  const practicedPct =
    questions.length > 0
      ? Math.round((practicedCount / questions.length) * 100)
      : 0;

  return (
    <div className="space-y-6">
      {/* 2-Path Interview Switcher: Phase 01 vs Phase 02 */}
      <div
        role="tablist"
        aria-label="Choose interview path"
        onKeyDown={(e) => {
          if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
            e.preventDefault();
            setActivePath((prev) =>
              prev === "traditional" ? "ai-eval" : "traditional"
            );
            setActiveCategory("");
          }
        }}
        className="grid gap-3 md:grid-cols-2"
      >
        <button
          type="button"
          role="tab"
          aria-selected={activePath === "traditional"}
          onClick={() => {
            setActivePath("traditional");
            setActiveCategory("");
          }}
          className={`flex items-center justify-between gap-3 rounded-2xl border-2 px-5 py-4 text-left transition ${
            activePath === "traditional"
              ? "border-indigo-600 bg-indigo-50/70 shadow-xs dark:border-indigo-500 dark:bg-indigo-950/40"
              : "border-slate-200 bg-white hover:border-indigo-300 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-indigo-700"
          }`}
        >
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-600 text-white dark:bg-indigo-500">
              <ShieldCheck className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-indigo-700 dark:text-indigo-300">
                Phase 01 · Interview Q&amp;A
              </p>
              <p className="text-sm font-extrabold text-slate-900 sm:text-base dark:text-white">
                Traditional Quality Engineering
              </p>
            </div>
          </div>
          <span className="rounded-full bg-indigo-100 px-2.5 py-1 text-xs font-bold text-indigo-800 dark:bg-indigo-950 dark:text-indigo-200">
            {traditionalQuestions.length}
          </span>
        </button>

        <button
          type="button"
          role="tab"
          aria-selected={activePath === "ai-eval"}
          onClick={() => {
            setActivePath("ai-eval");
            setActiveCategory("");
          }}
          className={`flex items-center justify-between gap-3 rounded-2xl border-2 px-5 py-4 text-left transition ${
            activePath === "ai-eval"
              ? "border-emerald-600 bg-emerald-50/70 shadow-xs dark:border-emerald-500 dark:bg-emerald-950/40"
              : "border-slate-200 bg-white hover:border-emerald-300 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-emerald-700"
          }`}
        >
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-700 text-white dark:bg-emerald-600">
              <Bot className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-300">
                Phase 02 · Interview Q&amp;A
              </p>
              <p className="text-sm font-extrabold text-slate-900 sm:text-base dark:text-white">
                AI Evaluation &amp; Agentic Quality
              </p>
            </div>
          </div>
          <span className="rounded-full bg-emerald-100 px-2.5 py-1 text-xs font-bold text-emerald-800 dark:bg-emerald-950 dark:text-emerald-200">
            {aiEvalQuestions.length}
          </span>
        </button>
      </div>

      {/* Readiness Progress Card */}
      <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs sm:p-5 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-semibold">
          <span className="text-slate-700 dark:text-slate-200">
            Interview Prep Readiness (Saved in Browser)
          </span>
          <span className="text-indigo-600 dark:text-indigo-400">
            {practicedCount}/{questions.length} practiced ({practicedPct}%)
          </span>
        </div>
        <div
          role="progressbar"
          aria-label="Interview questions practiced"
          aria-valuenow={practicedPct}
          aria-valuemin={0}
          aria-valuemax={100}
          className="mt-2 h-2 overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800"
        >
          <div
            className="h-full rounded-full bg-gradient-to-r from-indigo-600 to-emerald-500 transition-all duration-300"
            style={{ width: `${practicedPct}%` }}
          />
        </div>
      </section>

      {/* Search, Difficulty & Category Filter Controls */}
      <section
        aria-label="Interview question filters"
        className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5 dark:border-slate-800 dark:bg-slate-900"
      >
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div className="relative flex-1">
            <label htmlFor="interview-search" className="sr-only">
              Search interview questions
            </label>
            <Search
              className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400"
              aria-hidden="true"
            />
            <input
              id="interview-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search questions, answers, or follow-up traps..."
              className="w-full rounded-xl border border-slate-300 bg-slate-50 py-2.5 pr-9 pl-10 text-sm text-slate-900 placeholder:text-slate-500 focus:border-indigo-500 focus:bg-white dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 dark:placeholder:text-slate-400 dark:focus:border-indigo-400 dark:focus:bg-slate-900"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label="Clear search"
                className="absolute top-1/2 right-2.5 -translate-y-1/2 rounded p-1 text-slate-500 hover:bg-slate-200 dark:text-slate-400 dark:hover:bg-slate-800"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            )}
          </div>

          {/* Difficulty Pills */}
          <div
            role="group"
            aria-label="Filter by difficulty"
            className="inline-flex flex-wrap gap-1.5 rounded-xl border border-slate-200 bg-slate-100 p-1 dark:border-slate-800 dark:bg-slate-950"
          >
            {(
              [
                { id: "ALL", label: "All Levels" },
                { id: "FOUNDATIONAL", label: "Foundational" },
                { id: "SENIOR", label: "Senior" },
                { id: "LEAD", label: "Lead" },
              ] as const
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                aria-pressed={difficulty === opt.id}
                onClick={() => setDifficulty(opt.id)}
                className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                  difficulty === opt.id
                    ? "bg-white text-indigo-700 shadow-xs dark:bg-slate-800 dark:text-indigo-300"
                    : "text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        {/* Category Filter Chips */}
        <div
          role="group"
          aria-label="Filter by category"
          className="mt-4 flex gap-2 overflow-x-auto pb-1 sm:flex-wrap sm:overflow-visible"
        >
          <button
            type="button"
            aria-pressed={activeCategory === ""}
            onClick={() => setActiveCategory("")}
            className={`shrink-0 rounded-full border px-3 py-1 text-xs font-semibold transition ${
              activeCategory === ""
                ? "border-indigo-600 bg-indigo-600 text-white dark:border-indigo-400 dark:bg-indigo-500"
                : "border-slate-200 bg-slate-50 text-slate-700 hover:border-indigo-300 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
            }`}
          >
            All Topics ({pathQuestions.length})
          </button>

          {pathCategories.map((cat) => {
            const active = activeCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                aria-pressed={active}
                onClick={() => setActiveCategory(active ? "" : cat)}
                className={`shrink-0 rounded-full border px-3 py-1 text-xs font-medium transition ${
                  active
                    ? "border-indigo-600 bg-indigo-600 text-white dark:border-indigo-400 dark:bg-indigo-500"
                    : "border-slate-200 bg-slate-50 text-slate-700 hover:border-indigo-300 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                }`}
              >
                {cat} ({categoryCounts.get(cat) ?? 0})
              </button>
            );
          })}
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-slate-200 pt-3 text-xs dark:border-slate-800">
          <p aria-live="polite" className="font-medium text-slate-500 dark:text-slate-400">
            Showing <strong className="text-slate-900 dark:text-white">{filtered.length}</strong> of{" "}
            {pathQuestions.length} interview questions
          </p>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setOpenIds(new Set(filtered.map((q) => q.id)))}
              className="font-semibold text-indigo-600 hover:underline dark:text-indigo-400"
            >
              Reveal all answers
            </button>
            <button
              type="button"
              onClick={() => setOpenIds(new Set())}
              className="font-semibold text-slate-600 hover:underline dark:text-slate-300"
            >
              Collapse all
            </button>
          </div>
        </div>
      </section>

      {/* Questions Accordion List */}
      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center dark:border-slate-800 dark:bg-slate-900">
          <p className="text-base font-semibold text-slate-900 dark:text-white">
            No matching interview questions found
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setActiveCategory("");
              setDifficulty("ALL");
            }}
            className="mt-4 rounded-xl bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-700 dark:bg-indigo-500"
          >
            Reset filters
          </button>
        </div>
      ) : (
        <ol className="space-y-4">
          {filtered.map((item, idx) => {
            const isOpen = openIds.has(item.id);
            const isPracticed = practicedIds.has(item.id);
            const diffStyle = DIFFICULTY_STYLES[item.difficulty];

            return (
              <li
                key={item.id}
                className={`overflow-hidden rounded-2xl border bg-white shadow-xs transition dark:bg-slate-900 ${
                  isPracticed
                    ? "border-emerald-300/90 dark:border-emerald-800/80"
                    : "border-slate-200 dark:border-slate-800"
                }`}
              >
                <div className="p-4 sm:p-5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono text-xs font-bold text-slate-600 dark:text-slate-300">
                        Q{String(idx + 1).padStart(2, "0")}
                      </span>
                      <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-semibold text-slate-700 dark:bg-slate-800 dark:text-slate-200">
                        {item.category}
                      </span>
                      <span
                        className={`rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${diffStyle.badge}`}
                      >
                        {diffStyle.label}
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() => togglePracticed(item.id)}
                      aria-pressed={isPracticed}
                      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold transition ${
                        isPracticed
                          ? "bg-emerald-50 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300"
                          : "text-slate-500 hover:bg-slate-100 hover:text-slate-800 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-slate-100"
                      }`}
                    >
                      {isPracticed ? (
                        <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                      ) : (
                        <Circle className="h-3.5 w-3.5" aria-hidden="true" />
                      )}
                      {isPracticed ? "Practiced" : "Mark practiced"}
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => toggleOpen(item.id)}
                    aria-expanded={isOpen}
                    aria-controls={`iq-answer-${item.id}`}
                    className="mt-3 flex w-full items-start justify-between gap-4 text-left"
                  >
                    <h2 className="text-base font-bold leading-snug text-slate-900 sm:text-lg dark:text-white">
                      {item.question}
                    </h2>
                    <span className="mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                      {isOpen ? (
                        <ChevronUp className="h-4 w-4" aria-hidden="true" />
                      ) : (
                        <ChevronDown className="h-4 w-4" aria-hidden="true" />
                      )}
                    </span>
                  </button>
                </div>

                {isOpen && (
                  <div
                    id={`iq-answer-${item.id}`}
                    className="border-t border-slate-200 bg-slate-50/70 px-4 py-5 sm:px-6 dark:border-slate-800 dark:bg-slate-950/50"
                  >
                    <p className="text-xs font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
                      Model Structured Answer
                    </p>
                    <div className="mt-2">
                      <MarkdownContent content={item.answerMd} />
                    </div>

                    {item.codeExample && (
                      <CodeBlock
                        code={item.codeExample}
                        label={getCodeLabel(item.category)}
                      />
                    )}

                    {item.followUpTip && (
                      <aside className="mt-5 rounded-xl border border-amber-200 bg-amber-50/80 p-4 text-sm text-amber-950 dark:border-amber-900/70 dark:bg-amber-950/40 dark:text-amber-100">
                        <p className="mb-1 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-amber-900 dark:text-amber-300">
                          <Lightbulb className="h-4 w-4 shrink-0" aria-hidden="true" />
                          Interviewer Follow-Up &amp; Standing Out
                        </p>
                        <p className="leading-relaxed">{item.followUpTip}</p>
                      </aside>
                    )}
                  </div>
                )}
              </li>
            );
          })}
        </ol>
      )}
    </div>
  );
}
