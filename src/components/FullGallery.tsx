"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import { GALLERY_CATEGORIES, GALLERY_PHOTOS, type GalleryPhoto } from "@/lib/gallery-data";

export default function FullGallery() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const grouped = useMemo(
    () =>
      GALLERY_CATEGORIES.map((category) => ({
        category,
        photos: GALLERY_PHOTOS.filter((p) => p.category === category),
      })),
    []
  );

  const active: GalleryPhoto | null = activeIndex !== null ? GALLERY_PHOTOS[activeIndex] : null;

  const showPrev = () =>
    setActiveIndex((i) => (i === null ? null : (i - 1 + GALLERY_PHOTOS.length) % GALLERY_PHOTOS.length));
  const showNext = () =>
    setActiveIndex((i) => (i === null ? null : (i + 1) % GALLERY_PHOTOS.length));

  return (
    <div className="mx-auto max-w-7xl px-4 pb-24 sm:px-6 lg:px-8">
      {grouped.map(({ category, photos }) => (
        <section key={category} className="mt-16 first:mt-0">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5 }}
            className="mb-6 flex items-baseline justify-between gap-4"
          >
            <h2 className="font-display text-xl font-bold text-navy-950 sm:text-2xl">
              {category}
            </h2>
            <span className="text-xs font-medium uppercase tracking-wide text-navy-800/50">
              {photos.length} photo{photos.length === 1 ? "" : "s"}
            </span>
          </motion.div>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4">
            {photos.map((photo) => {
              const globalIndex = GALLERY_PHOTOS.indexOf(photo);
              return (
                <motion.button
                  key={photo.src}
                  type="button"
                  onClick={() => setActiveIndex(globalIndex)}
                  initial={{ opacity: 0, scale: 0.96 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 0.35 }}
                  className="group relative flex aspect-[4/3] flex-col overflow-hidden rounded-xl bg-navy-900 text-left shadow-sm"
                >
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    fill
                    sizes="(min-width: 1024px) 23vw, (min-width: 640px) 30vw, 48vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-950/85 via-navy-950/10 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                  <p className="absolute inset-x-0 bottom-0 translate-y-2 p-3 text-xs leading-snug text-cream-50 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                    {photo.caption}
                  </p>
                  <span className="absolute right-2 top-2 flex h-7 w-7 items-center justify-center rounded-full bg-navy-950/70 text-cream-50 opacity-0 backdrop-blur-sm transition-opacity duration-300 group-hover:opacity-100">
                    <Expand size={13} />
                  </span>
                </motion.button>
              );
            })}
          </div>
        </section>
      ))}

      <AnimatePresence>
        {active && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] flex items-center justify-center bg-navy-950/90 p-4 backdrop-blur-sm"
            onClick={() => setActiveIndex(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.25 }}
              className="relative w-full max-w-4xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl">
                <Image
                  src={active.src}
                  alt={active.alt}
                  fill
                  sizes="(min-width: 1024px) 900px, 95vw"
                  className="object-contain bg-navy-950"
                  priority
                />
              </div>
              <p className="mt-3 text-center text-sm text-cream-100/90">{active.caption}</p>

              <button
                type="button"
                onClick={() => setActiveIndex(null)}
                aria-label="Close preview"
                className="absolute -top-3 right-0 flex h-10 w-10 items-center justify-center rounded-full bg-navy-950/90 text-cream-50 hover:bg-navy-900 sm:-right-3 sm:-top-3"
              >
                <X size={20} />
              </button>
              <button
                type="button"
                onClick={showPrev}
                aria-label="Previous photo"
                className="absolute left-1 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-navy-950/70 text-cream-50 hover:bg-navy-900 sm:-left-4"
              >
                <ChevronLeft size={20} />
              </button>
              <button
                type="button"
                onClick={showNext}
                aria-label="Next photo"
                className="absolute right-1 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-navy-950/70 text-cream-50 hover:bg-navy-900 sm:-right-4"
              >
                <ChevronRight size={20} />
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
