import Image from "next/image";
import { Mail, MapPin, MessageCircle } from "lucide-react";
import { BRAND_NAME, CONTACT, NAV_LINKS, TAGLINE, WHATSAPP_BASE_URL } from "@/lib/constants";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-navy-950 pt-16 text-cream-100/80">
      <div className="mx-auto max-w-7xl px-4 pb-10 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 border-b border-white/10 pb-12 sm:grid-cols-2 lg:grid-cols-4">
          <div className="sm:col-span-2 lg:col-span-2">
            <div className="flex items-center gap-3">
              <span className="relative h-12 w-12 overflow-hidden rounded-full ring-2 ring-gold-400/60">
                <Image
                  src="/images/brand-logo.jpg"
                  alt={`${BRAND_NAME} logo`}
                  fill
                  sizes="48px"
                  className="object-cover"
                />
              </span>
              <div>
                <p className="font-display text-base font-semibold text-cream-50">{BRAND_NAME}</p>
                <p className="text-xs uppercase tracking-[0.16em] text-gold-300">{TAGLINE}</p>
              </div>
            </div>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-cream-100/60">
              Independent, certified guiding services led by Tshewang — authentic cultural,
              spiritual, and customized private journeys across the Kingdom of Bhutan.
            </p>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-cream-100/50">
              Explore
            </p>
            <ul className="mt-4 space-y-2.5">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="text-sm text-cream-100/70 hover:text-gold-300">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-cream-100/50">
              Get in Touch
            </p>
            <ul className="mt-4 space-y-3">
              <li>
                <a
                  href={WHATSAPP_BASE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2.5 text-sm text-cream-100/70 hover:text-gold-300"
                >
                  <MessageCircle size={16} />
                  {CONTACT.whatsappDisplay}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${CONTACT.email}`}
                  className="flex items-center gap-2.5 text-sm text-cream-100/70 hover:text-gold-300"
                >
                  <Mail size={16} />
                  {CONTACT.email}
                </a>
              </li>
              <li className="flex items-center gap-2.5 text-sm text-cream-100/70">
                <MapPin size={16} />
                {CONTACT.location}
              </li>
            </ul>
          </div>
        </div>

        <p className="pt-8 text-center text-xs text-cream-100/50">
          &copy; {year} {BRAND_NAME}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
