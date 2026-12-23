import Image from "next/image";
import Link from "next/link";
import { Mail, MapPin, MessageCircle } from "lucide-react";
import { BRAND_NAME, CONTACT, NAV_LINKS, TAGLINE, WHATSAPP_BASE_URL } from "@/lib/constants";
import { LOGO } from "@/lib/brand";

const linkClass =
  "inline-flex min-h-11 items-center gap-3 text-base text-navy-800 transition-colors duration-200 hover:text-navy-950";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-navy-950/10 bg-cream-100 text-navy-800">
      <div className="mx-auto max-w-7xl px-4 pb-8 pt-16 sm:px-6 sm:pt-20 lg:px-8">
        <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-12 lg:gap-10">
          <div className="sm:col-span-2 lg:col-span-6">
            {/* Light badge in light mode, dark badge in dark mode (CSS swap, no flash). */}
            <Image
              src={LOGO.onLight}
              alt={`${BRAND_NAME}, ${TAGLINE}`}
              width={176}
              height={176}
              unoptimized
              loading="lazy"
              className="logo-light h-40 w-40 sm:h-44 sm:w-44"
            />
            <Image
              src={LOGO.onDark}
              alt={`${BRAND_NAME}, ${TAGLINE}`}
              width={176}
              height={176}
              unoptimized
              loading="lazy"
              className="logo-dark h-40 w-40 sm:h-44 sm:w-44"
            />
            <p className="mt-6 max-w-md text-base leading-relaxed text-navy-800">
              Independent guiding led by Tshewang: authentic cultural, spiritual and customized
              private journeys across the Kingdom of Bhutan.
            </p>
          </div>

          <nav aria-label="Footer" className="lg:col-span-3">
            <p className="text-[0.8125rem] font-semibold uppercase tracking-[0.16em] text-gold-600">Explore</p>
            <ul className="mt-3">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className={linkClass}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="lg:col-span-3">
            <p className="text-[0.8125rem] font-semibold uppercase tracking-[0.16em] text-gold-600">Get in Touch</p>
            <ul className="mt-3">
              <li>
                <a href={WHATSAPP_BASE_URL} target="_blank" rel="noopener noreferrer" className={linkClass}>
                  <MessageCircle size={18} className="shrink-0" aria-hidden="true" />
                  {CONTACT.whatsappDisplay}
                </a>
              </li>
              <li>
                <a href={`mailto:${CONTACT.email}`} className={`${linkClass} [overflow-wrap:anywhere]`}>
                  <Mail size={18} className="shrink-0" aria-hidden="true" />
                  {CONTACT.email}
                </a>
              </li>
              <li className="flex min-h-11 items-center gap-3 text-base text-navy-800">
                <MapPin size={18} className="shrink-0" aria-hidden="true" />
                {CONTACT.location}
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-2 border-t border-navy-950/10 pt-6 text-base text-navy-800 sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; {year} {BRAND_NAME}. All rights reserved.
          </p>
          <p className="font-display text-lg text-navy-950">{TAGLINE}</p>
        </div>
      </div>
    </footer>
  );
}
