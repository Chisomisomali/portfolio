"use client";

import { useTransition } from "react";

export function AdminVideoRow({ video }: { video: any }) {
  const [isPending, startTransition] = useTransition();

  function endLive() {
    startTransition(async () => {
      const res = await fetch(`/api/videos/${video.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "endLive" }),
      });
      if (res.ok) window.location.reload();
    });
  }

  return (
    <div className="flex items-center justify-between rounded border border-border p-3">
      <div>
        <div className="font-medium">{video.title}</div>
        <div className="text-sm text-muted-foreground">{video.kind} {video.isLive ? "• LIVE" : ""}</div>
      </div>
      {video.isLive ? (
        <button className="brand-btn" onClick={endLive} disabled={isPending}>{isPending ? "Ending..." : "End Live & Save as VOD"}</button>
      ) : null}
    </div>
  );
}
