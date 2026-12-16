import { MessageSquareText } from "lucide-react";
import { InterviewQuestionsClient } from "@/components/InterviewQuestionsClient";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export default async function InterviewQuestionsPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; category?: string }>;
}) {
  const { q = "", category = "" } = await searchParams;

  const questions = await prisma.interviewQuestion.findMany({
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

  const categories = Array.from(new Set(questions.map((item) => item.category)));
  const matchedCategory =
    categories.find(
      (c) => c.toLowerCase() === category.trim().toLowerCase()
    ) ?? "";

  return (
    <main className="mx-auto w-full max-w-[1520px] px-4 py-8 sm:px-6 sm:py-12 lg:px-8 xl:px-10">
      <header className="mb-8">
        <div className="inline-flex items-center gap-2 rounded-full border border-indigo-200 bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-800 dark:border-indigo-800/80 dark:bg-indigo-950/70 dark:text-indigo-300">
          <MessageSquareText className="h-3.5 w-3.5" aria-hidden="true" />
          {categories.length} Domains · {questions.length} Curated Interview Questions
        </div>

        <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
          Senior QA, SDET &amp; AI-QE Interview Bank
        </h1>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
          Practice real technical, scenario-based, and architecture questions
          across QA Foundations, Scrum/SAFe, JS/TS, Playwright, Cypress,
          Mobilewright, APIs/GraphQL, WCAG/k6, PostgreSQL, Docker/CI, AWS, and
          AI-Driven QE—complete with structured model answers and interviewer
          follow-up tips.
        </p>
      </header>

      <InterviewQuestionsClient
        questions={questions}
        categories={categories}
        initialQuery={q}
        initialCategory={matchedCategory}
      />
    </main>
  );
}
