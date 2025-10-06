# Niwel Satelite

A user-friendly live TV and VOD streaming platform. Public viewers can watch without accounts. Admin can post Live, VOD, and YouTube entries. Live streams can be linked via HLS (.m3u8). Live sessions should be recorded to VOD when possible (optional server capability).

## Tech
- Next.js App Router
- Prisma + SQLite
- NextAuth (Credentials for admin)
- Tailwind CSS

## Setup
1. Copy env and install deps
```bash
cp .env.example .env
pnpm install
```
2. Init DB and generate client
```bash
pnpm prisma migrate dev --name init
```
3. Dev server
```bash
pnpm dev
```

## Admin
- Sign in at `/admin/login` using `ADMIN_EMAIL` and `ADMIN_PASSWORD`
- Create entries at `/admin/dashboard/new`

## Recording Live to VOD (optional)
- Requires `ffmpeg` installed on the server
- Record an HLS source into `public/recordings/*.mp4` then update the corresponding entry to VOD with `recordingPath`

Example command:
```bash
ffmpeg -i "https://example.com/live/stream.m3u8" -c copy "public/recordings/STREAM_$(date +%s).mp4"
```

