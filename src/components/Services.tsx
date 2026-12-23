"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { Eyebrow, Reveal, Weave } from "@/components/ui";
import { galleryPhoto } from "@/lib/gallery-data";

const SERVICES = [
  {
    title: "Personalized Itinerary Planning",
    text: "Your daily route, festival schedules, and site visits are tailored around your interests before you even arrive in Bhutan.",
    image: galleryPhoto("misty-dzong-winding-road").image,
    alt: "A dzong above a winding mountain road on a misty day",
  },
  {
    title: "Cultural & Spiritual Interpretation",
    text: "In-depth explanation of Buddhist history, sacred art, and local customs — informed by a BA in History and Buddhism.",
    image: galleryPhoto("dzong-courtyard-orange-gallery").image,
    alt: "A man in a gho crossing a dzong courtyard beneath a carved gallery",
  },
  {
    title: "On-the-Ground Logistics Support",
    text: "Assistance with local transportation, farmstay arrangements, and traditional dining options throughout your journey.",
    image: galleryPhoto("rice-terraces-farmhouse").image,
    alt: "Green rice terraces and a farmhouse in a Bhutanese valley",
  },
  {
    title: "Private & Group Guiding",
    text: "Custom guidance for solo travelers, couples, families, or small groups — never a fixed, one-size-fits-all package.",
    image: galleryPhoto("guests-at-buddha-dordenma").image,
    alt: "Five guests at the foot of the Buddha Dordenma statue",
  },
];

export default function Services() {
  const [active, setActive] = useState(0);
  const itemRefs = useRef<(HTMLLIElement | null)[]>([]);

  // On larger screens, the service crossing the middle of the screen becomes active.
  useEffect(() => {
    const media = window.matchMedia("(min-width: 1024px)");
    let observer: IntersectionObserver | null = null;
    const setup = () => {
      observer?.disconnect();
      if (!media.matches) return;
      observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) setActive(Number((entry.target as HTMLElement).dataset.index));
          });
        },
        { rootMargin: "-45% 0px -45% 0px" }
      );
      itemRefs.current.forEach((el) => el && observer?.observe(el));
    };
    setup();
    media.addEventListener("change", setup);
    return () => {
      observer?.disconnect();
      media.removeEventListener("change", setup);
    };
  }, []);

  const current = SERVICES[active];

  return (
    <section id="services" aria-labelledby="services-title" className="on-dark relative bg-navy-950">
      <Weave />
      <div className="mx-auto max-w-7xl px-4 py-24 sm:px-6 sm:py-32 lg:px-8">
        <Reveal className="max-w-2xl">
          <Eyebrow tone="light">Guiding Services</Eyebrow>
          <h2 id="services-title" className="mt-4 font-display text-4xl font-bold leading-tight text-cream-50 sm:text-5xl">
            Hire Tshewang as Your Independent Guide
          </h2>
          <p className="mt-5 text-base leading-relaxed text-cream-100/75 sm:text-lg">
            No fixed packages, no templates — just Tshewang&apos;s personal guiding expertise, shaped
            entirely around your journey.
          </p>
        </Reveal>

        <div className="mt-16 grid gap-12 lg:grid-cols-2 lg:gap-20">
          {/* Sticky photo that follows the active service (larger screens). */}
          <div className="hidden lg:block">
            <div className="sticky top-28 aspect-[4/5] overflow-hidden rounded-[1.75rem] bg-navy-900">
              <AnimatePresence initial={false}>
                <motion.div
                  key={current.alt}
                  initial={{ opacity: 0, scale: 1.04 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute inset-0"
                >
                  <Image src={current.image} alt={current.alt} fill placeholder="blur" sizes="(min-width: 1280px) 560px, 45vw" className="object-cover" />
                </motion.div>
              </AnimatePresence>
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-navy-950/80 to-transparent p-6">
                <p className="font-display text-base text-gold-300" aria-live="polite">
                  0{active + 1} / 0{SERVICES.length} · {current.title}
                </p>
              </div>
            </div>
          </div>

          <ol>
            {SERVICES.map((service, i) => {
              const isActive = active === i;
              return (
                <li
                  key={service.title}
                  ref={(el) => {
                    itemRefs.current[i] = el;
                  }}
                  data-index={i}
                  className="border-t border-cream-50/10 last:border-b lg:flex lg:min-h-[19rem] lg:items-center"
                >
                  <Reveal delay={i * 60} className="w-full py-8 lg:py-10">
                    <div className="relative mb-6 aspect-[16/10] overflow-hidden rounded-2xl lg:hidden">
                      <Image src={service.image} alt={service.alt} fill placeholder="blur" sizes="(min-width: 640px) 90vw, 100vw" className="object-cover" />
                    </div>
                    <button
                      type="button"
                      onClick={() => setActive(i)}
                      onMouseEnter={() => setActive(i)}
                      onFocus={() => setActive(i)}
                      aria-pressed={isActive}
                      className="group block w-full text-left"
                    >
                      <span
                        className={`font-display text-base transition-colors duration-300 ${
                          isActive ? "text-gold-300" : "text-gold-300 lg:text-cream-100/65"
                        }`}
                      >
                        0{i + 1}
                      </span>
                      <span
                        className={`mt-2 block font-display text-2xl font-semibold transition-colors duration-300 sm:text-3xl ${
                          isActive ? "text-cream-50" : "text-cream-50 lg:text-cream-50/70 lg:group-hover:text-cream-50/90"
                        }`}
                      >
                        {service.title}
                      </span>
                      <span
                        className={`mt-3 block max-w-lg text-base leading-relaxed transition-colors duration-300 ${
                          isActive ? "text-cream-100/80" : "text-cream-100/80 lg:text-cream-100/70"
                        }`}
                      >
                        {service.text}
                      </span>
                    </button>
                  </Reveal>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
