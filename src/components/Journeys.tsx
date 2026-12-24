"use client";

import { useState } from "react";
import Image from "next/image";
import { MessageCircle } from "lucide-react";
import { Eyebrow, Reveal } from "@/components/ui";
import { galleryPhoto } from "@/lib/gallery-data";
import { JOURNEYS } from "@/lib/travel-info";
import { WHATSAPP_BASE_URL } from "@/lib/constants";

export default function Journeys() {
  const [active, setActive] = useState(JOURNEYS[0].id);
  const journey = JOURNEYS.find((j) => j.id === active) ?? JOURNEYS[0];
  const photo = galleryPhoto(journey.photo);

  return (
    <section id="journeys" aria-labelledby="journeys-title" className="bg-cream-50 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="max-w-2xl">
          <Eyebrow>Sample journeys</Eyebrow>
          <h2 id="journeys-title" className="mt-4 font-display text-4xl font-bold leading-tight text-navy-950 sm:text-5xl">
            Three ways to begin
          </h2>
          <p className="mt-5 text-base leading-relaxed text-navy-800/85 sm:text-lg">
            These are examples, not fixed packages. Tshewang adapts every journey to your dates,
            pace and interests.
          </p>
        </Reveal>

        <div role="tablist" aria-label="Sample journeys" className="mt-10 flex flex-wrap gap-2">
          {JOURNEYS.map((j) => {
            const on = j.id === active;
            return (
              <button
                key={j.id}
                id={`tab-${j.id}`}
                role="tab"
                type="button"
                aria-selected={on}
                aria-controls={`panel-${j.id}`}
                onClick={() => setActive(j.id)}
                onKeyDown={(e) => {
                  if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
                  const i = JOURNEYS.findIndex((x) => x.id === j.id);
                  const next = JOURNEYS[(i + (e.key === "ArrowRight" ? 1 : -1) + JOURNEYS.length) % JOURNEYS.length];
                  setActive(next.id);
                  requestAnimationFrame(() => document.getElementById(`tab-${next.id}`)?.focus());
                }}
                tabIndex={on ? 0 : -1}
                className={`inline-flex min-h-12 items-center rounded-full border px-6 text-base font-semibold transition-colors duration-200 ${
                  on
                    ? "border-transparent bg-gold-400 text-ink-fixed"
                    : "border-navy-950/20 text-navy-800 hover:bg-navy-950/5"
                }`}
              >
                About {j.days} days
              </button>
            );
          })}
        </div>

        <div
          role="tabpanel"
          id={`panel-${journey.id}`}
          aria-labelledby={`tab-${journey.id}`}
          tabIndex={0}
          className="mt-8 grid gap-8 lg:grid-cols-12 lg:gap-12"
        >
          <div className="lg:col-span-5">
            <div className="relative aspect-[4/3] overflow-hidden rounded-[1.5rem] bg-deep">
              <Image
                src={photo.image}
                alt={photo.alt}
                fill
                placeholder="blur"
                sizes="(min-width: 1280px) 480px, (min-width: 1024px) 40vw, 100vw"
                className="object-cover"
              />
            </div>
            <h3 className="mt-6 font-display text-3xl font-semibold text-navy-950">{journey.title}</h3>
            <p className="mt-3 text-base leading-relaxed text-navy-800/85">{journey.summary}</p>
            <p className="mt-4 text-base font-medium text-navy-950">
              <span className="sr-only">Route: </span>
              {journey.route.join(" → ")}
            </p>
            <p className="mt-4 rounded-2xl border border-navy-950/10 bg-cream-100 p-4 text-base text-navy-800/85">
              An example only. Road conditions, flights, festival dates and your own wishes change
              the plan, and Tshewang adapts it with you.
            </p>
            <a
              href={`${WHATSAPP_BASE_URL}?text=${encodeURIComponent(
                `Hello Tshewang, I like the example ${journey.days}-day journey (${journey.title}). Could we adapt it for my trip?`
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-whatsapp mt-6 w-full sm:w-auto"
            >
              <MessageCircle size={18} aria-hidden="true" />
              Adapt this journey with Tshewang
            </a>
          </div>

          <ol className="space-y-3 lg:col-span-7">
            {journey.itinerary.map((step) => (
              <li
                key={step.day}
                className="grid grid-cols-[5.5rem_1fr] gap-4 rounded-2xl border border-navy-950/10 bg-white p-4 dark:bg-cream-100 sm:grid-cols-[6.5rem_1fr] sm:p-5"
              >
                <span className="font-display text-lg font-semibold text-gold-600">{step.day}</span>
                <span className="text-base leading-relaxed text-navy-950">{step.text}</span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
