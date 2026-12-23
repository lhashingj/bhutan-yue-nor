import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Photos are pre-built WebP files in /public/photos (see scripts/make-photos.mjs).
    // The custom loader points next/image at them, so nothing is ever sent to
    // Vercel's image optimizer (/_next/image). Do not set `unoptimized: true`
    // here: it would also remove the responsive srcset.
    loader: "custom",
    loaderFile: "./src/lib/image-loader.ts",
    // Must match the widths the script writes.
    deviceSizes: [640, 1080, 1920],
  },
  async headers() {
    return [
      {
        // File names contain a content hash, so these never change.
        source: "/photos/:file*",
        headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }],
      },
    ];
  },
};

export default nextConfig;
