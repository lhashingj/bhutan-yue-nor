"use client";

import { MessageCircle } from "lucide-react";
import { WHATSAPP_INQUIRY_URL } from "@/lib/constants";

export default function FloatingWhatsApp() {
  return (
    <a
      href={WHATSAPP_INQUIRY_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Tshewang on WhatsApp"
      className="group fixed bottom-4 right-4 z-40 flex items-center sm:bottom-7 sm:right-7"
    >
      <span className="pointer-events-none mr-3 hidden translate-x-2 whitespace-nowrap rounded-full bg-ink-fixed px-4 py-2.5 text-base font-medium text-white opacity-0 shadow-lg transition-[opacity,transform] duration-300 group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100 sm:block">
        Chat with Tshewang on WhatsApp
      </span>
      <span className="animate-whatsapp-pulse relative flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-[#1a7f43] text-white shadow-xl transition-transform duration-300 group-hover:scale-110">
        <MessageCircle size={28} strokeWidth={2} fill="white" className="text-[#1a7f43]" />
      </span>
    </a>
  );
}
