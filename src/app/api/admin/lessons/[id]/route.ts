import { NextResponse } from "next/server";
import { z } from "zod";
import { Prisma, Role } from "@/generated/prisma/client";
import { requireAuth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

const updateLessonSchema = z
  .object({
    trackId: z.string().uuid().optional(),
    slug: z
      .string()
      .trim()
      .toLowerCase()
      .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/)
      .optional(),
    title: z.string().trim().min(3).max(150).optional(),
    contentMd: z.string().trim().min(10).optional(),
    codeSnippet: z.string().trim().optional().nullable(),
    orderIndex: z.number().int().min(0).max(999).optional(),
    isPublished: z.boolean().optional(),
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

  const parsed = updateLessonSchema.safeParse(body);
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
    const lesson = await prisma.lesson.update({
      where: { id },
      data: {
        ...parsed.data,
        ...(parsed.data.codeSnippet !== undefined
          ? { codeSnippet: parsed.data.codeSnippet || null }
          : {}),
      },
    });
    return NextResponse.json({ lesson }, { status: 200 });
  } catch (err) {
    if (err instanceof Prisma.PrismaClientKnownRequestError) {
      if (err.code === "P2025") {
        return NextResponse.json(
          { error: "Lesson not found" },
          { status: 404 }
        );
      }
      if (err.code === "P2002") {
        return NextResponse.json(
          { error: "A lesson with this slug already exists in this track" },
          { status: 409 }
        );
      }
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
    await prisma.lesson.delete({ where: { id } });
    return NextResponse.json(
      { message: "Lesson deleted successfully", id },
      { status: 200 }
    );
  } catch (err) {
    if (
      err instanceof Prisma.PrismaClientKnownRequestError &&
      err.code === "P2025"
    ) {
      return NextResponse.json({ error: "Lesson not found" }, { status: 404 });
    }
    throw err;
  }
}
