"use client";

import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, MapPin } from "lucide-react";
import {
  FESTIVAL_CATEGORIES,
  FESTIVAL_EVENTS,
  type FestivalCategory,
  type FestivalEvent,
} from "@/lib/festival-data";
import { WHATSAPP_BASE_URL } from "@/lib/constants";

const CATEGORY_DOT: Record<FestivalCategory, string> = {
  "Public Holiday": "bg-rose-500",
  Paro: "bg-green-600",
  Thimphu: "bg-navy-700",
  Punakha: "bg-gold-500",
  Bumthang: "bg-teal-600",
  Phobjikha: "bg-blue-500",
  "East Bhutan": "bg-purple-500",
};

const CATEGORY_BADGE: Record<FestivalCategory, string> = {
  "Public Holiday": "bg-rose-500/15 text-rose-700",
  Paro: "bg-green-600/15 text-green-700",
  Thimphu: "bg-navy-700/15 text-navy-800",
  Punakha: "bg-gold-500/20 text-gold-700",
  Bumthang: "bg-teal-600/15 text-teal-700",
  Phobjikha: "bg-blue-500/15 text-blue-700",
  "East Bhutan": "bg-purple-500/15 text-purple-700",
};

const CATEGORY_BORDER: Record<FestivalCategory, string> = {
  "Public Holiday": "border-rose-500",
  Paro: "border-green-600",
  Thimphu: "border-navy-700",
  Punakha: "border-gold-500",
  Bumthang: "border-teal-600",
  Phobjikha: "border-blue-500",
  "East Bhutan": "border-purple-500",
};

const WEEKDAYS = ["SUN", "MON", "TUE", "WED", "THU", "FRI", "SAT"];
const MONTH_FORMAT = new Intl.DateTimeFormat("en-US", { month: "long", year: "numeric" });

