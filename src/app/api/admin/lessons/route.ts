import { NextResponse } from "next/server";
import { z } from "zod";
import { Prisma, Role } from "@/generated/prisma/client";
import { requireAuth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

const createLessonSchema = z.object({
  trackId: z.string().uuid("Valid trackId UUID is required"),
  slug: z
    .string()
    .trim()
    .toLowerCase()
    .regex(
      /^[a-z0-9]+(?:-[a-z0-9]+)*$/,
      "Slug must be lowercase kebab-case (e.g., api-chaining)"
    ),
  title: z.string().trim().min(3, "Title must be at least 3 characters").max(150),
  contentMd: z.string().trim().min(10, "Lesson content is required"),
  codeSnippet: z.string().trim().optional().nullable(),
  orderIndex: z.number().int().min(0).max(999).default(1),
  isPublished: z.boolean().default(false),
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

  const parsed = createLessonSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        error: "Validation failed",
        details: parsed.error.flatten().fieldErrors,
      },
      { status: 400 }
    );
  }

  const track = await prisma.track.findUnique({
    where: { id: parsed.data.trackId },
    select: { id: true },
  });
  if (!track) {
    return NextResponse.json({ error: "Track not found" }, { status: 404 });
  }

  try {
    const lesson = await prisma.lesson.create({
      data: {
        ...parsed.data,
        codeSnippet: parsed.data.codeSnippet || null,
      },
    });
    return NextResponse.json({ lesson }, { status: 201 });
  } catch (err) {
    if (
      err instanceof Prisma.PrismaClientKnownRequestError &&
      err.code === "P2002"
    ) {
      return NextResponse.json(
        { error: "A lesson with this slug already exists in this track" },
        { status: 409 }
      );
    }
    throw err;
  }
}
