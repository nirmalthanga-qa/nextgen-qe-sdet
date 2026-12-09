import { NextResponse } from "next/server";
import { z } from "zod";
import { Role } from "@/generated/prisma/client";
import { requireAuth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

const createRevisionSchema = z.object({
  section: z.string().trim().min(2, "Section is required").max(150),
  concept: z.string().trim().min(2, "Concept name is required").max(150),
  definition: z.string().trim().min(5, "Definition is required").max(1000),
  example: z.string().trim().min(5, "Example is required").max(1000),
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

  const parsed = createRevisionSchema.safeParse(body);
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
    const maxItem = await prisma.revisionItem.aggregate({
      _max: { orderIndex: true },
    });
    orderIndex = (maxItem._max.orderIndex ?? 0) + 1;
  }

  const item = await prisma.revisionItem.create({
    data: {
      ...parsed.data,
      orderIndex,
    },
  });

  return NextResponse.json({ item }, { status: 201 });
}
