import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/constants";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/gallery", "/festival-calendar"].map((path) => ({
    url: `${SITE_URL}${path}`,
    lastModified: new Date("2026-12-24"),
  }));
}
