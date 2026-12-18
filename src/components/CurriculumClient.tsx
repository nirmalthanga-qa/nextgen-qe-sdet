"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  FolderKanban,
  Layers,
  Search,
  Sparkles,
  X,
} from "lucide-react";

export interface CurriculumClientSection {
  id: string;
  badge: string;
  title: string;
  lessons: {
    id: string;
    slug: string;
    title: string;
  }[];
}

export interface CurriculumClientTrack {
  id: string;
  slug: string;
  title: string;
  description: string;
  phaseLabel: string;
  learningPath: "traditional" | "ai-eval";
  tools: string[];
  sections: CurriculumClientSection[] | null;
  lessons: {
    id: string;
    slug: string;
    title: string;
  }[];
}

function CurriculumTopicCard({
  track,
  topicNum,
  variant,
}: {
  track: CurriculumClientTrack;
  topicNum: string;
  variant: "indigo" | "emerald";
}) {
  const isEmerald = variant === "emerald";

  return (
    <article
      className={`flex flex-col justify-between rounded-2xl border bg-white p-6 shadow-xs transition dark:bg-slate-900 ${
        isEmerald
          ? "border-emerald-200/90 hover:border-emerald-400 dark:border-emerald-900/60 dark:hover:border-emerald-600"
          : "border-slate-200 hover:border-indigo-300 dark:border-slate-800 dark:hover:border-indigo-700"
      }`}
    >
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span
            className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 font-mono text-xs font-bold ${
              isEmerald
                ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-950/70 dark:text-emerald-300"
                : "bg-indigo-50 text-indigo-700 dark:bg-indigo-950/70 dark:text-indigo-300"
            }`}
          >
            {isEmerald ? (
              <Sparkles className="h-3 w-3" aria-hidden="true" />
            ) : null}
            Topic {topicNum} · {track.phaseLabel}
          </span>
          <span className="inline-flex items-center gap-1 text-xs font-medium text-slate-600 dark:text-slate-400">
            {isEmerald ? (
              <Layers className="h-3.5 w-3.5" aria-hidden="true" />
            ) : (
              <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
            )}
            {track.lessons.length} modules
            {track.sections ? ` · ${track.sections.length} chapters` : ""}
          </span>
        </div>

        <h3 className="mt-3 text-lg font-extrabold text-slate-900 dark:text-white">
          <Link
            href={`/tracks/${track.slug}`}
            className={
              isEmerald
                ? "hover:text-emerald-700 dark:hover:text-emerald-300"
                : "hover:text-indigo-600 dark:hover:text-indigo-400"
            }
          >
            {track.title}
          </Link>
        </h3>
        <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
          {track.description}
        </p>

        {track.sections ? (
          <div className="mt-4 space-y-4 border-t border-slate-100 pt-4 dark:border-slate-800">
            {track.sections.map((section) => (
              <div
                key={section.id}
                className="rounded-xl border border-slate-100 bg-slate-50/70 p-3.5 dark:border-slate-800 dark:bg-slate-950/50"
              >
                <div className="flex flex-wrap items-center gap-2">
                  <span
                    className={`inline-flex items-center gap-1 rounded-md px-2 py-0.5 text-[11px] font-bold ${
                      isEmerald
                        ? "bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300"
                        : "bg-indigo-100 text-indigo-800 dark:bg-indigo-950 dark:text-indigo-300"
                    }`}
                  >
                    <FolderKanban className="h-3 w-3" aria-hidden="true" />
                    {section.badge}
                  </span>
                  <h4 className="text-xs font-bold text-slate-900 dark:text-slate-100">
                    {section.title}
                  </h4>
                </div>
                <ol className="mt-2.5 space-y-1.5">
                  {section.lessons.map((lesson, lIdx) => (
                    <li key={lesson.id}>
                      <Link
                        href={`/tracks/${track.slug}/${lesson.slug}`}
                        className={`group flex items-start gap-2 rounded-lg px-2 py-1 text-xs transition ${
                          isEmerald
                            ? "hover:bg-emerald-50/80 dark:hover:bg-emerald-950/40"
                            : "hover:bg-indigo-50/80 dark:hover:bg-indigo-950/40"
                        }`}
                      >
                        <CheckCircle2
                          className={`mt-0.5 h-3.5 w-3.5 shrink-0 ${
                            isEmerald
                              ? "text-emerald-600 dark:text-emerald-400"
                              : "text-indigo-500 dark:text-indigo-400"
                          }`}
                          aria-hidden="true"
                        />
                        <span
                          className={`text-slate-700 dark:text-slate-300 ${
                            isEmerald
                              ? "group-hover:text-emerald-700 dark:group-hover:text-emerald-300"
                              : "group-hover:text-indigo-700 dark:group-hover:text-indigo-300"
                          }`}
                        >
                          <span className="mr-1.5 font-mono text-[11px] text-slate-600 dark:text-slate-400">
                            {lIdx + 1}.
                          </span>
                          {lesson.title}
                        </span>
                      </Link>
                    </li>
                  ))}
                </ol>
              </div>
            ))}
          </div>
        ) : (
          <ol className="mt-4 space-y-2 border-t border-slate-100 pt-4 dark:border-slate-800">
            {track.lessons.map((lesson, lIdx) => (
              <li key={lesson.id}>
                <Link
                  href={`/tracks/${track.slug}/${lesson.slug}`}
                  className={`group flex items-start gap-2.5 rounded-lg px-2 py-1.5 text-sm transition ${
                    isEmerald
                      ? "hover:bg-emerald-50/70 dark:hover:bg-emerald-950/40"
                      : "hover:bg-indigo-50/70 dark:hover:bg-indigo-950/40"
                  }`}
                >
                  <CheckCircle2
                    className={`mt-0.5 h-4 w-4 shrink-0 ${
                      isEmerald
                        ? "text-emerald-600 dark:text-emerald-400"
                        : "text-indigo-500 dark:text-indigo-400"
                    }`}
                    aria-hidden="true"
                  />
                  <span
                    className={`text-slate-700 dark:text-slate-300 ${
                      isEmerald
                        ? "group-hover:text-emerald-700 dark:group-hover:text-emerald-300"
                        : "group-hover:text-indigo-700 dark:group-hover:text-indigo-300"
                    }`}
                  >
                    <span className="mr-1.5 font-mono text-xs text-slate-600 dark:text-slate-400">
                      {lIdx + 1}.
                    </span>
                    {lesson.title}
                  </span>
                </Link>
              </li>
            ))}
          </ol>
        )}
      </div>

      <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-4 dark:border-slate-800">
        <div className="flex flex-wrap gap-1.5">
          {track.tools.slice(0, 3).map((tool) => (
            <span
              key={tool}
              className={`rounded-md px-2 py-0.5 text-[11px] font-medium ${
                isEmerald
                  ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300"
                  : "bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300"
              }`}
            >
              {tool}
            </span>
          ))}
        </div>
        <Link
          href={`/tracks/${track.slug}`}
          className={`inline-flex shrink-0 items-center gap-1 text-xs font-bold hover:underline ${
            isEmerald
              ? "text-emerald-700 dark:text-emerald-300"
              : "text-indigo-700 dark:text-indigo-300"
          }`}
        >
          Open Topic
          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
}

export function CurriculumClient({ tracks }: { tracks: CurriculumClientTrack[] }) {
  const [phaseFilter, setPhaseFilter] = useState<"all" | "traditional" | "ai-eval">("all");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return tracks.filter((t) => {
      if (phaseFilter !== "all" && t.learningPath !== phaseFilter) return false;
      if (!q) return true;
      return (
        t.title.toLowerCase().includes(q) ||
        t.description.toLowerCase().includes(q) ||
        t.lessons.some((l) => l.title.toLowerCase().includes(q))
      );
    });
  }, [tracks, phaseFilter, query]);

  const phase1Tracks = filtered.filter((t) => t.learningPath === "traditional");
  const phase2Tracks = filtered.filter((t) => t.learningPath === "ai-eval");

  return (
    <div className="space-y-10">
      {/* Filter & Search Bar */}
      <section
        aria-label="Filter course curriculum"
        className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs sm:p-5 dark:border-slate-800 dark:bg-slate-900"
      >
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div className="relative flex-1">
            <label htmlFor="curriculum-search" className="sr-only">
              Search curriculum topics and chapters
            </label>
            <Search
              className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400"
              aria-hidden="true"
            />
            <input
              id="curriculum-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search topics, chapters, or tools (e.g. Playwright, OOP, Promptfoo)..."
              className="w-full rounded-xl border border-slate-300 bg-slate-50 py-2.5 pr-9 pl-10 text-sm text-slate-900 placeholder:text-slate-500 focus:border-indigo-500 focus:bg-white dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 dark:placeholder:text-slate-400 dark:focus:border-indigo-400 dark:focus:bg-slate-900"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label="Clear curriculum search"
                className="absolute top-1/2 right-2.5 -translate-y-1/2 rounded p-1 text-slate-500 hover:bg-slate-200 dark:text-slate-400 dark:hover:bg-slate-800"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            )}
          </div>

          <div
            role="group"
            aria-label="Filter by learning phase"
            className="inline-flex flex-wrap gap-1.5 rounded-xl border border-slate-200 bg-slate-100 p-1 dark:border-slate-800 dark:bg-slate-950"
          >
            {(
              [
                { id: "all", label: "All Phases (14)" },
                { id: "traditional", label: "Phase 01 · Traditional QE (10)" },
                { id: "ai-eval", label: "Phase 02 · AI Evaluation (4)" },
              ] as const
            ).map((tab) => {
              const active = phaseFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setPhaseFilter(tab.id)}
                  className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                    active
                      ? "bg-indigo-600 text-white shadow-xs dark:bg-indigo-500"
                      : "text-slate-700 hover:bg-white dark:text-slate-300 dark:hover:bg-slate-800"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center dark:border-slate-800 dark:bg-slate-900">
          <p className="text-base font-semibold text-slate-900 dark:text-white">
            No matching curriculum topics found
          </p>
        </div>
      ) : (
        <>
          {phase1Tracks.length > 0 && (
            <section aria-labelledby="phase-01-heading" className="space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <span className="rounded-full bg-indigo-600 px-3.5 py-1 text-xs font-bold text-white dark:bg-indigo-500">
                    Phase 01
                  </span>
                  <div>
                    <h2
                      id="phase-01-heading"
                      className="text-xl font-extrabold tracking-tight text-slate-900 sm:text-2xl dark:text-white"
                    >
                      Traditional Quality Engineering ({phase1Tracks.length} Topics)
                    </h2>
                    <p className="text-xs text-slate-600 dark:text-slate-400">
                      ISTQB foundations, TypeScript, Playwright, Mobilewright,
                      APIs, WCAG/k6, PostgreSQL, Git, Docker/CI &amp; AI-Driven QE
                    </p>
                  </div>
                </div>
                <Link
                  href="/roadmap?path=traditional"
                  className="text-xs font-semibold text-indigo-700 hover:underline dark:text-indigo-300"
                >
                  Track Progress in Learn →
                </Link>
              </div>

              <div className="grid gap-5 md:grid-cols-2">
                {phase1Tracks.map((track, idx) => (
                  <CurriculumTopicCard
                    key={track.id}
                    track={track}
                    topicNum={String(idx + 1).padStart(2, "0")}
                    variant="indigo"
                  />
                ))}
              </div>
            </section>
          )}

          {phase2Tracks.length > 0 && (
            <section aria-labelledby="phase-02-heading" className="space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <span className="rounded-full bg-emerald-700 px-3.5 py-1 text-xs font-bold text-white dark:bg-emerald-700">
                    Phase 02
                  </span>
                  <div>
                    <h2
                      id="phase-02-heading"
                      className="text-xl font-extrabold tracking-tight text-slate-900 sm:text-2xl dark:text-white"
                    >
                      AI Evaluation &amp; Agentic Quality ({phase2Tracks.length} Topics)
                    </h2>
                    <p className="text-xs text-slate-600 dark:text-slate-400">
                      ISTQB CT-AI v2.0, Python for AI Evaluation, DeepEval
                      (Python) &amp; Promptfoo (TypeScript)
                    </p>
                  </div>
                </div>
                <Link
                  href="/roadmap?path=ai-eval"
                  className="text-xs font-semibold text-emerald-700 hover:underline dark:text-emerald-300"
                >
                  Track Progress in Learn →
                </Link>
              </div>

              <div className="grid gap-5 md:grid-cols-2">
                {phase2Tracks.map((track, idx) => (
                  <CurriculumTopicCard
                    key={track.id}
                    track={track}
                    topicNum={String(idx + 1).padStart(2, "0")}
                    variant="emerald"
                  />
                ))}
              </div>
            </section>
          )}
        </>
      )}
    </div>
  );
}
