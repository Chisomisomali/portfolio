import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { verifyAdminToken } from "@/lib/auth";

export async function POST(req: NextRequest, { params }: { params: { id: string } }) {
  const token = req.cookies.get("admin_token")?.value;
  if (!verifyAdminToken(token)) {
    return new NextResponse("Unauthorized", { status: 401 });
  }

  const live = await prisma.video.findUnique({ where: { id: params.id } });
  if (!live || !live.isLive) return new NextResponse("Not Found", { status: 404 });

  const vod = await prisma.video.create({
    data: {
      title: live.title,
      description: live.description,
      sourceUrl: live.sourceUrl,
      kind: "VOD",
      status: "PUBLISHED",
      isLive: false,
      isYouTube: live.isYouTube,
      thumbnailUrl: live.thumbnailUrl,
      vodOfLiveId: live.id,
    },
  });

  await prisma.video.update({ where: { id: live.id }, data: { isLive: false, endedAt: new Date() } });

  return NextResponse.json({ ok: true, vodId: vod.id });
}
