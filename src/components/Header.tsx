"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, MessageCircle, X } from "lucide-react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";
import {
  BRAND_SHORT,
  CONTACT,
  NAV_LINKS,
  TAGLINE,
  WHATSAPP_INQUIRY_URL,
} from "@/lib/constants";
import { LOGO } from "@/lib/brand";

const HOME_SECTIONS = NAV_LINKS.filter((l) => l.href.startsWith("/#")).map((l) => l.section);

export default function Header() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string | null>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const firstLinkRef = useRef<HTMLAnchorElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);

  const { scrollY } = useScroll();
  useMotionValueEvent(scrollY, "change", (y) => setScrolled(y > 24));

  // Mark the home-page section currently in the middle of the screen.
  useEffect(() => {
    if (!isHome) return;
    const sections = HOME_SECTIONS.map((id) => document.getElementById(id)).filter(
      (el): el is HTMLElement => el !== null
    );
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection(entry.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    sections.forEach((s) => observer.observe(s));
    const hero = document.getElementById("top");
    const heroObserver = new IntersectionObserver(
      ([entry]) => entry.isIntersecting && setActiveSection(null),
      { rootMargin: "-45% 0px -50% 0px" }
    );
    if (hero) heroObserver.observe(hero);
    return () => {
      observer.disconnect();
      heroObserver.disconnect();
    };
  }, [isHome]);

  // Full-screen menu: lock page scroll, close on Escape, keep focus inside.
  useEffect(() => {
    if (!open) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    firstLinkRef.current?.focus();
    const menuButton = menuButtonRef.current;

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        return;
      }
      if (e.key === "Tab" && dialogRef.current) {
        const focusable = dialogRef.current.querySelectorAll<HTMLElement>("a, button");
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
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKey);
      menuButton?.focus();
    };
  }, [open]);

  const isActive = (link: (typeof NAV_LINKS)[number]) =>
    link.href.startsWith("/#") ? isHome && activeSection === link.section : pathname === link.href;

  const solid = scrolled || open;

  return (
    <>
      <header
        className={`on-dark fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow,backdrop-filter] duration-300 ${
          solid
            ? "bg-navy-950/92 shadow-lg shadow-navy-950/25 backdrop-blur-md"
            : "bg-gradient-to-b from-navy-950/70 via-navy-950/25 to-transparent"
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
          <Link
            href="/"
            className="flex min-h-11 shrink-0 items-center gap-3"
            aria-label={`${BRAND_SHORT} Tours and Travel, home`}
            onClick={() => setOpen(false)}
          >
            <Image
              src={LOGO.icon}
              alt=""
              width={48}
              height={48}
              unoptimized
              preload
              className="h-11 w-11 shrink-0 drop-shadow-md sm:h-12 sm:w-12"
            />
            <span className="flex flex-col leading-none">
              <span className="font-display text-xl font-semibold tracking-wide text-cream-50 sm:text-2xl">
                {BRAND_SHORT}
              </span>
              <span className="mt-1 text-[10px] font-medium uppercase tracking-[0.22em] text-gold-300 sm:text-[11px]">
                Tours and Travel
              </span>
            </span>
          </Link>

          <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
            {NAV_LINKS.map((link) => {
              const active = isActive(link);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={active ? (link.href.startsWith("/#") ? "location" : "page") : undefined}
                  className={`relative rounded-full px-3 py-2 text-sm font-medium transition-colors duration-200 xl:px-4 ${
                    active ? "text-gold-300" : "text-cream-100/90 hover:text-gold-300"
                  }`}
                >
                  {link.short}
                  {active && (
                    <motion.span
                      layoutId="nav-underline"
                      className="absolute inset-x-3 -bottom-0.5 h-0.5 rounded-full bg-gold-400 xl:inset-x-4"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          <a
            href={WHATSAPP_INQUIRY_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden items-center gap-2 whitespace-nowrap rounded-full bg-gold-400 px-5 py-2.5 text-sm font-semibold text-navy-950 shadow-md transition-[transform,background-color] duration-200 hover:-translate-y-0.5 hover:bg-gold-300 lg:inline-flex"
          >
            Hire Tshewang
          </a>

          <button
            ref={menuButtonRef}
            type="button"
            onClick={() => setOpen(true)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/15 text-cream-50 transition-colors hover:bg-white/10 lg:hidden"
            aria-label="Open menu"
            aria-expanded={open}
            aria-controls="mobile-menu"
          >
            <Menu size={22} />
          </button>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            ref={dialogRef}
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="on-dark fixed inset-0 z-[70] flex flex-col overflow-y-auto bg-navy-950 lg:hidden"
          >
            <div className="flex items-center justify-between px-4 py-3 sm:px-6">
              <span className="flex items-center gap-3">
                <Image src={LOGO.icon} alt="" width={44} height={44} unoptimized className="h-11 w-11" />
                <span className="font-display text-xl font-semibold text-cream-50">{BRAND_SHORT}</span>
              </span>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/15 text-cream-50 hover:bg-white/10"
                aria-label="Close menu"
              >
                <X size={22} />
              </button>
            </div>

            <nav aria-label="Main" className="flex flex-1 flex-col justify-center px-6 py-8 sm:px-10">
              <ul className="space-y-1">
                {NAV_LINKS.map((link, i) => {
                  const active = isActive(link);
                  return (
                    <motion.li
                      key={link.href}
                      initial={{ opacity: 0, y: 18 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5, delay: 0.06 + i * 0.05, ease: [0.22, 1, 0.36, 1] }}
                    >
                      <Link
                        ref={i === 0 ? firstLinkRef : undefined}
                        href={link.href}
                        onClick={() => setOpen(false)}
                        aria-current={active ? "page" : undefined}
                        className={`flex min-h-12 items-center gap-4 py-2 font-display text-3xl font-semibold transition-colors sm:text-4xl ${
                          active ? "text-gold-300" : "text-cream-50 hover:text-gold-300"
                        }`}
                      >
                        <span className="w-6 text-xs font-sans font-medium text-gold-400/70">
                          0{i + 1}
                        </span>
                        {link.label}
                      </Link>
                    </motion.li>
                  );
                })}
              </ul>
            </nav>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="border-t border-white/10 px-6 pb-8 pt-6 sm:px-10"
            >
              <a
                href={WHATSAPP_INQUIRY_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 text-base font-semibold text-white"
              >
                <MessageCircle size={20} />
                Hire Tshewang on WhatsApp
              </a>
              <p className="mt-4 text-center text-sm text-cream-100/60">
                {CONTACT.whatsappDisplay} · {CONTACT.email}
              </p>
              <p className="mt-1 text-center text-xs uppercase tracking-[0.2em] text-gold-300/80">
                {TAGLINE}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
