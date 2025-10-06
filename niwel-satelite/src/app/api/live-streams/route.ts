import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { prisma } from '@/lib/prisma'

export async function GET() {
  try {
    const liveStreams = await prisma.liveStream.findMany({
      include: {
        admin: {
          select: {
            name: true
          }
        },
        _count: {
          select: {
            views: true
          }
        }
      },
      orderBy: {
        createdAt: 'desc'
      }
    })

    return NextResponse.json(liveStreams)
  } catch (error) {
    console.error('Error fetching live streams:', error)
    return NextResponse.json({ error: 'Failed to fetch live streams' }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions)
    
    if (!session?.user?.id) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const body = await request.json()
    const { title, description, streamUrl, thumbnailUrl } = body

    if (!title || !streamUrl) {
      return NextResponse.json({ error: 'Title and stream URL are required' }, { status: 400 })
    }

    const liveStream = await prisma.liveStream.create({
      data: {
        title,
        description,
        streamUrl,
        thumbnailUrl,
        adminId: session.user.id,
        isActive: true
      }
    })

    return NextResponse.json(liveStream, { status: 201 })
  } catch (error) {
    console.error('Error creating live stream:', error)
    return NextResponse.json({ error: 'Failed to create live stream' }, { status: 500 })
  }
}