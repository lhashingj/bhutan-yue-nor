"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { BadgeCheck } from "lucide-react";
import { Eyebrow, Reveal } from "@/components/ui";
import { LICENSE, isLicenseCurrent } from "@/lib/constants";

const TIMELINE = [
  { year: "2008", title: "Cultural Tour Guide Certificate Training", note: "Certified as a Cultural Guide." },
  { year: "2016", title: "National Level II Certificate Training", note: "National Level II Certified." },
  { year: "Degree", title: "BA in History & Buddhism", note: "The academic foundation behind every temple visit." },
  {
    year: "License",
    title: `Cultural Guide License ${LICENSE.number}`,
    note: "Issued by the Department of Tourism, Royal Government of Bhutan.",
  },
];

export default function Credentials() {
  const timelineRef = useRef<HTMLOListElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: timelineRef, offset: ["start 80%", "end 55%"] });
  const scaleY = useTransform(scrollYProgress, [0, 1], reduce ? [1, 1] : [0, 1]);
  const showExpiry = isLicenseCurrent();

  return (
    <section id="credentials" aria-labelledby="credentials-title" className="bg-cream-50 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="max-w-2xl">
          <Eyebrow>License &amp; Credentials</Eyebrow>
          <h2 id="credentials-title" className="mt-4 font-display text-4xl font-bold leading-tight text-navy-950 sm:text-5xl">
            Officially Certified &amp; Verified
          </h2>
          <p className="mt-5 text-base leading-relaxed text-navy-800/80 sm:text-lg">
            Tshewang is fully licensed by the Royal Government of Bhutan&apos;s Department of
            Tourism — verified credentials you can trust.
          </p>
        </Reveal>

        <div className="mt-16 grid gap-14 lg:grid-cols-12 lg:items-start lg:gap-16">
          <Reveal className="lg:col-span-5">
            <figure className="mx-auto max-w-sm rotate-[-1.5deg] rounded-[1.75rem] bg-navy-950 p-3 shadow-2xl shadow-navy-950/25 transition-transform duration-300 hover:rotate-0 lg:mx-0">
              <div className="relative aspect-[4/5] overflow-hidden rounded-[1.25rem]">
                <Image
                  src="/images/tshewang-tourism-license-card.jpg"
                  alt="Tshewang's Department of Tourism Cultural Guide licence card, held in hand"
                  fill
                  sizes="(min-width: 1024px) 380px, 90vw"
                  className="object-cover"
                />
              </div>
              <figcaption className="on-dark flex items-center justify-between gap-4 px-3 pb-2 pt-4">
                <span>
                  <span className="block text-[11px] font-semibold uppercase tracking-[0.16em] text-cream-100/60">
                    License Number
                  </span>
                  <span className="font-display text-xl font-bold text-gold-300">{LICENSE.number}</span>
                </span>
                <BadgeCheck size={28} className="shrink-0 text-gold-300" aria-hidden="true" />
              </figcaption>
            </figure>
            {showExpiry && (
              <p className="mt-5 text-center text-sm text-navy-800/70 lg:text-left">
                Valid through {LICENSE.expiry}
              </p>
            )}
          </Reveal>

          <ol ref={timelineRef} className="relative lg:col-span-7">
            <span className="absolute bottom-3 left-[0.6875rem] top-3 w-px bg-navy-900/10" aria-hidden="true" />
            <motion.span
              style={{ scaleY }}
              className="absolute bottom-3 left-[0.6875rem] top-3 w-px origin-top bg-gold-500"
              aria-hidden="true"
            />
            {TIMELINE.map((item, i) => (
              <Reveal as="li" key={item.title} delay={i * 80} className="relative pb-12 pl-12 last:pb-0">
                <span
                  className="absolute left-0 top-1 flex h-6 w-6 items-center justify-center rounded-full border-2 border-gold-500 bg-cream-50"
                  aria-hidden="true"
                >
                  <span className="h-2 w-2 rounded-full bg-gold-500" />
                </span>
                <p className="font-display text-sm font-semibold uppercase tracking-[0.16em] text-gold-600">
                  {item.year}
                </p>
                <h3 className="mt-1 font-display text-2xl font-semibold text-navy-950 sm:text-3xl">{item.title}</h3>
                <p className="mt-2 text-base text-navy-800/75">{item.note}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
