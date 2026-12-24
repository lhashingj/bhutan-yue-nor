"use client";

import { useEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, MapPin, MessageCircle, X } from "lucide-react";
import {
  DATES_CHECKED,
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
  "Public Holiday": "bg-rose-500/15 text-rose-800 dark:text-rose-200",
  Paro: "bg-green-600/15 text-green-700",
  Thimphu: "bg-navy-700/15 text-navy-800",
  Punakha: "bg-gold-500/25 text-[#7a5a1c] dark:text-gold-300",
  Bumthang: "bg-teal-600/15 text-teal-800 dark:text-teal-200",
  Phobjikha: "bg-blue-500/15 text-blue-800 dark:text-blue-200",
  "East Bhutan": "bg-purple-500/15 text-purple-800 dark:text-purple-200",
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

const WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const MONTH_FORMAT = new Intl.DateTimeFormat("en-US", { month: "long", year: "numeric" });
const DAY_FORMAT = new Intl.DateTimeFormat("en-GB", { weekday: "long", day: "numeric", month: "long" });

/** Places that actually have events, so no filter ever shows an empty calendar. */
const PLACES = FESTIVAL_CATEGORIES.filter((c) => FESTIVAL_EVENTS.some((e) => e.category === c));
const FIRST_EVENT_ISO = [...FESTIVAL_EVENTS].sort((a, b) => a.startDate.localeCompare(b.startDate))[0]
  .startDate;

/** Today's date in Bhutan (Asia/Thimphu), whatever time zone the visitor is in. */
const BHUTAN_DATE = new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Thimphu", year: "numeric", month: "2-digit", day: "2-digit" });
const bhutanToday = () => BHUTAN_DATE.format(new Date());

function toISODate(d: Date) {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

const noopSubscribe = () => () => {};

export default function FestivalCalendar() {
  // "Today" is only known in the browser; the server renders the first month with events.
  const todayISO = useSyncExternalStore(
    noopSubscribe,
    bhutanToday,
    () => null
  );
  const [offset, setOffset] = useState(0);
  const [direction, setDirection] = useState(0);
  const [place, setPlace] = useState<FestivalCategory | "All">("All");
  const [selected, setSelected] = useState<FestivalEvent[] | null>(null);
  const triggerRef = useRef<HTMLElement | null>(null);

  const baseISO = todayISO ?? FIRST_EVENT_ISO;
  const cursor = useMemo(() => {
    const [y, m] = baseISO.split("-").map(Number);
    return new Date(y, m - 1 + offset, 1);
  }, [baseISO, offset]);
  const monthLabel = MONTH_FORMAT.format(cursor);

  const events = useMemo(
    () => (place === "All" ? FESTIVAL_EVENTS : FESTIVAL_EVENTS.filter((e) => e.category === place)),
    [place]
  );

  const days = useMemo(() => {
    const year = cursor.getFullYear();
    const month = cursor.getMonth();
    const startOffset = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const totalCells = Math.ceil((startOffset + daysInMonth) / 7) * 7;
    return Array.from({ length: totalCells }, (_, i) => {
      const date = new Date(year, month, i - startOffset + 1);
      const iso = toISODate(date);
      return {
        date,
        iso,
        inMonth: date.getMonth() === month,
        events: events.filter((e) => iso >= e.startDate && iso <= e.endDate),
      };
    });
  }, [cursor, events]);

  const monthEvents = useMemo(() => {
    const monthStart = toISODate(new Date(cursor.getFullYear(), cursor.getMonth(), 1));
    const monthEnd = toISODate(new Date(cursor.getFullYear(), cursor.getMonth() + 1, 0));
    return events
      .filter((e) => e.startDate <= monthEnd && e.endDate >= monthStart)
      .sort((a, b) => a.startDate.localeCompare(b.startDate));
  }, [cursor, events]);

  // Festivals that have not finished yet (past ones are hidden), soonest first.
  const upcomingList = useMemo(() => {
    if (!todayISO) return [];
    return events
      .filter((e) => e.type === "festival" && e.endDate >= todayISO)
      .sort((a, b) => a.startDate.localeCompare(b.startDate));
  }, [events, todayISO]);

  const goToMonth = (delta: number) => {
    setDirection(delta);
    setOffset((o) => o + delta);
  };

  const jumpTo = (iso: string) => {
    const [y, m] = iso.split("-").map(Number);
    const [by, bm] = baseISO.split("-").map(Number);
    const target = (y - by) * 12 + (m - bm);
    setDirection(target > offset ? 1 : -1);
    setOffset(target);
  };

  const openEvents = (list: FestivalEvent[], trigger: HTMLElement) => {
    triggerRef.current = trigger;
    setSelected(list);
  };
  const closeEvents = () => {
    setSelected(null);
    const t = triggerRef.current;
    requestAnimationFrame(() => t?.focus({ preventScroll: true }));
  };

  // Wait for today's date in Bhutan before drawing, so it never flashes the wrong month.
  if (todayISO === null) {
    return (
      <div className="mx-auto max-w-7xl px-4 pb-24 pt-10 sm:px-6 sm:pt-14 lg:px-8">
        <div className="h-[34rem] animate-pulse rounded-[1.25rem] bg-cream-100" aria-hidden="true" />
        <noscript>
          <ul className="mt-6 space-y-2 text-base text-navy-800">
            {FESTIVAL_EVENTS.map((e) => (
              <li key={e.id}>
                {e.title}: {e.dateLabel}
              </li>
            ))}
          </ul>
        </noscript>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 pb-24 pt-10 sm:px-6 sm:pt-14 lg:px-8">
      <section aria-labelledby="upcoming-title" className="mb-10">
        <h2 id="upcoming-title" className="font-display text-3xl font-bold text-navy-950 sm:text-4xl">
          Upcoming festivals
        </h2>
        <p className="mt-2 text-base text-navy-800/85">
          Past festivals are hidden. Dates checked against official sources on {DATES_CHECKED}.
        </p>
        {upcomingList.length > 0 ? (
          <ul className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {upcomingList.map((event) => (
              <li
                key={event.id}
                className="flex flex-col rounded-[1.25rem] border border-navy-950/10 bg-white p-5 shadow-sm dark:bg-cream-100"
              >
                <span
                  className={`inline-flex w-fit rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-wide ${CATEGORY_BADGE[event.category]}`}
                >
                  {event.category}
                </span>
                <h3 className="mt-3 font-display text-xl font-semibold text-navy-950">{event.title}</h3>
                <p className="mt-2 flex-1 text-base text-navy-800/85">{event.dateLabel}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={(e) => openEvents([event], e.currentTarget)}
                    className="btn btn-primary min-h-11 px-5"
                  >
                    Details
                  </button>
                  <button
                    type="button"
                    onClick={() => jumpTo(event.startDate)}
                    className="btn min-h-11 border border-navy-950/25 px-5 text-navy-950 hover:bg-navy-950/5"
                  >
                    Show in calendar
                  </button>
                </div>
              </li>
            ))}
          </ul>
        ) : (
          <p className="mt-6 rounded-[1.25rem] border border-navy-950/10 bg-cream-100 p-5 text-base text-navy-800">
            No upcoming festivals are listed{place === "All" ? "" : ` for ${place}`} right now. Dates are published each year, so message
            Tshewang and he will tell you what is coming.
          </p>
        )}
      </section>

      {/* Filter by place */}
      <div role="group" aria-label="Filter events by place" className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 sm:mx-0 sm:flex-wrap sm:px-0">
        {(["All", ...PLACES] as const).map((p) => {
          const isOn = place === p;
          return (
            <button
              key={p}
              type="button"
              onClick={() => setPlace(p)}
              aria-pressed={isOn}
              className={`inline-flex min-h-11 shrink-0 items-center gap-2 rounded-full border px-4 text-base font-semibold transition-colors duration-200 ${
                isOn
                  ? "border-navy-950 bg-navy-950 text-cream-50"
                  : "border-navy-900/15 bg-white dark:bg-cream-100 text-navy-800 hover:border-navy-900/40"
              }`}
            >
              {p !== "All" && <span className={`h-2.5 w-2.5 rounded-full ${CATEGORY_DOT[p]}`} aria-hidden="true" />}
              {p === "All" ? "All places" : p}
            </button>
          );
        })}
      </div>

      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-[1fr_320px]">
        <div className="overflow-hidden rounded-[1.25rem] border border-navy-900/10 bg-white dark:bg-cream-100 shadow-sm">
          <div className="flex items-center justify-between gap-3 border-b border-navy-900/10 px-3 py-3 sm:px-5">
            <button
              type="button"
              onClick={() => goToMonth(-1)}
              aria-label="Previous month"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-navy-900/15 text-navy-800 transition-colors duration-200 hover:border-gold-500 hover:text-gold-600"
            >
              <ChevronLeft size={18} />
            </button>
            <h2 className="font-display text-xl font-bold text-navy-950 sm:text-2xl" aria-live="polite">
              {monthLabel}
            </h2>
            <button
              type="button"
              onClick={() => goToMonth(1)}
              aria-label="Next month"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-navy-900/15 text-navy-800 transition-colors duration-200 hover:border-gold-500 hover:text-gold-600"
            >
              <ChevronRight size={18} />
            </button>
          </div>

          <div className="grid grid-cols-7 border-b border-navy-900/10 bg-cream-100">
            {WEEKDAYS.map((d) => (
              <div key={d} className="py-2.5 text-center text-xs font-semibold uppercase tracking-wide text-navy-800/85">
                <span className="sm:hidden">{d[0]}</span>
                <span className="hidden sm:inline">{d}</span>
              </div>
            ))}
          </div>

          <div className="relative overflow-hidden">
            <AnimatePresence initial={false} mode="popLayout" custom={direction}>
              <motion.div
                key={`${monthLabel}-${place}`}
                custom={direction}
                initial={{ opacity: 0, x: direction * 40 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: direction * -40 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="grid grid-cols-7"
              >
                {days.map(({ date, iso, inMonth, events: dayEvents }) => {
                  const isToday = iso === todayISO;
                  const hasEvents = dayEvents.length > 0;
                  return (
                    <div
                      key={iso}
                      className={`relative min-h-[3.5rem] border-b border-r border-navy-900/5 p-1 [&:nth-child(7n)]:border-r-0 sm:min-h-[6.5rem] sm:p-2 ${
                        inMonth ? "bg-white dark:bg-cream-100" : "bg-cream-50/70"
                      }`}
                    >
                      <span
                        className={`inline-flex h-7 w-7 items-center justify-center rounded-full text-xs font-medium ${
                          isToday ? "bg-navy-950 text-cream-50" : inMonth ? "text-navy-900" : "text-navy-800/80"
                        }`}
                      >
                        {date.getDate()}
                      </span>

                      {hasEvents && (
                        <>
                          {/* Phones: the whole day opens its events. */}
                          <button
                            type="button"
                            onClick={(e) => openEvents(dayEvents, e.currentTarget)}
                            aria-label={`${DAY_FORMAT.format(date)}: ${dayEvents.map((e) => e.title).join(", ")}`}
                            className="absolute inset-0 flex items-end justify-center gap-1 pb-1.5 sm:hidden"
                          >
                            {dayEvents.slice(0, 3).map((ev) => (
                              <span key={ev.id} className={`h-1.5 w-1.5 rounded-full ${CATEGORY_DOT[ev.category]}`} />
                            ))}
                          </button>
                          <div className="mt-1 hidden flex-col gap-1 sm:flex">
                            {dayEvents.slice(0, 2).map((event) => (
                              <button
                                key={event.id}
                                type="button"
                                onClick={(e) => openEvents([event], e.currentTarget)}
                                className={`min-h-6 truncate rounded-md px-1.5 py-1 text-left text-xs font-semibold leading-tight transition-opacity duration-200 hover:opacity-80 ${CATEGORY_BADGE[event.category]}`}
                              >
                                {event.title}
                                {event.status === "tbc" ? " (TBC)" : ""}
                              </button>
                            ))}
                            {dayEvents.length > 2 && (
                              <button
                                type="button"
                                onClick={(e) => openEvents(dayEvents, e.currentTarget)}
                                className="min-h-6 px-1.5 pointer-coarse:min-h-11 text-left text-xs font-medium text-navy-800/85 hover:underline"
                              >
                                +{dayEvents.length - 2} more
                              </button>
                            )}
                          </div>
                        </>
                      )}
                    </div>
                  );
                })}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        <aside className="space-y-6">
          <div className="rounded-[1.25rem] border border-navy-900/10 bg-white dark:bg-cream-100 p-5 shadow-sm">
            <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-navy-800/85">
              {monthLabel}
              {place !== "All" ? ` · ${place}` : ""}
            </h3>
            <div className="mt-3 space-y-2.5">
              {monthEvents.length === 0 && (
                <p className="text-base text-navy-800/85">
                  No listed events this month{place !== "All" ? ` in ${place}` : ""}.
                </p>
              )}
              {monthEvents.map((event) => (
                <button
                  key={event.id}
                  type="button"
                  onClick={(e) => openEvents([event], e.currentTarget)}
                  className={`block min-h-11 w-full rounded-lg border-l-4 bg-cream-100/70 px-3 py-2.5 text-left transition-colors duration-200 hover:bg-cream-100 ${CATEGORY_BORDER[event.category]}`}
                >
                  <span className="flex items-center justify-between gap-2">
                    <span className="text-base font-semibold text-navy-950">{event.title}</span>
                    {event.type === "holiday" && (
                      <span className="shrink-0 rounded-full bg-rose-600 px-1.5 py-0.5 text-[0.6875rem] font-bold text-white">PH</span>
                    )}
                  </span>
                  <span className="text-base text-navy-800/85">{event.dateLabel}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="rounded-[1.25rem] border border-navy-900/10 bg-white dark:bg-cream-100 p-5 shadow-sm">
            <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-navy-800/85">Legend</h3>
            <ul className="mt-3 grid grid-cols-2 gap-x-3 gap-y-2">
              {FESTIVAL_CATEGORIES.map((cat) => (
                <li key={cat} className="flex items-center gap-2">
                  <span className={`h-2.5 w-2.5 shrink-0 rounded-full ${CATEGORY_DOT[cat]}`} />
                  <span className="text-base text-navy-800/85">{cat}</span>
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </div>

      <EventDialog events={selected} onClose={closeEvents} />

      <div className="mt-10 rounded-[1.25rem] border border-navy-900/10 bg-cream-100 p-6 text-center sm:p-8">
        <p className="mx-auto flex max-w-3xl items-start justify-center gap-2 text-base font-medium text-navy-800/85 sm:items-center">
          <MapPin size={16} className="mt-0.5 shrink-0 text-gold-600 sm:mt-0" />
          Tshechu dates follow Bhutan&apos;s lunar calendar and are confirmed annually by the
          Department of Tourism. Dates marked &ldquo;date to be confirmed&rdquo; are estimates: no
          official list for them was available when this page was last checked ({DATES_CHECKED}).
          Message Tshewang to confirm before booking.
        </p>
        <a
          href={`${WHATSAPP_BASE_URL}?text=${encodeURIComponent(
            "Hello Tshewang, I would like to plan my trip around a Bhutanese festival. Could you confirm the exact dates?"
          )}`}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-whatsapp mt-5"
        >
          <MessageCircle size={18} />
          Confirm Dates on WhatsApp
        </a>
      </div>
    </div>
  );
}

function EventDialog({ events, onClose }: { events: FestivalEvent[] | null; onClose: () => void }) {
  return (
    <AnimatePresence>
      {events && events.length > 0 && <EventDialogPanel events={events} onClose={onClose} />}
    </AnimatePresence>
  );
}

function EventDialogPanel({ events, onClose }: { events: FestivalEvent[]; onClose: () => void }) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "Tab" && panelRef.current) {
        const focusable = Array.from(panelRef.current.querySelectorAll<HTMLElement>("a, button"));
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [onClose]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      className="fixed inset-0 z-[80] flex items-end overscroll-contain justify-center bg-navy-950/70 p-0 backdrop-blur-sm sm:items-center sm:p-4"
      onClick={onClose}
    >
      <motion.div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="event-dialog-title"
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 24 }}
        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
        className="max-h-[85vh] w-full max-w-lg overflow-y-auto rounded-t-[1.5rem] bg-white dark:bg-cream-100 p-6 shadow-2xl sm:rounded-[1.5rem] sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <h2 id="event-dialog-title" className="font-display text-2xl font-bold text-navy-950">
            {events.length === 1 ? events[0].title : `${events.length} events this day`}
          </h2>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label="Close event details"
            className="-mr-2 -mt-1 flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-navy-800 hover:bg-cream-100"
          >
            <X size={20} />
          </button>
        </div>
        <div className="mt-4 space-y-6">
          {events.map((event) => (
            <article key={event.id}>
              <span
                className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-wide ${CATEGORY_BADGE[event.category]}`}
              >
                {event.category}
              </span>
              {events.length > 1 && (
                <h3 className="mt-3 font-display text-xl font-semibold text-navy-950">{event.title}</h3>
              )}
              <p className="mt-2 text-base font-semibold text-navy-800/85">{event.dateLabel}</p>
              {event.status === "confirmed" && event.source && (
                <p className="mt-1 text-base text-navy-800/85">
                  Source:{" "}
                  <a href={event.source.url} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">
                    {event.source.label}
                  </a>
                </p>
              )}
              {event.status === "tbc" && (
                <p className="mt-1 text-base text-navy-800/85">
                  This date is an estimate. We could not confirm it against an official list on {DATES_CHECKED}.
                </p>
              )}
              <p className="mt-2 text-base leading-relaxed text-navy-800/85">{event.description}</p>
              {event.type === "festival" && (
                <a
                  href={`${WHATSAPP_BASE_URL}?text=${encodeURIComponent(
                    `Hello Tshewang, I would like to plan my trip around ${event.title} (${event.dateLabel}). Could you confirm the exact dates?`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-whatsapp mt-4 min-h-11"
                >
                  <MessageCircle size={16} />
                  Ask Tshewang about this festival
                </a>
              )}
            </article>
          ))}
        </div>
      </motion.div>
    </motion.div>
  );
}
