import Link from "next/link";
import { ArrowLeft, FlaskConical, Sparkles } from "lucide-react";
import { RoadmapSection } from "@/components/RoadmapSection";
import { prisma } from "@/lib/prisma";
import { getServerSession } from "@/lib/session";

export const dynamic = "force-dynamic";

export default async function RoadmapPage() {
  const user = await getServerSession();

  const [tracks, userProgress] = await Promise.all([
    prisma.track.findMany({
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
    }),
    user
      ? prisma.userProgress.findMany({
          where: { userId: user.id, completedAt: { not: null } },
          select: { lessonId: true },
        })
      : Promise.resolve([]),
  ]);

  const completedLessonIds = userProgress.map((p) => p.lessonId);

  return (
    <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-12">
      {/* Breadcrumb */}
      <nav
        aria-label="Breadcrumb"
        className="mb-6 flex flex-wrap items-center justify-between gap-3 text-xs font-medium text-slate-600 dark:text-slate-400"
      >
        <ol className="flex items-center gap-2">
          <li>
            <Link
              href="/"
              className="inline-flex items-center gap-1 hover:text-indigo-600 dark:hover:text-indigo-400"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              Home (Why Modern JS QE?)
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li className="font-semibold text-slate-900 dark:text-slate-200">
            Learning Roadmap
          </li>
        </ol>

        <div className="flex items-center gap-2">
          <Link
            href="/playground"
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 transition hover:border-indigo-400 hover:text-indigo-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-indigo-500"
          >
            <FlaskConical className="h-3.5 w-3.5" aria-hidden="true" />
            Practice Playground
          </Link>
          <Link
            href="/ai-lab"
            className="inline-flex items-center gap-1.5 rounded-lg border border-indigo-200 bg-indigo-50 px-3 py-1.5 text-xs font-semibold text-indigo-800 transition hover:bg-indigo-100 dark:border-indigo-800 dark:bg-indigo-950/60 dark:text-indigo-200"
          >
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            AI QE Lab
          </Link>
        </div>
      </nav>

      <RoadmapSection
        tracks={tracks}
        completedLessonIds={completedLessonIds}
        isSignedIn={Boolean(user)}
        headingAs="h1"
      />
    </main>
  );
}
