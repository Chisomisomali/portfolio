import { prisma } from "@/lib/db";
import { VideoCard } from "@/components/VideoCard";

export default async function BrowsePage() {
  const videos = await prisma.video.findMany({
    where: { status: "PUBLISHED" },
    orderBy: { createdAt: "desc" },
    take: 30,
  });
  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-semibold">Browse Videos</h1>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {videos.length === 0 && (
          <div className="rounded-lg border border-border p-4 text-muted-foreground">No videos yet.</div>
        )}
        {videos.map((v) => (
          <VideoCard key={v.id} video={v} />
        ))}
      </div>
    </div>
  );
}
