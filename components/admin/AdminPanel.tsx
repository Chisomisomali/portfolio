'use client';

import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { collection, getDocs, query, orderBy } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { User, RaceResult } from '@/types/user';

interface AdminStats {
  totalUsers: number;
  totalRaces: number;
  totalStars: number;
  averageStars: number;
  topRacer: User | null;
  recentRaces: RaceResult[];
}

export default function AdminPanel() {
  const [stats, setStats] = useState<AdminStats>({
    totalUsers: 0,
    totalRaces: 0,
    totalStars: 0,
    averageStars: 0,
    topRacer: null,
    recentRaces: [],
  });
  const [users, setUsers] = useState<User[]>([]);
  const [raceResults, setRaceResults] = useState<RaceResult[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAdminData = async () => {
      try {
        // Fetch users
        const usersQuery = query(collection(db, 'users'), orderBy('createdAt', 'desc'));
        const usersSnapshot = await getDocs(usersQuery);
        const usersData = usersSnapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data()
        })) as User[];
        setUsers(usersData);

        // Fetch race results
        const racesQuery = query(collection(db, 'raceResults'), orderBy('date', 'desc'));
        const racesSnapshot = await getDocs(racesQuery);
        const racesData = racesSnapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data()
        })) as RaceResult[];
        setRaceResults(racesData);

        // Calculate stats
        const totalUsers = usersData.length;
        const totalRaces = racesData.length;
        const totalStars = usersData.reduce((sum, user) => sum + (user.stars || 0), 0);
        const averageStars = totalUsers > 0 ? totalStars / totalUsers : 0;
        const topRacer = usersData.reduce((top, user) => 
          (user.stars || 0) > (top?.stars || 0) ? user : top, null as User | null
        );

        setStats({
          totalUsers,
          totalRaces,
          totalStars,
          averageStars,
          topRacer,
          recentRaces: racesData.slice(0, 10),
        });
      } catch (error) {
        console.error('Error fetching admin data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchAdminData();
  }, []);

  if (loading) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Admin Panel</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-center py-8">Loading admin data...</div>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="w-full max-w-6xl mx-auto p-4">
      <Card>
        <CardHeader>
          <CardTitle className="text-2xl font-bold text-center">
            🛡️ Speed Lane Admin Panel
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="overview" className="w-full">
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="overview">Overview</TabsTrigger>
              <TabsTrigger value="users">Users</TabsTrigger>
              <TabsTrigger value="races">Race Results</TabsTrigger>
              <TabsTrigger value="analytics">Analytics</TabsTrigger>
            </TabsList>

            <TabsContent value="overview" className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm font-medium">Total Users</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">{stats.totalUsers}</div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm font-medium">Total Races</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">{stats.totalRaces}</div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm font-medium">Total Stars</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">{stats.totalStars}</div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm font-medium">Average Stars</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">{stats.averageStars.toFixed(1)}</div>
                  </CardContent>
                </Card>
              </div>

              {stats.topRacer && (
                <Card>
                  <CardHeader>
                    <CardTitle>🏆 Top Racer</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center gap-4">
                      <Avatar className="w-12 h-12">
                        <AvatarFallback className="text-lg">
                          {stats.topRacer.firstName?.[0]}{stats.topRacer.lastName?.[0]}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <div className="font-semibold text-lg">
                          {stats.topRacer.firstName} {stats.topRacer.lastName}
                        </div>
                        <div className="text-muted-foreground">
                          {stats.topRacer.residence} • {stats.topRacer.sex}
                        </div>
                        <div className="flex gap-2 mt-2">
                          <Badge variant="secondary" className="text-yellow-600">
                            ⭐ {stats.topRacer.stars} stars
                          </Badge>
                          <Badge variant="outline">
                            {stats.topRacer.totalRaces} races
                          </Badge>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )}
            </TabsContent>

            <TabsContent value="users" className="space-y-4">
              <div className="grid gap-4">
                {users.map((user) => (
                  <Card key={user.id}>
                    <CardContent className="p-4">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-4">
                          <Avatar>
                            <AvatarFallback>
                              {user.firstName?.[0]}{user.lastName?.[0]}
                            </AvatarFallback>
                          </Avatar>
                          <div>
                            <div className="font-semibold">
                              {user.firstName} {user.lastName}
                            </div>
                            <div className="text-sm text-muted-foreground">
                              {user.email} • {user.residence} • {user.sex} • Age: {user.age}
                            </div>
                            <div className="text-sm text-muted-foreground">
                              Joined: {new Date(user.createdAt).toLocaleDateString()}
                            </div>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="flex gap-2">
                            <Badge variant="secondary" className="text-yellow-600">
                              ⭐ {user.stars || 0}
                            </Badge>
                            <Badge variant="outline">
                              {user.totalRaces || 0} races
                            </Badge>
                            {user.bestTime && (
                              <Badge variant="outline">
                                {Math.floor(user.bestTime)}s best
                              </Badge>
                            )}
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="races" className="space-y-4">
              <div className="grid gap-4">
                {raceResults.map((race) => (
                  <Card key={race.id}>
                    <CardContent className="p-4">
                      <div className="flex items-center justify-between">
                        <div>
                          <div className="font-semibold">{race.userName}</div>
                          <div className="text-sm text-muted-foreground">
                            {new Date(race.date).toLocaleString()}
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="flex gap-2">
                            <Badge variant="secondary" className="text-yellow-600">
                              ⭐ {race.stars}
                            </Badge>
                            <Badge variant="outline">
                              {Math.floor(race.time)}s
                            </Badge>
                            <Badge variant="outline">
                              Position: {race.position}
                            </Badge>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="analytics" className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle>User Demographics</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2">
                      <div className="flex justify-between">
                        <span>Male Users:</span>
                        <span>{users.filter(u => u.sex === 'male').length}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Female Users:</span>
                        <span>{users.filter(u => u.sex === 'female').length}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Average Age:</span>
                        <span>
                          {users.length > 0 
                            ? (users.reduce((sum, u) => sum + (u.age || 0), 0) / users.length).toFixed(1)
                            : 0
                          }
                        </span>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Top Districts</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2">
                      {Object.entries(
                        users.reduce((acc, user) => {
                          acc[user.residence] = (acc[user.residence] || 0) + 1;
                          return acc;
                        }, {} as Record<string, number>)
                      )
                        .sort(([,a], [,b]) => b - a)
                        .slice(0, 5)
                        .map(([district, count]) => (
                          <div key={district} className="flex justify-between">
                            <span>{district}:</span>
                            <span>{count}</span>
                          </div>
                        ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  );
}