"use client";

import Link from "next/link";
import { useState } from "react";
import {
  ArrowRight,
  Bot,
  Check,
  CheckCircle2,
  Compass,
  ShieldCheck,
} from "lucide-react";
import { getTrackLearningPath, getTrackMeta } from "@/lib/trackMeta";

export interface RoadmapTrack {
  id: string;
  slug: string;
  title: string;
  description: string;
  orderIndex: number;
  lessons: {
    id: string;
    slug: string;
    title: string;
    orderIndex: number;
  }[];
}

interface RoadmapSectionProps {
  tracks: RoadmapTrack[];
  completedLessonIds: string[];
  isSignedIn: boolean;
  initialPath?: "traditional" | "ai-eval";
  headingAs?: "h1" | "h2";
}

export function RoadmapSection({
  tracks,
  completedLessonIds,
  isSignedIn,
  initialPath = "traditional",
  headingAs = "h1",
}: RoadmapSectionProps) {
  const [activePath, setActivePath] = useState<"traditional" | "ai-eval">(
    initialPath
  );

  const completedSet = new Set(completedLessonIds);

  const traditionalTracks = tracks.filter(
    (t) =>
      getTrackLearningPath(t.slug) === "traditional" &&
      t.slug !== "cloud-qe-aws"
  );
  const aiEvalTracks = tracks.filter(
    (t) => getTrackLearningPath(t.slug) === "ai-eval"
  );

  const visibleTracks =
    activePath === "traditional" ? traditionalTracks : aiEvalTracks;

  const totalLessons = visibleTracks.reduce(
    (sum, t) => sum + t.lessons.length,
    0
  );
  const completedLessonsTotal = visibleTracks.reduce(
    (sum, t) =>
      sum + t.lessons.filter((l) => completedSet.has(l.id)).length,
    0
  );
  const overallPct =
    totalLessons > 0
      ? Math.round((completedLessonsTotal / totalLessons) * 100)
      : 0;
  const completedTracksCount = visibleTracks.filter(
    (t) =>
      t.lessons.length > 0 && t.lessons.every((l) => completedSet.has(l.id))
  ).length;

  const HeadingTag = headingAs;

  return (
    <section
      id="roadmap"
      aria-labelledby="roadmap-heading"
      className="w-full scroll-mt-20"
    >
      {/* Header + Progress Summary */}
      <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
            <Compass className="h-3.5 w-3.5" aria-hidden="true" />
            Two Structured Learning Paths
          </p>
          <HeadingTag
            id="roadmap-heading"
            className="mt-1.5 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl lg:text-4xl dark:text-white"
          >
            Learn Quality Engineering &amp; AI Evaluation
          </HeadingTag>
          <p className="mt-2 max-w-3xl text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
            Choose between{" "}
            <strong className="font-semibold text-indigo-700 dark:text-indigo-300">
              Traditional Quality Engineering ({traditionalTracks.length} Steps)
            </strong>{" "}
            and{" "}
            <strong className="font-semibold text-emerald-700 dark:text-emerald-300">
              AI Evaluation &amp; Agentic Quality ({aiEvalTracks.length} Steps)
            </strong>
            .
          </p>
        </div>

        {/* Selected Path Progress Tracker */}
        <div className="w-full rounded-2xl border border-slate-200 bg-white p-4 shadow-sm lg:w-96 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center justify-between gap-2 text-xs font-semibold">
            <span className="text-slate-700 dark:text-slate-200">
              {activePath === "traditional"
                ? "Traditional QE Progress"
                : "AI Evaluation Path Progress"}
            </span>
            <span className="text-indigo-600 dark:text-indigo-400">
              {overallPct}% · {completedLessonsTotal}/{totalLessons} lessons
            </span>
          </div>
          <div
            role="progressbar"
            aria-label="Selected learning path completion"
            aria-valuenow={overallPct}
            aria-valuemin={0}
            aria-valuemax={100}
            className="mt-2 h-2.5 overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800"
          >
            <div
              className="h-full rounded-full bg-gradient-to-r from-indigo-600 to-emerald-500 transition-all duration-300"
              style={{ width: `${overallPct}%` }}
            />
          </div>
          <div className="mt-2 flex items-center justify-between text-[11px] text-slate-500 dark:text-slate-400">
            <span>
              {completedTracksCount}/{visibleTracks.length} steps completed
            </span>
            {!isSignedIn && (
              <Link
                href="/login"
                className="font-semibold text-indigo-600 hover:underline dark:text-indigo-400"
              >
                Sign in to save →
              </Link>
            )}
          </div>
        </div>
      </div>

      {/* Interactive 2-Path Selector */}
      <div
        role="tablist"
        aria-label="Choose learning path"
        onKeyDown={(e) => {
          if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
            e.preventDefault();
            setActivePath((prev) => (prev === "traditional" ? "ai-eval" : "traditional"));
          }
        }}
        className="mt-6 grid gap-4 md:grid-cols-2"
      >
        <button
          type="button"
          role="tab"
          aria-selected={activePath === "traditional"}
          onClick={() => setActivePath("traditional")}
          className={`flex items-start gap-4 rounded-2xl border-2 p-5 text-left transition ${
            activePath === "traditional"
              ? "border-indigo-600 bg-indigo-50/70 shadow-sm dark:border-indigo-500 dark:bg-indigo-950/40"
              : "border-slate-200 bg-white hover:border-indigo-300 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-indigo-700"
          }`}
        >
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-indigo-600 text-white dark:bg-indigo-500">
            <ShieldCheck className="h-5 w-5" aria-hidden="true" />
          </div>
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-bold uppercase tracking-wider text-indigo-700 dark:text-indigo-300">
                Phase 01 · {traditionalTracks.length} Topics
              </span>
              <span className="rounded-full bg-indigo-100 px-2.5 py-0.5 text-[11px] font-semibold text-indigo-800 dark:bg-indigo-950 dark:text-indigo-200">
                TypeScript · Playwright · Mobilewright
              </span>
            </div>
            <h2 className="mt-1 text-lg font-extrabold text-slate-900 dark:text-white">
              Traditional Quality Engineering
            </h2>
            <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
              ISTQB CTFL &amp; CTAL-TAE, TypeScript, Playwright, Mobilewright,
              Postman/Swagger, A11y &amp; k6, PostgreSQL, Git, Docker &amp; CI/CD,
              and AI-Driven QE.
            </p>
          </div>
        </button>

        <button
          type="button"
          role="tab"
          aria-selected={activePath === "ai-eval"}
          onClick={() => setActivePath("ai-eval")}
          className={`flex items-start gap-4 rounded-2xl border-2 p-5 text-left transition ${
            activePath === "ai-eval"
              ? "border-emerald-600 bg-emerald-50/70 shadow-sm dark:border-emerald-500 dark:bg-emerald-950/40"
              : "border-slate-200 bg-white hover:border-emerald-300 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-emerald-700"
          }`}
        >
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-700 text-white dark:bg-emerald-600">
            <Bot className="h-5 w-5" aria-hidden="true" />
          </div>
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-300">
                Phase 02 · {aiEvalTracks.length} Topics
              </span>
              <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-800 dark:bg-emerald-950 dark:text-emerald-200">
                Python · DeepEval · Promptfoo
              </span>
            </div>
            <h2 className="mt-1 text-lg font-extrabold text-slate-900 dark:text-white">
              AI Evaluation &amp; Agentic Quality
            </h2>
            <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
              ISTQB CT-AI v2.0, Python (Pytest, Pydantic, Asyncio), DeepEval
              (Python) &amp; Promptfoo (TypeScript).
            </p>
          </div>
        </button>
      </div>

      {/* Connected Step Spine for Active Path */}
      <div className="relative mt-10">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-4 bottom-8 left-5 w-1 -translate-x-1/2 rounded-full bg-gradient-to-b from-indigo-500 via-indigo-400/80 to-emerald-500 lg:left-1/2 dark:from-indigo-500 dark:via-indigo-400/60 dark:to-emerald-400"
        />

        <div className="mb-6 hidden justify-center lg:flex">
          <span className="relative z-10 inline-flex items-center gap-1.5 rounded-full border border-indigo-200 bg-white px-4 py-1 text-xs font-bold uppercase tracking-wider text-indigo-700 shadow-sm dark:border-indigo-800 dark:bg-slate-900 dark:text-indigo-300">
            {activePath === "traditional"
              ? "Path 1 · Traditional Quality Engineering"
              : "Path 2 · AI Evaluation & Agentic Quality"}
          </span>
        </div>

        <ol className="space-y-6 lg:space-y-8">
          {visibleTracks.map((track, idx) => {
            const stepNum = String(idx + 1).padStart(2, "0");
            const meta = getTrackMeta(track.slug);
            const isLeft = idx % 2 === 0;
            const trackTotal = track.lessons.length;
            const trackDone = track.lessons.filter((l) =>
              completedSet.has(l.id)
            ).length;
            const trackPct =
              trackTotal > 0 ? Math.round((trackDone / trackTotal) * 100) : 0;
            const isComplete = trackTotal > 0 && trackDone === trackTotal;
            const isInProgress = trackDone > 0 && !isComplete;

            return (
              <li
                key={track.id}
                className="relative pl-12 lg:grid lg:grid-cols-2 lg:items-center lg:gap-12 lg:pl-0"
              >
                <div
                  aria-hidden="true"
                  className={`absolute top-6 left-5 z-10 flex h-10 w-10 -translate-x-1/2 items-center justify-center rounded-full border-4 font-mono text-xs font-extrabold shadow-md transition lg:top-1/2 lg:left-1/2 lg:-translate-y-1/2 ${
                    isComplete
                      ? "border-emerald-200 bg-emerald-600 text-white dark:border-emerald-900 dark:bg-emerald-500"
                      : isInProgress
                        ? "border-indigo-200 bg-indigo-600 text-white ring-4 ring-indigo-500/20 dark:border-indigo-900 dark:bg-indigo-500"
                        : "border-white bg-indigo-600 text-white dark:border-slate-950 dark:bg-indigo-500"
                  }`}
                >
                  {isComplete ? (
                    <Check className="h-4 w-4 stroke-[3]" />
                  ) : (
                    stepNum
                  )}
                </div>

                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute top-1/2 hidden h-0.5 w-6 -translate-y-1/2 bg-indigo-300 lg:block dark:bg-indigo-700 ${
                    isLeft ? "right-1/2 mr-5" : "left-1/2 ml-5"
                  }`}
                />

                <div
                  className={
                    isLeft
                      ? "lg:col-start-1 lg:pr-2"
                      : "lg:col-start-2 lg:pl-2"
                  }
                >
                  <article className="group rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:border-indigo-400 hover:shadow-md dark:border-slate-800 dark:bg-slate-900 dark:hover:border-indigo-500/80">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
                        Step {stepNum} · {meta.phase}
                      </span>
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                          isComplete
                            ? "bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300"
                            : "bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-200"
                        }`}
                      >
                        {isComplete
                          ? "Completed"
                          : `${trackTotal} ${trackTotal === 1 ? "Lesson" : "Lessons"}`}
                      </span>
                    </div>

                    <h3 className="mt-3 text-lg font-bold tracking-tight text-slate-900 dark:text-white">
                      <Link
                        href={`/tracks/${track.slug}`}
                        className="hover:text-indigo-600 dark:hover:text-indigo-400"
                      >
                        {track.title}
                      </Link>
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                      {track.description}
                    </p>

                    {meta.tools.length > 0 && (
                      <div className="mt-3 flex flex-wrap gap-1.5">
                        {meta.tools.map((tool) => (
                          <span
                            key={tool}
                            className="rounded-md border border-slate-200 bg-slate-50 px-2 py-0.5 text-[11px] font-medium text-slate-700 dark:border-slate-700 dark:bg-slate-800/80 dark:text-slate-300"
                          >
                            {tool}
                          </span>
                        ))}
                      </div>
                    )}

                    <div className="mt-4">
                      <div className="flex items-center justify-between text-[11px] font-medium text-slate-500 dark:text-slate-400">
                        <span>Track progress</span>
                        <span>
                          {trackDone}/{trackTotal} ({trackPct}%)
                        </span>
                      </div>
                      <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
                        <div
                          className="h-full rounded-full bg-emerald-600 transition-all dark:bg-emerald-500"
                          style={{ width: `${trackPct}%` }}
                        />
                      </div>
                    </div>

                    {track.lessons.length > 0 && (
                      <ul className="mt-3.5 space-y-1.5 border-t border-slate-200/80 pt-3 dark:border-slate-800">
                        {track.lessons.slice(0, 3).map((lesson) => {
                          const done = completedSet.has(lesson.id);
                          return (
                            <li key={lesson.id}>
                              <Link
                                href={`/tracks/${track.slug}/${lesson.slug}`}
                                className="flex items-center justify-between gap-2 rounded-lg px-2 py-1.5 text-xs font-medium text-slate-700 transition hover:bg-indigo-50/70 hover:text-indigo-700 sm:text-sm dark:text-slate-200 dark:hover:bg-slate-800/80 dark:hover:text-indigo-300"
                              >
                                <span className="flex min-w-0 items-center gap-2">
                                  <CheckCircle2
                                    className={`h-4 w-4 shrink-0 ${
                                      done
                                        ? "text-emerald-600 dark:text-emerald-400"
                                        : "text-slate-300 dark:text-slate-600"
                                    }`}
                                    aria-hidden="true"
                                  />
                                  <span className="truncate">{lesson.title}</span>
                                </span>
                                <ArrowRight
                                  className="h-3.5 w-3.5 shrink-0 text-slate-400"
                                  aria-hidden="true"
                                />
                              </Link>
                            </li>
                          );
                        })}
                        {track.lessons.length > 3 && (
                          <li className="pt-0.5">
                            <Link
                              href={`/tracks/${track.slug}`}
                              className="inline-flex items-center gap-1 px-2 text-xs font-semibold text-indigo-600 hover:underline dark:text-indigo-400"
                            >
                              + {track.lessons.length - 3} more{" "}
                              {track.lessons.length - 3 === 1
                                ? "lesson"
                                : "lessons"}{" "}
                              in Step {stepNum} →
                            </Link>
                          </li>
                        )}
                      </ul>
                    )}

                    <div className="mt-3.5 flex items-center justify-between border-t border-slate-200/80 pt-3 dark:border-slate-800">
                      <Link
                        href={`/tracks/${track.slug}`}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-indigo-600 hover:text-indigo-700 sm:text-sm dark:text-indigo-400 dark:hover:text-indigo-300"
                      >
                        Open Step {stepNum}
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </Link>
                      {track.lessons[0] && (
                        <Link
                          href={`/tracks/${track.slug}/${track.lessons[0].slug}`}
                          className="text-xs font-semibold text-slate-600 hover:text-indigo-600 dark:text-slate-300 dark:hover:text-indigo-400"
                        >
                          Jump to Lesson →
                        </Link>
                      )}
                    </div>
                  </article>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
