import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import AuthSessionProvider from '@/components/providers/session-provider'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Niwel Satelite - Live TV & VOD Streaming Platform',
  description: 'A user-friendly streaming platform for live TV and video on demand content',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <AuthSessionProvider>
          <div className="min-h-screen bg-gradient-to-br from-yellow-50 via-purple-50 to-yellow-100">
            {children}
          </div>
        </AuthSessionProvider>
      </body>
    </html>
  )
}