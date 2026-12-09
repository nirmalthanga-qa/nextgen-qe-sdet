import { NextResponse } from "next/server";
import { Difficulty, type Prisma } from "@/generated/prisma/client";
import { prisma } from "@/lib/prisma";

const VALID_DIFFICULTIES = new Set<string>(Object.values(Difficulty));

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const query = searchParams.get("q")?.trim() ?? "";
  const category = searchParams.get("category")?.trim() ?? "";
  const rawDifficulty = searchParams.get("difficulty")?.trim().toUpperCase() ?? "";
  const difficulty = VALID_DIFFICULTIES.has(rawDifficulty)
    ? (rawDifficulty as Difficulty)
    : undefined;

  const where: Prisma.InterviewQuestionWhereInput = {
    AND: [
      category
        ? { category: { contains: category, mode: "insensitive" } }
        : {},
      difficulty ? { difficulty } : {},
      query
        ? {
            OR: [
              { question: { contains: query, mode: "insensitive" } },
              { answerMd: { contains: query, mode: "insensitive" } },
              { category: { contains: query, mode: "insensitive" } },
              { followUpTip: { contains: query, mode: "insensitive" } },
            ],
          }
        : {},
    ],
  };

  const [questions, allCatRows] = await Promise.all([
    prisma.interviewQuestion.findMany({
      where,
      orderBy: { orderIndex: "asc" },
    }),
    prisma.interviewQuestion.findMany({
      select: { category: true, orderIndex: true },
      orderBy: { orderIndex: "asc" },
    }),
  ]);

  const categories = Array.from(new Set(allCatRows.map((r) => r.category)));

  return NextResponse.json(
    {
      questions,
      count: questions.length,
      categories,
    },
    { status: 200 }
  );
}
