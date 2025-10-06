'use client';

import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { collection, query, orderBy, limit, getDocs } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { LeaderboardEntry } from '@/types/user';

export default function Leaderboard() {
  const [leaderboard, setLeaderboard] = useState<LeaderboardEntry[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchLeaderboard = async () => {
      try {
        // Get top 10 users by stars
        const usersQuery = query(
          collection(db, 'users'),
          orderBy('stars', 'desc'),
          limit(10)
        );
        
        const usersSnapshot = await getDocs(usersQuery);
        const users = usersSnapshot.docs.map((doc, index) => ({
          position: index + 1,
          user: { id: doc.id, ...doc.data() } as any,
          totalStars: doc.data().stars || 0,
          bestTime: doc.data().bestTime,
        }));

        setLeaderboard(users);
      } catch (error) {
        console.error('Error fetching leaderboard:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchLeaderboard();
  }, []);

  const getPositionColor = (position: number) => {
    switch (position) {
      case 1:
        return 'bg-yellow-500 text-white';
      case 2:
        return 'bg-gray-400 text-white';
      case 3:
        return 'bg-amber-600 text-white';
      default:
        return 'bg-muted text-muted-foreground';
    }
  };

  const getPositionIcon = (position: number) => {
    switch (position) {
      case 1:
        return '🥇';
      case 2:
        return '🥈';
      case 3:
        return '🥉';
      default:
        return position;
    }
  };

  if (loading) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Leaderboard</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-center py-8">Loading leaderboard...</div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <span>🏆</span>
          Speed Lane Leaderboard
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {leaderboard.length === 0 ? (
            <div className="text-center py-8 text-muted-foreground">
              No races completed yet. Be the first to race!
            </div>
          ) : (
            leaderboard.map((entry) => (
              <div
                key={entry.user.id}
                className="flex items-center justify-between p-4 rounded-lg border"
              >
                <div className="flex items-center gap-4">
                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${getPositionColor(entry.position)}`}
                  >
                    {getPositionIcon(entry.position)}
                  </div>
                  
                  <Avatar className="w-10 h-10">
                    <AvatarFallback>
                      {entry.user.firstName?.[0]}{entry.user.lastName?.[0]}
                    </AvatarFallback>
                  </Avatar>
                  
                  <div>
                    <div className="font-semibold">
                      {entry.user.firstName} {entry.user.lastName}
                    </div>
                    <div className="text-sm text-muted-foreground">
                      {entry.user.residence}
                    </div>
                  </div>
                </div>
                
                <div className="text-right">
                  <div className="flex items-center gap-2">
                    <Badge variant="secondary" className="text-yellow-600">
                      ⭐ {entry.totalStars}
                    </Badge>
                    {entry.bestTime && (
                      <Badge variant="outline">
                        {Math.floor(entry.bestTime)}s
                      </Badge>
                    )}
                  </div>
                  <div className="text-sm text-muted-foreground">
                    {entry.user.totalRaces || 0} races
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </CardContent>
    </Card>
  );
}