import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, BookOpen, CheckCircle2 } from "lucide-react";
import { prisma } from "@/lib/prisma";
import { getServerSession } from "@/lib/session";
import {
  getTrackMeta,
  groupLessonsBySection,
  isCapstoneTrack,
  isElectiveStreamTrack,
} from "@/lib/trackMeta";

export const dynamic = "force-dynamic";

export default async function TrackDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const user = await getServerSession();

  const [track, allTracks] = await Promise.all([
    prisma.track.findUnique({
      where: { slug },
      include: {
        lessons: {
          where: { isPublished: true },
          orderBy: { orderIndex: "asc" },
          include: {
            _count: { select: { quizzes: true } },
          },
        },
      },
    }),
    prisma.track.findMany({
      where: { isPublished: true },
      orderBy: { orderIndex: "asc" },
      select: { slug: true, title: true, orderIndex: true },
    }),
  ]);

  if (!track || (!track.isPublished && user?.role !== "ADMIN")) {
    notFound();
  }

  const progressRows = user
    ? await prisma.userProgress.findMany({
        where: {
          userId: user.id,
          lessonId: { in: track.lessons.map((l) => l.id) },
        },
        select: { lessonId: true, completedAt: true, quizScore: true },
      })
    : [];

  const progressByLesson = new Map(progressRows.map((p) => [p.lessonId, p]));
  const completedCount = progressRows.filter((p) => p.completedAt !== null).length;
  const isCapstone = isCapstoneTrack(track.slug);
  const isElective = isElectiveStreamTrack(track.slug);
  const trackMeta = getTrackMeta(track.slug);
  const mainFlowTracks = allTracks.filter(
    (t) => !isElectiveStreamTrack(t.slug)
  );
  const effectiveIdx = isElective
    ? mainFlowTracks.findIndex((t) => t.slug === trackMeta.electiveOf)
    : mainFlowTracks.findIndex((t) => t.slug === track.slug);
  const prevTrack =
    effectiveIdx > 0 ? mainFlowTracks[effectiveIdx - 1] : null;
  const nextTrack =
    effectiveIdx >= 0 && effectiveIdx < mainFlowTracks.length - 1
      ? mainFlowTracks[effectiveIdx + 1]
      : null;

  const stepLabel = isCapstone
    ? "Final Goal · Capstone"
    : isElective
      ? "Step 03 · Elective Stream"
      : `Track ${String(track.orderIndex).padStart(2, "0")}`;

  const groupedSections = groupLessonsBySection(track.slug, track.lessons);

  // Build global 1-based lesson index lookup for consistent numbering
  const globalLessonNum = new Map(
    track.lessons.map((l, idx) => [l.id, String(idx + 1).padStart(2, "0")])
  );

  type TrackLessonRow = NonNullable<typeof track>["lessons"][number];
  const trackSlug = track.slug;

  function renderLessonRow(lesson: TrackLessonRow) {
    const prog = progressByLesson.get(lesson.id);
    const done = Boolean(prog?.completedAt);
    const num = globalLessonNum.get(lesson.id) ?? "01";

    return (
      <li key={lesson.id}>
        <Link
          href={`/tracks/${trackSlug}/${lesson.slug}`}
          className="group flex items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-4 transition hover:border-indigo-400 sm:p-5 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-indigo-500/80"
        >
          <div className="flex min-w-0 items-start gap-3.5">
            <span
              className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg font-mono text-xs font-bold ${
                done
                  ? "bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300"
                  : "bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-200"
              }`}
            >
              {done ? (
                <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
              ) : (
                num
              )}
            </span>
            <div className="min-w-0">
              <p className="text-base font-semibold text-slate-900 group-hover:text-indigo-600 dark:text-white dark:group-hover:text-indigo-400">
                {lesson.title}
              </p>
              <div className="mt-1 flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                {lesson.codeSnippet && <span>Includes hands-on example</span>}
                {lesson._count.quizzes > 0 && (
                  <span className="rounded bg-indigo-50 px-1.5 py-0.5 font-medium text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300">
                    Interactive Quiz
                  </span>
                )}
                {prog?.quizScore !== null && prog?.quizScore !== undefined && (
                  <span className="font-medium text-emerald-700 dark:text-emerald-400">
                    Quiz: {prog.quizScore}%
                  </span>
                )}
              </div>
            </div>
          </div>

          <ArrowRight
            className="h-5 w-5 shrink-0 text-slate-400 transition group-hover:translate-x-0.5 group-hover:text-indigo-600 dark:group-hover:text-indigo-400"
            aria-hidden="true"
          />
        </Link>
      </li>
    );
  }

  return (
    <main className="mx-auto max-w-4xl px-4 py-8 sm:px-6 sm:py-12">
      {/* Breadcrumb */}
      <nav
        aria-label="Breadcrumb"
        className="text-xs font-medium text-slate-500 dark:text-slate-400"
      >
        <ol className="flex items-center gap-2">
          <li>
            <Link
              href="/"
              className="hover:text-indigo-600 dark:hover:text-indigo-400"
            >
              Home
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li>
            <Link
              href="/roadmap"
              className="hover:text-indigo-600 dark:hover:text-indigo-400"
            >
              Roadmap
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li className="text-slate-800 dark:text-slate-200">{stepLabel}</li>
        </ol>
      </nav>

      {/* Track Header */}
      <header className="mt-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-lg bg-indigo-600 px-2.5 py-1 font-mono text-xs font-bold text-white dark:bg-indigo-500">
            {stepLabel}
          </span>
          {trackMeta.tools.map((tool) => (
            <span
              key={tool}
              className="rounded-full border border-indigo-200 bg-indigo-50 px-2.5 py-0.5 text-xs font-semibold text-indigo-800 dark:border-indigo-800 dark:bg-indigo-950/60 dark:text-indigo-300"
            >
              {tool}
            </span>
          ))}
          <span className="rounded-full border border-slate-200 bg-slate-50 px-2.5 py-0.5 text-xs font-semibold text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200">
            {track.lessons.length}{" "}
            {track.lessons.length === 1 ? "Lesson" : "Lessons"}
          </span>
          {user && (
            <span className="rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 text-xs font-semibold text-emerald-800 dark:border-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300">
              {completedCount}/{track.lessons.length} completed
            </span>
          )}
        </div>

        <h1 className="mt-4 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
          {track.title}
        </h1>
        <p className="mt-2 text-base leading-relaxed text-slate-600 dark:text-slate-300">
          {track.description}
        </p>

        {/* Step 03 Dual-Stream Sibling Switcher */}
        {(track.slug === "playwright-e2e-automation" ||
          track.slug === "cypress-e2e-automation") && (
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-indigo-200 bg-indigo-50/70 px-4 py-3 text-xs sm:text-sm dark:border-indigo-900/70 dark:bg-indigo-950/40">
            <span className="font-medium text-slate-800 dark:text-slate-200">
              {track.slug === "playwright-e2e-automation"
                ? "You are on the primary Step 03 Playwright stream. Working with or interviewing for a Cypress team?"
                : "You are on the Step 03 Cypress elective stream. Want our primary Playwright-first curriculum?"}
            </span>
            <Link
              href={
                track.slug === "playwright-e2e-automation"
                  ? "/tracks/cypress-e2e-automation"
                  : "/tracks/playwright-e2e-automation"
              }
              className="inline-flex items-center gap-1.5 font-semibold text-indigo-700 hover:underline dark:text-indigo-300"
            >
              {track.slug === "playwright-e2e-automation"
                ? "Switch to Cypress Elective Stream →"
                : "Switch to Playwright Primary Stream →"}
            </Link>
          </div>
        )}

        {/* Quick-Jump Pillar Pills when Track has structured sections (e.g. Playwright UI/API/A11y/DB/Hybrid/CI) */}
        {groupedSections && (
          <nav
            aria-label="Track sections"
            className="mt-5 flex flex-wrap items-center gap-2 border-t border-slate-200 pt-4 dark:border-slate-800"
          >
            <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
              Jump to section:
            </span>
            {groupedSections.map((sec) => (
              <a
                key={sec.id}
                href={`#section-${sec.id}`}
                className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-semibold text-slate-700 transition hover:border-indigo-400 hover:bg-indigo-50 hover:text-indigo-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:border-indigo-500 dark:hover:text-indigo-300"
              >
                <span className="font-mono text-[10px] font-bold text-indigo-700 dark:text-indigo-200">
                  {sec.badge}
                </span>
                <span>{sec.title}</span>
                <span className="text-slate-600 dark:text-slate-300">
                  ({sec.lessons.length})
                </span>
              </a>
            ))}
          </nav>
        )}

        {track.lessons[0] && (
          <div className="mt-6">
            <Link
              href={`/tracks/${track.slug}/${track.lessons[0].slug}`}
              className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-700 dark:bg-indigo-500 dark:hover:bg-indigo-400"
            >
              Start Lesson 1
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        )}
      </header>

      {/* Structured Sections View OR Standard Lesson List */}
      {track.lessons.length === 0 ? (
        <p className="mt-8 rounded-xl border border-slate-200 bg-white p-6 text-sm text-slate-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300">
          No published lessons in this track yet.
        </p>
      ) : groupedSections ? (
        <div className="mt-8 space-y-8">
          {groupedSections.map((section) => {
            const secDone = section.lessons.filter((l) =>
              Boolean(progressByLesson.get(l.id)?.completedAt)
            ).length;

            return (
              <section
                key={section.id}
                id={`section-${section.id}`}
                aria-labelledby={`sec-heading-${section.id}`}
                className="scroll-mt-24 rounded-2xl border border-slate-200 bg-slate-50/70 p-4 sm:p-6 dark:border-slate-800 dark:bg-slate-950/50"
              >
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="rounded-md bg-gradient-to-r from-indigo-600 to-emerald-600 px-2.5 py-0.5 font-mono text-xs font-bold text-white dark:from-indigo-500 dark:to-emerald-500">
                        {section.badge}
                      </span>
                      <h2
                        id={`sec-heading-${section.id}`}
                        className="text-lg font-extrabold tracking-tight text-slate-900 sm:text-xl dark:text-white"
                      >
                        {section.title}
                      </h2>
                    </div>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                      {section.description}
                    </p>
                  </div>

                  <span className="rounded-full border border-slate-200 bg-white px-2.5 py-0.5 text-xs font-semibold text-slate-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200">
                    {user
                      ? `${secDone}/${section.lessons.length} done`
                      : `${section.lessons.length} ${section.lessons.length === 1 ? "Lesson" : "Lessons"}`}
                  </span>
                </div>

                <ol className="mt-4 space-y-3">
                  {section.lessons.map((lesson) => renderLessonRow(lesson))}
                </ol>
              </section>
            );
          })}
        </div>
      ) : (
        <section aria-labelledby="track-lessons-heading" className="mt-8">
          <h2
            id="track-lessons-heading"
            className="flex items-center gap-2 text-lg font-bold text-slate-900 dark:text-white"
          >
            <BookOpen
              className="h-5 w-5 text-indigo-600 dark:text-indigo-400"
              aria-hidden="true"
            />
            Lessons in this Track
          </h2>
          <ol className="mt-4 space-y-3">
            {track.lessons.map((lesson) => renderLessonRow(lesson))}
          </ol>
        </section>
      )}

      {/* Previous / Next Track Navigation */}
      <nav
        aria-label="Track navigation"
        className="mt-10 grid gap-3 border-t border-slate-200 pt-6 sm:grid-cols-2 dark:border-slate-800"
      >
        {prevTrack ? (
          <Link
            href={`/tracks/${prevTrack.slug}`}
            className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white p-4 text-sm font-semibold text-slate-700 transition hover:border-indigo-400 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200"
          >
            <ArrowLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span className="truncate">
              {isCapstoneTrack(prevTrack.slug)
                ? `Capstone: ${prevTrack.title}`
                : `Track 0${prevTrack.orderIndex}: ${prevTrack.title}`}
            </span>
          </Link>
        ) : (
          <div />
        )}

        {nextTrack && (
          <Link
            href={`/tracks/${nextTrack.slug}`}
            className="flex items-center justify-end gap-2 rounded-xl border border-slate-200 bg-white p-4 text-right text-sm font-semibold text-slate-700 transition hover:border-indigo-400 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200"
          >
            <span className="truncate">
              {isCapstoneTrack(nextTrack.slug)
                ? `Capstone: ${nextTrack.title}`
                : `Track 0${nextTrack.orderIndex}: ${nextTrack.title}`}
            </span>
            <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
          </Link>
        )}
      </nav>
    </main>
  );
}
