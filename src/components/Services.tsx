"use client";

import { motion } from "framer-motion";
import { CalendarCheck, Landmark, Compass, Users } from "lucide-react";

const SERVICES = [
  {
    icon: CalendarCheck,
    title: "Personalized Itinerary Planning",
    text: "Your daily route, festival schedules, and site visits are tailored around your interests before you even arrive in Bhutan.",
  },
  {
    icon: Landmark,
    title: "Cultural & Spiritual Interpretation",
    text: "In-depth explanation of Buddhist history, sacred art, and local customs — informed by a BA in History and Buddhism.",
  },
  {
    icon: Compass,
    title: "On-the-Ground Logistics Support",
    text: "Assistance with local transportation, farmstay arrangements, and traditional dining options throughout your journey.",
  },
  {
    icon: Users,
    title: "Private & Group Guiding",
    text: "Custom guidance for solo travelers, couples, families, or small groups — never a fixed, one-size-fits-all package.",
  },
];

export default function Services() {
  return (
    <section id="services" className="relative bg-navy-950 py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-2xl text-center"
        >
          <span className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-300">
            Guiding Services
          </span>
          <h2 className="mt-3 font-display text-3xl font-bold text-cream-50 sm:text-4xl">
            Hire Tshewang as Your Independent Guide
          </h2>
          <p className="mt-4 text-base leading-relaxed text-cream-100/75">
            No fixed packages, no templates — just Tshewang&apos;s personal guiding expertise,
            shaped entirely around your journey.
          </p>
        </motion.div>

        <div className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {SERVICES.map(({ icon: Icon, title, text }, index) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              className="group rounded-2xl border border-white/10 bg-white/[0.04] p-7 transition-colors hover:border-gold-400/40 hover:bg-white/[0.07]"
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-gold-400/15 text-gold-300 transition-colors group-hover:bg-gold-400 group-hover:text-navy-950">
                <Icon size={22} />
              </span>
              <h3 className="mt-5 font-display text-lg font-semibold text-cream-50">{title}</h3>
              <p className="mt-2.5 text-sm leading-relaxed text-cream-100/70">{text}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
