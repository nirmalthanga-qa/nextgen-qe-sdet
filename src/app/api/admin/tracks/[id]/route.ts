import { NextResponse } from "next/server";
import { z } from "zod";
import { Prisma, Role } from "@/generated/prisma/client";
import { requireAuth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

const updateTrackSchema = z
  .object({
    slug: z
      .string()
      .trim()
      .toLowerCase()
      .regex(
        /^[a-z0-9]+(?:-[a-z0-9]+)*$/,
        "Slug must be lowercase kebab-case"
      )
      .optional(),
    title: z.string().trim().min(3).max(120).optional(),
    description: z.string().trim().min(10).max(600).optional(),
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

  const parsed = updateTrackSchema.safeParse(body);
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
    const track = await prisma.track.update({
      where: { id },
      data: parsed.data,
    });
    return NextResponse.json({ track }, { status: 200 });
  } catch (err) {
    if (err instanceof Prisma.PrismaClientKnownRequestError) {
      if (err.code === "P2025") {
        return NextResponse.json({ error: "Track not found" }, { status: 404 });
      }
      if (err.code === "P2002") {
        return NextResponse.json(
          { error: "A track with this slug already exists" },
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
    await prisma.track.delete({ where: { id } });
    return NextResponse.json(
      { message: "Track deleted successfully", id },
      { status: 200 }
    );
  } catch (err) {
    if (
      err instanceof Prisma.PrismaClientKnownRequestError &&
      err.code === "P2025"
    ) {
      return NextResponse.json({ error: "Track not found" }, { status: 404 });
    }
    throw err;
  }
}
