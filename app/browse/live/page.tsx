import { prisma } from "@/lib/db";
import { VideoCard } from "@/components/VideoCard";

export default async function LiveBrowsePage() {
  const live = await prisma.video.findMany({
    where: { status: "PUBLISHED", isLive: true },
    orderBy: { startedAt: "desc" },
    take: 30,
  });
  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-semibold">Live Now</h1>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {live.length === 0 && (
          <div className="rounded-lg border border-border p-4 text-muted-foreground">No live streams yet.</div>
        )}
        {live.map((v) => (
          <VideoCard key={v.id} video={v} />
        ))}
      </div>
    </div>
  );
}
