"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { Expand, Images, X } from "lucide-react";

type GalleryItem = {
  src: string;
  alt: string;
  span?: string;
};

const GALLERY: GalleryItem[] = [
  {
    src: "/images/punakha-dzong-riverside-dusk.jpg",
    alt: "Punakha Dzong beside the Pho Chhu river at dusk, framed by blooming jacaranda trees",
    span: "sm:col-span-2 sm:row-span-2",
  },
  {
    src: "/images/tigers-nest-monastery-close.jpg",
    alt: "Taktsang Palphug Monastery (Tiger's Nest) clinging to the cliffside in Paro",
  },
  {
    src: "/images/khamsum-yulley-namgyal-chorten.jpg",
    alt: "Khamsum Yulley Namgyal Chorten temple near Punakha",
  },
  {
    src: "/images/buddha-dordenma-statue-thimphu.jpg",
    alt: "The Great Buddha Dordenma statue overlooking Thimphu valley",
    span: "sm:row-span-2",
  },
  {
    src: "/images/punakha-dzong-cantilever-bridge.jpg",
    alt: "Punakha Dzong and its traditional wooden cantilever bridge",
  },
  {
    src: "/images/national-memorial-chorten-thimphu.jpg",
    alt: "The National Memorial Chorten in Thimphu",
  },
  {
    src: "/images/dochula-108-chortens-1.jpg",
    alt: "The 108 memorial chortens at Dochula Pass",
    span: "sm:col-span-2",
  },
  {
    src: "/images/takin-national-animal-bhutan.jpg",
    alt: "Takin, the national animal of Bhutan, at the Motithang preserve",
  },
  {
    src: "/images/punakha-dzong-night-illuminated.jpg",
    alt: "Punakha Dzong illuminated at night",
  },
  {
    src: "/images/river-rafting-guide-group.jpg",
    alt: "Guided river rafting excursion on the Mo Chhu river",
    span: "sm:col-span-2",
  },
  {
    src: "/images/bhutanese-tsechu-festival.jpg",
    alt: "Masked dancers and locals in traditional dress at a Bhutanese tsechu festival",
  },
  {
    src: "/images/hillside-lhakhang-prayer-flags.jpg",
    alt: "A hillside lhakhang surrounded by colourful prayer flags",
  },
];

export default function Gallery() {
  const [active, setActive] = useState<GalleryItem | null>(null);

  return (
    <section id="gallery" className="relative bg-navy-950 py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-2xl text-center"
        >
          <span className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-300">
            Gallery
          </span>
          <h2 className="mt-3 font-display text-3xl font-bold text-cream-50 sm:text-4xl">
            Glimpses of Bhutan
          </h2>
          <p className="mt-4 text-base leading-relaxed text-cream-100/75">
            Dzongs, monasteries, festivals, and the landscapes Tshewang shares with every traveler.
          </p>
        </motion.div>

        <div className="mt-8 flex justify-center">
          <Link
            href="/gallery"
            className="inline-flex items-center gap-2 rounded-full border border-gold-400/40 bg-gold-400/10 px-6 py-3 text-sm font-semibold text-gold-300 transition-colors hover:bg-gold-400/20"
          >
            <Images size={17} />
            View Full Gallery
          </Link>
        </div>

        <div className="mt-16 grid auto-rows-[180px] grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
          {GALLERY.map((item, index) => (
            <motion.button
              key={item.src}
              type="button"
              onClick={() => setActive(item)}
              initial={{ opacity: 0, scale: 0.96 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.4, delay: (index % 8) * 0.05 }}
              className={`group relative overflow-hidden rounded-xl bg-navy-900 ${item.span ?? ""}`}
            >
              <Image
                src={item.src}
                alt={item.alt}
                fill
                sizes="(min-width: 1024px) 25vw, 50vw"
                className="object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy-950/70 via-navy-950/0 to-navy-950/0 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
              <span className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-navy-950/70 text-cream-50 opacity-0 backdrop-blur-sm transition-opacity duration-300 group-hover:opacity-100">
                <Expand size={15} />
              </span>
            </motion.button>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {active && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] flex items-center justify-center bg-navy-950/90 p-4 backdrop-blur-sm"
            onClick={() => setActive(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.25 }}
              className="relative aspect-[4/3] w-full max-w-4xl overflow-hidden rounded-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <Image
                src={active.src}
                alt={active.alt}
                fill
                sizes="(min-width: 1024px) 900px, 95vw"
                className="object-contain bg-navy-950"
              />
              <button
                type="button"
                onClick={() => setActive(null)}
                aria-label="Close preview"
                className="absolute right-3 top-3 flex h-10 w-10 items-center justify-center rounded-full bg-navy-950/80 text-cream-50 hover:bg-navy-950"
              >
                <X size={20} />
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
