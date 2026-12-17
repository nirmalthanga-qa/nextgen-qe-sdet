"use client";

import { useMemo, useState } from "react";
import {
  Building2,
  ChevronDown,
  ChevronUp,
  Lightbulb,
  Search,
  X,
} from "lucide-react";
import { CodeBlock } from "@/components/CodeBlock";
import { MarkdownContent } from "@/components/MarkdownContent";
import type { InterviewQuestionItem } from "@/components/InterviewQuestionsClient";

const DIFFICULTY_BADGE: Record<
  InterviewQuestionItem["difficulty"],
  { label: string; cls: string }
> = {
  FOUNDATIONAL: {
    label: "Foundational",
    cls: "border-emerald-200 bg-emerald-50 text-emerald-800 dark:border-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300",
  },
  SENIOR: {
    label: "Senior",
    cls: "border-indigo-200 bg-indigo-50 text-indigo-800 dark:border-indigo-800 dark:bg-indigo-950/60 dark:text-indigo-300",
  },
  LEAD: {
    label: "Lead / Staff",
    cls: "border-amber-200 bg-amber-50 text-amber-900 dark:border-amber-800 dark:bg-amber-950/60 dark:text-amber-300",
  },
};

const MNC_FILTERS = [
  { id: "ALL", label: "All MNC's Questions" },
  { id: "PLAYWRIGHT", label: "CGI & 2026 Playwright Top 15" },
  { id: "CODING_OOP", label: "JS/TS Coding & Cognizant OOP" },
  { id: "SCENARIO_STAR", label: "TCS / Accenture / Infosys / STAR" },
] as const;

function matchesGroup(q: string, group: (typeof MNC_FILTERS)[number]["id"]): boolean {
  if (group === "ALL") return true;
  if (group === "PLAYWRIGHT") {
    return /2026 Top 15|Playwright|BrowserContext|page\.route|storageState|fixture|Trace Viewer/i.test(q);
  }
  if (group === "CODING_OOP") {
    return /JS\/TS Coding|TypeScript OOP|Design Pattern|JS\/TS Core|Data Structures|BDD & Test Runners/i.test(q);
  }
  return /STAR|TCS|Accenture|Infosys|Deloitte|EY|Capgemini|MNC Round 3|Git merge/i.test(q);
}

