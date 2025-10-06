import { NextResponse } from "next/server";
import { exec } from "node:child_process";
import { promisify } from "node:util";
import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";

const execAsync = promisify(exec);

export async function POST(request: Request) {
  const session = await getServerSession(authOptions);
  if (!session) return new NextResponse("Unauthorized", { status: 401 });
  const { sourceUrl, outputFile } = await request.json();
  if (!sourceUrl || !outputFile) {
    return new NextResponse("sourceUrl and outputFile required", { status: 400 });
  }

  try {
    // Fire-and-forget short recording sample. In production, manage processes and cleanup.
    const cmd = `ffmpeg -y -i "${sourceUrl}" -t 30 -c copy "public/recordings/${outputFile}"`;
    await execAsync(cmd);
    return NextResponse.json({ ok: true, file: `/recordings/${outputFile}` });
  } catch (err: any) {
    return new NextResponse(`Recording failed: ${err.message}` , { status: 500 });
  }
}
