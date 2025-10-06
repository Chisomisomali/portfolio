"use client";

import { useEffect } from "react";

export default function IncrementView({ id }: { id: string }) {
  useEffect(() => {
    fetch(`/api/videos/${id}/view`, { method: "POST" }).catch(() => {});
  }, [id]);
  return null;
}
