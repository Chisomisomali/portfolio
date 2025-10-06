import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { verifyAdminToken } from "@/lib/auth";

export async function GET() {
  const videos = await prisma.video.findMany({
    where: { status: "PUBLISHED" },
    orderBy: { createdAt: "desc" },
    take: 100,
  });
  return NextResponse.json(videos);
}

export async function POST(req: NextRequest) {
  const token = req.cookies.get("admin_token")?.value;
  if (!verifyAdminToken(token)) {
    return new NextResponse("Unauthorized", { status: 401 });
  }
  const body = await req.json();
  const { title, description, sourceUrl, kind, isYouTube, thumbnailUrl } = body;
  const isLive = kind === "LIVE";
  const created = await prisma.video.create({
    data: {
      title,
      description,
      sourceUrl,
      kind,
      status: "PUBLISHED",
      isLive,
      isYouTube: Boolean(isYouTube),
      thumbnailUrl,
      startedAt: isLive ? new Date() : null,
    },
  });
  return NextResponse.json(created, { status: 201 });
}
