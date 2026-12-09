import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const query = searchParams.get("q")?.trim() ?? "";
  const rawLimit = Number(searchParams.get("limit") ?? "8");
  const limit = Number.isFinite(rawLimit)
    ? Math.min(Math.max(Math.trunc(rawLimit), 1), 25)
    : 8;

  if (!query) {
    return NextResponse.json(
      {
        query: "",
        tracks: [],
        lessons: [],
        revisionItems: [],
        interviewQuestions: [],
        total: 0,
      },
      { status: 200 }
    );
  }

  const [tracks, lessons, revisionMatches, interviewQuestions] =
    await Promise.all([
    prisma.track.findMany({
      where: {
        isPublished: true,
        OR: [
          { title: { contains: query, mode: "insensitive" } },
          { description: { contains: query, mode: "insensitive" } },
          { slug: { contains: query, mode: "insensitive" } },
        ],
      },
      orderBy: { orderIndex: "asc" },
      take: limit,
      select: {
        id: true,
        slug: true,
        title: true,
        description: true,
        orderIndex: true,
        _count: {
          select: { lessons: { where: { isPublished: true } } },
        },
      },
    }),
    prisma.lesson.findMany({
      where: {
        isPublished: true,
        track: { isPublished: true },
        OR: [
          { title: { contains: query, mode: "insensitive" } },
          { contentMd: { contains: query, mode: "insensitive" } },
          { track: { title: { contains: query, mode: "insensitive" } } },
        ],
      },
      orderBy: [{ track: { orderIndex: "asc" } }, { orderIndex: "asc" }],
      take: limit,
      select: {
        id: true,
        slug: true,
        title: true,
        orderIndex: true,
        track: {
          select: {
            slug: true,
            title: true,
            orderIndex: true,
          },
        },
      },
    }),
    prisma.revisionItem.findMany({
      where: {
        OR: [
          { concept: { contains: query, mode: "insensitive" } },
          { definition: { contains: query, mode: "insensitive" } },
          { example: { contains: query, mode: "insensitive" } },
          { section: { contains: query, mode: "insensitive" } },
        ],
      },
      orderBy: { orderIndex: "asc" },
      take: 40,
      select: {
        id: true,
        section: true,
        concept: true,
        definition: true,
        example: true,
        orderIndex: true,
      },
    }),
    prisma.interviewQuestion.findMany({
      where: {
        OR: [
          { question: { contains: query, mode: "insensitive" } },
          { answerMd: { contains: query, mode: "insensitive" } },
          { category: { contains: query, mode: "insensitive" } },
        ],
      },
      orderBy: { orderIndex: "asc" },
      take: limit,
      select: {
        id: true,
        category: true,
        difficulty: true,
        question: true,
      },
    }),
  ]);

  // Rank concept-title matches above body/example-only matches for intuitive results
  const lowerQ = query.toLowerCase();
  const rankedRevision = [...revisionMatches]
    .sort((a, b) => {
      const aTitle = a.concept.toLowerCase().includes(lowerQ) ? 0 : 1;
      const bTitle = b.concept.toLowerCase().includes(lowerQ) ? 0 : 1;
      if (aTitle !== bTitle) return aTitle - bTitle;
      const aSec = a.section.toLowerCase().includes(lowerQ) ? 0 : 1;
      const bSec = b.section.toLowerCase().includes(lowerQ) ? 0 : 1;
      if (aSec !== bSec) return aSec - bSec;
      return a.orderIndex - b.orderIndex;
    })
    .slice(0, limit);

  return NextResponse.json(
    {
      query,
      tracks: tracks.map((t) => ({
        id: t.id,
        slug: t.slug,
        title: t.title,
        description: t.description,
        orderIndex: t.orderIndex,
        lessonCount: t._count.lessons,
      })),
      lessons,
      revisionItems: rankedRevision,
      interviewQuestions,
      total:
        tracks.length +
        lessons.length +
        revisionMatches.length +
        interviewQuestions.length,
    },
    { status: 200 }
  );
}
