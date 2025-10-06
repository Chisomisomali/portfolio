import { NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { prisma } from '@/lib/prisma'

export async function GET() {
  try {
    const session = await getServerSession(authOptions)
    
    if (!session?.user?.id) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    // Get most viewed videos
    const mostViewedVideos = await prisma.video.findMany({
      include: {
        _count: {
          select: {
            views: true
          }
        }
      },
      orderBy: {
        viewCount: 'desc'
      },
      take: 10
    })

    // Get most viewed live streams
    const mostViewedLiveStreams = await prisma.liveStream.findMany({
      include: {
        _count: {
          select: {
            views: true
          }
        }
      },
      orderBy: {
        createdAt: 'desc'
      },
      take: 10
    })

    // Get total stats
    const totalVideos = await prisma.video.count()
    const totalLiveStreams = await prisma.liveStream.count()
    const totalVideoViews = await prisma.videoView.count()
    const totalLiveStreamViews = await prisma.liveStreamView.count()
    const activeStreams = await prisma.liveStream.count({
      where: {
        isActive: true
      }
    })

    const analytics = {
      mostViewedVideos,
      mostViewedLiveStreams,
      stats: {
        totalVideos,
        totalLiveStreams,
        totalViews: totalVideoViews + totalLiveStreamViews,
        activeStreams
      }
    }

    return NextResponse.json(analytics)
  } catch (error) {
    console.error('Error fetching analytics:', error)
    return NextResponse.json({ error: 'Failed to fetch analytics' }, { status: 500 })
  }
}