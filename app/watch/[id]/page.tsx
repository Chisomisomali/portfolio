import { prisma } from "@/lib/prisma";
import { notFound } from "next/navigation";
import HlsVideo from "@/components/HlsVideo";
import IncrementView from "@/components/IncrementView";

function YouTubeEmbed({ url }: { url: string }) {
  const videoIdMatch = url.match(/[?&]v=([^&]+)/) || url.match(/youtu\.be\/([^?]+)/);
  const videoId = videoIdMatch ? videoIdMatch[1] : null;
  if (!videoId) return <p>Invalid YouTube URL</p>;
  return (
    <div className="aspect-video w-full">
      <iframe
        className="h-full w-full rounded-lg"
        src={`https://www.youtube.com/embed/${videoId}`}
        title="YouTube video player"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        referrerPolicy="strict-origin-when-cross-origin"
        allowFullScreen
      />
    </div>
  );
}

function HlsPlayer({ src }: { src: string }) {
  // Prefer native HLS (Safari). Most modern browsers support HLS via MSE too.
  return (
    <video
      className="w-full rounded-lg border"
      controls
      playsInline
      preload="metadata"
      src={src}
    />
  );
}

export default async function WatchPage({ params }: { params: { id: string } }) {
  const video = await prisma.video.findUnique({ where: { id: params.id } });
  if (!video || !video.isPublic) return notFound();

  return (
    <div className="space-y-6">
      <div className="card p-4">
        <h2 className="text-xl font-semibold">{video.title}</h2>
        <p className="text-sm text-gray-600">Views: {video.viewCount}</p>
      </div>

      <IncrementView id={video.id} />

      {video.type === "YOUTUBE" ? (
        <YouTubeEmbed url={video.sourceUrl} />
      ) : (
        <HlsVideo src={video.sourceUrl} />
      )}

      {video.description && (
        <div className="card p-4">
          <p className="text-gray-700">{video.description}</p>
        </div>
      )}
    </div>
  );
}
