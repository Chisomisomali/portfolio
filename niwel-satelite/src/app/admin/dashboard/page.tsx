'use client'

import { useSession } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import { useEffect, useState } from 'react'
import Link from 'next/link'
import { 
  Plus, 
  Video, 
  Radio, 
  TrendingUp, 
  Users, 
  BarChart3,
  LogOut,
  Settings
} from 'lucide-react'
import VideoUploadForm from '@/components/admin/video-upload-form'
import LiveStreamForm from '@/components/admin/live-stream-form'

export default function AdminDashboard() {
  const { data: session, status } = useSession()
  const router = useRouter()
  const [stats, setStats] = useState({
    totalVideos: 0,
    totalLiveStreams: 0,
    totalViews: 0,
    activeStreams: 0
  })
  const [showVideoForm, setShowVideoForm] = useState(false)
  const [showLiveStreamForm, setShowLiveStreamForm] = useState(false)
  const [videos, setVideos] = useState([])
  const [liveStreams, setLiveStreams] = useState([])

  useEffect(() => {
    if (status === 'unauthenticated') {
      router.push('/admin/login')
    } else if (status === 'authenticated') {
      fetchData()
    }
  }, [status, router])

  const fetchData = async () => {
    try {
      const [videosRes, liveStreamsRes, analyticsRes] = await Promise.all([
        fetch('/api/videos'),
        fetch('/api/live-streams'),
        fetch('/api/analytics')
      ])

      const videosData = await videosRes.json()
      const liveStreamsData = await liveStreamsRes.json()
      const analyticsData = await analyticsRes.json()

      setVideos(videosData)
      setLiveStreams(liveStreamsData)
      setStats(analyticsData.stats)
    } catch (error) {
      console.error('Error fetching data:', error)
    }
  }

  if (status === 'loading') {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-purple-600"></div>
      </div>
    )
  }

  if (!session) {
    return null
  }

  const handleLogout = () => {
    // This will be handled by NextAuth
    router.push('/admin/login')
  }

  const handleVideoSuccess = () => {
    fetchData()
  }

  const handleLiveStreamSuccess = () => {
    fetchData()
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-r from-yellow-400 to-purple-600 rounded-lg flex items-center justify-center">
                <Radio className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold gradient-text">Niwel Satelite</h1>
                <p className="text-sm text-gray-600">Admin Dashboard</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <span className="text-sm text-gray-600">Welcome, {session.user?.name}</span>
              <button
                onClick={handleLogout}
                className="flex items-center space-x-2 text-gray-600 hover:text-red-600 transition-colors"
              >
                <LogOut className="w-4 h-4" />
                <span>Logout</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      <div className="flex">
        {/* Sidebar */}
        <aside className="w-64 bg-white shadow-sm min-h-screen">
          <nav className="p-6">
            <ul className="space-y-2">
              <li>
                <button className="w-full flex items-center space-x-3 px-4 py-3 text-left text-gray-700 hover:bg-purple-50 hover:text-purple-600 rounded-lg transition-colors">
                  <BarChart3 className="w-5 h-5" />
                  <span>Dashboard</span>
                </button>
              </li>
              <li>
                <button className="w-full flex items-center space-x-3 px-4 py-3 text-left text-gray-700 hover:bg-purple-50 hover:text-purple-600 rounded-lg transition-colors">
                  <Video className="w-5 h-5" />
                  <span>Videos</span>
                </button>
              </li>
              <li>
                <button className="w-full flex items-center space-x-3 px-4 py-3 text-left text-gray-700 hover:bg-purple-50 hover:text-purple-600 rounded-lg transition-colors">
                  <Radio className="w-5 h-5" />
                  <span>Live Streams</span>
                </button>
              </li>
              <li>
                <Link href="/admin/analytics" className="w-full flex items-center space-x-3 px-4 py-3 text-left text-gray-700 hover:bg-purple-50 hover:text-purple-600 rounded-lg transition-colors">
                  <TrendingUp className="w-5 h-5" />
                  <span>Analytics</span>
                </Link>
              </li>
              <li>
                <button className="w-full flex items-center space-x-3 px-4 py-3 text-left text-gray-700 hover:bg-purple-50 hover:text-purple-600 rounded-lg transition-colors">
                  <Settings className="w-5 h-5" />
                  <span>Settings</span>
                </button>
              </li>
            </ul>
          </nav>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-8">
          <div className="mb-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-2">Dashboard Overview</h2>
            <p className="text-gray-600">Manage your streaming platform content and analytics</p>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <div className="card p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Total Videos</p>
                  <p className="text-3xl font-bold text-gray-900">{stats.totalVideos}</p>
                </div>
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                  <Video className="w-6 h-6 text-blue-600" />
                </div>
              </div>
            </div>

            <div className="card p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Live Streams</p>
                  <p className="text-3xl font-bold text-gray-900">{stats.totalLiveStreams}</p>
                </div>
                <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                  <Radio className="w-6 h-6 text-green-600" />
                </div>
              </div>
            </div>

            <div className="card p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Total Views</p>
                  <p className="text-3xl font-bold text-gray-900">{stats.totalViews}</p>
                </div>
                <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                  <Users className="w-6 h-6 text-purple-600" />
                </div>
              </div>
            </div>

            <div className="card p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Active Streams</p>
                  <p className="text-3xl font-bold text-gray-900">{stats.activeStreams}</p>
                </div>
                <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center">
                  <TrendingUp className="w-6 h-6 text-yellow-600" />
                </div>
              </div>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="card p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h3>
            <div className="space-y-3">
              <button 
                onClick={() => setShowVideoForm(true)}
                className="w-full btn-primary flex items-center justify-center space-x-2"
              >
                <Plus className="w-5 h-5" />
                <span>Add New Video</span>
              </button>
              <button 
                onClick={() => setShowLiveStreamForm(true)}
                className="w-full btn-secondary flex items-center justify-center space-x-2"
              >
                <Radio className="w-5 h-5" />
                <span>Start Live Stream</span>
              </button>
            </div>
            </div>

            <div className="card p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Activity</h3>
              <div className="text-center text-gray-500 py-8">
                <BarChart3 className="w-12 h-12 mx-auto mb-4 text-gray-300" />
                <p>No recent activity</p>
              </div>
            </div>
          </div>
        </main>
      </div>

      {/* Modals */}
      {showVideoForm && (
        <VideoUploadForm
          onClose={() => setShowVideoForm(false)}
          onSuccess={handleVideoSuccess}
        />
      )}

      {showLiveStreamForm && (
        <LiveStreamForm
          onClose={() => setShowLiveStreamForm(false)}
          onSuccess={handleLiveStreamSuccess}
        />
      )}
    </div>
  )
}