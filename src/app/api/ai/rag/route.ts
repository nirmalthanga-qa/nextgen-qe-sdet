import { NextResponse } from "next/server";
import { z } from "zod";
import { computeLocalEmbedding, toPgVectorLiteral } from "@/lib/embeddings";
import { generateTextWithLlm } from "@/lib/llm";
import { prisma } from "@/lib/prisma";

const ragRequestSchema = z.object({
  query: z.string().trim().min(3, "Enter a question of at least 3 characters").max(400),
  topK: z.number().int().min(1).max(10).default(5),
  sourceType: z.enum(["ALL", "LESSON", "REVISION", "INTERVIEW"]).default("ALL"),
  provider: z.enum(["local", "auto", "gemini", "openai"]).default("local"),
});

interface RawVectorRow {
  id: string;
  source_type: string;
  title: string;
  href: string;
  content: string;
  similarity: number;
}

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: "Invalid JSON request body" },
      { status: 400 }
    );
  }

  const parsed = ragRequestSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        error: "Validation failed",
        details: parsed.error.flatten().fieldErrors,
      },
      { status: 400 }
    );
  }

  const { query, topK, sourceType, provider } = parsed.data;
  const queryVector = toPgVectorLiteral(computeLocalEmbedding(query));

  const rows =
    sourceType === "ALL"
      ? await prisma.$queryRaw<RawVectorRow[]>`
          SELECT
            id,
            source_type,
            title,
            href,
            content,
            ROUND((1 - (embedding <=> ${queryVector}::vector))::numeric, 4)::float8 AS similarity
          FROM knowledge_chunks
          ORDER BY embedding <=> ${queryVector}::vector ASC
          LIMIT ${topK}
        `
      : await prisma.$queryRaw<RawVectorRow[]>`
          SELECT
            id,
            source_type,
            title,
            href,
            content,
            ROUND((1 - (embedding <=> ${queryVector}::vector))::numeric, 4)::float8 AS similarity
          FROM knowledge_chunks
          WHERE source_type = ${sourceType}
          ORDER BY embedding <=> ${queryVector}::vector ASC
          LIMIT ${topK}
        `;

  const matches = rows.map((row) => ({
    id: row.id,
    sourceType: row.source_type,
    title: row.title,
    href: row.href,
    content: row.content,
    similarity: Number(row.similarity),
    similarityPct: Math.max(0, Math.min(100, Math.round(row.similarity * 100))),
  }));

  const topLead = matches[0];
  const fallbackAnswer = topLead
    ? `Grounded in ${matches.length} PostgreSQL pgvector matches (top similarity ${topLead.similarityPct}%): ${topLead.title} — ${topLead.content.slice(0, 320)}${topLead.content.length > 320 ? "..." : ""}`
    : "No indexed chunks found yet. Run `npm run db:seed` to index knowledge chunks into pgvector.";

  const contextBlock = matches
    .map((m, i) => `[${i + 1}] (${m.sourceType}, ${m.similarityPct}%) ${m.title}: ${m.content}`)
    .join("\n\n");

  const llmAttempt = await generateTextWithLlm({
    requestedProvider: provider,
    systemPrompt:
      "You are a Senior Quality Engineering & SDET mentor. Answer concisely (3-5 sentences) strictly grounded in the provided PostgreSQL pgvector knowledge base citations. Do not invent tools or URLs not present in the context.",
    userPrompt: `Question: ${query}\n\nRetrieved Context:\n${contextBlock}`,
  });

  const groundedAnswer = llmAttempt.data ?? fallbackAnswer;

  return NextResponse.json(
    {
      query,
      engine: "postgresql-pgvector-cosine",
      providerUsed: llmAttempt.providerUsed,
      providerNote: llmAttempt.note,
      groundedAnswer,
      matches,
    },
    { status: 200 }
  );
}
