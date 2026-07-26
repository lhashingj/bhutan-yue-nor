"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { BadgeCheck, GraduationCap, ShieldCheck, Award } from "lucide-react";
import { LICENSE } from "@/lib/constants";

const CERTIFICATIONS = [
  {
    icon: Award,
    title: "Cultural Tour Guide Certificate Training",
    year: "2008",
  },
  {
    icon: ShieldCheck,
    title: "National Level II Certificate Training",
    year: "2016",
  },
  {
    icon: GraduationCap,
    title: "BA in History & Buddhism",
    year: "",
  },
];

export default function Credentials() {
  return (
    <section id="credentials" className="relative bg-cream-100 py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-2xl text-center"
        >
          <span className="text-xs font-semibold uppercase tracking-[0.18em] text-green-600">
            License &amp; Credentials
          </span>
          <h2 className="mt-3 font-display text-3xl font-bold text-navy-950 sm:text-4xl">
            Officially Certified &amp; Verified
          </h2>
          <p className="mt-4 text-base leading-relaxed text-navy-800/80">
            Tshewang is fully licensed by the Royal Government of Bhutan&apos;s Department of
            Tourism — verified credentials you can trust.
          </p>
        </motion.div>

        <div className="mt-16 grid grid-cols-1 gap-10 lg:grid-cols-2 lg:items-center">
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="mx-auto w-full max-w-md"
          >
            <div className="rounded-3xl bg-navy-950 p-3 shadow-2xl">
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl">
                <Image
                  src="/images/tshewang-tourism-license-card.jpg"
                  alt="Tshewang's official Bhutan Department of Tourism Cultural Guide License card"
                  fill
                  sizes="(min-width: 1024px) 480px, 90vw"
                  className="object-cover"
                />
              </div>
            </div>
            <div className="mt-5 flex flex-wrap items-center justify-center gap-x-8 gap-y-2 text-center">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-wide text-navy-800/60">
                  License Number
                </p>
                <p className="font-display text-lg font-bold text-navy-950">{LICENSE.number}</p>
              </div>
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-wide text-navy-800/60">
                  Expiry
                </p>
                <p className="font-display text-lg font-bold text-navy-950">{LICENSE.expiry}</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="space-y-5"
          >
            <div className="flex items-start gap-4 rounded-2xl border border-navy-900/10 bg-cream-50 p-6 shadow-sm">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-green-600/10 text-green-600">
                <BadgeCheck size={22} />
              </span>
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-wide text-navy-800/60">
                  Department of Tourism License
                </p>
                <p className="mt-1 font-display text-lg font-semibold text-navy-950">
                  Cultural Guide License {LICENSE.number}
                </p>
                <p className="mt-0.5 text-sm text-navy-800/70">Valid through {LICENSE.expiry}</p>
              </div>
            </div>

            {CERTIFICATIONS.map(({ icon: Icon, title, year }) => (
              <div
                key={title}
                className="flex items-center gap-4 rounded-2xl border border-navy-900/10 bg-cream-50 p-6 shadow-sm"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gold-400/15 text-gold-600">
                  <Icon size={22} />
                </span>
                <div className="flex flex-1 flex-wrap items-center justify-between gap-2">
                  <p className="font-display text-base font-semibold text-navy-950">{title}</p>
                  {year && (
                    <span className="rounded-full bg-navy-950 px-3 py-1 text-xs font-semibold text-gold-300">
                      {year}
                    </span>
                  )}
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
