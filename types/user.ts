export interface User {
  id: string;
  email: string;
  phoneNumber?: string;
  firstName: string;
  lastName: string;
  age: number;
  sex: 'male' | 'female';
  residence: string; // District in Malawi
  stars: number;
  totalRaces: number;
  bestTime?: number; // Best race time in seconds
  createdAt: Date;
  lastLoginAt: Date;
  isAdmin?: boolean;
}

export interface RaceResult {
  id: string;
  userId: string;
  userName: string;
  time: number; // Race time in seconds
  stars: number;
  date: Date;
  position: number;
}

export interface LeaderboardEntry {
  position: number;
  user: User;
  totalStars: number;
  bestTime?: number;
}

// Malawi districts for residence selection
export const MALAWI_DISTRICTS = [
  'Blantyre',
  'Lilongwe',
  'Mzuzu',
  'Zomba',
  'Kasungu',
  'Mangochi',
  'Salima',
  'Karonga',
  'Nkhotakota',
  'Dedza',
  'Ntcheu',
  'Mchinji',
  'Dowa',
  'Ntchisi',
  'Lilongwe',
  'Mzimba',
  'Rumphi',
  'Chitipa',
  'Thyolo',
  'Mulanje',
  'Phalombe',
  'Chiradzulu',
  'Balaka',
  'Machinga',
  'Mangochi',
  'Nsanje',
  'Chikwawa',
  'Neno',
  'Mwanza',
  'Ntcheu'
] as const;

export type MalawiDistrict = typeof MALAWI_DISTRICTS[number];