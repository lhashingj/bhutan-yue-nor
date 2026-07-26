"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { BadgeCheck, GraduationCap, MessageCircle, ScrollText, Clock3 } from "lucide-react";
import { WHATSAPP_INQUIRY_URL, LICENSE } from "@/lib/constants";

const TRUST_ITEMS = [
  {
    icon: BadgeCheck,
    label: `Dept. of Tourism Certified (License No. ${LICENSE.number})`,
  },
  {
    icon: GraduationCap,
    label: "BA in History & Buddhism",
  },
  {
    icon: Clock3,
    label: "18+ Years Guiding Experience (Since 2008)",
  },
];

export default function Hero() {
  return (
    <section id="top" className="relative flex min-h-screen items-center overflow-hidden pt-24">
      <div className="absolute inset-0">
        <Image
          src="/images/tigers-nest-monastery-fog-1.jpg"
          alt="Taktsang Palphug Monastery (Tiger's Nest) rising through fog above Paro valley"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-navy-950/80 via-navy-950/70 to-navy-950/95" />
        <div className="absolute inset-0 bg-gradient-to-r from-navy-950/60 via-transparent to-navy-950/40" />
      </div>

      <div className="relative mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="max-w-2xl"
        >
          <span className="inline-flex items-center gap-2 rounded-full bg-gold-400/15 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-gold-300 ring-1 ring-gold-400/30">
            Owner &amp; Certified Cultural Guide
          </span>

          <h1 className="mt-6 font-display text-4xl font-bold leading-[1.1] text-cream-50 sm:text-5xl lg:text-6xl">
            Discover Bhutan with a Certified Scholar &amp; Local Guide
          </h1>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-cream-100/85 sm:text-lg">
            Authentic cultural, spiritual, and customized private guiding services led by Tshewang.
          </p>

          <div className="mt-9 flex flex-col gap-4 sm:flex-row">
            <a
              href={WHATSAPP_INQUIRY_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#25D366] px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-black/20 transition-transform hover:scale-105"
            >
              <MessageCircle size={20} />
              Book Guide via WhatsApp
            </a>
            <a
              href="#credentials"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-gold-300/50 bg-white/5 px-7 py-3.5 text-sm font-semibold text-cream-50 backdrop-blur-sm transition-colors hover:bg-white/10"
            >
              <ScrollText size={18} />
              Explore Credentials
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.25, ease: "easeOut" }}
          className="mt-14 grid grid-cols-1 gap-3 rounded-2xl border border-white/10 bg-navy-950/50 p-4 backdrop-blur-md sm:grid-cols-3 sm:gap-4 sm:p-5"
        >
          {TRUST_ITEMS.map(({ icon: Icon, label }) => (
            <div key={label} className="flex items-center gap-3 px-1">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gold-400/15 text-gold-300">
                <Icon size={18} />
              </span>
              <span className="text-sm font-medium text-cream-100/90">{label}</span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
