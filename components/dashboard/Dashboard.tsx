'use client';

import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useAuth } from '@/contexts/AuthContext';
import { LogOut, Trophy, Star, Timer, MapPin } from 'lucide-react';
import Link from 'next/link';

export default function Dashboard() {
  const { user, logout } = useAuth();

  if (!user) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-900 via-purple-900 to-indigo-900 flex items-center justify-center">
        <div className="text-center text-white">
          <h1 className="text-4xl font-bold mb-4">Speed Lane</h1>
          <p className="text-xl mb-8">Please sign in to access the dashboard</p>
          <Link href="/auth">
            <Button size="lg">Sign In</Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-900 via-purple-900 to-indigo-900">
      {/* Header */}
      <header className="bg-black/20 backdrop-blur-sm border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center gap-4">
              <h1 className="text-2xl font-bold text-white">Speed Lane</h1>
              <Badge variant="secondary" className="bg-yellow-500 text-black">
                🏁 Racing in Blantyre City
              </Badge>
            </div>
            <div className="flex items-center gap-4">
              <div className="text-right text-white">
                <div className="font-semibold">{user.firstName} {user.lastName}</div>
                <div className="text-sm text-gray-300">{user.residence}</div>
              </div>
              <Button
                variant="outline"
                onClick={logout}
                className="text-white border-white/20 hover:bg-white/10"
              >
                <LogOut className="w-4 h-4 mr-2" />
                Logout
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-white mb-2">
            Welcome back, {user.firstName}! 🏎️
          </h2>
          <p className="text-gray-300">
            Ready to race through the streets of Blantyre? Show your skills and climb the leaderboard!
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card className="bg-white/10 backdrop-blur-sm border-white/20">
            <CardHeader className="pb-2">
              <CardTitle className="text-white flex items-center gap-2">
                <Star className="w-5 h-5 text-yellow-400" />
                Total Stars
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-yellow-400">{user.stars || 0}</div>
              <p className="text-sm text-gray-300">Earned from races</p>
            </CardContent>
          </Card>

          <Card className="bg-white/10 backdrop-blur-sm border-white/20">
            <CardHeader className="pb-2">
              <CardTitle className="text-white flex items-center gap-2">
                <Trophy className="w-5 h-5 text-blue-400" />
                Races Completed
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-blue-400">{user.totalRaces || 0}</div>
              <p className="text-sm text-gray-300">Total races</p>
            </CardContent>
          </Card>

          <Card className="bg-white/10 backdrop-blur-sm border-white/20">
            <CardHeader className="pb-2">
              <CardTitle className="text-white flex items-center gap-2">
                <Timer className="w-5 h-5 text-green-400" />
                Best Time
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-green-400">
                {user.bestTime ? `${Math.floor(user.bestTime)}s` : 'N/A'}
              </div>
              <p className="text-sm text-gray-300">Personal best</p>
            </CardContent>
          </Card>

          <Card className="bg-white/10 backdrop-blur-sm border-white/20">
            <CardHeader className="pb-2">
              <CardTitle className="text-white flex items-center gap-2">
                <MapPin className="w-5 h-5 text-purple-400" />
                Location
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-lg font-bold text-purple-400">{user.residence}</div>
              <p className="text-sm text-gray-300">Your district</p>
            </CardContent>
          </Card>
        </div>

        {/* Action Buttons */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          <Link href="/game">
            <Card className="bg-gradient-to-r from-red-500 to-orange-500 hover:from-red-600 hover:to-orange-600 transition-all duration-300 cursor-pointer group">
              <CardContent className="p-6 text-center">
                <div className="text-4xl mb-4 group-hover:scale-110 transition-transform">
                  🏎️
                </div>
                <h3 className="text-xl font-bold text-white mb-2">Start Racing</h3>
                <p className="text-white/80">
                  Hit the streets of Blantyre and show your racing skills!
                </p>
              </CardContent>
            </Card>
          </Link>

          <Link href="/leaderboard">
            <Card className="bg-gradient-to-r from-yellow-500 to-amber-500 hover:from-yellow-600 hover:to-amber-600 transition-all duration-300 cursor-pointer group">
              <CardContent className="p-6 text-center">
                <div className="text-4xl mb-4 group-hover:scale-110 transition-transform">
                  🏆
                </div>
                <h3 className="text-xl font-bold text-white mb-2">Leaderboard</h3>
                <p className="text-white/80">
                  See who's leading the pack in Speed Lane!
                </p>
              </CardContent>
            </Card>
          </Link>

          {user.isAdmin && (
            <Link href="/admin">
              <Card className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 transition-all duration-300 cursor-pointer group">
                <CardContent className="p-6 text-center">
                  <div className="text-4xl mb-4 group-hover:scale-110 transition-transform">
                    🛡️
                  </div>
                  <h3 className="text-xl font-bold text-white mb-2">Admin Panel</h3>
                  <p className="text-white/80">
                    Manage users and view detailed statistics.
                  </p>
                </CardContent>
              </Card>
            </Link>
          )}
        </div>

        {/* Quick Stats */}
        <Card className="bg-white/10 backdrop-blur-sm border-white/20">
          <CardHeader>
            <CardTitle className="text-white">Your Racing Profile</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h4 className="font-semibold text-white mb-2">Personal Info</h4>
                <div className="space-y-1 text-gray-300">
                  <div>Name: {user.firstName} {user.lastName}</div>
                  <div>Age: {user.age} years old</div>
                  <div>Gender: {user.sex}</div>
                  <div>District: {user.residence}</div>
                </div>
              </div>
              <div>
                <h4 className="font-semibold text-white mb-2">Racing Stats</h4>
                <div className="space-y-1 text-gray-300">
                  <div>Total Stars: {user.stars || 0}</div>
                  <div>Races Completed: {user.totalRaces || 0}</div>
                  <div>Best Time: {user.bestTime ? `${Math.floor(user.bestTime)}s` : 'No races yet'}</div>
                  <div>Member since: {new Date(user.createdAt).toLocaleDateString()}</div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}