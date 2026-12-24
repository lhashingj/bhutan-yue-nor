import { Fragment } from "react";
import Image from "next/image";
import { Clock3, GraduationCap, MessageCircle, ScrollText } from "lucide-react";
import { WHATSAPP_INQUIRY_URL } from "@/lib/constants";
import { galleryPhoto } from "@/lib/gallery-data";

const HERO = galleryPhoto("tigers-nest-monastery-cliff").image;

const TRUST_ITEMS = [
  { icon: GraduationCap, label: "BA in History & Buddhism" },
  { icon: Clock3, label: "18+ Years Guiding Experience (Since 2008)" },
];

const HEADLINE = ["Discover Bhutan", "with a Certified Scholar", "& Local Guide"];

const line = (ms: number) => ({ ["--line-delay" as string]: `${ms}ms` });

export default function Hero() {
  return (
    <section
      id="top"
      className="on-dark relative isolate flex min-h-[100svh] flex-col justify-end overflow-hidden bg-navy-950"
    >
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div className="hero-drift absolute inset-0 origin-[60%_45%]">
          <Image
            src={HERO}
            alt="Tiger's Nest Monastery built into a sheer cliff above a forested valley in Paro"
            fill
            preload
            placeholder="blur"
            sizes="100vw"
            className="object-cover object-[62%_center]"
          />
        </div>
        {/* Gradients sit only where the text is, so the photograph keeps its colour. */}
        <div className="absolute inset-x-0 bottom-0 h-full bg-gradient-to-t from-navy-950 via-navy-950/65 to-navy-950/15 lg:h-[60%] lg:via-navy-950/45 lg:to-transparent" />
        <div className="absolute inset-y-0 left-0 hidden w-[62%] bg-gradient-to-r from-navy-950/75 via-navy-950/35 to-transparent lg:block" />
      </div>

      <div className="mx-auto w-full max-w-7xl px-4 pb-10 pt-32 sm:px-6 sm:pb-12 lg:px-8 lg:pb-14">
        <div className="max-w-3xl">
          <p
            className="hero-line inline-flex items-center gap-3 text-[0.8125rem] font-semibold uppercase tracking-[0.16em] text-gold-300 sm:text-[0.8125rem] sm:tracking-[0.22em]"
            style={line(0)}
          >
            <span className="prayer-flags" aria-hidden="true" />
            Owner &amp; Certified Cultural Guide
          </p>

          <h1 className="mt-5 font-display text-[2.5rem] font-bold leading-[1.08] text-cream-50 sm:text-6xl">
            {HEADLINE.map((text, i) => (
              <Fragment key={text}>
                <span className="hero-line block" style={line(120 + i * 140)}>
                  {text}
                </span>
                {/* Real space between the stacked lines, so screen readers and Google read "Discover Bhutan with ..." */}
                {i < HEADLINE.length - 1 ? " " : null}
              </Fragment>
            ))}
          </h1>

          <p
            className="hero-line mt-6 max-w-xl text-base leading-relaxed text-cream-100/90 sm:text-lg"
            style={line(560)}
          >
            Authentic cultural, spiritual, and customized private guiding services led by Tshewang.
          </p>

          <div className="hero-line mt-8 flex flex-col gap-3 sm:flex-row sm:gap-4" style={line(680)}>
            <a
              href={WHATSAPP_INQUIRY_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-whatsapp shadow-lg shadow-black/25"
            >
              <MessageCircle size={20} />
              Book Guide via WhatsApp
            </a>
            <a
              href="#credentials"
              className="btn btn-ghost"
            >
              <ScrollText size={18} />
              Explore Credentials
            </a>
          </div>
        </div>

        <div className="hero-line mt-10 flex items-end justify-between gap-6" style={line(820)}>
          <ul className="flex flex-1 flex-wrap gap-3 pr-16 sm:pr-0">
            {TRUST_ITEMS.map(({ icon: Icon, label }) => (
              <li key={label} className="flex min-h-11 items-center gap-3 rounded-full border border-cream-50/25 bg-navy-950/45 px-4 backdrop-blur-sm">
                <Icon size={18} className="shrink-0 text-gold-300" aria-hidden="true" />
                <span className="text-base font-medium text-cream-50">{label}</span>
              </li>
            ))}
          </ul>

          <a
            href="#motion"
            className="hidden shrink-0 flex-col items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-cream-100/75 transition-colors hover:text-gold-300 md:flex"
          >
            <span className="relative flex h-10 w-6 justify-center rounded-full border border-current pt-2">
              <span className="scroll-cue-dot h-2 w-1 rounded-full bg-current" />
            </span>
            Scroll
          </a>
        </div>
      </div>
    </section>
  );
}
