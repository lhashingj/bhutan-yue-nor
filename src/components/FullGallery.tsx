"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import { useSearchParams } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Expand } from "lucide-react";
import Lightbox, { useLightbox } from "@/components/Lightbox";
import {
  GALLERY_CATEGORIES,
  GALLERY_PHOTOS,
  isGalleryCategory,
  photoShape,
  type GalleryCategorySlug,
} from "@/lib/gallery-data";

type Filter = GalleryCategorySlug | "all";

/** Photos shown first; "Load more" adds this many each time. */
const PAGE_SIZE = 24;
/** Tiles that load straight away, with the page. */
const FIRST_SCREEN = 6;

const SPAN = {
  tall: "row-span-2",
  wide: "col-span-2",
  landscape: "",
} as const;

export default function FullGallery({ initialCategory }: { initialCategory: Filter }) {
  const searchParams = useSearchParams();
  const param = searchParams?.get("category");
  const category: Filter = searchParams ? (isGalleryCategory(param) ? param : "all") : initialCategory;
  const { index, setIndex, open, close } = useLightbox();

  // The banner photo and the first screenful load first; the other tiles start once the page has
  // finished loading (and then still load lazily as they near the screen).
  const [settled, setSettled] = useState(false);
  useEffect(() => {
    if (document.readyState === "complete") {
      const t = setTimeout(() => setSettled(true), 0);
      return () => clearTimeout(t);
    }
    const done = () => setSettled(true);
    window.addEventListener("load", done, { once: true });
    return () => window.removeEventListener("load", done);
  }, []);
  const filterBarRef = useRef<HTMLDivElement>(null);

  // Keep the chosen filter chip in view on narrow screens (e.g. arriving at ?category=rivers).
  useEffect(() => {
    const bar = filterBarRef.current;
    const chip = bar?.querySelector<HTMLElement>('[aria-pressed="true"]');
    if (!bar || !chip) return;
    const target = chip.offsetLeft - (bar.clientWidth - chip.offsetWidth) / 2;
    bar.scrollTo({ left: Math.max(0, target) });
  }, [category]);

  const allInCategory = useMemo(
    () => (category === "all" ? GALLERY_PHOTOS : GALLERY_PHOTOS.filter((p) => p.category === category)),
    [category]
  );

  // How many photos are showing. It starts again from the first page whenever the filter changes.
  const [loaded, setLoaded] = useState({ category, count: PAGE_SIZE });
  const count = loaded.category === category ? loaded.count : PAGE_SIZE;
  const photos = useMemo(() => allInCategory.slice(0, count), [allInCategory, count]);
  const remaining = allInCategory.length - photos.length;

  const counts = useMemo(() => {
    const map: Record<string, number> = { all: GALLERY_PHOTOS.length };
    GALLERY_CATEGORIES.forEach((c) => {
      map[c.slug] = GALLERY_PHOTOS.filter((p) => p.category === c.slug).length;
    });
    return map;
  }, []);

  // The filter lives in the address (/gallery?category=wildlife), so it can be shared and Back works.
  const choose = (next: Filter) => {
    if (next === category) return;
    const url = next === "all" ? "/gallery" : `/gallery?category=${next}`;
    window.history.pushState(null, "", url);
  };

  const filters: { slug: Filter; label: string }[] = [
    { slug: "all", label: "All photos" },
    ...GALLERY_CATEGORIES.map((c) => ({ slug: c.slug, label: c.label })),
  ];
  const active = GALLERY_CATEGORIES.find((c) => c.slug === category);

  return (
    <div className="pb-24">
      <div className="sticky top-[4.25rem] z-30 border-b border-navy-900/10 bg-cream-50/92 backdrop-blur-md sm:top-[4.5rem]">
        <div
          ref={filterBarRef}
          role="group"
          aria-label="Filter photos by theme"
          className="no-scrollbar mx-auto flex max-w-7xl gap-2 overflow-x-auto px-4 py-3 sm:px-6 lg:px-8"
        >
          {filters.map((f) => {
            const selected = f.slug === category;
            return (
              <button
                key={f.slug}
                type="button"
                onClick={() => choose(f.slug)}
                aria-pressed={selected}
                className={`relative inline-flex min-h-11 shrink-0 items-center gap-2 rounded-full px-4 text-base font-semibold transition-colors duration-200 ${
                  selected ? "text-ink-fixed" : "text-navy-800 hover:bg-navy-950/5"
                }`}
              >
                {selected && (
                  <motion.span
                    layoutId="gallery-filter"
                    className="absolute inset-0 -z-0 rounded-full bg-gold-400"
                    transition={{ type: "spring", stiffness: 400, damping: 34 }}
                  />
                )}
                <span className="relative">{f.label}</span>
                <span
                  className={`relative text-[0.8125rem] tabular-nums ${selected ? "text-ink-fixed/80" : "text-navy-800/80"}`}
                >
                  {counts[f.slug]}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 pt-10 sm:px-6 lg:px-8">
        <p className="mb-6 text-base text-navy-800/85" aria-live="polite">
          <span className="font-semibold text-navy-950">
            {allInCategory.length} photograph{allInCategory.length === 1 ? "" : "s"}
          </span>
          {remaining > 0 ? ` · showing ${photos.length}` : ""}
          {active ? ` · ${active.blurb}` : " · Every theme, from cliffside temples to rice terraces."}
        </p>

        <motion.ul
          layout
          className="grid grid-flow-dense auto-rows-[9rem] grid-cols-2 gap-3 sm:auto-rows-[11rem] sm:grid-cols-3 sm:gap-4 lg:auto-rows-[13rem] lg:grid-cols-4"
        >
          <AnimatePresence initial={false} mode="popLayout">
            {photos.map((photo, i) => (
              <motion.li
                key={photo.id}
                layout
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                className={SPAN[photoShape(photo)]}
              >
                <button
                  type="button"
                  onClick={(e) => open(i, e.currentTarget)}
                  aria-label={`Open photo ${i + 1} of ${allInCategory.length}: ${photo.alt}`}
                  className="on-dark group relative block h-full w-full overflow-hidden rounded-xl bg-deep text-left"
                >
                  {(i < FIRST_SCREEN || settled) && (
                  <Image
                    src={photo.image}
                    alt={photo.alt}
                    fill
                    placeholder="blur"
                    sizes={
                      photoShape(photo) === "wide"
                        ? "(min-width: 1280px) 600px, (min-width: 1024px) 50vw, (min-width: 640px) 66vw, 100vw"
                        : "(min-width: 1280px) 292px, (min-width: 1024px) 25vw, (min-width: 640px) 33vw, 50vw"
                    }
                    className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
                  />
                  )}
                  <span className="absolute inset-0 bg-gradient-to-t from-navy-950/85 via-navy-950/10 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100" />
                  <span className="absolute inset-x-0 bottom-0 translate-y-2 line-clamp-3 p-3 text-base leading-snug text-cream-50 opacity-0 transition-[opacity,transform] duration-300 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100 sm:text-base">
                    {photo.caption}
                  </span>
                  <span className="absolute right-2 top-2 flex h-8 w-8 items-center justify-center rounded-full bg-navy-950/60 text-cream-50 opacity-0 backdrop-blur-sm transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100">
                    <Expand size={14} />
                  </span>
                </button>
              </motion.li>
            ))}
          </AnimatePresence>
        </motion.ul>

        {remaining > 0 && (
          <div className="mt-10 flex flex-col items-center gap-3">
            <button
              type="button"
              onClick={() => setLoaded({ category, count: count + PAGE_SIZE })}
              className="btn btn-primary"
            >
              Load more photos
            </button>
            <p className="text-base text-navy-800/85">
              {remaining} more photograph{remaining === 1 ? "" : "s"} to see
            </p>
          </div>
        )}
      </div>

      <Lightbox photos={photos} index={index} onClose={close} onIndexChange={setIndex} />
    </div>
  );
}
