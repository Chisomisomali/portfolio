# Speed Lane - Racing Game 🏎️

A thrilling car racing game set in the streets of Blantyre City, Malawi. Race against AI opponents, earn stars, and climb the leaderboard in this exciting web-based racing experience!

## Features

### 🏁 Core Game Features
- **Racing Game**: Navigate through Blantyre city streets with realistic car physics
- **Star-based Scoring System**: Earn stars based on your position in races
- **Real-time Leaderboard**: See who's leading the pack
- **Multiple AI Opponents**: Race against 5 different AI cars with unique names and colors
- **Obstacle Avoidance**: Dodge obstacles to avoid crashes
- **Time-based Races**: 30-second races with progress tracking

### 👤 User Management
- **User Registration**: Create accounts with name, surname, age, sex, and district of residence
- **Flexible Authentication**: Choose between email/password or phone number registration
- **Google Sign-in**: Quick authentication with Google accounts
- **Malawi Districts**: Select from all 30 districts in Malawi for residence
- **User Profiles**: Track personal stats including stars, races completed, and best times

### 🛡️ Admin Panel
- **Comprehensive Statistics**: View total users, races, stars, and averages
- **User Management**: See all registered users with detailed information
- **Race Results**: Monitor all race results and performance data
- **Analytics Dashboard**: Demographics, top districts, and performance metrics
- **Admin-only Access**: Secure admin panel with role-based access control

### 🎨 Modern UI/UX
- **Responsive Design**: Works perfectly on desktop, tablet, and mobile devices
- **Racing Theme**: Dark gradient backgrounds with racing-inspired colors
- **Interactive Elements**: Smooth animations and hover effects
- **Intuitive Controls**: Arrow keys or WASD for car control
- **Real-time Feedback**: Live stats and progress indicators

## Technology Stack

- **Frontend**: Next.js 14, React 18, TypeScript
- **Styling**: Tailwind CSS, Radix UI components
- **Authentication**: Firebase Auth with Google Sign-in
- **Database**: Cloud Firestore
- **Form Handling**: React Hook Form with Zod validation
- **Notifications**: Sonner toast notifications
- **Icons**: Lucide React

## Getting Started

### Prerequisites
- Node.js 18+ 
- pnpm (recommended) or npm
- Firebase project with Authentication and Firestore enabled

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd speed-lane
   ```

2. **Install dependencies**
   ```bash
   pnpm install
   # or
   npm install
   ```

3. **Set up Firebase**
   - Create a new Firebase project at [Firebase Console](https://console.firebase.google.com/)
   - Enable Authentication and Firestore Database
   - Add your domain to authorized domains in Firebase Auth settings
   - Generate web app configuration

4. **Configure environment variables**
   ```bash
   cp .env.local.example .env.local
   ```
   
   Update `.env.local` with your Firebase configuration:
   ```env
   NEXT_PUBLIC_FIREBASE_API_KEY=your_api_key_here
   NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_project_id.firebaseapp.com
   NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
   NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_project_id.appspot.com
   NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
   NEXT_PUBLIC_FIREBASE_APP_ID=your_app_id
   ```

5. **Run the development server**
   ```bash
   pnpm dev
   # or
   npm run dev
   ```

6. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## Game Controls

- **Arrow Keys** or **WASD**: Control your car
  - ↑ or W: Accelerate
  - ↓ or S: Brake
  - ← or A: Steer left
  - → or D: Steer right
- **Space**: Start race (when available)

## User Registration

### Required Information
- **Name**: First and last name
- **Age**: Must be 13+ years old
- **Sex**: Male or Female
- **Residence**: Select from 30 Malawi districts
- **Contact**: Either email or phone number (your choice)

### Authentication Options
1. **Email Registration**: Traditional email/password signup
2. **Phone Registration**: Phone number-based registration
3. **Google Sign-in**: Quick authentication with Google account

## Admin Access

To access the admin panel:
1. Register a user account
2. Manually set `isAdmin: true` in the user document in Firestore
3. Refresh the application to see the admin panel option

## Database Structure

### Users Collection
```typescript
{
  id: string;
  email: string;
  phoneNumber?: string;
  firstName: string;
  lastName: string;
  age: number;
  sex: 'male' | 'female';
  residence: string; // Malawi district
  stars: number;
  totalRaces: number;
  bestTime?: number;
  createdAt: Date;
  lastLoginAt: Date;
  isAdmin?: boolean;
}
```

### Race Results Collection
```typescript
{
  id: string;
  userId: string;
  userName: string;
  time: number; // Race time in seconds
  stars: number;
  date: Date;
  position: number;
}
```

## Deployment

### Vercel (Recommended)
1. Push your code to GitHub
2. Connect your repository to Vercel
3. Add environment variables in Vercel dashboard
4. Deploy!

### Other Platforms
The app can be deployed to any platform that supports Next.js:
- Netlify
- Railway
- DigitalOcean App Platform
- AWS Amplify

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Support

For support, email support@speedlane.mw or create an issue in the repository.

## Acknowledgments

- Blantyre City for the racing inspiration
- Firebase for the robust backend services
- Next.js team for the amazing framework
- Radix UI for the beautiful components

---

**Speed Lane** - Where every race is a chance to shine! 🌟