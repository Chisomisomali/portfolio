# Niwel Satelite - Live TV & VOD Streaming Platform

A user-friendly streaming platform for live TV and video on demand content, built with Next.js, TypeScript, and Tailwind CSS.

## Features

### For Users (No Account Required)
- **Live TV Streaming**: Watch live TV channels and events in real-time
- **Video on Demand**: Access a library of movies, shows, and recorded content
- **YouTube Integration**: Watch YouTube videos embedded on the platform
- **Custom Video Player**: Full-featured player with volume control, rewind, and fullscreen
- **Responsive Design**: Works on desktop, tablet, and mobile devices

### For Admins
- **Admin Dashboard**: Manage all content from a centralized dashboard
- **Video Upload**: Upload videos via URL or embed YouTube videos
- **Live Stream Management**: Start and manage live streams with RTMP/HLS support
- **Analytics**: View most popular videos and live streams
- **View Tracking**: Monitor view counts and user engagement

## Tech Stack

- **Frontend**: Next.js 15, React, TypeScript, Tailwind CSS
- **Backend**: Next.js API Routes, Prisma ORM
- **Database**: SQLite (development), easily configurable for production
- **Authentication**: NextAuth.js
- **UI Components**: Lucide React icons, Radix UI primitives
- **Video Player**: Custom HTML5 video player with controls

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd niwel-satelite
```

2. Install dependencies:
```bash
npm install
```

3. Set up the database:
```bash
npx prisma db push
npx tsx scripts/seed.ts
```

4. Start the development server:
```bash
npm run dev
```

5. Open [http://localhost:3001](http://localhost:3001) in your browser

### Default Admin Credentials

- **Email**: admin@niwelsatelite.com
- **Password**: admin123

## Project Structure

```
niwel-satelite/
├── src/
│   ├── app/                    # Next.js app directory
│   │   ├── admin/             # Admin dashboard pages
│   │   ├── api/               # API routes
│   │   └── page.tsx           # Homepage
│   ├── components/            # React components
│   │   ├── admin/             # Admin-specific components
│   │   └── video-player.tsx   # Custom video player
│   └── lib/                   # Utility functions
│       ├── auth.ts            # NextAuth configuration
│       └── prisma.ts          # Prisma client
├── prisma/
│   └── schema.prisma          # Database schema
└── scripts/
    └── seed.ts                # Database seeding script
```

## API Endpoints

### Videos
- `GET /api/videos` - Get all videos
- `POST /api/videos` - Create new video (admin only)
- `POST /api/videos/[id]/view` - Record video view

### Live Streams
- `GET /api/live-streams` - Get all live streams
- `POST /api/live-streams` - Create new live stream (admin only)
- `POST /api/live-streams/[id]/view` - Record live stream view

### Analytics
- `GET /api/analytics` - Get analytics data (admin only)

## Database Schema

### Admin
- User authentication and management

### Video
- VOD content with metadata, view counts, and YouTube integration

### LiveStream
- Live streaming content with status tracking

### VideoView & LiveStreamView
- View tracking for analytics

## Customization

### Theme Colors
The platform uses a yellow and purple theme. You can customize colors in:
- `src/app/globals.css` - CSS custom properties
- `tailwind.config.js` - Tailwind color definitions

### Video Player
The custom video player supports:
- Play/pause controls
- Volume control and mute
- Seek/rewind functionality
- Fullscreen mode
- Live stream indicators
- YouTube video embedding

## Deployment

### Environment Variables
Create a `.env.local` file for production:

```env
DATABASE_URL="your-production-database-url"
NEXTAUTH_URL="https://your-domain.com"
NEXTAUTH_SECRET="your-secret-key"
```

### Database Migration
```bash
npx prisma migrate deploy
```

### Build and Deploy
```bash
npm run build
npm start
```

## Features in Detail

### Live Streaming
- Supports RTMP and HLS stream URLs
- Automatic VOD recording when streams end
- Real-time view tracking
- Live status indicators

### Video Management
- Support for direct video URLs
- YouTube video embedding
- Thumbnail customization
- View count tracking
- Duration metadata

### Admin Dashboard
- Content management interface
- Analytics and reporting
- User-friendly forms for content upload
- Real-time statistics

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is licensed under the MIT License.

## Support

For support and questions, please open an issue in the repository.