"use client";

import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CalendarDays, MapPin, PartyPopper } from "lucide-react";
import {
  FESTIVAL_CATEGORIES,
  FESTIVAL_EVENTS,
  type FestivalCategory,
} from "@/lib/festival-data";
import { WHATSAPP_BASE_URL } from "@/lib/constants";

const CATEGORY_STYLES: Record<FestivalCategory, string> = {
  Paro: "bg-green-600/15 text-green-700 border-green-600/30",
  Thimphu: "bg-navy-700/10 text-navy-800 border-navy-700/30",
  Punakha: "bg-gold-500/15 text-gold-600 border-gold-500/40",
  Bumthang: "bg-green-600/15 text-green-700 border-green-600/30",
  Phobjikha: "bg-navy-700/10 text-navy-800 border-navy-700/30",
  "East Bhutan": "bg-gold-500/15 text-gold-600 border-gold-500/40",
  "Public Holiday": "bg-navy-950/8 text-navy-800/70 border-navy-950/15",
};

export default function FestivalCalendar() {
  const [filter, setFilter] = useState<FestivalCategory | "All">("All");

  const events = useMemo(() => {
    const sorted = [...FESTIVAL_EVENTS].sort((a, b) => a.sortDate.localeCompare(b.sortDate));
    if (filter === "All") return sorted;
    return sorted.filter((e) => e.category === filter);
  }, [filter]);

  return (
    <div className="mx-auto max-w-4xl px-4 pb-24 sm:px-6 lg:px-8">
      <div className="flex flex-wrap justify-center gap-2">
        {(["All", ...FESTIVAL_CATEGORIES] as const).map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setFilter(cat)}
            className={`rounded-full border px-4 py-2 text-xs font-semibold uppercase tracking-wide transition-colors ${
              filter === cat
                ? "border-navy-950 bg-navy-950 text-cream-50"
                : "border-navy-900/15 bg-white text-navy-800/70 hover:border-navy-900/30"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="relative mt-14 border-l border-navy-900/15 pl-8 sm:pl-10">
        <AnimatePresence mode="popLayout">
          {events.map((event, index) => (
            <motion.div
              key={event.id}
              layout
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.35, delay: index * 0.03 }}
              className="relative pb-10 last:pb-0"
            >
              <span className="absolute -left-[41px] top-1 flex h-6 w-6 items-center justify-center rounded-full border-2 border-cream-50 bg-gold-500 sm:-left-[49px]">
                {event.type === "holiday" ? (
                  <CalendarDays size={12} className="text-navy-950" />
                ) : (
                  <PartyPopper size={12} className="text-navy-950" />
                )}
              </span>

              <div className="rounded-2xl border border-navy-900/10 bg-white p-6 shadow-sm">
                <div className="flex flex-wrap items-center gap-2">
                  <span
                    className={`rounded-full border px-3 py-1 text-[11px] font-semibold uppercase tracking-wide ${CATEGORY_STYLES[event.category]}`}
                  >
                    {event.category}
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-xs font-medium text-navy-800/60">
                    <CalendarDays size={13} />
                    {event.dateLabel}
                  </span>
                </div>
                <h3 className="mt-3 font-display text-lg font-bold text-navy-950">
                  {event.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-navy-800/75">
                  {event.description}
                </p>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>

        {events.length === 0 && (
          <p className="py-10 text-center text-sm text-navy-800/60">
            No events found in this category yet — check back soon.
          </p>
        )}
      </div>

      <div className="mt-4 rounded-2xl border border-navy-900/10 bg-cream-100 p-6 text-center sm:p-8">
        <p className="flex items-center justify-center gap-2 text-sm font-medium text-navy-800/70">
          <MapPin size={16} className="shrink-0 text-gold-600" />
          Tshechu dates follow Bhutan's lunar calendar and are confirmed annually by the Department
          of Tourism. Dates above are best estimates — message Tshewang to confirm before booking.
        </p>
        <a
          href={`${WHATSAPP_BASE_URL}?text=${encodeURIComponent(
            "Hello Tshewang, I would like to plan my trip around a Bhutanese festival. Could you confirm the exact dates?"
          )}`}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 inline-flex items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 py-3 text-sm font-semibold text-white shadow-md transition-transform hover:scale-[1.02]"
        >
          Confirm Dates on WhatsApp
        </a>
      </div>
    </div>
  );
}
