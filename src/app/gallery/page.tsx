import { Suspense } from "react";
import type { Metadata } from "next";
import FullGallery from "@/components/FullGallery";
import PageBanner from "@/components/PageBanner";
import { BRAND_NAME } from "@/lib/constants";
import { pageMetadata } from "@/lib/seo";
import { GALLERY_PHOTOS, galleryPhoto, isGalleryCategory } from "@/lib/gallery-data";

export const metadata: Metadata = pageMetadata({
  path: "/gallery",
  title: `Photo Gallery | ${BRAND_NAME}`,
  description: `Browse the full photo gallery of ${BRAND_NAME}: dzongs, temples, festivals, wildlife, rivers and villages across Bhutan, with guided journeys led by Tshewang.`,
  image: "/share/gallery.jpg",
  imageAlt: "Looking up from a Bhutanese dzong courtyard",
});

export default async function GalleryPage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const { category } = await searchParams;
  const initialCategory = isGalleryCategory(category) ? category : "all";

  return (
    <div className="bg-cream-50">
      <PageBanner
        eyebrow="Full Gallery"
        title="Glimpses of Bhutan"
        image={galleryPhoto("dzong-courtyard-lookup-1").image}
        imageAlt="Looking up at the tiered, carved rooftops of a dzong courtyard"
      >
        <p>
          {GALLERY_PHOTOS.length} photographs from the road — dzongs and temples, festivals and
          guests, wildlife, rivers and villages.
        </p>
      </PageBanner>

      <Suspense fallback={null}>
        <FullGallery initialCategory={initialCategory} />
      </Suspense>
    </div>
  );
}
