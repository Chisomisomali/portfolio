import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function POST(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const liveStreamId = params.id
    const forwarded = request.headers.get('x-forwarded-for')
    const ip = forwarded ? forwarded.split(',')[0] : request.ip || 'unknown'
    const userAgent = request.headers.get('user-agent') || 'unknown'

    // Record the view
    await prisma.liveStreamView.create({
      data: {
        liveStreamId,
        ipAddress: ip,
        userAgent,
      },
    })

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Error recording live stream view:', error)
    return NextResponse.json({ error: 'Failed to record view' }, { status: 500 })
  }
}