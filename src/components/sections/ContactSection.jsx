import React from "react";
import { Mail, MapPin, MessageCircle } from "lucide-react";
import { SectionWrapper } from "../layout/SectionWrapper";
import { SectionHeading } from "../ui/SectionHeading";
import { EMAIL, OFFICE_ADDRESS, WHATSAPP_LINK } from "../../utils/constants";

export function ContactSection() {
  return (
    <SectionWrapper id="contact" className="bg-slate-950/50">
      <SectionHeading
        eyebrow="Reach us"
        title="Contact Details"
        subtitle="WhatsApp or email for a quote."
        align="center"
      />
      <div className="mx-auto max-w-4xl">
        <div className="glass-card grid gap-8 p-8 md:grid-cols-2 md:p-10">
          <div className="space-y-6">
            <a href={WHATSAPP_LINK} target="_blank" rel="noreferrer" className="flex items-center gap-4 rounded-xl bg-emerald-500/10 p-4 transition hover:bg-emerald-500/20">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-emerald-500/20 text-emerald-400">
                <MessageCircle className="h-6 w-6" aria-hidden />
              </div>
              <div>
                <p className="text-xs font-medium uppercase text-slate-500">WhatsApp</p>
                <p className="text-lg font-semibold text-slate-100">Chat with us</p>
              </div>
            </a>
          </div>
          <div className="space-y-6">
            <a href={`mailto:${EMAIL}`} className="flex items-center gap-4 rounded-xl bg-slate-800/50 p-4 transition hover:bg-slate-800/80">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-brand-500/20 text-brand-400">
                <Mail className="h-6 w-6" aria-hidden />
              </div>
              <div>
                <p className="text-xs font-medium uppercase text-slate-500">Email</p>
                <p className="text-lg font-semibold text-slate-100 break-all">{EMAIL}</p>
              </div>
            </a>
            <div className="flex items-start gap-4 rounded-xl bg-slate-800/50 p-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-brand-500/20 text-brand-400">
                <MapPin className="h-6 w-6" aria-hidden />
              </div>
              <div>
                <p className="text-xs font-medium uppercase text-slate-500">Office address</p>
                <p className="mt-1 text-sm text-slate-300">{OFFICE_ADDRESS}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}
