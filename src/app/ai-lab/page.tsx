import { Sparkles } from "lucide-react";
import { AiLabClient } from "@/components/AiLabClient";
import { getLlmConfigStatus } from "@/lib/llm";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export default async function AiLabPage() {
  const countRows = await prisma.$queryRaw<{ count: number }[]>`
    SELECT COUNT(*)::int AS count FROM knowledge_chunks
  `;
  const indexedChunks = countRows[0]?.count ?? 0;
  const llmStatus = getLlmConfigStatus();

  return (
    <main className="mx-auto w-full max-w-[1520px] px-4 py-8 sm:px-6 sm:py-12 lg:px-8 xl:px-10">
      <header className="mb-8">
        <div className="inline-flex items-center gap-2 rounded-full border border-indigo-200 bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-800 dark:border-indigo-800/80 dark:bg-indigo-950/70 dark:text-indigo-300">
          <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
          Phase 3 Capstone Sandbox · PostgreSQL pgvector + Zod + n8n
        </div>

        <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
          AI-Driven QE Interactive Lab
        </h1>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
          Hands-on sandbox demonstrating real PostgreSQL{" "}
          <code>pgvector</code> semantic RAG retrieval over your platform,
          grounded Playwright spec generation with strict Zod contracts, and
          automated n8n CI failure triage with Human-in-the-Loop guardrails.
        </p>
      </header>

      <AiLabClient indexedChunks={indexedChunks} llmStatus={llmStatus} />
    </main>
  );
}
