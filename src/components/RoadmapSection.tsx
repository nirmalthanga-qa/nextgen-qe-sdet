"use client";

import Link from "next/link";
import { useState } from "react";
import {
  ArrowRight,
  Check,
  CheckCircle2,
  Flag,
  Sparkles,
  Trophy,
} from "lucide-react";
import {
  getTrackMeta,
  isCapstoneTrack,
  isElectiveStreamTrack,
} from "@/lib/trackMeta";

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
  headingAs?: "h1" | "h2";
}

export function RoadmapSection({
  tracks,
  completedLessonIds,
  isSignedIn,
  headingAs = "h1",
}: RoadmapSectionProps) {
  const [step03Stream, setStep03Stream] = useState<"playwright" | "cypress">(
    "playwright"
  );

  const completedSet = new Set(completedLessonIds);
  const numberedTracks = tracks.filter(
    (t) => !isCapstoneTrack(t.slug) && !isElectiveStreamTrack(t.slug)
  );
  const cypressTrack =
    tracks.find((t) => t.slug === "cypress-e2e-automation") ?? null;
  const capstoneTrack = tracks.find((t) => isCapstoneTrack(t.slug)) ?? null;

  const totalLessons = tracks.reduce((sum, t) => sum + t.lessons.length, 0);
  const completedLessonsTotal = tracks.reduce(
    (sum, t) =>
      sum + t.lessons.filter((l) => completedSet.has(l.id)).length,
    0
  );
  const overallPct =
    totalLessons > 0
      ? Math.round((completedLessonsTotal / totalLessons) * 100)
      : 0;
  const completedTracksCount = tracks.filter(
    (t) =>
      t.lessons.length > 0 && t.lessons.every((l) => completedSet.has(l.id))
  ).length;

  const HeadingTag = headingAs;

  return (
    <section
      id="roadmap"
      aria-labelledby="roadmap-heading"
      className="mx-auto max-w-6xl scroll-mt-20"
    >
      {/* Section Header + Overall Roadmap Progress Card */}
      <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
            <Flag className="h-3.5 w-3.5" aria-hidden="true" />
            Interactive Career Roadmap
          </p>
          <HeadingTag
            id="roadmap-heading"
            className="mt-1.5 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl lg:text-4xl dark:text-white"
          >
            Your Path from QA Foundations to AI-Driven QE
          </HeadingTag>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
            Follow the {numberedTracks.length} progressive engineering milestones to reach the{" "}
            <strong className="font-semibold text-slate-900 dark:text-white">
              AI-Driven QE Capstone
            </strong>
            . At Step 03, start with our primary{" "}
            <strong className="font-semibold text-indigo-700 dark:text-indigo-300">
              Playwright
            </strong>{" "}
            stream or switch to the{" "}
            <strong className="font-semibold text-emerald-700 dark:text-emerald-300">
              Cypress
            </strong>{" "}
            elective stream — then level up into native iOS &amp; Android testing
            with{" "}
            <strong className="font-semibold text-slate-900 dark:text-white">
              Mobilewright
            </strong>{" "}
            at Step 04.
          </p>
        </div>

        {/* Overall Progress Tracker */}
        <div className="w-full rounded-2xl border border-slate-200 bg-white p-4 shadow-sm lg:w-96 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center justify-between gap-2 text-xs font-semibold">
            <span className="text-slate-700 dark:text-slate-200">
              Overall Roadmap Progress
            </span>
            <span className="text-indigo-600 dark:text-indigo-400">
              {overallPct}% · {completedLessonsTotal}/{totalLessons} lessons
            </span>
          </div>
          <div
            role="progressbar"
            aria-label="Overall roadmap completion"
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
              {completedTracksCount}/{tracks.length} tracks completed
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

      {/* Visual Connected Roadmap Spine */}
      <div className="relative mt-10">
        {/* Continuous vertical road line: left rail on mobile, center spine on lg+ */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-4 bottom-8 left-5 w-1 -translate-x-1/2 rounded-full bg-gradient-to-b from-indigo-500 via-indigo-400/80 to-emerald-500 lg:left-1/2 dark:from-indigo-500 dark:via-indigo-400/60 dark:to-emerald-400"
        />

        {/* Start Marker Pill (Desktop) */}
        <div className="mb-6 hidden justify-center lg:flex">
          <span className="relative z-10 inline-flex items-center gap-1.5 rounded-full border border-indigo-200 bg-white px-4 py-1 text-xs font-bold uppercase tracking-wider text-indigo-700 shadow-sm dark:border-indigo-800 dark:bg-slate-900 dark:text-indigo-300">
            Start Journey
          </span>
        </div>

        {/* 8 Numbered Milestones */}
        <ol className="space-y-6 lg:space-y-8">
          {numberedTracks.map((track, idx) => {
            const stepNum = String(idx + 1).padStart(2, "0");
            const isDualStreamStep =
              track.slug === "playwright-e2e-automation" &&
              cypressTrack !== null;
            const activeTrack =
              isDualStreamStep && step03Stream === "cypress" && cypressTrack
                ? cypressTrack
                : track;

            const meta = getTrackMeta(activeTrack.slug);
            const isLeft = idx % 2 === 0;
            const trackTotal = activeTrack.lessons.length;
            const trackDone = activeTrack.lessons.filter((l) =>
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
                {/* Milestone Medallion Node on the Spine */}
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

                {/* Horizontal connector arm from center spine to card (Desktop) */}
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute top-1/2 hidden h-0.5 w-6 -translate-y-1/2 bg-indigo-300 lg:block dark:bg-indigo-700 ${
                    isLeft ? "right-1/2 mr-5" : "left-1/2 ml-5"
                  }`}
                />

                {/* Milestone Card */}
                <div
                  className={
                    isLeft
                      ? "lg:col-start-1 lg:pr-2"
                      : "lg:col-start-2 lg:pl-2"
                  }
                >
                  <article
                    data-testid={
                      isDualStreamStep ? "step-03-dual-stream-card" : undefined
                    }
                    className={`group rounded-2xl border bg-white p-5 shadow-sm transition hover:shadow-md dark:bg-slate-900 ${
                      isDualStreamStep
                        ? "border-indigo-300 hover:border-indigo-500 dark:border-indigo-800 dark:hover:border-indigo-500"
                        : "border-slate-200 hover:border-indigo-400 dark:border-slate-800 dark:hover:border-indigo-500/80"
                    }`}
                  >
                    {/* Top Row: Phase + Status */}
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

                    {/* Step 03 Dual-Stream Switcher (Playwright Primary vs. Cypress Elective) */}
                    {isDualStreamStep && (
                      <div className="mt-3 rounded-xl border border-slate-200 bg-slate-50 p-2.5 dark:border-slate-700/80 dark:bg-slate-800/60">
                        <p className="mb-2 text-[11px] font-semibold text-slate-700 dark:text-slate-200">
                          Choose Your Step 03 E2E Automation Stream:
                        </p>
                        <div
                          role="group"
                          aria-label="Step 03 automation framework stream"
                          className="grid grid-cols-1 gap-2 sm:grid-cols-2"
                        >
                          <button
                            type="button"
                            onClick={() => setStep03Stream("playwright")}
                            aria-pressed={step03Stream === "playwright"}
                            className={`flex items-center justify-between gap-2 rounded-lg border px-3 py-2 text-left text-xs font-semibold transition ${
                              step03Stream === "playwright"
                                ? "border-indigo-600 bg-indigo-600 text-white shadow-xs dark:border-indigo-500 dark:bg-indigo-500"
                                : "border-slate-300 bg-white text-slate-800 hover:border-indigo-400 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-indigo-500"
                            }`}
                          >
                            <span>Playwright</span>
                            <span
                              className={`rounded px-1.5 py-0.5 text-[10px] font-bold ${
                                step03Stream === "playwright"
                                  ? "bg-indigo-900 text-indigo-100"
                                  : "bg-indigo-100 text-indigo-800 dark:bg-indigo-950 dark:text-indigo-200"
                              }`}
                            >
                              Primary
                            </span>
                          </button>

                          <button
                            type="button"
                            onClick={() => setStep03Stream("cypress")}
                            aria-pressed={step03Stream === "cypress"}
                            className={`flex items-center justify-between gap-2 rounded-lg border px-3 py-2 text-left text-xs font-semibold transition ${
                              step03Stream === "cypress"
                                ? "border-emerald-700 bg-emerald-700 text-white shadow-xs dark:border-emerald-500 dark:bg-emerald-700"
                                : "border-slate-300 bg-white text-slate-800 hover:border-emerald-500 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-emerald-500"
                            }`}
                          >
                            <span>Cypress</span>
                            <span
                              className={`rounded px-1.5 py-0.5 text-[10px] font-bold ${
                                step03Stream === "cypress"
                                  ? "bg-emerald-950 text-emerald-100"
                                  : "bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-200"
                              }`}
                            >
                              Elective
                            </span>
                          </button>
                        </div>
                      </div>
                    )}

                    {/* Title & Description */}
                    <h3 className="mt-3 text-lg font-bold tracking-tight text-slate-900 dark:text-white">
                      <Link
                        href={`/tracks/${activeTrack.slug}`}
                        className="hover:text-indigo-600 dark:hover:text-indigo-400"
                      >
                        {activeTrack.title}
                      </Link>
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                      {activeTrack.description}
                    </p>

                    {/* Tool Stack Pills */}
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

                    {/* Per-Track Progress Element */}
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

                    {/* Direct Clickable Lesson Links (compact preview of first 3 + link for more) */}
                    {activeTrack.lessons.length > 0 && (
                      <ul className="mt-3.5 space-y-1.5 border-t border-slate-200/80 pt-3 dark:border-slate-800">
                        {activeTrack.lessons.slice(0, 3).map((lesson) => {
                          const done = completedSet.has(lesson.id);
                          return (
                            <li key={lesson.id}>
                              <Link
                                href={`/tracks/${activeTrack.slug}/${lesson.slug}`}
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
                        {activeTrack.lessons.length > 3 && (
                          <li className="pt-0.5">
                            <Link
                              href={`/tracks/${activeTrack.slug}`}
                              className="inline-flex items-center gap-1 px-2 text-xs font-semibold text-indigo-600 hover:underline dark:text-indigo-400"
                            >
                              + {activeTrack.lessons.length - 3} more{" "}
                              {activeTrack.lessons.length - 3 === 1
                                ? "lesson"
                                : "lessons"}{" "}
                              in Milestone {stepNum} →
                            </Link>
                          </li>
                        )}
                      </ul>
                    )}

                    {/* Card Footer Link */}
                    <div className="mt-3.5 flex items-center justify-between border-t border-slate-200/80 pt-3 dark:border-slate-800">
                      <Link
                        href={`/tracks/${activeTrack.slug}`}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-indigo-600 hover:text-indigo-700 sm:text-sm dark:text-indigo-400 dark:hover:text-indigo-300"
                      >
                        {isDualStreamStep
                          ? `Open ${step03Stream === "cypress" ? "Cypress" : "Playwright"} Stream`
                          : `Open Milestone ${stepNum}`}
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </Link>
                      {activeTrack.lessons[0] && (
                        <Link
                          href={`/tracks/${activeTrack.slug}/${activeTrack.lessons[0].slug}`}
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

        {/* Unnumbered Final Goal / Capstone Destination: AI-Driven QE */}
        {capstoneTrack && (() => {
          const meta = getTrackMeta(capstoneTrack.slug);
          const capTotal = capstoneTrack.lessons.length;
          const capDone = capstoneTrack.lessons.filter((l) =>
            completedSet.has(l.id)
          ).length;
          const capPct =
            capTotal > 0 ? Math.round((capDone / capTotal) * 100) : 0;

          return (
            <div className="relative mt-10 pl-12 lg:mt-12 lg:pl-0">
              {/* Arrival Trophy Node */}
              <div
                aria-hidden="true"
                className="absolute top-6 left-5 z-10 flex h-11 w-11 -translate-x-1/2 items-center justify-center rounded-full border-4 border-emerald-200 bg-gradient-to-br from-indigo-600 to-emerald-600 text-white shadow-lg lg:static lg:mx-auto lg:mb-4 lg:translate-x-0 dark:border-emerald-900"
              >
                <Trophy className="h-5 w-5" />
              </div>

              <article className="mx-auto max-w-3xl rounded-2xl border-2 border-indigo-400/80 bg-gradient-to-br from-indigo-50 via-white to-emerald-50 p-6 shadow-md sm:p-8 dark:border-indigo-500/70 dark:from-indigo-950/60 dark:via-slate-900 dark:to-emerald-950/40">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-indigo-600 px-3 py-1 text-xs font-bold uppercase tracking-wider text-white dark:bg-indigo-500">
                    <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                    Final Goal · Capstone
                  </span>
                  <span className="rounded-full border border-emerald-300 bg-emerald-50 px-3 py-0.5 text-xs font-semibold text-emerald-800 dark:border-emerald-800 dark:bg-emerald-950/70 dark:text-emerald-300">
                    {capDone}/{capTotal} completed ({capPct}%)
                  </span>
                </div>

                <h3 className="mt-4 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
                  <Link
                    href={`/tracks/${capstoneTrack.slug}`}
                    className="hover:text-indigo-600 dark:hover:text-indigo-400"
                  >
                    {capstoneTrack.title}
                  </Link>
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-700 sm:text-base dark:text-slate-200">
                  {capstoneTrack.description}
                </p>

                <div className="mt-4 flex flex-wrap gap-2">
                  {meta.tools.map((tool) => (
                    <span
                      key={tool}
                      className="rounded-lg border border-indigo-200 bg-white/90 px-2.5 py-1 text-xs font-semibold text-indigo-800 dark:border-indigo-800 dark:bg-slate-900/90 dark:text-indigo-300"
                    >
                      {tool}
                    </span>
                  ))}
                </div>

                {/* Capstone Progress Bar */}
                <div className="mt-5 h-2 overflow-hidden rounded-full bg-slate-200/80 dark:bg-slate-800">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-indigo-600 to-emerald-500 transition-all"
                    style={{ width: `${capPct}%` }}
                  />
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
                  <Link
                    href={`/tracks/${capstoneTrack.slug}`}
                    className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700 dark:bg-indigo-500 dark:hover:bg-indigo-400"
                  >
                    Explore AI-Driven QE Capstone
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>

                  {capstoneTrack.lessons[0] && (
                    <Link
                      href={`/tracks/${capstoneTrack.slug}/${capstoneTrack.lessons[0].slug}`}
                      className="text-sm font-semibold text-emerald-700 hover:underline dark:text-emerald-400"
                    >
                      Start Capstone Lesson →
                    </Link>
                  )}
                </div>
              </article>
            </div>
          );
        })()}
      </div>
    </section>
  );
}
