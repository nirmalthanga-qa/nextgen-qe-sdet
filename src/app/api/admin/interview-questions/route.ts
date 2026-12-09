import { NextResponse } from "next/server";
import { z } from "zod";
import { Difficulty, Role } from "@/generated/prisma/client";
import { requireAuth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

const createInterviewQuestionSchema = z.object({
  category: z.string().trim().min(2, "Category is required").max(120),
  difficulty: z.nativeEnum(Difficulty).default(Difficulty.SENIOR),
  question: z.string().trim().min(10, "Question must be at least 10 characters").max(500),
  answerMd: z.string().trim().min(10, "Answer is required"),
  followUpTip: z.string().trim().optional().nullable(),
  codeExample: z.string().trim().optional().nullable(),
  orderIndex: z.number().int().min(0).max(9999).optional(),
});

export async function POST(request: Request) {
  const auth = await requireAuth(request, Role.ADMIN);
  if ("error" in auth) return auth.error;

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: "Invalid JSON request body" },
      { status: 400 }
    );
  }

  const parsed = createInterviewQuestionSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        error: "Validation failed",
        details: parsed.error.flatten().fieldErrors,
      },
      { status: 400 }
    );
  }

  let orderIndex = parsed.data.orderIndex;
  if (orderIndex === undefined) {
    const maxRow = await prisma.interviewQuestion.aggregate({
      _max: { orderIndex: true },
    });
    orderIndex = (maxRow._max.orderIndex ?? 0) + 1;
  }

  const question = await prisma.interviewQuestion.create({
    data: {
      ...parsed.data,
      followUpTip: parsed.data.followUpTip || null,
      codeExample: parsed.data.codeExample || null,
      orderIndex,
    },
  });

  return NextResponse.json({ question }, { status: 201 });
}
