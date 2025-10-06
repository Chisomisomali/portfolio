import { notFound } from "next/navigation";
import dynamic from "next/dynamic";
import { prisma } from "@/lib/db";

const ReactPlayer = dynamic(() => import("react-player"), { ssr: false });

type Params = { params: { id: string } };

export default async function WatchPage({ params }: Params) {
  const video = await prisma.video.findUnique({ where: { id: params.id } });
  if (!video) return notFound();

  // Best effort view record; don't block render
  await prisma.view.create({ data: { videoId: video.id } }).catch(() => {});

  const isYouTube = video.isYouTube || /youtube|youtu\.be/.test(video.sourceUrl);
  const isHls = /\.m3u8($|\?)/.test(video.sourceUrl);

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-semibold">{video.title}</h1>
      {isYouTube || isHls ? (
        <div className="aspect-video overflow-hidden rounded-lg border border-border">
          <ReactPlayer url={video.sourceUrl} width="100%" height="100%" controls playing={false} />
        </div>
      ) : (
        <video className="aspect-video w-full overflow-hidden rounded-lg border border-border bg-black" controls controlsList="nodownload">
          <source src={video.sourceUrl} />
          Your browser does not support the video tag.
        </video>
      )}
      {video.description ? <p className="text-muted-foreground">{video.description}</p> : null}
    </div>
  );
}
