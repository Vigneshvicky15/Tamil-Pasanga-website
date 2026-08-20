import React from "react";
import { MessageCircle, PhoneCall } from "lucide-react";
import { WHATSAPP_LINK, EMAIL, PHONE_1 } from "../../utils/constants";

const whatsappPrefill = "Hi, I need a quote for packing and moving in Chennai.";

const sectionButtons = [
  { href: "#services", label: "Services" },
  { href: "#why-us", label: "Why Us" },
  { href: "#process", label: "Process" },
  { href: "#testimonials", label: "Testimonials" },
  { href: "#faq", label: "FAQ" },
  { href: "#booking", label: "Online Booking" },
  { href: "#calculator", label: "Price Estimate" },
];

export function Hero() {
  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden bg-gradient-to-b from-slate-900 via-slate-950 to-slate-950 pb-20 hero-pattern">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_0%,rgba(251,191,36,0.12),transparent)]" />
      <div className="container-default relative z-10 text-center px-4">
        <p className="text-brand-400 text-sm font-medium tracking-[0.2em] uppercase mb-4 animate-fade-in-up">
          Chennai’s Trusted Packers & Movers
        </p>
        <h1 className="text-4xl font-bold tracking-tight text-slate-50 md:text-5xl lg:text-6xl xl:text-7xl animate-fade-in-up leading-tight">
          Tamil Pasanga Packers & Movers
        </h1>
        <p className="mt-6 max-w-2xl mx-auto text-lg text-slate-300 md:text-xl">
          House Shifting · Office Shifting · Professional Packing & Unpacking — All areas in Chennai.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-2">
          {sectionButtons.map((btn) => (
            <a
              key={btn.href}
              href={btn.href}
              className="px-4 py-2 rounded-full text-sm font-medium text-slate-300 border border-slate-600/80 bg-slate-900/60 hover:border-brand-500/60 hover:text-brand-400 hover:bg-slate-800/80 transition-all duration-300 no-underline"
            >
              {btn.label}
            </a>
          ))}
        </div>
        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <a href="#booking" className="btn-primary-cta text-base px-8 py-3.5">
            Book Online / Get Quote
          </a>
          <a
            href={`tel:${PHONE_1.replace(/\s/g, "")}`}
            className="btn-ghost inline-flex items-center gap-2 text-base px-6 py-3"
          >
            <PhoneCall className="h-5 w-5" aria-hidden />
            Call Now
          </a>
          <a
            href={`${WHATSAPP_LINK}?text=${encodeURIComponent(whatsappPrefill)}`}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-full border border-emerald-500/60 bg-emerald-500/10 px-6 py-3 text-base font-medium text-emerald-400 hover:bg-emerald-500/20 hover:scale-[1.02] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 transition-all duration-300"
          >
            <MessageCircle className="h-5 w-5" aria-hidden />
            WhatsApp
          </a>
        </div>
        <p className="mt-6 text-sm text-slate-500">
          Email <a href={`mailto:${EMAIL}`} className="text-slate-400 hover:text-brand-400 no-underline">{EMAIL}</a>
        </p>
      </div>
    </section>
  );
}
