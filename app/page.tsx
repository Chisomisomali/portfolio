import Link from "next/link";
import { prisma } from "@/lib/db";
import { VideoCard } from "@/components/VideoCard";

export default async function HomePage() {
  const [live, top] = await Promise.all([
    prisma.video.findMany({ where: { status: "PUBLISHED", isLive: true }, orderBy: { startedAt: "desc" }, take: 6 }),
    prisma.video.findMany({
      include: { _count: { select: { views: true } } },
      orderBy: { views: { _count: "desc" } },
      where: { status: "PUBLISHED" },
      take: 6,
    }),
  ]);

  return (
    <div className="space-y-8">
      <section className="rounded-xl bg-card p-6 shadow">
        <h1 className="text-2xl font-semibold">Welcome to Niwel Satelite</h1>
        <p className="mt-2 text-muted-foreground">
          Watch live TV and video on demand. No account required for viewers.
        </p>
      </section>

      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-semibold">Live Now</h2>
          <Link href="/browse/live" className="text-purple-700 hover:underline">See all</Link>
        </div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {live.length === 0 && (
            <div className="rounded-lg border border-border p-4 text-muted-foreground">No live streams yet.</div>
          )}
          {live.map((v) => (
            <VideoCard key={v.id} video={v} />
          ))}
        </div>
      </section>

      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-semibold">Most Viewed</h2>
          <Link href="/browse" className="text-purple-700 hover:underline">Browse all</Link>
        </div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {top.length === 0 && (
            <div className="rounded-lg border border-border p-4 text-muted-foreground">No videos yet.</div>
          )}
          {top.map((v) => (
            <VideoCard key={v.id} video={v} />
          ))}
        </div>
      </section>
    </div>
  );
}
