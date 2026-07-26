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
      className="group fixed bottom-5 right-5 z-50 flex items-center gap-0 sm:bottom-7 sm:right-7"
    >
      <span className="pointer-events-none max-w-0 overflow-hidden whitespace-nowrap rounded-full bg-navy-950 py-2.5 text-sm font-medium text-cream-50 opacity-0 shadow-lg transition-all duration-300 group-hover:mr-3 group-hover:max-w-xs group-hover:px-4 group-hover:opacity-100">
        Chat with Tshewang on WhatsApp
      </span>
      <span className="animate-whatsapp-pulse relative flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-[#25D366] text-white shadow-xl transition-transform duration-300 group-hover:scale-110">
        <MessageCircle size={28} strokeWidth={2} fill="white" className="text-[#25D366]" />
      </span>
    </a>
  );
}
