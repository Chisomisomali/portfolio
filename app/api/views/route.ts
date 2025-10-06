import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import crypto from "crypto";

export async function POST(req: NextRequest) {
  const { videoId } = await req.json();
  const ip = req.headers.get("x-forwarded-for") || req.ip || "";
  const ua = req.headers.get("user-agent") || "";
  const ipHash = ip ? crypto.createHash("sha256").update(ip).digest("hex") : null;
  await prisma.view.create({ data: { videoId, ipHash: ipHash ?? undefined, userAgent: ua } });
  return NextResponse.json({ ok: true });
}
