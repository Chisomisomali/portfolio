import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function POST(_: Request, { params }: { params: { id: string } }) {
  const updated = await prisma.video.update({
    where: { id: params.id },
    data: { viewCount: { increment: 1 } },
  });
  return NextResponse.json({ viewCount: updated.viewCount });
}
