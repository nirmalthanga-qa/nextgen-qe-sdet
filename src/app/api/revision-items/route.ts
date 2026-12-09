import { NextResponse } from "next/server";
import type { Prisma } from "@/generated/prisma/client";
import { prisma } from "@/lib/prisma";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const query = searchParams.get("q")?.trim() ?? "";
  const section = searchParams.get("section")?.trim() ?? "";

  const where: Prisma.RevisionItemWhereInput = {
    AND: [
      section
        ? { section: { contains: section, mode: "insensitive" } }
        : {},
      query
        ? {
            OR: [
              { concept: { contains: query, mode: "insensitive" } },
              { definition: { contains: query, mode: "insensitive" } },
              { example: { contains: query, mode: "insensitive" } },
              { section: { contains: query, mode: "insensitive" } },
            ],
          }
        : {},
    ],
  };

  const [items, allSectionRows] = await Promise.all([
    prisma.revisionItem.findMany({
      where,
      orderBy: { orderIndex: "asc" },
    }),
    prisma.revisionItem.findMany({
      select: { section: true, orderIndex: true },
      orderBy: { orderIndex: "asc" },
    }),
  ]);

  const sections = Array.from(new Set(allSectionRows.map((row) => row.section)));

  return NextResponse.json(
    {
      items,
      count: items.length,
      sections,
    },
    { status: 200 }
  );
}
