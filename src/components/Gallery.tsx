"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Expand } from "lucide-react";
import Lightbox, { useLightbox } from "@/components/Lightbox";
import { Eyebrow, Reveal } from "@/components/ui";
import { GALLERY_PHOTOS, galleryPhoto, type GalleryPhoto } from "@/lib/gallery-data";

// Widths from the grid: 4 columns inside a 1216px container at the widest.
const TALL = "(min-width: 1280px) 292px, (min-width: 1024px) 25vw, 50vw";
const WIDE = "(min-width: 1280px) 600px, (min-width: 1024px) 50vw, 100vw";

/** Eight strong photos and where each sits in the uneven grid. */
const PICKS: { file: string; span: string; sizes: string; position?: string }[] = [
  { file: "chorten-at-night", span: "row-span-2", sizes: TALL },
  { file: "red-roofed-dzong-river-valley", span: "col-span-2", sizes: WIDE, position: "object-bottom" },
  { file: "golden-langur-on-rocks", span: "row-span-2", sizes: TALL },
  { file: "rice-terraces-farmhouse", span: "col-span-2", sizes: WIDE },
  { file: "dzong-courtyard-orange-gallery", span: "col-span-2", sizes: WIDE },
  { file: "guests-at-buddha-dordenma", span: "row-span-2", sizes: TALL },
  { file: "misty-dzong-winding-road", span: "row-span-2", sizes: TALL },
  { file: "white-chorten-in-mist", span: "col-span-2", sizes: WIDE },
];

const PHOTOS: GalleryPhoto[] = PICKS.map((p) => galleryPhoto(p.file));

export default function Gallery() {
  const { index, setIndex, open, close } = useLightbox();

  return (
    <section id="gallery" aria-labelledby="gallery-title" className="bg-cream-100 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-xl">
            <Eyebrow>Gallery</Eyebrow>
            <h2 id="gallery-title" className="mt-4 font-display text-4xl font-bold leading-tight text-navy-950 sm:text-5xl">
              Glimpses of Bhutan
            </h2>
            <p className="mt-4 text-base leading-relaxed text-navy-800/80">
              Dzongs, monasteries, festivals, and the landscapes Tshewang shares with every traveler.
            </p>
          </div>
          <Link
            href="/gallery"
            className="group inline-flex min-h-12 w-fit items-center gap-2 rounded-full bg-navy-950 px-6 text-sm font-semibold text-cream-50 transition-[background-color,transform] duration-200 hover:-translate-y-0.5 hover:bg-navy-800"
          >
            View all {GALLERY_PHOTOS.length} photos
            <ArrowRight size={17} className="transition-transform duration-200 group-hover:translate-x-1" />
          </Link>
        </Reveal>

        <ul className="mt-12 grid grid-flow-dense auto-rows-[9.5rem] grid-cols-2 gap-3 sm:auto-rows-[12rem] sm:gap-4 lg:grid-cols-4 lg:auto-rows-[14rem]">
          {PHOTOS.map((photo, i) => (
            <Reveal as="li" key={photo.id} delay={(i % 4) * 50} className={PICKS[i].span}>
              <button
                type="button"
                onClick={(e) => open(i, e.currentTarget)}
                aria-label={`Open photo: ${photo.alt}`}
                className="group relative block h-full w-full overflow-hidden rounded-2xl bg-navy-900"
              >
                <Image
                  src={photo.image}
                  alt={photo.alt}
                  fill
                  placeholder="blur"
                  sizes={PICKS[i].sizes}
                  className={`object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105 ${PICKS[i].position ?? ""}`}
                />
                <span className="absolute inset-0 bg-gradient-to-t from-navy-950/70 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100" />
                <span className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-navy-950/60 text-cream-50 opacity-0 backdrop-blur-sm transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100">
                  <Expand size={15} />
                </span>
              </button>
            </Reveal>
          ))}
        </ul>
      </div>

      <Lightbox photos={PHOTOS} index={index} onClose={close} onIndexChange={setIndex} />
    </section>
  );
}
