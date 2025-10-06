import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { EndLiveButton } from "./end-live-button";

export default async function AdminDashboardPage() {
  const videos = await prisma.video.findMany({ orderBy: { createdAt: "desc" } });
  const mostViewed = await prisma.video.findMany({
    orderBy: { viewCount: "desc" },
    take: 5,
  });

  return (
    <div className="space-y-8">
      <section className="card p-6">
        <h2 className="text-xl font-semibold text-brand">Admin Dashboard</h2>
        <p className="text-sm text-gray-600">Manage live streams and VOD.</p>
        <div className="mt-4 flex gap-2">
          <Link href="/admin/dashboard/new" className="btn btn-primary">New Video Entry</Link>
        </div>
      </section>

      <section className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <div className="card p-4">
          <h3 className="font-semibold mb-2">All Videos</h3>
          <ul className="space-y-2">
            {videos.map((v) => (
              <li key={v.id} className="flex items-center justify-between gap-2">
                <div>
                  <p className="font-medium">{v.title}</p>
                  <p className="text-xs text-gray-600">{v.type} • views: {v.viewCount}</p>
                </div>
                <div className="flex items-center gap-2">
                  {v.type === "LIVE" && <EndLiveButton id={v.id} />}
                  <Link href={`/watch/${v.id}`} className="text-purple-700">Open</Link>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <div className="card p-4">
          <h3 className="font-semibold mb-2">Top Viewed</h3>
          <ul className="space-y-2">
            {mostViewed.map((v) => (
              <li key={v.id} className="flex items-center justify-between">
                <div>
                  <p className="font-medium">{v.title}</p>
                  <p className="text-xs text-gray-600">{v.type} • views: {v.viewCount}</p>
                </div>
                <Link href={`/watch/${v.id}`} className="text-purple-700">Open</Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
}
