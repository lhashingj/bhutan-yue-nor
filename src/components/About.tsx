"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { GraduationCap, Landmark, Heart } from "lucide-react";

const HIGHLIGHTS = [
  {
    icon: GraduationCap,
    title: "Academic Foundation",
    text: "A Bachelor of Arts (BA) in History and Buddhism gives Tshewang deep, first-hand knowledge of monastery symbolism, dzong architecture, and Bhutan's living traditions.",
  },
  {
    icon: Landmark,
    title: "18+ Years of Experience",
    text: "Certified as a Cultural Guide in 2008 and National Level II Certified in 2016, Tshewang has led international visitors across Bhutan for over 18 years.",
  },
  {
    icon: Heart,
    title: "A Personal Touch",
    text: "Every itinerary is built around you — festival schedules, farmstays, and quiet moments of reflection, not a rigid tour package template.",
  },
];

export default function About() {
  return (
    <section id="about" className="relative bg-cream-50 py-24 sm:py-28">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-14 px-4 sm:px-6 lg:grid-cols-2 lg:items-center lg:px-8">
        <motion.div
          initial={{ opacity: 0, x: -24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="relative order-2 lg:order-1"
        >
          <div className="relative mx-auto aspect-[4/5] w-full max-w-md overflow-hidden rounded-[2rem] border-4 border-cream-50 shadow-2xl ring-1 ring-navy-900/10">
            <Image
              src="/images/guide-traditional-gho-suspension-bridge.jpg"
              alt="Tshewang, owner and certified cultural guide, crossing a traditional suspension bridge in Bhutan"
              fill
              sizes="(min-width: 1024px) 420px, 90vw"
              className="object-cover"
            />
          </div>
          <div className="absolute -bottom-6 -right-4 hidden rounded-2xl bg-navy-950 px-6 py-5 text-cream-50 shadow-xl sm:-right-8 sm:block">
            <p className="font-display text-3xl font-bold text-gold-300">18+</p>
            <p className="text-xs font-medium uppercase tracking-wide text-cream-100/80">
              Years guiding
              <br /> since 2008
            </p>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="order-1 lg:order-2"
        >
          <span className="text-xs font-semibold uppercase tracking-[0.18em] text-green-600">
            About the Owner
          </span>
          <h2 className="mt-3 font-display text-3xl font-bold text-navy-950 sm:text-4xl">
            Tshewang — Owner &amp; Lead Guide
          </h2>
          <p className="mt-5 text-base leading-relaxed text-navy-800/85 sm:text-lg">
            Tshewang founded Bhutan Yue Nor Tours and Travel to share the Kingdom of Bhutan the way
            he has always experienced it — through genuine conversation, unhurried temple visits,
            and the everyday hospitality of Bhutanese village life. As both a scholar and a guide,
            he bridges academic depth with warm, personal storytelling.
          </p>

          <div className="mt-10 space-y-6">
            {HIGHLIGHTS.map(({ icon: Icon, title, text }) => (
              <div key={title} className="flex gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-navy-950 text-gold-300">
                  <Icon size={20} />
                </span>
                <div>
                  <h3 className="font-display text-lg font-semibold text-navy-950">{title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-navy-800/80">{text}</p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
