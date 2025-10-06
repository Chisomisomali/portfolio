import Link from "next/link";
import { prisma } from "@/lib/prisma";

export default async function HomePage() {
  const [live, vod] = await Promise.all([
    prisma.video.findMany({ where: { isPublic: true, type: "LIVE" }, orderBy: { createdAt: "desc" }, take: 8 }),
    prisma.video.findMany({ where: { isPublic: true, NOT: { type: "LIVE" } }, orderBy: { createdAt: "desc" }, take: 12 }),
  ]);
  return (
    <div className="space-y-8">
      <section className="card p-6">
        <h2 className="text-xl font-bold text-brand">Welcome to Niwel Satelite</h2>
        <p className="mt-2 text-gray-700">
          Watch live TV and video-on-demand without an account. Admins can post
          live streams and VODs, and all live streams are recorded as VOD.
        </p>
      </section>

      <div className="flex flex-wrap gap-4">
        <Link className="btn btn-primary" href="/admin/login">Admin Login</Link>
      </div>

      <section className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <div className="card p-4">
          <h3 className="font-semibold mb-2">Live Now</h3>
          {live.length === 0 ? (
            <p className="text-sm text-gray-600">No live streams</p>
          ) : (
            <ul className="space-y-2">
              {live.map((v) => (
                <li key={v.id} className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">{v.title}</p>
                    <p className="text-xs text-gray-600">Views: {v.viewCount}</p>
                  </div>
                  <Link href={`/watch/${v.id}`} className="text-purple-700">Watch</Link>
                </li>
              ))}
            </ul>
          )}
        </div>
        <div className="card p-4">
          <h3 className="font-semibold mb-2">Video on Demand</h3>
          {vod.length === 0 ? (
            <p className="text-sm text-gray-600">No VOD yet</p>
          ) : (
            <ul className="space-y-2">
              {vod.map((v) => (
                <li key={v.id} className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">{v.title}</p>
                    <p className="text-xs text-gray-600">Views: {v.viewCount} • {v.type}</p>
                  </div>
                  <Link href={`/watch/${v.id}`} className="text-purple-700">Watch</Link>
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>
    </div>
  );
}
