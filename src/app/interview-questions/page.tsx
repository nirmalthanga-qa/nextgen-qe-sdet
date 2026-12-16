import { MessageSquareText } from "lucide-react";
import { InterviewQuestionsClient } from "@/components/InterviewQuestionsClient";
import { MncQuestionsSection } from "@/components/MncQuestionsSection";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

const MNC_CATEGORY = "MNC's Questions";

export default async function InterviewQuestionsPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; category?: string }>;
}) {
  const { q = "", category = "" } = await searchParams;

  const allQuestions = await prisma.interviewQuestion.findMany({
    orderBy: { orderIndex: "asc" },
    select: {
      id: true,
      category: true,
      difficulty: true,
      question: true,
      answerMd: true,
      followUpTip: true,
      codeExample: true,
      orderIndex: true,
    },
  });

  const mainQuestions = allQuestions.filter(
    (item) => item.category !== MNC_CATEGORY
  );
  const mncQuestions = allQuestions.filter(
    (item) => item.category === MNC_CATEGORY
  );

  const mainCategories = Array.from(
    new Set(mainQuestions.map((item) => item.category))
  );
  const matchedCategory =
    mainCategories.find(
      (c) => c.toLowerCase() === category.trim().toLowerCase()
    ) ?? "";

  return (
    <main className="mx-auto w-full max-w-[1520px] space-y-12 px-4 py-8 sm:px-6 sm:py-12 lg:px-8 xl:px-10">
      <div>
        <header className="mb-8">
          <div className="inline-flex items-center gap-2 rounded-full border border-indigo-200 bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-800 dark:border-indigo-800/80 dark:bg-indigo-950/70 dark:text-indigo-300">
            <MessageSquareText className="h-3.5 w-3.5" aria-hidden="true" />
            {mainCategories.length + (mncQuestions.length > 0 ? 1 : 0)} Domains ·{" "}
            {allQuestions.length} Curated Interview Questions
          </div>

          <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
            Senior QA, SDET &amp; AI-QE Interview Bank
          </h1>
          <p className="mt-2 max-w-3xl text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
            Practice real technical, scenario-based, and architecture questions
            across QA Foundations, Scrum/SAFe, JS/TS, Playwright, Mobilewright,
            APIs/GraphQL, WCAG/k6, PostgreSQL, Docker/CI, and AI-Driven QE —
            plus a dedicated{" "}
            <a
              href="#mncs-questions"
              className="font-semibold text-indigo-700 underline-offset-4 hover:underline dark:text-indigo-300"
            >
              MNC&apos;s Questions
            </a>{" "}
            section below.
          </p>
        </header>

        <InterviewQuestionsClient
          questions={mainQuestions}
          categories={mainCategories}
          initialQuery={q}
          initialCategory={matchedCategory}
        />
      </div>

      {mncQuestions.length > 0 && (
        <MncQuestionsSection questions={mncQuestions} />
      )}
    </main>
  );
}
