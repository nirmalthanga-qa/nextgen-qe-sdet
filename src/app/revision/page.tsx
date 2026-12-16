import { BookOpen } from "lucide-react";
import { RevisionHubClient } from "@/components/RevisionHubClient";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export default async function RevisionHubPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; section?: string }>;
}) {
  const { q = "", section = "" } = await searchParams;

  const items = await prisma.revisionItem.findMany({
    orderBy: { orderIndex: "asc" },
    select: {
      id: true,
      section: true,
      concept: true,
      definition: true,
      example: true,
      orderIndex: true,
    },
  });

  const sections = Array.from(new Set(items.map((item) => item.section)));
  const matchedSection =
    sections.find(
      (s) => s.toLowerCase() === section.trim().toLowerCase()
    ) ?? "";

  return (
    <main className="mx-auto w-full max-w-[1520px] px-4 py-8 sm:px-6 sm:py-12 lg:px-8 xl:px-10">
      <header className="mb-8">
        <div className="inline-flex items-center gap-2 rounded-full border border-indigo-200 bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-800 dark:border-indigo-800/80 dark:bg-indigo-950/70 dark:text-indigo-300">
          <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
          {sections.length} Sections · {items.length} Interview Concepts
        </div>

        <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
          Senior QA &amp; SDET Revision Hub
        </h1>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
          Instant filterable study tables and interactive flashcards backed
          directly by PostgreSQL—covering QA foundations, TypeScript,
          Playwright, API, k6, WCAG accessibility, Docker, CI/CD, and AI-Driven
          QE.
        </p>
      </header>

      <RevisionHubClient
        items={items}
        sections={sections}
        initialQuery={q}
        initialSection={matchedSection}
      />
    </main>
  );
}
