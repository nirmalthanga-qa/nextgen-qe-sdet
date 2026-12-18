import Link from "next/link";
import { ArrowRight, GraduationCap, Map as MapIcon } from "lucide-react";
import {
  CurriculumClient,
  type CurriculumClientTrack,
} from "@/components/CurriculumClient";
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

  const totalLessons = tracks.reduce((sum, t) => sum + t.lessons.length, 0);

  const clientTracks: CurriculumClientTrack[] = tracks.map((track) => {
    const meta = getTrackMeta(track.slug);
    const grouped = groupLessonsBySection(track.slug, track.lessons);
    return {
      id: track.id,
      slug: track.slug,
      title: track.title,
      description: track.description,
      phaseLabel: meta.phase,
      learningPath: getTrackLearningPath(track.slug),
      tools: meta.tools,
      sections: grouped
        ? grouped.map((sec) => ({
            id: sec.id,
            badge: sec.badge,
            title: sec.title,
            lessons: sec.lessons.map((l) => ({
              id: l.id,
              slug: l.slug,
              title: l.title,
            })),
          }))
        : null,
      lessons: track.lessons.map((l) => ({
        id: l.id,
        slug: l.slug,
        title: l.title,
      })),
    };
  });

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
              . Filter by phase or search any module to jump straight into its
              lesson and code examples.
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

      <CurriculumClient tracks={clientTracks} />
    </main>
  );
}
