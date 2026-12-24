"use client";

import { useEffect, useState } from "react";

/**
 * Dosya için blob URL üretir; dosya değişince veya bileşen kaldırılınca URL'yi serbest bırakır.
 * URL ait olduğu dosyayla birlikte saklanır, böylece dosya değiştiği anda eski URL döndürülmez.
 */
export function useObjectUrl(file: File | null | undefined): string | null {
  const [entry, setEntry] = useState<{ file: File; url: string } | null>(null);

  useEffect(() => {
    if (!file) return;
    const url = URL.createObjectURL(file);
    let alive = true;
    queueMicrotask(() => {
      if (alive) setEntry({ file, url });
    });
    return () => {
      alive = false;
      URL.revokeObjectURL(url);
      setEntry((current) => (current?.url === url ? null : current));
    };
  }, [file]);

  return entry && entry.file === file ? entry.url : null;
}
