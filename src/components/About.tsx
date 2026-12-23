"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import CountUp from "@/components/CountUp";
import { Eyebrow, Reveal } from "@/components/ui";
import { galleryPhoto } from "@/lib/gallery-data";
import { BRAND_NAME } from "@/lib/constants";

const HIGHLIGHTS = [
  {
    title: "Academic Foundation",
    text: "A Bachelor of Arts (BA) in History and Buddhism gives Tshewang deep, first-hand knowledge of monastery symbolism, dzong architecture, and Bhutan's living traditions.",
  },
  {
    title: "18+ Years of Experience",
    text: "Certified as a Cultural Guide in 2008 and National Level II Certified in 2016, Tshewang has led international visitors across Bhutan for over 18 years.",
  },
  {
    title: "A Personal Touch",
    text: "Every itinerary is built around you — festival schedules, farmstays, and quiet moments of reflection, not a rigid tour package template.",
  },
];

export default function About() {
  const frameRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: frameRef, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], reduce ? ["0%", "0%"] : ["-7%", "7%"]);

  return (
    <section id="about" aria-labelledby="about-title" className="relative bg-cream-50 py-24 sm:py-32">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-14 px-4 sm:px-6 lg:grid-cols-12 lg:items-center lg:gap-16 lg:px-8">
        <Reveal className="relative lg:col-span-7">
          <div
            ref={frameRef}
            className="relative aspect-[4/3] w-full overflow-hidden rounded-[1.75rem] bg-deep shadow-2xl shadow-navy-950/20 sm:aspect-[16/10]"
          >
            <motion.div style={{ y }} className="absolute inset-x-0 -top-[9%] h-[118%]">
              <Image
                src={galleryPhoto("guide-traditional-gho-suspension-bridge").image}
                alt="Tshewang, owner and lead guide, in a traditional gho on a long suspension bridge in Bhutan"
                fill
                placeholder="blur"
                sizes="(min-width: 1024px) 680px, 94vw"
                className="object-cover"
              />
            </motion.div>
          </div>

          <div className="relative -mt-14 ml-4 flex w-fit items-center gap-4 on-dark rounded-2xl bg-navy-950 px-6 py-5 text-cream-50 shadow-xl sm:ml-8 lg:absolute lg:-bottom-10 lg:-right-8 lg:m-0">
            <CountUp to={18} suffix="+" className="font-display text-5xl font-bold tabular-nums text-gold-300" />
            <p className="text-[0.8125rem] font-semibold uppercase leading-relaxed tracking-[0.16em] text-cream-100/80">
              Years guiding
              <br />
              since 2008
            </p>
          </div>
        </Reveal>

        <div className="lg:col-span-5">
          <Reveal>
            <Eyebrow>About the Owner</Eyebrow>
            <h2 id="about-title" className="mt-4 font-display text-4xl font-bold leading-tight text-navy-950 sm:text-5xl">
              Tshewang — Owner &amp; Lead Guide
            </h2>
            <p className="mt-6 text-base leading-relaxed text-navy-800/85 sm:text-lg">
              Tshewang founded {BRAND_NAME} to share the Kingdom of Bhutan the way he has always
              experienced it — through genuine conversation, unhurried temple visits, and the
              everyday hospitality of Bhutanese village life. As both a scholar and a guide, he
              bridges academic depth with warm, personal storytelling.
            </p>
          </Reveal>

          <ol className="mt-10 divide-y divide-navy-900/10 border-y border-navy-900/10">
            {HIGHLIGHTS.map(({ title, text }, i) => (
              <Reveal as="li" key={title} delay={i * 90} className="grid grid-cols-[2.5rem_1fr] gap-4 py-5">
                <span className="font-display text-lg font-semibold text-gold-600">0{i + 1}</span>
                <div>
                  <h3 className="font-display text-lg font-semibold text-navy-950">{title}</h3>
                  <p className="mt-1.5 text-base leading-relaxed text-navy-800/85">{text}</p>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
