'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'
import { Play, Radio, Video, TrendingUp, Users } from 'lucide-react'
import VideoPlayer from '@/components/video-player'

interface Video {
  id: string
  title: string
  description?: string
  videoUrl: string
  thumbnailUrl?: string
  youtubeUrl?: string
  viewCount: number
  isLive: boolean
  createdAt: string
}

interface LiveStream {
  id: string
  title: string
  description?: string
  streamUrl: string
  thumbnailUrl?: string
  isActive: boolean
  createdAt: string
}

export default function HomePage() {
  const [videos, setVideos] = useState<Video[]>([])
  const [liveStreams, setLiveStreams] = useState<LiveStream[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchContent()
  }, [])

  const fetchContent = async () => {
    try {
      const [videosRes, liveStreamsRes] = await Promise.all([
        fetch('/api/videos'),
        fetch('/api/live-streams')
      ])

      const videosData = await videosRes.json()
      const liveStreamsData = await liveStreamsRes.json()

      setVideos(videosData)
      setLiveStreams(liveStreamsData.filter((stream: LiveStream) => stream.isActive))
    } catch (error) {
      console.error('Error fetching content:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleVideoView = async (videoId: string) => {
    try {
      await fetch(`/api/videos/${videoId}/view`, {
        method: 'POST',
      })
    } catch (error) {
      console.error('Error recording view:', error)
    }
  }

  const handleLiveStreamView = async (streamId: string) => {
    try {
      await fetch(`/api/live-streams/${streamId}/view`, {
        method: 'POST',
      })
    } catch (error) {
      console.error('Error recording view:', error)
    }
  }
  return (
    <div className="min-h-screen">
      {/* Header */}
      <header className="bg-white/90 backdrop-blur-sm shadow-lg sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-gradient-to-r from-yellow-400 to-purple-600 rounded-lg flex items-center justify-center">
                <Radio className="w-6 h-6 text-white" />
              </div>
              <h1 className="text-2xl font-bold gradient-text">Niwel Satelite</h1>
            </div>
            <nav className="hidden md:flex space-x-6">
              <Link href="#live" className="text-gray-700 hover:text-purple-600 transition-colors">
                Live TV
              </Link>
              <Link href="#vod" className="text-gray-700 hover:text-purple-600 transition-colors">
                VOD
              </Link>
              <Link href="#trending" className="text-gray-700 hover:text-purple-600 transition-colors">
                Trending
              </Link>
            </nav>
            <Link href="/admin/login" className="btn-primary">
              Admin Login
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto text-center">
          <h1 className="text-5xl md:text-7xl font-bold gradient-text mb-6">
            Welcome to Niwel Satelite
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
            Experience the best in live TV and video on demand content. 
            Watch your favorite shows, live streams, and exclusive content all in one place.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="btn-primary text-lg px-8 py-4">
              <Play className="w-5 h-5 mr-2 inline" />
              Start Watching
            </button>
            <button className="btn-secondary text-lg px-8 py-4">
              <Radio className="w-5 h-5 mr-2 inline" />
              Live Now
            </button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 px-4">
        <div className="container mx-auto">
          <h2 className="text-4xl font-bold text-center gradient-text mb-12">
            Why Choose Niwel Satelite?
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="card p-8 text-center">
              <div className="w-16 h-16 bg-gradient-to-r from-yellow-400 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <Radio className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-4">Live Streaming</h3>
              <p className="text-gray-600">
                Watch live TV channels and events in real-time with high-quality streaming.
              </p>
            </div>
            <div className="card p-8 text-center">
              <div className="w-16 h-16 bg-gradient-to-r from-purple-400 to-yellow-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <Video className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-4">Video on Demand</h3>
              <p className="text-gray-600">
                Access a vast library of movies, shows, and recorded content anytime.
              </p>
            </div>
            <div className="card p-8 text-center">
              <div className="w-16 h-16 bg-gradient-to-r from-yellow-500 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <TrendingUp className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-4">Trending Content</h3>
              <p className="text-gray-600">
                Discover the most popular and trending videos across all categories.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Live TV Section */}
      <section id="live" className="py-16 px-4 bg-white/50">
        <div className="container mx-auto">
          <h2 className="text-4xl font-bold text-center gradient-text mb-12">
            Live TV Channels
          </h2>
          {loading ? (
            <div className="flex justify-center">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600"></div>
            </div>
          ) : liveStreams.length > 0 ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {liveStreams.map((stream) => (
                <div key={stream.id} className="card p-6">
                  <VideoPlayer
                    src={stream.streamUrl}
                    poster={stream.thumbnailUrl}
                    isLive={true}
                    onView={() => handleLiveStreamView(stream.id)}
                  />
                  <h3 className="font-semibold text-lg mb-2 mt-4">{stream.title}</h3>
                  <p className="text-gray-600 text-sm mb-2">{stream.description}</p>
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
                    <span className="text-sm text-red-600 font-medium">LIVE</span>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <Radio className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <p className="text-gray-500 text-lg">No live streams available at the moment</p>
            </div>
          )}
        </div>
      </section>

      {/* VOD Section */}
      <section id="vod" className="py-16 px-4">
        <div className="container mx-auto">
          <h2 className="text-4xl font-bold text-center gradient-text mb-12">
            Video on Demand
          </h2>
          {loading ? (
            <div className="flex justify-center">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600"></div>
            </div>
          ) : videos.length > 0 ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {videos.map((video) => (
                <div key={video.id} className="card p-6">
                  <VideoPlayer
                    src={video.videoUrl}
                    poster={video.thumbnailUrl}
                    youtubeUrl={video.youtubeUrl}
                    onView={() => handleVideoView(video.id)}
                  />
                  <h3 className="font-semibold text-lg mb-2 mt-4">{video.title}</h3>
                  <p className="text-gray-600 text-sm mb-2">{video.description}</p>
                  <div className="flex items-center justify-between text-sm text-gray-500">
                    <span>{video.viewCount} views</span>
                    <span>{new Date(video.createdAt).toLocaleDateString()}</span>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <Video className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <p className="text-gray-500 text-lg">No videos available yet</p>
            </div>
          )}
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12 px-4">
        <div className="container mx-auto text-center">
          <div className="flex items-center justify-center space-x-2 mb-4">
            <div className="w-8 h-8 bg-gradient-to-r from-yellow-400 to-purple-600 rounded-lg flex items-center justify-center">
              <Radio className="w-5 h-5 text-white" />
            </div>
            <h3 className="text-2xl font-bold">Niwel Satelite</h3>
          </div>
          <p className="text-gray-400 mb-4">
            Your premier destination for live TV and video on demand content
          </p>
          <p className="text-gray-500 text-sm">
            © 2024 Niwel Satelite. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  )
}