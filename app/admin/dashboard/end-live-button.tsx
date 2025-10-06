"use client";

export function EndLiveButton({ id }: { id: string }) {
  async function endLive() {
    const res = await fetch(`/api/videos/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ type: "VOD", isLive: false }),
    });
    if (!res.ok) alert("Failed to end live");
    else location.reload();
  }
  return (
    <button className="btn btn-primary" onClick={endLive}>End Live (save as VOD)</button>
  );
}
