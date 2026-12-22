import Image from "next/image";
import Link from "next/link";
import { Mail, MapPin, MessageCircle } from "lucide-react";
import { Weave } from "@/components/ui";
import { BRAND_NAME, CONTACT, NAV_LINKS, TAGLINE, WHATSAPP_BASE_URL } from "@/lib/constants";
import { LOGO } from "@/lib/brand";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="on-dark bg-navy-950 text-cream-100/80">
      <Weave />
      <div className="mx-auto max-w-7xl px-4 pb-10 pt-16 sm:px-6 sm:pt-20 lg:px-8">
        <div className="grid grid-cols-1 gap-12 border-b border-white/10 pb-14 sm:grid-cols-2 lg:grid-cols-12">
          <div className="flex flex-col items-start gap-6 sm:col-span-2 sm:flex-row sm:items-center lg:col-span-6">
            <Image
              src={LOGO.badge}
              alt={`${BRAND_NAME} — ${TAGLINE}`}
              width={160}
              height={160}
              unoptimized
              className="h-36 w-36 shrink-0 sm:h-40 sm:w-40"
            />
            <div>
              <p className="font-display text-2xl font-semibold text-cream-50">{BRAND_NAME}</p>
              <p className="mt-1 text-xs uppercase tracking-[0.2em] text-gold-300">{TAGLINE}</p>
              <p className="mt-4 max-w-sm text-sm leading-relaxed text-cream-100/65">
                Independent, certified guiding services led by Tshewang — authentic cultural,
                spiritual, and customized private journeys across the Kingdom of Bhutan.
              </p>
            </div>
          </div>

          <nav aria-label="Footer" className="lg:col-span-3">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-cream-100/55">Explore</p>
            <ul className="mt-4 space-y-1">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="inline-flex min-h-11 items-center text-sm text-cream-100/75 transition-colors duration-200 hover:text-gold-300 sm:min-h-9"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="lg:col-span-3">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-cream-100/55">Get in Touch</p>
            <ul className="mt-4 space-y-1">
              <li>
                <a
                  href={WHATSAPP_BASE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center gap-2.5 text-sm text-cream-100/75 transition-colors duration-200 hover:text-gold-300"
                >
                  <MessageCircle size={16} className="shrink-0" />
                  {CONTACT.whatsappDisplay}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${CONTACT.email}`}
                  className="inline-flex min-h-11 items-center gap-2.5 text-sm [overflow-wrap:anywhere] text-cream-100/75 transition-colors duration-200 hover:text-gold-300"
                >
                  <Mail size={16} className="shrink-0" />
                  {CONTACT.email}
                </a>
              </li>
              <li className="flex min-h-11 items-center gap-2.5 text-sm text-cream-100/75">
                <MapPin size={16} className="shrink-0" />
                {CONTACT.location}
              </li>
            </ul>
          </div>
        </div>

        <p className="pt-8 text-center text-xs text-cream-100/55">
          &copy; {year} {BRAND_NAME}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