export function MncQuestionsSection({
  questions,
}: {
  questions: InterviewQuestionItem[];
}) {
  const [query, setQuery] = useState("");
  const [group, setGroup] = useState<(typeof MNC_FILTERS)[number]["id"]>("ALL");
  const [openIds, setOpenIds] = useState<Set<string>>(new Set());

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return questions.filter((item) => {
      if (!matchesGroup(item.question, group)) return false;
      if (!q) return true;
      return (
        item.question.toLowerCase().includes(q) ||
        item.answerMd.toLowerCase().includes(q) ||
        (item.codeExample?.toLowerCase().includes(q) ?? false)
      );
    });
  }, [questions, query, group]);

  function toggleOpen(id: string) {
    setOpenIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }

  return (
    <section
      id="mncs-questions"
      aria-labelledby="mncs-questions-heading"
      className="scroll-mt-24 rounded-3xl border border-emerald-200/90 bg-emerald-50/30 p-6 shadow-sm sm:p-8 dark:border-emerald-900/60 dark:bg-emerald-950/15"
    >
      <header className="mb-6">
        <div className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-800 dark:border-emerald-800/80 dark:bg-emerald-950/70 dark:text-emerald-300">
          <Building2 className="h-3.5 w-3.5" aria-hidden="true" />
          MNC&apos;s Questions · {questions.length} Deduplicated Real-World Questions
        </div>
        <h2
          id="mncs-questions-heading"
          className="mt-3 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl dark:text-white"
        >
          MNC&apos;s Questions (CGI, Cognizant, TCS, Accenture, Infosys, Deloitte, EY &amp; Capgemini)
        </h2>
        <p className="mt-2 max-w-3xl text-sm leading-relaxed text-slate-600 dark:text-slate-300">
          Real 2026 multi-round MNC interview questions (deduplicated across
          companies) with{" "}
          <strong className="font-semibold text-slate-900 dark:text-white">
            JavaScript / TypeScript + Playwright
          </strong>{" "}
          coding solutions and{" "}
          <strong className="font-semibold text-slate-900 dark:text-white">
            STAR
          </strong>{" "}
          scenario &amp; managerial answers.
        </p>
      </header>

      {/* Search + Round Filter Controls */}
      <div className="mb-6 rounded-2xl border border-emerald-200/80 bg-white p-4 shadow-xs dark:border-emerald-900/50 dark:bg-slate-900">
        <div className="relative">
          <label htmlFor="mnc-questions-search" className="sr-only">
            Search MNC&apos;s Questions
          </label>
          <Search
            className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400"
            aria-hidden="true"
          />
          <input
            id="mnc-questions-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search CGI, Cognizant, TCS, STAR, coding or Playwright questions..."
            className="w-full rounded-xl border border-slate-300 bg-slate-50 py-2.5 pr-9 pl-10 text-sm text-slate-900 placeholder:text-slate-500 focus:border-emerald-500 focus:bg-white dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 dark:placeholder:text-slate-400 dark:focus:bg-slate-900"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label="Clear MNC search"
              className="absolute top-1/2 right-2.5 -translate-y-1/2 rounded p-1 text-slate-500 hover:bg-slate-200 dark:text-slate-400 dark:hover:bg-slate-800"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          )}
        </div>

        <div
          role="group"
          aria-label="Filter MNC's Questions by round"
          className="mt-3 flex flex-wrap gap-2"
        >
          {MNC_FILTERS.map((f) => {
            const active = group === f.id;
            return (
              <button
                key={f.id}
                type="button"
                aria-pressed={active}
                onClick={() => setGroup(f.id)}
                className={`rounded-full border px-3 py-1 text-xs font-semibold transition ${
                  active
                    ? "border-emerald-700 bg-emerald-700 text-white dark:border-emerald-600 dark:bg-emerald-700"
                    : "border-slate-200 bg-slate-50 text-slate-700 hover:border-emerald-400 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                }`}
              >
                {f.label}
              </button>
            );
          })}
        </div>

        <p className="mt-2.5 text-xs font-medium text-slate-600 dark:text-slate-400">
          Showing <strong className="text-slate-900 dark:text-white">{filtered.length}</strong> of{" "}
          {questions.length} MNC questions.
        </p>
      </div>

      {/* Accordion List */}
      <div className="space-y-3">
        {filtered.map((item, idx) => {
          const isOpen = openIds.has(item.id);
          const diff = DIFFICULTY_BADGE[item.difficulty];
          return (
            <article
              key={item.id}
              className="rounded-2xl border border-slate-200 bg-white shadow-xs transition hover:border-emerald-300 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-emerald-700"
            >
              <button
                type="button"
                onClick={() => toggleOpen(item.id)}
                aria-expanded={isOpen}
                aria-controls={`mnc-answer-${item.id}`}
                className="flex w-full items-start justify-between gap-4 p-4 text-left sm:p-5"
              >
                <div className="space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs font-bold text-emerald-700 dark:text-emerald-400">
                      Q{String(idx + 1).padStart(2, "0")}
                    </span>
                    <span className={`rounded-full border px-2 py-0.5 text-[11px] font-semibold ${diff.cls}`}>
                      {diff.label}
                    </span>
                  </div>
                  <h3 className="text-sm font-bold text-slate-900 sm:text-base dark:text-white">
                    {item.question}
                  </h3>
                </div>
                {isOpen ? (
                  <ChevronUp className="mt-1 h-5 w-5 shrink-0 text-slate-500" aria-hidden="true" />
                ) : (
                  <ChevronDown className="mt-1 h-5 w-5 shrink-0 text-slate-500" aria-hidden="true" />
                )}
              </button>

              {isOpen && (
                <div
                  id={`mnc-answer-${item.id}`}
                  className="border-t border-slate-100 px-4 pt-4 pb-5 sm:px-5 dark:border-slate-800"
                >
                  <p className="mb-2 text-xs font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
                    Model Answer (JS/TS &amp; STAR)
                  </p>
                  <MarkdownContent content={item.answerMd} />
                  {item.codeExample && (
                    <CodeBlock code={item.codeExample} label="TypeScript / JavaScript Solution" />
                  )}
                  {item.followUpTip && (
                    <div className="mt-4 flex items-start gap-2 rounded-xl border border-amber-200 bg-amber-50/70 p-3 text-xs text-amber-950 dark:border-amber-900/60 dark:bg-amber-950/30 dark:text-amber-200">
                      <Lightbulb className="mt-0.5 h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400" aria-hidden="true" />
                      <span>
                        <strong>Interviewer Tip:</strong> {item.followUpTip}
                      </span>
                    </div>
                  )}
                </div>
              )}
            </article>
          );
        })}
      </div>
    </section>
  );
}
