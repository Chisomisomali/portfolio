import Link from "next/link";
import { prisma } from "@/lib/db";
import { AdminCreateVideoForm } from "@/components/AdminCreateVideoForm";
import { AdminVideoRow } from "@/components/AdminVideoRow";

export default async function AdminDashboard() {
  const [videos, top] = await Promise.all([
    prisma.video.findMany({ orderBy: { createdAt: "desc" }, take: 50 }),
    prisma.video.findMany({
      include: { _count: { select: { views: true } } },
      orderBy: { views: { _count: "desc" } },
      take: 5,
    }),
  ]);

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold">Admin Dashboard</h1>
        <form action="/api/admin/logout" method="POST">
          <button className="rounded border border-border px-3 py-1">Logout</button>
        </form>
      </div>

      <AdminCreateVideoForm />

      <section className="space-y-3">
        <h2 className="text-xl font-semibold">Latest Videos</h2>
        {videos.length === 0 && <div className="rounded border border-border p-3 text-muted-foreground">No videos yet.</div>}
        {videos.map((v) => (
          <AdminVideoRow key={v.id} video={v} />
        ))}
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold">Top Viewed</h2>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {top.map((v) => (
            <Link key={v.id} href={`/watch/${v.id}`} className="rounded border border-border p-3 hover:shadow">
              <div className="font-medium">{v.title}</div>
              <div className="text-sm text-muted-foreground">Views: {v._count.views}</div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
