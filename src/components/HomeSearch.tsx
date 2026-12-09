"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  BookOpen,
  Compass,
  Loader2,
  MessageSquareText,
  Search,
  X,
} from "lucide-react";

interface SearchTrack {
  id: string;
  slug: string;
  title: string;
  description: string;
  orderIndex: number;
  lessonCount: number;
}

interface SearchLesson {
  id: string;
  slug: string;
  title: string;
  track: {
    slug: string;
    title: string;
    orderIndex: number;
  };
}

interface SearchRevisionItem {
  id: string;
  section: string;
  concept: string;
  definition: string;
  example: string;
}

interface SearchInterviewQuestion {
  id: string;
  category: string;
  difficulty: string;
  question: string;
}

interface SearchResponse {
  query: string;
  tracks: SearchTrack[];
  lessons: SearchLesson[];
  revisionItems: SearchRevisionItem[];
  interviewQuestions: SearchInterviewQuestion[];
  total: number;
}

const QUICK_CHIPS = [
  "Playwright",
  "TypeScript",
  "Postman",
  "k6",
  "WCAG",
  "PostgreSQL",
  "Docker",
  "AWS",
  "RAG",
];

export function HomeSearch({ revisionCount }: { revisionCount: number }) {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<SearchResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  // Press "/" anywhere outside an input to jump directly to centralized search
  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (
        event.key === "/" &&
        document.activeElement?.tagName !== "INPUT" &&
        document.activeElement?.tagName !== "TEXTAREA"
      ) {
        event.preventDefault();
        inputRef.current?.focus();
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    const trimmed = query.trim();
    if (!trimmed) {
      setResults(null);
      setLoading(false);
      return;
    }

    const controller = new AbortController();
    const timer = setTimeout(async () => {
      setLoading(true);
      try {
        const res = await fetch(
          `/api/search?q=${encodeURIComponent(trimmed)}&limit=6`,
          { signal: controller.signal }
        );
        if (res.ok) {
          const data: SearchResponse = await res.json();
          setResults(data);
        }
      } catch (err) {
        if ((err as Error).name !== "AbortError") {
          setResults(null);
        }
      } finally {
        setLoading(false);
      }
    }, 180);

    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [query]);

  function handleChipClick(topic: string) {
    setQuery((current) =>
      current.trim().toLowerCase() === topic.toLowerCase() ? "" : topic
    );
    inputRef.current?.focus();
  }

  const hasQuery = query.trim().length > 0;
  const hasResults =
    results &&
    (results.tracks.length > 0 ||
      results.lessons.length > 0 ||
      results.revisionItems.length > 0 ||
      results.interviewQuestions.length > 0);

  return (
    <section
      aria-label="Centralized platform search"
      className="mx-auto max-w-4xl rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6 dark:border-slate-800 dark:bg-slate-900"
    >
      <div className="flex flex-col gap-3">
        <div className="flex items-center justify-between gap-2">
          <label
            htmlFor="global-platform-search"
            className="text-sm font-semibold text-slate-900 dark:text-slate-100"
          >
            Search everything
          </label>
          <span className="hidden text-xs text-slate-500 sm:inline dark:text-slate-400">
            Press{" "}
            <kbd className="rounded border border-slate-300 bg-slate-100 px-1.5 py-0.5 font-mono text-[11px] text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300">
              /
            </kbd>{" "}
            to focus
          </span>
        </div>

        <div className="relative">
          <Search
            className="pointer-events-none absolute top-1/2 left-3.5 h-5 w-5 -translate-y-1/2 text-slate-400"
            aria-hidden="true"
          />
          <input
            ref={inputRef}
            id="global-platform-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={`Search tracks, lessons, or ${revisionCount} QA concepts...`}
            className="w-full rounded-xl border border-slate-300 bg-slate-50 py-3 pr-10 pl-11 text-sm text-slate-900 placeholder:text-slate-500 focus:border-indigo-500 focus:bg-white sm:text-base dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 dark:placeholder:text-slate-400 dark:focus:border-indigo-400 dark:focus:bg-slate-950"
          />
          {loading ? (
            <Loader2
              className="absolute top-1/2 right-3.5 h-4 w-4 -translate-y-1/2 animate-spin text-indigo-600 dark:text-indigo-400"
              aria-hidden="true"
            />
          ) : hasQuery ? (
            <button
              type="button"
              onClick={() => {
                setQuery("");
                inputRef.current?.focus();
              }}
              aria-label="Clear search"
              className="absolute top-1/2 right-2.5 -translate-y-1/2 rounded-md p-1 text-slate-500 hover:bg-slate-200 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-white"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          ) : null}
        </div>

        {/* Persistent topic chips: always remain visible so switching takes 1 click */}
        <div
          className="flex flex-wrap items-center gap-2"
          role="group"
          aria-label="Quick topic filters"
        >
          <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
            Quick topics:
          </span>
          {QUICK_CHIPS.map((topic) => {
            const active = query.trim().toLowerCase() === topic.toLowerCase();
            return (
              <button
                key={topic}
                type="button"
                aria-pressed={active}
                onClick={() => handleChipClick(topic)}
                className={`rounded-full border px-3 py-1 text-xs font-medium transition ${
                  active
                    ? "border-indigo-600 bg-indigo-600 text-white dark:border-indigo-400 dark:bg-indigo-500"
                    : "border-slate-200 bg-slate-50 text-slate-700 hover:border-indigo-300 hover:bg-indigo-50 hover:text-indigo-700 dark:border-slate-700 dark:bg-slate-800/80 dark:text-slate-200 dark:hover:border-indigo-500/60 dark:hover:bg-indigo-950/60 dark:hover:text-indigo-300"
                }`}
              >
                {topic}
              </button>
            );
          })}
        </div>

        {/* Live grouped search results */}
        {hasQuery && results && (
          <div
            aria-live="polite"
            className="mt-2 space-y-5 border-t border-slate-200 pt-4 dark:border-slate-800"
          >
            {!hasResults ? (
              <p className="text-sm text-slate-600 dark:text-slate-400">
                No matches for{" "}
                <span className="font-semibold text-slate-900 dark:text-white">
                  &ldquo;{results.query}&rdquo;
                </span>
                . Try keywords like Playwright, BVA, JWT, k6, or RAG.
              </p>
            ) : (
              <>
                {(results.tracks.length > 0 || results.lessons.length > 0) && (
                  <div>
                    <h3 className="mb-2.5 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                      <Compass className="h-3.5 w-3.5" aria-hidden="true" />
                      Tracks &amp; Lessons
                    </h3>
                    <div className="grid gap-2 sm:grid-cols-2">
                      {results.tracks.map((track) => (
                        <Link
                          key={track.id}
                          href={`/tracks/${track.slug}`}
                          className="group flex items-start justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50/70 p-3 transition hover:border-indigo-400 hover:bg-indigo-50/40 dark:border-slate-800 dark:bg-slate-950/60 dark:hover:border-indigo-500/70 dark:hover:bg-indigo-950/30"
                        >
                          <div className="min-w-0">
                            <span className="inline-block rounded bg-indigo-100 px-1.5 py-0.5 text-[11px] font-semibold text-indigo-800 dark:bg-indigo-950 dark:text-indigo-300">
                              {track.slug === "ai-driven-qe"
                                ? "Capstone"
                                : `Track 0${track.orderIndex}`}{" "}
                              · {track.lessonCount}{" "}
                              {track.lessonCount === 1 ? "lesson" : "lessons"}
                            </span>
                            <p className="mt-1 text-sm font-semibold text-slate-900 group-hover:text-indigo-700 dark:text-slate-100 dark:group-hover:text-indigo-300">
                              {track.title}
                            </p>
                          </div>
                          <ArrowRight
                            className="mt-1 h-4 w-4 shrink-0 text-slate-400 transition group-hover:translate-x-0.5 group-hover:text-indigo-600 dark:group-hover:text-indigo-400"
                            aria-hidden="true"
                          />
                        </Link>
                      ))}

                      {results.lessons.map((lesson) => (
                        <Link
                          key={lesson.id}
                          href={`/tracks/${lesson.track.slug}/${lesson.slug}`}
                          className="group flex items-start justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50/70 p-3 transition hover:border-emerald-400 hover:bg-emerald-50/40 dark:border-slate-800 dark:bg-slate-950/60 dark:hover:border-emerald-500/70 dark:hover:bg-emerald-950/30"
                        >
                          <div className="min-w-0">
                            <span className="inline-block rounded bg-emerald-100 px-1.5 py-0.5 text-[11px] font-semibold text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">
                              Lesson · {lesson.track.title}
                            </span>
                            <p className="mt-1 text-sm font-semibold text-slate-900 group-hover:text-emerald-700 dark:text-slate-100 dark:group-hover:text-emerald-300">
                              {lesson.title}
                            </p>
                          </div>
                          <ArrowRight
                            className="mt-1 h-4 w-4 shrink-0 text-slate-400 transition group-hover:translate-x-0.5 group-hover:text-emerald-600 dark:group-hover:text-emerald-400"
                            aria-hidden="true"
                          />
                        </Link>
                      ))}
                    </div>
                  </div>
                )}

                {results.interviewQuestions.length > 0 && (
                  <div>
                    <div className="mb-2.5 flex items-center justify-between gap-2">
                      <h3 className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                        <MessageSquareText
                          className="h-3.5 w-3.5"
                          aria-hidden="true"
                        />
                        Interview Questions
                      </h3>
                      <Link
                        href={`/interview-questions?q=${encodeURIComponent(results.query)}`}
                        className="text-xs font-semibold text-indigo-600 hover:underline dark:text-indigo-400"
                      >
                        Open Interview Bank →
                      </Link>
                    </div>
                    <div className="divide-y divide-slate-200 rounded-xl border border-slate-200 dark:divide-slate-800 dark:border-slate-800">
                      {results.interviewQuestions.map((iq) => (
                        <Link
                          key={iq.id}
                          href={`/interview-questions?q=${encodeURIComponent(iq.question.slice(0, 40))}`}
                          className="flex items-start justify-between gap-3 p-3 transition hover:bg-slate-50 dark:hover:bg-slate-800/60"
                        >
                          <div className="min-w-0">
                            <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                              {iq.question}
                            </p>
                            <span className="mt-1 inline-block rounded-full bg-indigo-50 px-2 py-0.5 text-[11px] font-medium text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300">
                              {iq.category} · {iq.difficulty}
                            </span>
                          </div>
                          <ArrowRight
                            className="mt-1 h-4 w-4 shrink-0 text-slate-400"
                            aria-hidden="true"
                          />
                        </Link>
                      ))}
                    </div>
                  </div>
                )}

                {results.revisionItems.length > 0 && (
                  <div>
                    <div className="mb-2.5 flex items-center justify-between gap-2">
                      <h3 className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                        <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                        Revision Guide Concepts
                      </h3>
                      <Link
                        href={`/revision?q=${encodeURIComponent(results.query)}`}
                        className="text-xs font-semibold text-indigo-600 hover:underline dark:text-indigo-400"
                      >
                        Open all in Revision Hub →
                      </Link>
                    </div>
                    <div className="divide-y divide-slate-200 rounded-xl border border-slate-200 dark:divide-slate-800 dark:border-slate-800">
                      {results.revisionItems.map((item) => (
                        <Link
                          key={item.id}
                          href={`/revision?q=${encodeURIComponent(item.concept)}`}
                          className="block p-3 transition hover:bg-slate-50 dark:hover:bg-slate-800/60"
                        >
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <span className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                              {item.concept}
                            </span>
                            <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                              {item.section}
                            </span>
                          </div>
                          <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                            {item.definition}
                          </p>
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
