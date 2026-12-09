import { NextResponse } from "next/server";
import { z } from "zod";
import { requireAuth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

const progressSchema = z.object({
  lessonId: z.string().uuid("Valid lessonId UUID is required"),
  completed: z.boolean().optional(),
  quizScore: z.number().int().min(0).max(100).optional(),
});

export async function GET(request: Request) {
  const auth = await requireAuth(request);
  if ("error" in auth) {
    return auth.error;
  }

  const progress = await prisma.userProgress.findMany({
    where: { userId: auth.user.id },
    orderBy: { updatedAt: "desc" },
    include: {
      lesson: {
        select: {
          id: true,
          slug: true,
          title: true,
          track: { select: { slug: true, title: true } },
        },
      },
    },
  });

  return NextResponse.json(
    { progress, count: progress.length },
    { status: 200 }
  );
}

export async function POST(request: Request) {
  const auth = await requireAuth(request);
  if ("error" in auth) {
    return auth.error;
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: "Invalid JSON request body" },
      { status: 400 }
    );
  }

  const parsed = progressSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        error: "Validation failed",
        details: parsed.error.flatten().fieldErrors,
      },
      { status: 400 }
    );
  }

  const { lessonId, completed, quizScore } = parsed.data;

  const lesson = await prisma.lesson.findUnique({
    where: { id: lessonId },
    select: { id: true },
  });

  if (!lesson) {
    return NextResponse.json({ error: "Lesson not found" }, { status: 404 });
  }

  const completedAt =
    completed === undefined ? undefined : completed ? new Date() : null;

  const record = await prisma.userProgress.upsert({
    where: {
      userId_lessonId: {
        userId: auth.user.id,
        lessonId,
      },
    },
    update: {
      ...(completedAt !== undefined ? { completedAt } : {}),
      ...(quizScore !== undefined ? { quizScore } : {}),
    },
    create: {
      userId: auth.user.id,
      lessonId,
      completedAt: completedAt ?? null,
      quizScore: quizScore ?? null,
    },
  });

  return NextResponse.json({ progress: record }, { status: 200 });
}
