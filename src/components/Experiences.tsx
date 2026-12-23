"use client";

import { useState } from "react";
import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import { ArrowUpRight, ChevronDown } from "lucide-react";
import { Eyebrow, Reveal } from "@/components/ui";
import { galleryPhoto, type GalleryCategorySlug } from "@/lib/gallery-data";

type Panel = {
  slug: GalleryCategorySlug;
  title: string;
  text: string;
  image: StaticImageData;
  alt: string;
  position?: string;
};

const PANELS: Panel[] = [
  {
    slug: "festivals",
    title: "Festivals",
    text: "Tsechu crowds in their finest dress, masked dances in dzong courtyards, and a trip timed around the festival calendar.",
    image: galleryPhoto("bhutanese-tsechu-festival").image,
    alt: "Families in traditional dress crowding a courtyard at a tsechu festival",
    position: "object-[50%_40%]",
  },
  {
    slug: "dzongs",
    title: "Dzongs & Temples",
    text: "Fortress-monasteries, cliffside temples and chortens, explained by a guide with a BA in History and Buddhism.",
    image: galleryPhoto("dzong-covered-bridge-river").image,
    alt: "A dzong and its covered wooden bridge over a river",
  },
  {
    slug: "wildlife",
    title: "Wildlife & Nature",
    text: "Golden langurs, hornbills, takin and big cats, blossom in the orchards and the snow peaks seen from the high passes.",
    image: galleryPhoto("golden-langur-on-rocks").image,
    alt: "A golden langur sitting among sunlit rocks",
    position: "object-[50%_30%]",
  },
  {
    slug: "rivers",
    title: "Rivers & Villages",
    text: "Rafting, long suspension bridges, rice terraces and farm villages along Bhutan's river valleys.",
    image: galleryPhoto("guests-rafting-yellow-raft").image,
    alt: "Guests in helmets and life jackets waving from a yellow raft",
    position: "object-[50%_35%]",
  },
];

const galleryHref = (slug: GalleryCategorySlug) => `/gallery?category=${slug}`;

export default function Experiences() {
  const [active, setActive] = useState(0);
  const [openMobile, setOpenMobile] = useState<number | null>(0);

  return (
    <section id="experiences" aria-labelledby="experiences-title" className="bg-cream-100 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="grid gap-6 lg:grid-cols-2 lg:items-end">
          <div>
            <Eyebrow>Experiences</Eyebrow>
            <h2 id="experiences-title" className="mt-4 font-display text-4xl font-bold leading-tight text-navy-950 sm:text-5xl">
              Four ways into Bhutan
            </h2>
          </div>
          <p className="max-w-lg text-base leading-relaxed text-navy-800/85 lg:justify-self-end">
            Every journey is planned around what you love. Open a theme to see photographs from
            Tshewang&apos;s trips.
          </p>
        </Reveal>

        {/* Computer: panels widen on hover or focus. */}
        <Reveal delay={120} className="mt-14 hidden h-[34rem] gap-3 lg:flex">
          {PANELS.map((panel, i) => {
            const isActive = active === i;
            return (
              <Link
                key={panel.slug}
                href={galleryHref(panel.slug)}
                onMouseEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                aria-label={`${panel.title}: see the photos`}
                className={`on-dark group relative min-w-0 overflow-hidden rounded-[1.5rem] bg-deep transition-[flex-grow] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  isActive ? "grow-[3.2]" : "grow"
                } basis-0`}
              >
                <Image
                  src={panel.image}
                  alt={panel.alt}
                  fill
                  placeholder="blur"
                  sizes="(min-width: 1280px) 620px, (min-width: 1024px) 50vw, 100vw"
                  className={`object-cover transition-transform duration-700 ${panel.position ?? ""} ${
                    isActive ? "scale-100" : "scale-110"
                  }`}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-950/85 via-navy-950/15 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-7">
                  <span className="font-display text-base text-gold-300">0{i + 1}</span>
                  <h3
                    className={`mt-1 font-display font-semibold leading-tight text-cream-50 transition-[font-size] duration-300 ${
                      isActive ? "text-2xl xl:text-3xl" : "text-xl"
                    }`}
                  >
                    {panel.title}
                  </h3>
                  <div
                    className={`grid transition-[grid-template-rows,opacity] duration-300 ${
                      isActive ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="mt-3 max-w-md text-base leading-relaxed text-cream-100/90">{panel.text}</p>
                      <span className="mt-4 inline-flex items-center gap-1.5 text-base font-semibold text-gold-300">
                        See the photos
                        <ArrowUpRight size={16} className="transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                      </span>
                    </div>
                  </div>
                </div>
              </Link>
            );
          })}
        </Reveal>

        {/* Phone and tablet: stacked panels that open on tap. */}
        <ul className="mt-12 space-y-3 lg:hidden">
          {PANELS.map((panel, i) => {
            const isOpen = openMobile === i;
            return (
              <Reveal as="li" key={panel.slug} delay={i * 70}>
                <div className="on-dark relative overflow-hidden rounded-[1.25rem] bg-deep">
                  <div
                    className={`relative transition-[height] duration-300 ${isOpen ? "h-[22rem]" : "h-28"}`}
                  >
                    <Image
                      src={panel.image}
                      alt={panel.alt}
                      fill
                      placeholder="blur"
                      sizes="(min-width: 640px) 90vw, 100vw"
                      className={`object-cover ${panel.position ?? ""}`}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-navy-950/90 via-navy-950/35 to-navy-950/10" />
                  </div>
                  <button
                    type="button"
                    onClick={() => setOpenMobile(isOpen ? null : i)}
                    aria-expanded={isOpen}
                    aria-controls={`exp-${panel.slug}`}
                    className="on-dark absolute inset-x-0 top-0 flex h-28 items-end justify-between gap-4 px-5 pb-4 text-left"
                  >
                    <span>
                      <span className="block font-display text-base text-gold-300">0{i + 1}</span>
                      <span className="block font-display text-2xl font-semibold text-cream-50">{panel.title}</span>
                    </span>
                    <ChevronDown
                      size={22}
                      className={`mb-1 shrink-0 text-cream-50 transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`}
                    />
                  </button>
                  <div
                    id={`exp-${panel.slug}`}
                    hidden={!isOpen}
                    className="on-dark absolute inset-x-0 bottom-0 p-5"
                  >
                    <p className="text-base leading-relaxed text-cream-100/90">{panel.text}</p>
                    <Link
                      href={galleryHref(panel.slug)}
                      className="mt-4 inline-flex min-h-11 items-center gap-1.5 rounded-full bg-cream-50 px-5 text-base font-semibold text-navy-950"
                    >
                      See the photos
                      <ArrowUpRight size={16} />
                    </Link>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
