"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { MessageCircle } from "lucide-react";
import { Eyebrow, Reveal } from "@/components/ui";
import { WHATSAPP_INQUIRY_URL } from "@/lib/constants";

const TIMELINE = [
  { year: "2008", title: "Cultural Tour Guide Certificate Training", note: "Certified as a Cultural Guide." },
  { year: "2016", title: "National Level II Certificate Training", note: "National Level II Certified." },
  { year: "Degree", title: "BA in History & Buddhism", note: "The academic foundation behind every temple visit." },
  {
    year: "Experience",
    title: "18+ Years of Guiding",
    note: "Leading international visitors across Bhutan since 2008.",
  },
];

export default function Credentials() {
  const timelineRef = useRef<HTMLOListElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: timelineRef, offset: ["start 80%", "end 55%"] });
  const scaleY = useTransform(scrollYProgress, [0, 1], reduce ? [1, 1] : [0, 1]);

  return (
    <section id="credentials" aria-labelledby="credentials-title" className="bg-cream-50 py-24 sm:py-32">
      <div className="mx-auto grid max-w-7xl gap-14 px-4 sm:px-6 lg:grid-cols-12 lg:items-start lg:gap-16 lg:px-8">
        <Reveal className="lg:sticky lg:top-28 lg:col-span-5">
          <Eyebrow>Credentials</Eyebrow>
          <h2 id="credentials-title" className="mt-4 font-display text-4xl font-bold leading-tight text-navy-950 sm:text-5xl">
            Training &amp; Experience
          </h2>
          <p className="mt-5 text-base leading-relaxed text-navy-800/80 sm:text-lg">
            The training, the degree and the years on the road behind every temple visit and every
            day with Tshewang.
          </p>
          <a
            href={WHATSAPP_INQUIRY_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-flex min-h-12 items-center gap-2 rounded-full bg-navy-950 px-6 text-sm font-semibold text-cream-50 transition-[background-color,transform] duration-200 hover:-translate-y-0.5 hover:bg-navy-800"
          >
            <MessageCircle size={18} />
            Ask Tshewang on WhatsApp
          </a>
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
    </section>
  );
}
