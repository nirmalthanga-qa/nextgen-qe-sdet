"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  BookOpen,
  Compass,
  FileCode2,
  FlaskConical,
  Loader2,
  MessageSquareText,
  Search,
  Sparkles,
  X,
} from "lucide-react";

interface SearchTrack {
  id: string;
  slug: string;
  title: string;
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

const APP_FEATURES = [
  { label: "Learn Roadmap", href: "/roadmap", icon: Compass, external: false },
  { label: "Course Curriculum", href: "/curriculum", icon: BookOpen, external: false },
  { label: "Revision Hub", href: "/revision", icon: BookOpen, external: false },
  { label: "Interview Q&A", href: "/interview-questions", icon: MessageSquareText, external: false },
  { label: "AI Lab", href: "/ai-lab", icon: Sparkles, external: true },
  { label: "Playground", href: "/playground", icon: FlaskConical, external: true },
  { label: "API Docs", href: "/api/docs", icon: FileCode2, external: true },
];

export function HeaderSearch() {
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState<SearchResponse | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (
        e.key === "/" &&
        document.activeElement?.tagName !== "INPUT" &&
        document.activeElement?.tagName !== "TEXTAREA"
      ) {
        e.preventDefault();
        setOpen(true);
        inputRef.current?.focus();
      } else if (e.key === "Escape") {
        setOpen(false);
        inputRef.current?.blur();
      }
    }
    function handleClickOutside(e: MouseEvent) {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        setOpen(false);
      }
    }
    window.addEventListener("keydown", handleKeyDown);
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("mousedown", handleClickOutside);
    };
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
          `/api/search?q=${encodeURIComponent(trimmed)}&limit=5`,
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

  const trimmed = query.trim().toLowerCase();
  const matchingFeatures = APP_FEATURES.filter(
    (f) => !trimmed || f.label.toLowerCase().includes(trimmed)
  );

  return (
    <div ref={containerRef} className="relative w-full max-w-xs lg:max-w-sm">
      <div className="relative flex items-center">
        <Search
          className="pointer-events-none absolute left-3 h-4 w-4 text-slate-400"
          aria-hidden="true"
        />
        <input
          ref={inputRef}
          type="search"
          value={query}
          onFocus={() => setOpen(true)}
          onChange={(e) => {
            setQuery(e.target.value);
            setOpen(true);
          }}
          placeholder="Search topics, Q&A, tools... (/)"
          aria-label="Search platform topics and features"
          className="h-9 w-full rounded-lg border border-slate-300 bg-slate-50 pr-8 pl-9 text-sm text-slate-900 placeholder:text-slate-500 focus:border-indigo-500 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:placeholder:text-slate-400 dark:focus:border-indigo-400 dark:focus:bg-slate-950"
        />
        {loading ? (
          <Loader2
            className="absolute right-2.5 h-4 w-4 animate-spin text-indigo-600 dark:text-indigo-400"
            aria-hidden="true"
          />
        ) : (
          query && (
            <button
              type="button"
              onClick={() => {
                setQuery("");
                setResults(null);
                inputRef.current?.focus();
              }}
              aria-label="Clear search"
              className="absolute right-2 rounded p-0.5 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200"
            >
              <X className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          )
        )}
      </div>

      {open && (
        <div
          role="region"
          aria-label="Search results"
          className="absolute right-0 left-0 z-50 mt-2 max-h-[75vh] w-full min-w-[300px] overflow-y-auto rounded-xl border border-slate-200 bg-white p-3 shadow-xl sm:w-[420px] sm:left-auto sm:right-0 dark:border-slate-800 dark:bg-slate-900"
        >
          {/* App Features Quick Access */}
          {matchingFeatures.length > 0 && (
            <div>
              <p className="px-2 pb-1.5 text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                App Features
              </p>
              <div className="grid grid-cols-2 gap-1.5">
                {matchingFeatures.map((feat) => {
                  const Icon = feat.icon;
                  return feat.external ? (
                    <a
                      key={feat.href}
                      href={feat.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => setOpen(false)}
                      className="flex items-center gap-2 rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs font-semibold text-slate-700 transition hover:border-indigo-400 hover:bg-indigo-50/60 dark:border-slate-800 dark:text-slate-200 dark:hover:border-indigo-500 dark:hover:bg-slate-800"
                    >
                      <Icon className="h-3.5 w-3.5 text-indigo-600 dark:text-indigo-400" aria-hidden="true" />
                      <span className="truncate">{feat.label}</span>
                    </a>
                  ) : (
                    <Link
                      key={feat.href}
                      href={feat.href}
                      onClick={() => setOpen(false)}
                      className="flex items-center gap-2 rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs font-semibold text-slate-700 transition hover:border-indigo-400 hover:bg-indigo-50/60 dark:border-slate-800 dark:text-slate-200 dark:hover:border-indigo-500 dark:hover:bg-slate-800"
                    >
                      <Icon className="h-3.5 w-3.5 text-indigo-600 dark:text-indigo-400" aria-hidden="true" />
                      <span className="truncate">{feat.label}</span>
                    </Link>
                  );
                })}
              </div>
            </div>
          )}

          {/* Live Search Matches */}
          {results && (
            <div className="mt-3 space-y-3 border-t border-slate-200 pt-3 dark:border-slate-800">
              {results.total === 0 ? (
                <p className="px-2 py-2 text-xs text-slate-500 dark:text-slate-400">
                  No matching tracks, lessons, or Q&amp;As for &ldquo;{results.query}&rdquo;.
                </p>
              ) : (
                <>
                  {(results.tracks.length > 0 || results.lessons.length > 0) && (
                    <div>
                      <p className="px-2 pb-1 text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                        Tracks &amp; Lessons
                      </p>
                      <ul className="space-y-1">
                        {results.tracks.map((track) => (
                          <li key={track.id}>
                            <Link
                              href={`/tracks/${track.slug}`}
                              onClick={() => setOpen(false)}
                              className="flex items-center justify-between gap-2 rounded-lg px-2 py-1.5 text-xs font-semibold text-indigo-700 hover:bg-indigo-50 dark:text-indigo-300 dark:hover:bg-slate-800"
                            >
                              <span className="truncate">{track.title}</span>
                              <ArrowRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                            </Link>
                          </li>
                        ))}
                        {results.lessons.map((lesson) => (
                          <li key={lesson.id}>
                            <Link
                              href={`/tracks/${lesson.track.slug}/${lesson.slug}`}
                              onClick={() => setOpen(false)}
                              className="flex items-center justify-between gap-2 rounded-lg px-2 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800"
                            >
                              <span className="truncate">{lesson.title}</span>
                              <ArrowRight className="h-3.5 w-3.5 shrink-0 text-slate-400" aria-hidden="true" />
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {results.interviewQuestions.length > 0 && (
                    <div>
                      <p className="px-2 pb-1 text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                        Interview Questions
                      </p>
                      <ul className="space-y-1">
                        {results.interviewQuestions.map((iq) => (
                          <li key={iq.id}>
                            <Link
                              href={`/interview-questions?q=${encodeURIComponent(results.query)}`}
                              onClick={() => setOpen(false)}
                              className="block truncate rounded-lg px-2 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800"
                            >
                              {iq.question}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {results.revisionItems.length > 0 && (
                    <div>
                      <p className="px-2 pb-1 text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                        Revision Guide Concepts
                      </p>
                      <ul className="space-y-1">
                        {results.revisionItems.map((rev) => (
                          <li key={rev.id}>
                            <Link
                              href={`/revision?q=${encodeURIComponent(rev.concept)}`}
                              onClick={() => setOpen(false)}
                              className="block truncate rounded-lg px-2 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800"
                            >
                              <span className="font-semibold">{rev.concept}</span> · {rev.section}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
