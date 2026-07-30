import type { Metadata } from "next";
import FestivalCalendar from "@/components/FestivalCalendar";
import { BRAND_NAME } from "@/lib/constants";

export const metadata: Metadata = {
  title: `Festival Calendar | ${BRAND_NAME}`,
  description:
    "Bhutan's festival and public holiday calendar for 2026-2027 — Tshechus in Paro, Thimphu, Punakha, and Bumthang, plus the Black-Necked Crane Festival, guided by Tshewang.",
};

export default function FestivalCalendarPage() {
  return (
    <div className="bg-cream-50">
      <section className="relative overflow-hidden bg-navy-950 pb-16 pt-32 sm:pb-20 sm:pt-40">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <span className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-300">
            Festival Calendar
          </span>
          <h1 className="mt-3 font-display text-3xl font-bold text-cream-50 sm:text-5xl">
            Bhutan Festival &amp; Holiday Calendar
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-cream-100/75">
            Time your trip around a Tshechu — Bhutan's masked-dance festivals held in dzong
            courtyards across the kingdom — with 2026–2027 dates for Paro, Thimphu, Punakha,
            Bumthang, and Phobjikha.
          </p>
        </div>
      </section>

      <div className="pt-16 sm:pt-20">
        <FestivalCalendar />
      </div>
    </div>
  );
}
