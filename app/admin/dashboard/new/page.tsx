"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function NewVideoPage() {
  const router = useRouter();
  const [form, setForm] = useState({
    title: "",
    description: "",
    sourceUrl: "",
    type: "LIVE" as "LIVE" | "VOD" | "YOUTUBE",
    isLive: true,
    isPublic: true,
    thumbnailUrl: "",
  });
  const [loading, setLoading] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    const res = await fetch("/api/videos", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
    setLoading(false);
    if (res.ok) {
      router.push("/admin/dashboard");
    } else {
      alert("Failed to create");
    }
  }

  return (
    <div className="mx-auto max-w-2xl card p-6">
      <h2 className="text-xl font-semibold mb-4 text-brand">New Video Entry</h2>
      <form onSubmit={submit} className="space-y-4">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <div className="space-y-1">
            <label>Title</label>
            <input value={form.title} onChange={(e)=>setForm({...form, title: e.target.value})} required />
          </div>
          <div className="space-y-1">
            <label>Type</label>
            <select value={form.type} onChange={(e)=>setForm({...form, type: e.target.value as any, isLive: e.target.value === 'LIVE'})}>
              <option value="LIVE">LIVE</option>
              <option value="VOD">VOD</option>
              <option value="YOUTUBE">YOUTUBE</option>
            </select>
          </div>
        </div>
        <div className="space-y-1">
          <label>Source URL (HLS .m3u8 or YouTube URL)</label>
          <input value={form.sourceUrl} onChange={(e)=>setForm({...form, sourceUrl: e.target.value})} placeholder="https://...m3u8 or https://youtube.com/watch?v=..." required />
        </div>
        <div className="space-y-1">
          <label>Description</label>
          <textarea value={form.description} onChange={(e)=>setForm({...form, description: e.target.value})} />
        </div>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <div className="space-y-1">
            <label>Thumbnail URL (optional)</label>
            <input value={form.thumbnailUrl} onChange={(e)=>setForm({...form, thumbnailUrl: e.target.value})} />
          </div>
          <div className="space-y-1">
            <label>Public</label>
            <select value={String(form.isPublic)} onChange={(e)=>setForm({...form, isPublic: e.target.value === 'true'})}>
              <option value="true">Yes</option>
              <option value="false">No</option>
            </select>
          </div>
        </div>
        <button disabled={loading} className="btn btn-primary" type="submit">{loading ? 'Saving...' : 'Save'}</button>
      </form>
    </div>
  );
}
