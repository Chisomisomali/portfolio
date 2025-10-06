import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { prisma } from '@/lib/prisma'

export async function POST(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const session = await getServerSession(authOptions)
    
    if (!session?.user?.id) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const liveStreamId = params.id

    // End the live stream
    const liveStream = await prisma.liveStream.update({
      where: { id: liveStreamId },
      data: {
        isActive: false,
        endedAt: new Date(),
      },
    })

    // Create a VOD from the ended live stream
    const vod = await prisma.video.create({
      data: {
        title: `${liveStream.title} (Recorded)`,
        description: `Recorded live stream: ${liveStream.description || ''}`,
        videoUrl: liveStream.streamUrl, // In a real implementation, this would be the recorded video URL
        thumbnailUrl: liveStream.thumbnailUrl,
        adminId: session.user.id,
        isVOD: true,
        isLive: false,
      },
    })

    return NextResponse.json({ 
      success: true, 
      vod: vod,
      message: 'Live stream ended and saved as VOD'
    })
  } catch (error) {
    console.error('Error ending live stream:', error)
    return NextResponse.json({ error: 'Failed to end live stream' }, { status: 500 })
  }
}