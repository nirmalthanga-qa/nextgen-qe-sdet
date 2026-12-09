import { NextResponse } from "next/server";
import { Role } from "@/generated/prisma/client";
import { requireAuth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function GET(request: Request) {
  const auth = await requireAuth(request, Role.ADMIN);
  if ("error" in auth) {
    return auth.error;
  }

  const [users, tracks, lessons, revisionItems, quizzes, interviewQuestions] =
    await Promise.all([
      prisma.user.count(),
      prisma.track.count(),
      prisma.lesson.count(),
      prisma.revisionItem.count(),
      prisma.quiz.count(),
      prisma.interviewQuestion.count(),
    ]);

  return NextResponse.json(
    {
      admin: {
        id: auth.user.id,
        email: auth.user.email,
        name: auth.user.name,
      },
      metrics: {
        users,
        tracks,
        lessons,
        revisionItems,
        quizzes,
        interviewQuestions,
      },
    },
    { status: 200 }
  );
}
