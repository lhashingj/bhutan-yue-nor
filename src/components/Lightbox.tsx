"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image, { getImageProps } from "next/image";
import { AnimatePresence, motion, type PanInfo } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import type { GalleryPhoto } from "@/lib/gallery-data";

/** Open/close state for a viewer, returning focus to the photo that opened it. */
export function useLightbox() {
  const [index, setIndex] = useState<number | null>(null);
  const triggerRef = useRef<HTMLElement | null>(null);

  const open = useCallback((i: number, trigger: HTMLElement) => {
    triggerRef.current = trigger;
    setIndex(i);
  }, []);

  const close = useCallback(() => {
    setIndex(null);
    const trigger = triggerRef.current;
    requestAnimationFrame(() => trigger?.focus({ preventScroll: true }));
  }, []);

  return { index, setIndex, open, close };
}

const VIEWER_SIZES = "100vw";

export default function Lightbox({
  photos,
  index,
  onClose,
  onIndexChange,
}: {
  photos: GalleryPhoto[];
  index: number | null;
  onClose: () => void;
  onIndexChange: (i: number) => void;
}) {
  return (
    <AnimatePresence>
      {index !== null && photos[index] && (
        <Viewer
          photos={photos}
          index={index}
          onClose={onClose}
          onIndexChange={onIndexChange}
        />
      )}
    </AnimatePresence>
  );
}

function Viewer({
  photos,
  index,
  onClose,
  onIndexChange,
}: {
  photos: GalleryPhoto[];
  index: number;
  onClose: () => void;
  onIndexChange: (i: number) => void;
}) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const [direction, setDirection] = useState(0);
  const photo = photos[index];
  const total = photos.length;

  // Fetch only the photos on either side of this one, ready for the next swipe.
  useEffect(() => {
    if (total < 2) return;
    [(index + 1) % total, (index - 1 + total) % total].forEach((i) => {
      const { props } = getImageProps({ src: photos[i].image, alt: "", fill: true, sizes: VIEWER_SIZES });
      const img = new window.Image();
      img.sizes = props.sizes ?? "";
      img.srcset = props.srcSet ?? "";
      img.src = props.src;
    });
  }, [index, total, photos]);

  const go = useCallback(
    (delta: 1 | -1) => {
      setDirection(delta);
      onIndexChange((index + delta + total) % total);
    },
    [index, total, onIndexChange]
  );

  useEffect(() => {
    closeRef.current?.focus();
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      else if (e.key === "ArrowRight") go(1);
      else if (e.key === "ArrowLeft") go(-1);
      else if (e.key === "Tab" && dialogRef.current) {
        const focusable = Array.from(
          dialogRef.current.querySelectorAll<HTMLElement>("button")
        ).filter((el) => el.offsetParent !== null);
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [go, onClose]);

  const onDragEnd = (_: unknown, info: PanInfo) => {
    if (info.offset.x < -70 || info.velocity.x < -400) go(1);
    else if (info.offset.x > 70 || info.velocity.x > 400) go(-1);
  };

  return (
    <motion.div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-label="Photo viewer"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
      className="on-dark fixed inset-0 z-[80] flex flex-col overscroll-contain bg-navy-950/97 backdrop-blur-sm"
    >
      <div className="flex items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <p className="font-display text-base tabular-nums text-cream-100/80" aria-live="polite">
          <span className="text-gold-300">{index + 1}</span> / {total}
        </p>
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label="Close viewer"
          className="flex h-11 w-11 items-center justify-center rounded-full bg-cream-50/10 text-cream-50 transition-colors duration-200 hover:bg-cream-50/20"
        >
          <X size={22} />
        </button>
      </div>

      <div className="relative flex-1 overflow-hidden" onClick={onClose}>
        <AnimatePresence initial={false} custom={direction} mode="popLayout">
          <motion.div
            key={photo.id}
            custom={direction}
            initial={{ opacity: 0, x: direction * 60 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: direction * -60 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            drag={total > 1 ? "x" : false}
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.5}
            onDragEnd={onDragEnd}
            className="absolute inset-0 touch-pan-y px-2 sm:px-20"
          >
            <Image
              src={photo.image}
              alt={photo.alt}
              fill
              placeholder="blur"
              loading="eager"
              fetchPriority="high"
              sizes={VIEWER_SIZES}
              draggable={false}
              onClick={(e) => e.stopPropagation()}
              className="object-contain"
            />
          </motion.div>
        </AnimatePresence>

        {total > 1 && (
          <>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                go(-1);
              }}
              aria-label="Previous photo"
              className="absolute left-3 top-1/2 hidden h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-navy-950/70 text-cream-50 transition-colors duration-200 hover:bg-navy-800 sm:flex"
            >
              <ChevronLeft size={24} />
            </button>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                go(1);
              }}
              aria-label="Next photo"
              className="absolute right-3 top-1/2 hidden h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-navy-950/70 text-cream-50 transition-colors duration-200 hover:bg-navy-800 sm:flex"
            >
              <ChevronRight size={24} />
            </button>
          </>
        )}
      </div>

      <div className="flex items-center gap-3 px-4 pb-6 pt-4 sm:px-6">
        {total > 1 && (
          <button
            type="button"
            onClick={() => go(-1)}
            aria-label="Previous photo"
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-cream-50/10 text-cream-50 sm:hidden"
          >
            <ChevronLeft size={22} />
          </button>
        )}
        <p className="mx-auto max-w-3xl flex-1 text-center text-base leading-relaxed text-cream-100/90 sm:text-base">
          {photo.caption}
        </p>
        {total > 1 && (
          <button
            type="button"
            onClick={() => go(1)}
            aria-label="Next photo"
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-cream-50/10 text-cream-50 sm:hidden"
          >
            <ChevronRight size={22} />
          </button>
        )}
      </div>
    </motion.div>
  );
}
