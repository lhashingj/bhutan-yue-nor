"use client";

import manifest from "./photo-manifest.json";

type Entry = { hash: string; widths: number[] };
const PHOTOS = manifest as Record<string, Entry>;

/**
 * Image loader for next/image. Photos are imported from src/assets/images, so
 * `src` looks like /_next/static/media/<name>.<hash>.jpg. This maps it to the
 * pre-built WebP file that is the smallest one at least `width` wide (or the
 * largest there is). Everything is a plain static file: nothing goes through
 * /_next/image, so no Vercel image-optimization quota is used.
 */
export default function photoLoader({ src, width }: { src: string; width: number; quality?: number }) {
  const id = /\/([a-z0-9-]+)\.[a-z0-9_-]{6,}\.jpe?g$/i.exec(src.split("?")[0])?.[1];
  const entry = id ? PHOTOS[id] : undefined;
  if (!entry) {
    // A photo with no pre-built copy would send the full-size original to visitors.
    if (/\.jpe?g$/i.test(src.split("?")[0])) throw new Error(`No pre-built WebP for ${src}. Run: npm run photos`);
    return src; // logos and other small static assets
  }
  const w = entry.widths.find((x) => x >= width) ?? entry.widths[entry.widths.length - 1];
  return `/photos/${id}-${w}.${entry.hash}.webp`;
}
