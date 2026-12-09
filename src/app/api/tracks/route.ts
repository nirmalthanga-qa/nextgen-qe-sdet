import { NextResponse } from "next/server";
import { Role } from "@/generated/prisma/client";
import { getAuthUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const wantDrafts = searchParams.get("includeUnpublished") === "true";

  let includeUnpublished = false;
  if (wantDrafts) {
    const user = await getAuthUser(request);
    includeUnpublished = user?.role === Role.ADMIN;
  }

  const tracks = await prisma.track.findMany({
    where: includeUnpublished ? undefined : { isPublished: true },
    orderBy: { orderIndex: "asc" },
    include: {
      lessons: {
        where: includeUnpublished ? undefined : { isPublished: true },
        orderBy: { orderIndex: "asc" },
        select: {
          id: true,
          slug: true,
          title: true,
          orderIndex: true,
          isPublished: true,
        },
      },
    },
  });

  return NextResponse.json({ tracks, count: tracks.length }, { status: 200 });
}
