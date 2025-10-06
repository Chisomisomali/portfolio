import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";

export async function GET() {
  const videos = await prisma.video.findMany({
    where: { isPublic: true },
    orderBy: { createdAt: "desc" },
  });
  return NextResponse.json({ videos });
}

export async function POST(request: Request) {
  const session = await getServerSession(authOptions);
  if (!session) return new NextResponse("Unauthorized", { status: 401 });
  const body = await request.json();
  const { title, description, sourceUrl, type, isLive, isPublic, thumbnailUrl } = body;
  const video = await prisma.video.create({
    data: {
      title,
      description,
      sourceUrl,
      type,
      isLive: Boolean(isLive),
      isPublic: isPublic ?? true,
      thumbnailUrl,
    },
  });
  return NextResponse.json({ video });
}
