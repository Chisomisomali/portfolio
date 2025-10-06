'use client';

import React, { useState, useEffect, useCallback } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { useAuth } from '@/contexts/AuthContext';
import { collection, addDoc, updateDoc, doc } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { toast } from 'sonner';

interface Car {
  id: number;
  x: number;
  y: number;
  speed: number;
  color: string;
  name: string;
}

interface GameState {
  isRunning: boolean;
  time: number;
  stars: number;
  cars: Car[];
  playerCar: Car;
  obstacles: Array<{ x: number; y: number; width: number; height: number }>;
  gameOver: boolean;
  raceFinished: boolean;
}

const RACE_DURATION = 30; // 30 seconds
const TRACK_WIDTH = 800;
const TRACK_HEIGHT = 400;

const CARS = [
  { id: 1, name: 'Speed Demon', color: '#ef4444' },
  { id: 2, name: 'Thunder Bolt', color: '#3b82f6' },
  { id: 3, name: 'Lightning', color: '#f59e0b' },
  { id: 4, name: 'Storm Chaser', color: '#8b5cf6' },
  { id: 5, name: 'Velocity', color: '#10b981' },
];

export default function RacingGame() {
  const { user, updateUserProfile } = useAuth();
  const [gameState, setGameState] = useState<GameState>({
    isRunning: false,
    time: 0,
    stars: 0,
    cars: [],
    playerCar: { id: 0, x: 50, y: 200, speed: 0, color: '#ef4444', name: 'Your Car' },
    obstacles: [],
    gameOver: false,
    raceFinished: false,
  });

  const [keys, setKeys] = useState<Set<string>>(new Set());

  // Initialize game
  const initializeGame = useCallback(() => {
    const obstacles = [];
    for (let i = 0; i < 5; i++) {
      obstacles.push({
        x: Math.random() * (TRACK_WIDTH - 50),
        y: Math.random() * (TRACK_HEIGHT - 50),
        width: 30 + Math.random() * 20,
        height: 30 + Math.random() * 20,
      });
    }

    const cars = CARS.map((car, index) => ({
      ...car,
      x: 50,
      y: 100 + index * 60,
      speed: 0,
    }));

    setGameState({
      isRunning: false,
      time: 0,
      stars: 0,
      cars,
      playerCar: { id: 0, x: 50, y: 200, speed: 0, color: '#ef4444', name: 'Your Car' },
      obstacles,
      gameOver: false,
      raceFinished: false,
    });
  }, []);

  // Handle keyboard input
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      setKeys(prev => new Set(prev).add(e.key.toLowerCase()));
    };

    const handleKeyUp = (e: KeyboardEvent) => {
      setKeys(prev => {
        const newKeys = new Set(prev);
        newKeys.delete(e.key.toLowerCase());
        return newKeys;
      });
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
    };
  }, []);

  // Game loop
  useEffect(() => {
    let gameLoop: NodeJS.Timeout;

    if (gameState.isRunning && !gameState.gameOver && !gameState.raceFinished) {
      gameLoop = setInterval(() => {
        setGameState(prev => {
          let newState = { ...prev };
          
          // Update time
          newState.time += 0.1;
          
          // Check if race is finished
          if (newState.time >= RACE_DURATION) {
            newState.raceFinished = true;
            newState.isRunning = false;
            return newState;
          }

          // Update player car based on input
          if (keys.has('arrowup') || keys.has('w')) {
            newState.playerCar.speed = Math.min(newState.playerCar.speed + 0.5, 8);
          } else if (keys.has('arrowdown') || keys.has('s')) {
            newState.playerCar.speed = Math.max(newState.playerCar.speed - 0.3, 0);
          } else {
            newState.playerCar.speed = Math.max(newState.playerCar.speed - 0.1, 0);
          }

          if (keys.has('arrowleft') || keys.has('a')) {
            newState.playerCar.x = Math.max(newState.playerCar.x - 3, 0);
          }
          if (keys.has('arrowright') || keys.has('d')) {
            newState.playerCar.x = Math.min(newState.playerCar.x + 3, TRACK_WIDTH - 30);
          }

          // Move player car forward
          newState.playerCar.y += newState.playerCar.speed;

          // Update AI cars
          newState.cars = newState.cars.map(car => ({
            ...car,
            speed: 2 + Math.random() * 3,
            y: car.y + car.speed,
            x: car.x + (Math.random() - 0.5) * 2,
          }));

          // Check for collisions with obstacles
          const playerRect = {
            x: newState.playerCar.x,
            y: newState.playerCar.y,
            width: 30,
            height: 20,
          };

          for (const obstacle of newState.obstacles) {
            if (
              playerRect.x < obstacle.x + obstacle.width &&
              playerRect.x + playerRect.width > obstacle.x &&
              playerRect.y < obstacle.y + obstacle.height &&
              playerRect.y + playerRect.height > obstacle.y
            ) {
              newState.gameOver = true;
              newState.isRunning = false;
              break;
            }
          }

          // Calculate stars based on position
          const playerPosition = newState.cars.filter(car => car.y > newState.playerCar.y).length + 1;
          newState.stars = Math.max(0, 5 - playerPosition);

          return newState;
        });
      }, 100);
    }

    return () => {
      if (gameLoop) clearInterval(gameLoop);
    };
  }, [gameState.isRunning, gameState.gameOver, gameState.raceFinished, keys]);

  const startRace = () => {
    setGameState(prev => ({ ...prev, isRunning: true, gameOver: false, raceFinished: false }));
  };

  const resetRace = () => {
    initializeGame();
  };

  const finishRace = async () => {
    if (!user) return;

    try {
      // Save race result
      await addDoc(collection(db, 'raceResults'), {
        userId: user.id,
        userName: `${user.firstName} ${user.lastName}`,
        time: gameState.time,
        stars: gameState.stars,
        date: new Date(),
        position: gameState.cars.filter(car => car.y > gameState.playerCar.y).length + 1,
      });

      // Update user stats
      await updateUserProfile({
        stars: user.stars + gameState.stars,
        totalRaces: user.totalRaces + 1,
        bestTime: user.bestTime ? Math.min(user.bestTime, gameState.time) : gameState.time,
      });

      toast.success(`Race completed! You earned ${gameState.stars} stars!`);
    } catch (error) {
      console.error('Error saving race result:', error);
      toast.error('Failed to save race result');
    }
  };

  return (
    <div className="w-full max-w-4xl mx-auto p-4">
      <Card>
        <CardHeader>
          <CardTitle className="text-center text-2xl font-bold">
            Speed Lane - Blantyre City Race
          </CardTitle>
        </CardHeader>
        <CardContent>
          {/* Game Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
            <div className="text-center">
              <div className="text-2xl font-bold text-yellow-500">{gameState.stars}</div>
              <div className="text-sm text-muted-foreground">Stars</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-blue-500">
                {Math.floor(gameState.time)}s
              </div>
              <div className="text-sm text-muted-foreground">Time</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-green-500">
                {Math.floor((gameState.time / RACE_DURATION) * 100)}%
              </div>
              <div className="text-sm text-muted-foreground">Progress</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-purple-500">
                {gameState.cars.filter(car => car.y > gameState.playerCar.y).length + 1}
              </div>
              <div className="text-sm text-muted-foreground">Position</div>
            </div>
          </div>

          {/* Progress Bar */}
          <div className="mb-6">
            <Progress value={(gameState.time / RACE_DURATION) * 100} className="h-2" />
          </div>

          {/* Game Canvas */}
          <div className="relative bg-gray-900 rounded-lg overflow-hidden mb-6" style={{ height: TRACK_HEIGHT }}>
            {/* Track lines */}
            <div className="absolute inset-0">
              {Array.from({ length: 5 }, (_, i) => (
                <div
                  key={i}
                  className="absolute w-1 h-full bg-yellow-400 opacity-50"
                  style={{ left: `${20 + i * 20}%` }}
                />
              ))}
            </div>

            {/* Obstacles */}
            {gameState.obstacles.map((obstacle, index) => (
              <div
                key={index}
                className="absolute bg-red-500 rounded"
                style={{
                  left: obstacle.x,
                  top: obstacle.y,
                  width: obstacle.width,
                  height: obstacle.height,
                }}
              />
            ))}

            {/* AI Cars */}
            {gameState.cars.map((car) => (
              <div
                key={car.id}
                className="absolute w-8 h-5 rounded"
                style={{
                  left: car.x,
                  top: car.y,
                  backgroundColor: car.color,
                }}
              />
            ))}

            {/* Player Car */}
            <div
              className="absolute w-8 h-5 rounded border-2 border-white"
              style={{
                left: gameState.playerCar.x,
                top: gameState.playerCar.y,
                backgroundColor: gameState.playerCar.color,
              }}
            />
          </div>

          {/* Controls */}
          <div className="text-center mb-6">
            <div className="text-sm text-muted-foreground mb-2">
              Use arrow keys or WASD to control your car
            </div>
            <div className="flex flex-wrap justify-center gap-2">
              <Badge variant="outline">↑ Accelerate</Badge>
              <Badge variant="outline">↓ Brake</Badge>
              <Badge variant="outline">← → Steer</Badge>
            </div>
          </div>

          {/* Game Controls */}
          <div className="flex justify-center gap-4">
            {!gameState.isRunning && !gameState.gameOver && !gameState.raceFinished && (
              <Button onClick={startRace} size="lg">
                Start Race
              </Button>
            )}
            
            {gameState.gameOver && (
              <div className="text-center">
                <div className="text-2xl font-bold text-red-500 mb-2">Game Over!</div>
                <div className="text-muted-foreground mb-4">You crashed into an obstacle!</div>
                <Button onClick={resetRace}>Try Again</Button>
              </div>
            )}
            
            {gameState.raceFinished && (
              <div className="text-center">
                <div className="text-2xl font-bold text-green-500 mb-2">Race Finished!</div>
                <div className="text-muted-foreground mb-4">
                  You earned {gameState.stars} stars!
                </div>
                <div className="flex gap-2 justify-center">
                  <Button onClick={finishRace}>Finish Race</Button>
                  <Button onClick={resetRace} variant="outline">Race Again</Button>
                </div>
              </div>
            )}
            
            {gameState.isRunning && (
              <Button onClick={resetRace} variant="outline">
                Reset Race
              </Button>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}