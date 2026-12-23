import Image, { type StaticImageData } from "next/image";
import type { ReactNode } from "react";
import BannerVideo from "@/components/BannerVideo";

const line = (ms: number) => ({ ["--line-delay" as string]: `${ms}ms` });

function BannerText({ eyebrow, title, children }: { eyebrow: string; title: string; children?: ReactNode }) {
  return (
    <div>
      <p className="hero-line flex items-center gap-3 text-[0.8125rem] font-semibold uppercase tracking-[0.22em] text-gold-300" style={line(0)}>
        <span className="prayer-flags" aria-hidden="true" />
        {eyebrow}
      </p>
      <h1 className="hero-line mt-4 max-w-3xl font-display text-4xl font-bold leading-tight text-cream-50 sm:text-6xl" style={line(120)}>
        {title}
      </h1>
      {children && (
        <div className="hero-line mt-5 max-w-2xl text-base leading-relaxed text-cream-100/85 sm:text-lg" style={line(260)}>
          {children}
        </div>
      )}
    </div>
  );
}

/**
 * Banner at the top of the inner pages: either a full-bleed photograph, or
 * (for the 1024px festival clips) a framed video beside the heading.
 */
export default function PageBanner(
  props: {
    eyebrow: string;
    title: string;
    children?: ReactNode;
  } & (
    | { image: StaticImageData; imageAlt: string; imagePosition?: string; videoSlug?: never; videoAlt?: never }
    | { videoSlug: string; videoAlt: string; image?: never; imageAlt?: never; imagePosition?: never }
  )
) {
  const { eyebrow, title, children } = props;

  if (props.videoSlug) {
    return (
      <section className="on-dark relative overflow-hidden bg-navy-950">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 pb-14 pt-28 sm:px-6 sm:pb-16 sm:pt-32 lg:grid-cols-12 lg:gap-14 lg:px-8 lg:pt-36">
          <div className="lg:col-span-6">
            <BannerText eyebrow={eyebrow} title={title}>
              {children}
            </BannerText>
          </div>
          <div className="lg:col-span-6">
            <div className="relative aspect-video overflow-hidden rounded-[1.5rem] bg-navy-900 shadow-2xl shadow-black/40 ring-1 ring-cream-50/10">
              <BannerVideo slug={props.videoSlug} alt={props.videoAlt} />
            </div>
          </div>
        </div>
      </section>
    );
  }

  const { image, imageAlt, imagePosition } = props as {
    image: StaticImageData;
    imageAlt: string;
    imagePosition?: string;
  };

  return (
    <section className="on-dark relative isolate flex min-h-[26rem] items-end overflow-hidden bg-navy-950 sm:min-h-[34rem]">
      <div className="absolute inset-0 -z-10">
        <Image
          src={image}
          alt={imageAlt}
          fill
          preload
          placeholder="blur"
          sizes="100vw"
          className={`object-cover ${imagePosition ?? "object-center"}`}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-navy-950 via-navy-950/50 to-navy-950/10" />
      </div>
      <div className="mx-auto w-full max-w-7xl px-4 pb-12 pt-32 sm:px-6 sm:pb-16 lg:px-8">
        <BannerText eyebrow={eyebrow} title={title}>
          {children}
        </BannerText>
      </div>
    </section>
  );
}
