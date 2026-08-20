import React from "react";
import { MessageCircle } from "lucide-react";
import { WHATSAPP_LINK } from "../../utils/constants";

const prefill = "Hi, I need a quote for packing and moving in Chennai.";

export function FloatingWhatsApp() {
  const href = `${WHATSAPP_LINK}?text=${encodeURIComponent(prefill)}`;
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="fixed bottom-4 right-4 z-40 inline-flex items-center justify-center gap-2 rounded-full bg-emerald-500 px-3 py-3 text-xs font-semibold text-slate-950 shadow-lg transition hover:bg-emerald-400 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 sm:bottom-6 sm:right-6 sm:px-5 sm:text-sm"
      aria-label="Chat on WhatsApp"
    >
      <MessageCircle className="h-5 w-5" />
      WhatsApp
    </a>
  );
}
