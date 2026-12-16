import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  FolderKanban,
  GraduationCap,
  Layers,
  Map as MapIcon,
  Sparkles,
} from "lucide-react";
import { prisma } from "@/lib/prisma";
import {
  getTrackLearningPath,
  getTrackMeta,
  groupLessonsBySection,
} from "@/lib/trackMeta";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Course Curriculum — NextGen QE Learning Platform",
  description:
    "Complete 2-phase Quality Engineering & AI Evaluation syllabus organized by Phase, Topic, and Chapter/Category.",
};

interface CurriculumTrack {
  id: string;
  slug: string;
  title: string;
  description: string;
  lessons: {
    id: string;
    slug: string;
    title: string;
    orderIndex: number;
  }[];
}

function CurriculumTopicCard({
  track,
  topicNum,
  variant,
}: {
  track: CurriculumTrack;
  topicNum: string;
  variant: "indigo" | "emerald";
}) {
  const meta = getTrackMeta(track.slug);
  const grouped = groupLessonsBySection(track.slug, track.lessons);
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
            Topic {topicNum} · {meta.phase}
          </span>
          <span className="inline-flex items-center gap-1 text-xs font-medium text-slate-600 dark:text-slate-400">
            {isEmerald ? (
              <Layers className="h-3.5 w-3.5" aria-hidden="true" />
            ) : (
              <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
            )}
            {track.lessons.length} modules
            {grouped ? ` · ${grouped.length} chapters` : ""}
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

        {grouped ? (
          <div className="mt-4 space-y-4 border-t border-slate-100 pt-4 dark:border-slate-800">
            {grouped.map((section) => (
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
          {meta.tools.slice(0, 3).map((tool) => (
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

export default async function CurriculumPage() {
  const tracks = await prisma.track.findMany({
    where: { isPublished: true },
    orderBy: { orderIndex: "asc" },
    include: {
      lessons: {
        where: { isPublished: true },
        orderBy: { orderIndex: "asc" },
        select: {
          id: true,
          slug: true,
          title: true,
          orderIndex: true,
        },
      },
    },
  });

  const phase1Tracks = tracks.filter(
    (t) => getTrackLearningPath(t.slug) === "traditional"
  );
  const phase2Tracks = tracks.filter(
    (t) => getTrackLearningPath(t.slug) === "ai-eval"
  );

  const totalLessons = tracks.reduce((sum, t) => sum + t.lessons.length, 0);

  return (
    <main className="mx-auto w-full max-w-[1520px] space-y-10 px-4 py-8 sm:px-6 sm:py-12 lg:px-8 xl:px-10">
      {/* Header Banner */}
      <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-10 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-indigo-200 bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700 dark:border-indigo-900/60 dark:bg-indigo-950/60 dark:text-indigo-300">
              <GraduationCap className="h-3.5 w-3.5" aria-hidden="true" />
              Structured 2-Phase Syllabus · {tracks.length} Topics ·{" "}
              {totalLessons} Modules
            </div>
            <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
              Course Curriculum
            </h1>
            <p className="mt-3 text-base leading-relaxed text-slate-600 dark:text-slate-300">
              Explore every topic, chapter category, and module across{" "}
              <strong className="font-semibold text-slate-900 dark:text-white">
                Phase 01: Traditional Quality Engineering
              </strong>{" "}
              and{" "}
              <strong className="font-semibold text-slate-900 dark:text-white">
                Phase 02: AI Evaluation &amp; Agentic Quality
              </strong>
              . Click any module below to jump straight into its lesson, code
              examples, and quizzes.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Link
              href="/roadmap"
              className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700 dark:bg-indigo-500 dark:hover:bg-indigo-400"
            >
              <MapIcon className="h-4 w-4" aria-hidden="true" />
              Open Interactive Learn View
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* Phase 01: Traditional Quality Engineering */}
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
                ISTQB foundations, TypeScript, Playwright, Mobilewright, APIs,
                WCAG/k6, PostgreSQL, Git, Docker/CI &amp; AI-Driven QE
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

      {/* Phase 02: AI Evaluation & Agentic Quality */}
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
                ISTQB CT-AI v2.0, Python for AI Evaluation, DeepEval (Python)
                &amp; Promptfoo (TypeScript)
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
    </main>
  );
}
