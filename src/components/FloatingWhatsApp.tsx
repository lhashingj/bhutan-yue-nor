"use client";

import { useEffect, useState } from "react";
import { MessageCircle } from "lucide-react";
import { WHATSAPP_INQUIRY_URL } from "@/lib/constants";

/**
 * A WhatsApp shortcut that stays in reach on phones without sitting on top of
 * content: it is smaller on phones, steps aside while the contact section or
 * footer (which already have WhatsApp buttons) is on screen, and sits above the
 * phone's home-bar area.
 */
export default function FloatingWhatsApp() {
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const targets = document.querySelectorAll("#contact, footer");
    if (!targets.length || !("IntersectionObserver" in window)) return;
    const visible = new Set<Element>();
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => (e.isIntersecting ? visible.add(e.target) : visible.delete(e.target)));
      setHidden(visible.size > 0);
    });
    targets.forEach((t) => io.observe(t));
    return () => io.disconnect();
  }, []);

  return (
    <a
      href={WHATSAPP_INQUIRY_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Tshewang on WhatsApp"
      tabIndex={hidden ? -1 : 0}
      aria-hidden={hidden || undefined}
      className={`group fixed right-3 z-40 flex items-center bottom-[max(0.75rem,env(safe-area-inset-bottom))] transition-[opacity,transform] duration-300 sm:right-7 sm:bottom-7 ${
        hidden ? "pointer-events-none translate-y-4 opacity-0" : ""
      }`}
    >
      <span className="pointer-events-none mr-3 hidden translate-x-2 whitespace-nowrap rounded-full bg-ink-fixed px-4 py-2.5 text-base font-medium text-white opacity-0 shadow-lg transition-[opacity,transform] duration-300 group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100 sm:block">
        Chat with Tshewang on WhatsApp
      </span>
      <span className="animate-whatsapp-pulse relative flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#1a7f43] text-white shadow-xl transition-transform duration-300 group-hover:scale-110 sm:h-14 sm:w-14">
        <MessageCircle size={26} strokeWidth={2} fill="white" className="text-[#1a7f43]" />
      </span>
    </a>
  );
}
