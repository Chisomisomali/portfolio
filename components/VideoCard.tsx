import Link from "next/link";
import type { Video } from "@/app/generated/prisma";

export function VideoCard({ video }: { video: Video }) {
  return (
    <Link href={`/watch/${video.id}`} className="block rounded-lg border border-border shadow hover:shadow-md">
      <div className="aspect-video w-full overflow-hidden rounded-t-lg bg-black">
        {/* Thumbnail could be added; fallback is black box */}
        {video.thumbnailUrl ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={video.thumbnailUrl} alt={video.title} className="h-full w-full object-cover" />
        ) : null}
      </div>
      <div className="p-3">
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <span className="rounded bg-yellow-400/20 px-2 py-0.5 text-yellow-800">{video.kind}</span>
          {video.isLive ? <span className="rounded bg-purple-700/20 px-2 py-0.5 text-purple-800">LIVE</span> : null}
        </div>
        <h3 className="mt-1 line-clamp-2 font-medium">{video.title}</h3>
      </div>
    </Link>
  );
}
