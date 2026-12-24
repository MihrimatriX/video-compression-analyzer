import { readFileSync } from "node:fs";
import type { NextConfig } from "next";

// FFmpeg.wasm CDN yedeği, kurulu @ffmpeg/core ile aynı sürümü kullanmalı
const { version: ffmpegCoreVersion } = JSON.parse(
  readFileSync("node_modules/@ffmpeg/core/package.json", "utf8"),
) as { version: string };

const nextConfig: NextConfig = {
  output: "export",
  // GitHub Pages proje sayfası alt dizinde sunulur (/repo-adi); Electron/Docker için boş kalır.
  basePath: process.env.NEXT_PUBLIC_BASE_PATH || undefined,
  env: {
    NEXT_PUBLIC_FFMPEG_CORE_VERSION: ffmpegCoreVersion,
  },
  images: {
    unoptimized: true,
  },
  webpack: (config, { isServer }) => {
    if (!isServer) {
      config.resolve.fallback = {
        ...config.resolve.fallback,
        fs: false,
        path: false,
        crypto: false,
      };
    }
    return config;
  },
  // Turbopack config for Next.js 16+ (empty config to silence warning)
  turbopack: {},
};

export default nextConfig;
