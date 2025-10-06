"use client";

import { useState } from "react";

export function AdminCreateVideoForm() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [sourceUrl, setSourceUrl] = useState("");
  const [thumbnailUrl, setThumbnailUrl] = useState("");
  const [kind, setKind] = useState<"LIVE" | "VOD">("LIVE");
  const [isYouTube, setIsYouTube] = useState(false);
  const [saving, setSaving] = useState(false);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    const res = await fetch("/api/videos", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title, description, sourceUrl, kind, isYouTube, thumbnailUrl }),
    });
    setSaving(false);
    if (res.ok) {
      setTitle(""); setDescription(""); setSourceUrl(""); setThumbnailUrl("");
      window.location.reload();
    } else {
      alert("Failed to create video");
    }
  }

  return (
    <form onSubmit={onSubmit} className="space-y-3 rounded border border-border p-4">
      <h2 className="text-lg font-semibold">Create Video</h2>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div>
          <label className="block text-sm">Title</label>
          <input className="w-full rounded border border-border px-3 py-2" value={title} onChange={(e) => setTitle(e.target.value)} required />
        </div>
        <div>
          <label className="block text-sm">Kind</label>
          <select className="w-full rounded border border-border px-3 py-2" value={kind} onChange={(e) => setKind(e.target.value as any)}>
            <option value="LIVE">LIVE</option>
            <option value="VOD">VOD</option>
          </select>
        </div>
        <div className="sm:col-span-2">
          <label className="block text-sm">Source URL</label>
          <input className="w-full rounded border border-border px-3 py-2" value={sourceUrl} onChange={(e) => setSourceUrl(e.target.value)} required />
        </div>
        <div className="sm:col-span-2">
          <label className="block text-sm">Thumbnail URL (optional)</label>
          <input className="w-full rounded border border-border px-3 py-2" value={thumbnailUrl} onChange={(e) => setThumbnailUrl(e.target.value)} />
        </div>
        <div className="sm:col-span-2">
          <label className="inline-flex items-center gap-2 text-sm">
            <input type="checkbox" checked={isYouTube} onChange={(e) => setIsYouTube(e.target.checked)} />
            Is YouTube
          </label>
        </div>
        <div className="sm:col-span-2">
          <label className="block text-sm">Description</label>
          <textarea className="w-full rounded border border-border px-3 py-2" rows={3} value={description} onChange={(e) => setDescription(e.target.value)} />
        </div>
      </div>
      <button className="brand-btn" type="submit" disabled={saving}>{saving ? "Saving..." : "Create"}</button>
    </form>
  );
}
