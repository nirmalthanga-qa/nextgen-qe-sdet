import { NextResponse } from "next/server";
import { z } from "zod";
import { Difficulty, Prisma, Role } from "@/generated/prisma/client";
import { requireAuth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

const updateInterviewQuestionSchema = z
  .object({
    category: z.string().trim().min(2).max(120).optional(),
    difficulty: z.nativeEnum(Difficulty).optional(),
    question: z.string().trim().min(10).max(500).optional(),
    answerMd: z.string().trim().min(10).optional(),
    followUpTip: z.string().trim().optional().nullable(),
    codeExample: z.string().trim().optional().nullable(),
    orderIndex: z.number().int().min(0).max(9999).optional(),
  })
  .refine((data) => Object.keys(data).length > 0, {
    message: "At least one field must be provided",
  });

export async function PATCH(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const auth = await requireAuth(request, Role.ADMIN);
  if ("error" in auth) return auth.error;

  const { id } = await context.params;

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: "Invalid JSON request body" },
      { status: 400 }
    );
  }

  const parsed = updateInterviewQuestionSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        error: "Validation failed",
        details: parsed.error.flatten().fieldErrors,
      },
      { status: 400 }
    );
  }

  try {
    const question = await prisma.interviewQuestion.update({
      where: { id },
      data: {
        ...parsed.data,
        ...(parsed.data.followUpTip !== undefined
          ? { followUpTip: parsed.data.followUpTip || null }
          : {}),
        ...(parsed.data.codeExample !== undefined
          ? { codeExample: parsed.data.codeExample || null }
          : {}),
      },
    });
    return NextResponse.json({ question }, { status: 200 });
  } catch (err) {
    if (
      err instanceof Prisma.PrismaClientKnownRequestError &&
      err.code === "P2025"
    ) {
      return NextResponse.json(
        { error: "Interview question not found" },
        { status: 404 }
      );
    }
    throw err;
  }
}

export async function DELETE(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const auth = await requireAuth(request, Role.ADMIN);
  if ("error" in auth) return auth.error;

  const { id } = await context.params;

  try {
    await prisma.interviewQuestion.delete({ where: { id } });
    return NextResponse.json(
      { message: "Interview question deleted successfully", id },
      { status: 200 }
    );
  } catch (err) {
    if (
      err instanceof Prisma.PrismaClientKnownRequestError &&
      err.code === "P2025"
    ) {
      return NextResponse.json(
        { error: "Interview question not found" },
        { status: 404 }
      );
    }
    throw err;
  }
}
