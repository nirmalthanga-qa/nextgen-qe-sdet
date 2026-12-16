import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, CheckCircle2 } from "lucide-react";
import { CodeBlock } from "@/components/CodeBlock";
import { LessonActions } from "@/components/LessonActions";
import { LessonVocabulary } from "@/components/LessonVocabulary";
import { MarkdownContent } from "@/components/MarkdownContent";
import { MobileLessonDrawer } from "@/components/MobileLessonDrawer";
import { extractLessonVocabulary } from "@/lib/glossary";
import { prisma } from "@/lib/prisma";
import { getServerSession } from "@/lib/session";
import {
  groupLessonsBySection,
  isCapstoneTrack,
  isElectiveStreamTrack,
} from "@/lib/trackMeta";

function getCodeSnippetLabel(trackSlug: string, lessonSlug: string): string {
  if (trackSlug === "qa-foundations") return "Practical QA Artifact / Template";
  if (trackSlug === "javascript-typescript") {
    if (lessonSlug.startsWith("python-")) return "Python Example";
    return lessonSlug.startsWith("ts-") || lessonSlug.startsWith("typescript-")
      ? "TypeScript Example"
      : "JavaScript Example";
  }
  if (trackSlug === "python-for-ai-evaluation") return "Python Example";
  if (trackSlug === "istqb-ct-ai") return "ISTQB CT-AI Example";
  if (trackSlug === "git-for-quality-engineers") return "Git CLI Workflow";
  if (trackSlug === "ai-evaluation-deepeval") {
    return lessonSlug.includes("promptfoo")
      ? "Promptfoo (TypeScript CLI) Example"
      : "DeepEval (Python / Pytest) Example";
  }
  if (trackSlug === "playwright-e2e-automation") return "Playwright (TypeScript) Example";
  if (trackSlug === "cypress-e2e-automation") return "Cypress (TypeScript) Example";
  if (trackSlug === "mobile-testing-mobilewright") {
    return lessonSlug.startsWith("mobilewright-") || lessonSlug.includes("mobile-mcp")
      ? "Mobilewright (TypeScript) Example"
      : "Mobile QA Checklist / CLI";
  }
  if (trackSlug === "api-validation-postman-swagger") return "Postman / API Example";
  if (trackSlug === "non-functional-a11y-performance") {
    return lessonSlug.includes("k6") || lessonSlug.includes("performance")
      ? "k6 Performance Script"
      : "Accessibility Audit Example";
  }
  if (trackSlug === "database-qe-postgresql") return "PostgreSQL / SQL Example";
  if (trackSlug === "cicd-github-actions-docker") return "Docker / GitHub Actions YAML";
  if (trackSlug === "cloud-qe-aws") return "AWS Cloud / Observability Example";
  if (trackSlug === "ai-driven-qe") return "AI-Driven QE Example";
  return "Practical Example";
}

export const dynamic = "force-dynamic";

