import React from "react";
import { Mail, MapPin, MessageCircle } from "lucide-react";
import { EMAIL, OFFICE_ADDRESS, WHATSAPP_LINK } from "../../utils/constants";

export function Footer() {
  return (
    <footer className="border-t border-slate-800 bg-slate-950/95">
      <div className="container-default py-12 md:py-16 grid gap-10 grid-cols-1 sm:grid-cols-2 md:grid-cols-4">
        <div className="space-y-4 md:col-span-2">
          <h3 className="text-lg font-semibold text-slate-100">Tamil Pasanga Packers & Movers</h3>
          <p className="text-sm text-slate-400 max-w-md">
            House Shifting · Office Shifting · Professional Packing & Unpacking. Serving all areas in Chennai.
          </p>
          <div className="flex items-start gap-3 text-sm text-slate-400">
            <MapPin className="h-4 w-4 shrink-0 mt-0.5 text-brand-500/80" aria-hidden />
            <span>{OFFICE_ADDRESS}</span>
          </div>
        </div>
        <div>
          <h4 className="text-sm font-semibold text-slate-200 mb-4">Quick Links</h4>
          <ul className="space-y-2 text-sm text-slate-400">
            <li><a href="#services" className="hover:text-brand-400">Services</a></li>
            <li><a href="#pricing" className="hover:text-brand-400">Pricing</a></li>
            <li><a href="#booking" className="hover:text-brand-400">Book Online</a></li>
            <li><a href="#calculator" className="hover:text-brand-400">Price Estimate</a></li>
            <li><a href="#faq" className="hover:text-brand-400">FAQ</a></li>
            <li><a href="#contact" className="hover:text-brand-400">Contact</a></li>
          </ul>
        </div>
        <div>
          <h4 className="text-sm font-semibold text-slate-200 mb-4">Contact</h4>
          <div className="space-y-3 text-sm text-slate-400">
            <p className="flex items-center gap-2">
              <MessageCircle className="h-4 w-4 text-emerald-500/80" aria-hidden />
              <a href={WHATSAPP_LINK} target="_blank" rel="noreferrer" className="hover:text-brand-400">WhatsApp</a>
            </p>
            <p className="flex items-center gap-2">
              <Mail className="h-4 w-4 text-brand-500/80" aria-hidden />
              <a href={`mailto:${EMAIL}`} className="hover:text-brand-400 break-all">{EMAIL}</a>
            </p>
          </div>
          <div className="mt-4 flex gap-3">
            <a href={WHATSAPP_LINK} target="_blank" rel="noreferrer" className="rounded-full p-2 bg-slate-800 text-slate-400 hover:text-emerald-400 hover:bg-slate-700" aria-label="WhatsApp" />
            <a href="#" className="rounded-full p-2 bg-slate-800 text-slate-400 hover:text-brand-400 hover:bg-slate-700" aria-label="Facebook" />
            <a href="#" className="rounded-full p-2 bg-slate-800 text-slate-400 hover:text-brand-400 hover:bg-slate-700" aria-label="Instagram" />
          </div>
        </div>
      </div>
      <div className="border-t border-slate-800">
        <div className="container-default flex flex-col items-center justify-between gap-3 py-5 text-sm text-slate-500 md:flex-row">
          <p>© {new Date().getFullYear()} Tamil Pasanga Packers & Movers. All rights reserved.</p>
          <p className="text-xs">Chennai · Lead generation & bookings</p>
        </div>
      </div>
    </footer>
  );
}

