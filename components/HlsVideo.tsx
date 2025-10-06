"use client";

import Hls from "hls.js";
import { useEffect, useRef } from "react";

export default function HlsVideo({ src, poster }: { src: string; poster?: string }) {
  const videoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const canUseNativeHls = video.canPlayType("application/vnd.apple.mpegurl");
    if (canUseNativeHls) {
      video.src = src;
      return;
    }

    if (Hls.isSupported()) {
      const hls = new Hls({ maxBufferLength: 30 });
      hls.loadSource(src);
      hls.attachMedia(video);
      return () => {
        hls.destroy();
      };
    } else {
      // Fallback: try setting src anyway
      video.src = src;
    }
  }, [src]);

  return (
    <video ref={videoRef} className="w-full rounded-lg border" controls playsInline preload="metadata" poster={poster} />
  );
}