export default async function LessonReaderPage({
  params,
}: {
  params: Promise<{ slug: string; lessonSlug: string }>;
}) {
  const { slug, lessonSlug } = await params;
  const user = await getServerSession();

  const track = await prisma.track.findUnique({
    where: { slug },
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

  if (!track || (!track.isPublished && user?.role !== "ADMIN")) {
    notFound();
  }

  const lesson = await prisma.lesson.findUnique({
    where: {
      trackId_slug: {
        trackId: track.id,
        slug: lessonSlug,
      },
    },
    include: {
      quizzes: {
        include: {
          questions: {
            orderBy: { orderIndex: "asc" },
          },
        },
      },
    },
  });

  if (!lesson || (!lesson.isPublished && user?.role !== "ADMIN")) {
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

  const completedSet = new Set(
    progressRows.filter((p) => p.completedAt !== null).map((p) => p.lessonId)
  );
  const currentProgress = progressRows.find((p) => p.lessonId === lesson.id);

  const currentIdx = track.lessons.findIndex((l) => l.id === lesson.id);
  const prevLesson = currentIdx > 0 ? track.lessons[currentIdx - 1] : null;
  const nextLesson =
    currentIdx >= 0 && currentIdx < track.lessons.length - 1
      ? track.lessons[currentIdx + 1]
      : null;

  const groupedSidebarSections = groupLessonsBySection(
    track.slug,
    track.lessons
  );

  return (
    <div className="mx-auto w-full max-w-[1520px] overflow-x-clip px-4 py-8 sm:px-6 sm:py-12 lg:px-8 xl:px-10">
      <div className="grid min-w-0 gap-8 lg:grid-cols-[320px_minmax(0,1fr)] xl:grid-cols-[340px_minmax(0,1fr)]">
        {/* Track Sidebar */}
        <aside aria-label="Track lessons" className="hidden lg:block">
          <div className="sticky top-24 rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
            <Link
              href={`/tracks/${track.slug}`}
              className="text-xs font-semibold uppercase tracking-wider text-indigo-600 hover:underline dark:text-indigo-400"
            >
              {isCapstoneTrack(track.slug)
                ? `Capstone · ${track.title}`
                : isElectiveStreamTrack(track.slug)
                  ? `Step 03 Elective · ${track.title}`
                  : `Track ${String(track.orderIndex).padStart(2, "0")} · ${track.title}`}
            </Link>
            {groupedSidebarSections ? (
              <div className="mt-4 space-y-4">
                {groupedSidebarSections.map((sec) => (
                  <div key={sec.id}>
                    <p className="mb-1.5 flex items-center gap-1.5 px-2 text-[10px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                      <span className="rounded bg-indigo-100 px-1.5 py-0.5 font-mono text-[9px] text-indigo-800 dark:bg-indigo-950 dark:text-indigo-300">
                        {sec.badge}
                      </span>
                      <span className="truncate">{sec.title}</span>
                    </p>
                    <ol className="space-y-1">
                      {sec.lessons.map((item) => {
                        const isCurrent = item.id === lesson.id;
                        const isDone = completedSet.has(item.id);
                        return (
                          <li key={item.id}>
                            <Link
                              href={`/tracks/${track.slug}/${item.slug}`}
                              aria-current={isCurrent ? "page" : undefined}
                              className={`flex items-center gap-2 rounded-lg px-2.5 py-2 text-xs font-medium transition ${
                                isCurrent
                                  ? "bg-indigo-50 text-indigo-800 dark:bg-indigo-950/70 dark:text-indigo-200"
                                  : "text-slate-700 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
                              }`}
                            >
                              <CheckCircle2
                                className={`h-3.5 w-3.5 shrink-0 ${
                                  isDone
                                    ? "text-emerald-600 dark:text-emerald-400"
                                    : "text-slate-300 dark:text-slate-600"
                                }`}
                                aria-hidden="true"
                              />
                              <span className="line-clamp-2">{item.title}</span>
                            </Link>
                          </li>
                        );
                      })}
                    </ol>
                  </div>
                ))}
              </div>
            ) : (
              <ol className="mt-3 space-y-1.5">
                {track.lessons.map((item) => {
                  const isCurrent = item.id === lesson.id;
                  const isDone = completedSet.has(item.id);
                  return (
                    <li key={item.id}>
                      <Link
                        href={`/tracks/${track.slug}/${item.slug}`}
                        aria-current={isCurrent ? "page" : undefined}
                        className={`flex items-center gap-2 rounded-lg px-2.5 py-2 text-xs font-medium transition ${
                          isCurrent
                            ? "bg-indigo-50 text-indigo-800 dark:bg-indigo-950/70 dark:text-indigo-200"
                            : "text-slate-700 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
                        }`}
                      >
                        <CheckCircle2
                          className={`h-3.5 w-3.5 shrink-0 ${
                            isDone
                              ? "text-emerald-600 dark:text-emerald-400"
                              : "text-slate-300 dark:text-slate-600"
                          }`}
                          aria-hidden="true"
                        />
                        <span className="line-clamp-2">{item.title}</span>
                      </Link>
                    </li>
                  );
                })}
              </ol>
            )}
          </div>
        </aside>

        {/* Main Lesson Article */}
        <main className="min-w-0">
          <nav
            aria-label="Breadcrumb"
            className="text-xs font-medium text-slate-500 dark:text-slate-400"
          >
            <ol className="flex flex-wrap items-center gap-2">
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
              <li>
                <Link
                  href={`/tracks/${track.slug}`}
                  className="hover:text-indigo-600 dark:hover:text-indigo-400"
                >
                  {track.title}
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li className="text-slate-800 dark:text-slate-200">
                Lesson {lesson.orderIndex}
              </li>
            </ol>
          </nav>

          {/* Mobile / Tablet Collapsible Chapter Switcher */}
          <MobileLessonDrawer
            trackSlug={track.slug}
            trackTitle={track.title}
            currentLessonId={lesson.id}
            completedIds={[...completedSet]}
            lessons={track.lessons.map((l) => ({
              id: l.id,
              slug: l.slug,
              title: l.title,
              orderIndex: l.orderIndex,
            }))}
            sections={
              groupedSidebarSections
                ? groupedSidebarSections.map((s) => ({
                    id: s.id,
                    badge: s.badge,
                    title: s.title,
                    lessons: s.lessons.map((l) => ({
                      id: l.id,
                      slug: l.slug,
                      title: l.title,
                      orderIndex: l.orderIndex,
                    })),
                  }))
                : null
            }
          />

          <article className="mt-4 w-full max-w-full min-w-0 overflow-hidden rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-8 dark:border-slate-800 dark:bg-slate-900">
            <h1 className="break-words text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
              {lesson.title}
            </h1>

            <div className="mt-4 min-w-0 max-w-full break-words">
              <MarkdownContent content={lesson.contentMd} />
            </div>

            {lesson.codeSnippet && (
              <CodeBlock
                code={lesson.codeSnippet}
                label={getCodeSnippetLabel(track.slug, lesson.slug)}
              />
            )}
          </article>

          <LessonActions
            lessonId={lesson.id}
            isSignedIn={Boolean(user)}
            initialCompleted={Boolean(currentProgress?.completedAt)}
            initialQuizScore={null}
            quizzes={[]}
          />

          <LessonVocabulary
            entries={extractLessonVocabulary(
              lesson.title,
              lesson.contentMd,
              lesson.codeSnippet
            )}
          />

          {/* Prev / Next Lesson */}
          <nav
            aria-label="Lesson navigation"
            className="mt-8 grid min-w-0 gap-3 sm:grid-cols-2"
          >
            {prevLesson ? (
              <Link
                href={`/tracks/${track.slug}/${prevLesson.slug}`}
                className="flex min-w-0 items-center gap-2 rounded-xl border border-slate-200 bg-white p-4 text-sm font-semibold text-slate-700 transition hover:border-indigo-400 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200"
              >
                <ArrowLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span className="truncate">{prevLesson.title}</span>
              </Link>
            ) : (
              <Link
                href={`/tracks/${track.slug}`}
                className="flex min-w-0 items-center gap-2 rounded-xl border border-slate-200 bg-white p-4 text-sm font-semibold text-slate-700 transition hover:border-indigo-400 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200"
              >
                <ArrowLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Back to Track Overview</span>
              </Link>
            )}

            {nextLesson ? (
              <Link
                href={`/tracks/${track.slug}/${nextLesson.slug}`}
                className="flex min-w-0 items-center justify-end gap-2 rounded-xl border border-slate-200 bg-white p-4 text-right text-sm font-semibold text-slate-700 transition hover:border-indigo-400 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200"
              >
                <span className="truncate">{nextLesson.title}</span>
                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </Link>
            ) : (
              <Link
                href="/roadmap"
                className="flex min-w-0 items-center justify-end gap-2 rounded-xl border border-slate-200 bg-white p-4 text-right text-sm font-semibold text-indigo-700 transition hover:border-indigo-400 dark:border-slate-800 dark:bg-slate-900 dark:text-indigo-300"
              >
                <span>Back to Roadmap</span>
                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </Link>
            )}
          </nav>
        </main>
      </div>
    </div>
  );
}
