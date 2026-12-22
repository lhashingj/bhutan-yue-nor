"use client";

import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { posterSrc, videoSrc } from "@/lib/media";

/**
 * Background clip for a page banner. Shows the poster first, loads the video
 * only once the banner is on screen, and never plays with reduced motion.
 */
export default function BannerVideo({ slug, alt }: { slug: string; alt: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const reduce = useReducedMotion();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), {
      threshold: 0.2,
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const play = visible && !reduce;

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (play) el.play().catch(() => {});
    else el.pause();
  }, [play]);

  return (
    <video
      ref={ref}
      src={visible && !reduce ? videoSrc(slug) : undefined}
      poster={posterSrc(slug)}
      muted
      loop
      playsInline
      preload="none"
      aria-label={alt}
      className="h-full w-full object-cover"
    />
  );
}
