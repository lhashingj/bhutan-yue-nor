import type { Metadata } from "next";
import FullGallery from "@/components/FullGallery";
import { BRAND_NAME } from "@/lib/constants";
import { GALLERY_PHOTOS } from "@/lib/gallery-data";

export const metadata: Metadata = {
  title: `Photo Gallery | ${BRAND_NAME}`,
  description:
    "Browse the full photo gallery of Bhutan Yue Nor Tours and Travel — dzongs, monasteries, festivals, rivers, and guided journeys across Bhutan led by Tshewang.",
};

export default function GalleryPage() {
  return (
    <div className="bg-cream-50">
      <section className="relative overflow-hidden bg-navy-950 pb-16 pt-32 sm:pb-20 sm:pt-40">
        <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          <span className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-300">
            Full Gallery
          </span>
          <h1 className="mt-3 font-display text-3xl font-bold text-cream-50 sm:text-5xl">
            Glimpses of Bhutan
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-cream-100/75">
            {GALLERY_PHOTOS.length} photographs from the road — dzongs and monasteries, sacred
            chortens, rivers and mountains, and the guided journeys Tshewang shares with every
            traveler.
          </p>
        </div>
      </section>

      <div className="pt-16 sm:pt-20">
        <FullGallery />
      </div>
    </div>
  );
}