function toISODate(d: Date) {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(
    d.getDate()
  ).padStart(2, "0")}`;
}

function eventsOnDay(iso: string) {
  return FESTIVAL_EVENTS.filter((e) => iso >= e.startDate && iso <= e.endDate);
}

export default function FestivalCalendar() {
  const today = useMemo(() => new Date(), []);
  const [cursor, setCursor] = useState(() => new Date(today.getFullYear(), today.getMonth(), 1));
  const [selected, setSelected] = useState<FestivalEvent | null>(null);

  const monthLabel = MONTH_FORMAT.format(cursor);
  const todayISO = toISODate(today);

  const days = useMemo(() => {
    const year = cursor.getFullYear();
    const month = cursor.getMonth();
    const firstOfMonth = new Date(year, month, 1);
    const startOffset = firstOfMonth.getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const totalCells = Math.ceil((startOffset + daysInMonth) / 7) * 7;

    return Array.from({ length: totalCells }, (_, i) => {
      const date = new Date(year, month, i - startOffset + 1);
      return {
        date,
        iso: toISODate(date),
        inMonth: date.getMonth() === month,
      };
    });
  }, [cursor]);

  const monthEvents = useMemo(() => {
    const monthStart = toISODate(new Date(cursor.getFullYear(), cursor.getMonth(), 1));
    const monthEnd = toISODate(new Date(cursor.getFullYear(), cursor.getMonth() + 1, 0));
    return FESTIVAL_EVENTS.filter((e) => e.startDate <= monthEnd && e.endDate >= monthStart).sort(
      (a, b) => a.startDate.localeCompare(b.startDate)
    );
  }, [cursor]);

  const goToMonth = (delta: number) =>
    setCursor((c) => new Date(c.getFullYear(), c.getMonth() + delta, 1));

  return (
    <div className="mx-auto max-w-7xl px-4 pb-24 sm:px-6 lg:px-8">
      <div className="flex items-center justify-center gap-4 sm:gap-6">
        <button
          type="button"
          onClick={() => goToMonth(-1)}
          aria-label="Previous month"
          className="flex h-10 w-10 items-center justify-center rounded-full border border-navy-900/15 bg-white text-navy-800 transition-colors hover:border-gold-500 hover:text-gold-600"
        >
          <ChevronLeft size={18} />
        </button>
        <h2 className="min-w-[200px] text-center font-display text-xl font-bold text-navy-950 sm:text-2xl">
          {monthLabel}
        </h2>
        <button
          type="button"
          onClick={() => goToMonth(1)}
          aria-label="Next month"
          className="flex h-10 w-10 items-center justify-center rounded-full border border-navy-900/15 bg-white text-navy-800 transition-colors hover:border-gold-500 hover:text-gold-600"
        >
          <ChevronRight size={18} />
        </button>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-[1fr_300px]">
        {/* Calendar grid */}
        <div className="overflow-hidden rounded-2xl border border-navy-900/10 bg-white shadow-sm">
          <div className="grid grid-cols-7 border-b border-navy-900/10 bg-cream-100">
            {WEEKDAYS.map((d) => (
              <div
                key={d}
                className="py-2.5 text-center text-[11px] font-semibold tracking-wide text-navy-800/60"
              >
                {d}
              </div>
            ))}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={monthLabel}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="grid grid-cols-7"
            >
              {days.map(({ date, iso, inMonth }) => {
                const events = eventsOnDay(iso);
                const isToday = iso === todayISO;
                return (
                  <div
                    key={iso}
                    className={`min-h-[84px] border-b border-r border-navy-900/5 p-1.5 last:border-r-0 sm:min-h-[104px] sm:p-2 ${
                      inMonth ? "bg-white" : "bg-cream-50/60"
                    }`}
                  >
                    <span
                      className={`inline-flex h-6 w-6 items-center justify-center rounded-full text-xs font-medium ${
                        isToday
                          ? "bg-navy-950 text-cream-50"
                          : inMonth
                            ? "text-navy-900"
                            : "text-navy-800/30"
                      }`}
                    >
                      {date.getDate()}
                    </span>
                    <div className="mt-1 flex flex-col gap-1">
                      {events.slice(0, 2).map((event) => (
                        <button
                          key={event.id}
                          type="button"
                          onClick={() => setSelected(event)}
                          title={event.title}
                          className={`truncate rounded px-1.5 py-0.5 text-left text-[10px] font-semibold leading-tight transition-opacity hover:opacity-80 sm:text-[11px] ${CATEGORY_BADGE[event.category]}`}
                        >
                          {event.title}
                        </button>
                      ))}
                      {events.length > 2 && (
                        <span className="px-1.5 text-[10px] font-medium text-navy-800/50">
                          +{events.length - 2} more
                        </span>
                      )}
                    </div>
                  </div>
                );
              })}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          <div className="rounded-2xl border border-navy-900/10 bg-white p-5 shadow-sm">
            <p className="text-xs font-semibold uppercase tracking-wide text-navy-800/50">
              Legend
            </p>
            <div className="mt-3 grid grid-cols-2 gap-x-3 gap-y-2">
              {FESTIVAL_CATEGORIES.map((cat) => (
                <div key={cat} className="flex items-center gap-2">
                  <span className={`h-2.5 w-2.5 shrink-0 rounded-full ${CATEGORY_DOT[cat]}`} />
                  <span className="text-xs text-navy-800/75">{cat}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-navy-900/10 bg-white p-5 shadow-sm">
            <p className="text-xs font-semibold uppercase tracking-wide text-navy-800/50">
              {monthLabel} Events
            </p>
            <div className="mt-3 space-y-3">
              {monthEvents.length === 0 && (
                <p className="text-sm text-navy-800/50">No listed events this month.</p>
              )}
              {monthEvents.map((event) => (
                <button
                  key={event.id}
                  type="button"
                  onClick={() => setSelected(event)}
                  className={`block w-full rounded-lg border-l-4 bg-cream-100/70 px-3 py-2 text-left transition-colors hover:bg-cream-100 ${CATEGORY_BORDER[event.category]}`}
                >
                  <span className="flex items-center justify-between gap-2">
                    <span className="text-sm font-semibold text-navy-950">{event.title}</span>
                    {event.type === "holiday" && (
                      <span className="shrink-0 rounded-full bg-rose-500 px-1.5 py-0.5 text-[9px] font-bold text-white">
                        PH
                      </span>
                    )}
                  </span>
                  <span className="text-xs text-navy-800/60">{event.dateLabel}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Selected event detail */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] flex items-center justify-center bg-navy-950/80 p-4 backdrop-blur-sm"
            onClick={() => setSelected(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.2 }}
              className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl"
              onClick={(e) => e.stopPropagation()}
            >
              <span
                className={`inline-flex rounded-full px-3 py-1 text-[11px] font-semibold uppercase tracking-wide ${CATEGORY_BADGE[selected.category]}`}
              >
                {selected.category}
              </span>
              <h3 className="mt-3 font-display text-xl font-bold text-navy-950">
                {selected.title}
              </h3>
              <p className="mt-1 text-sm font-medium text-navy-800/60">{selected.dateLabel}</p>
              <p className="mt-3 text-sm leading-relaxed text-navy-800/75">
                {selected.description}
              </p>
              <button
                type="button"
                onClick={() => setSelected(null)}
                className="mt-5 w-full rounded-full border border-navy-900/15 py-2.5 text-sm font-semibold text-navy-800 hover:bg-cream-100"
              >
                Close
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="mt-10 rounded-2xl border border-navy-900/10 bg-cream-100 p-6 text-center sm:p-8">
        <p className="flex items-center justify-center gap-2 text-sm font-medium text-navy-800/70">
          <MapPin size={16} className="shrink-0 text-gold-600" />
          Tshechu dates follow Bhutan&apos;s lunar calendar and are confirmed annually by the
          Department of Tourism. Dates above are best estimates — message Tshewang to confirm
          before booking.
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
