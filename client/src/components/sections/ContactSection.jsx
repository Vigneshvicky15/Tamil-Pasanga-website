import React, { useState } from "react";
import { Mail, MapPin, MessageCircle } from "lucide-react";
import { SectionWrapper } from "../layout/SectionWrapper";
import { SectionHeading } from "../ui/SectionHeading";
import { EMAIL, OFFICE_ADDRESS, WHATSAPP_LINK } from "../../utils/constants";
import api from "../../utils/api";

const inputClass = "w-full rounded-xl border border-slate-600/80 bg-slate-900/60 px-4 py-3 text-slate-100 placeholder-slate-500 focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/30";

export function ContactSection() {
  const [values, setValues] = useState({ name: "", email: "", phone: "", message: "" });
  const [state, setState] = useState({ loading: false, success: "", error: "" });
  const update = (event) => setValues((current) => ({ ...current, [event.target.name]: event.target.value }));
  const handleSubmit = async (event) => {
    event.preventDefault();
    setState({ loading: true, success: "", error: "" });
    try {
      await api.post("/contact", values);
      setValues({ name: "", email: "", phone: "", message: "" });
      setState({ loading: false, success: "Thank you. We’ll get back to you shortly.", error: "" });
    } catch (error) {
      setState({ loading: false, success: "", error: error.response?.data?.message || "We could not send your message. Please try again." });
    }
  };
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
          <form onSubmit={handleSubmit} className="space-y-3" aria-label="Contact form">
            <input className={inputClass} name="name" value={values.name} onChange={update} placeholder="Your name" required />
            <input className={inputClass} type="email" name="email" value={values.email} onChange={update} placeholder="Email address" required />
            <input className={inputClass} type="tel" name="phone" value={values.phone} onChange={update} placeholder="Phone number (optional)" />
            <textarea className={`${inputClass} resize-none`} name="message" value={values.message} onChange={update} rows={4} placeholder="How can we help?" required />
            {state.success && <p className="text-sm text-emerald-400" role="status">{state.success}</p>}
            {state.error && <p className="text-sm text-red-300" role="alert">{state.error}</p>}
            <button className="btn-primary-cta w-full" disabled={state.loading}>{state.loading ? "Sending..." : "Send message"}</button>
          </form>
        </div>
      </div>
    </SectionWrapper>
  );
}
