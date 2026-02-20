import React from "react";
import { Home, Building2, Package } from "lucide-react";
import { SectionWrapper } from "../layout/SectionWrapper";
import { SectionHeading } from "../ui/SectionHeading";

const services = [
  {
    id: "house",
    icon: Home,
    title: "House Shifting",
    description: "Safe, timely relocation for 1BHK to 4BHK. We handle furniture, appliances and fragile items with care across Chennai.",
    href: "#booking",
  },
  {
    id: "office",
    icon: Building2,
    title: "Office Shifting",
    description: "Minimal downtime office moves. Desks, cabinets, IT equipment and documents moved professionally.",
    href: "#booking",
  },
  {
    id: "packing",
    icon: Package,
    title: "Professional Packing & Unpacking",
    description: "Bubble wrap, cartons and expert packing for breakables. Unpacking at destination included when you need it.",
    href: "#calculator",
  },
];

export function Services() {
  return (
    <SectionWrapper id="services" className="bg-slate-950/50 overflow-visible">
      <SectionHeading
        eyebrow="What we do"
        title="Our Services"
        subtitle="Relocation and packing solutions for homes and offices in Chennai."
        align="center"
      />
      <div className="grid gap-6 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
        {services.map((s) => (
          <a
            key={s.id}
            href={s.href}
            className="glass-card group block p-6 text-left transition-all duration-300 hover:scale-[1.02] hover:shadow-xl active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500"
          >
            <div className="mb-4 inline-flex rounded-xl bg-brand-500/20 p-3 text-brand-400">
              <s.icon className="h-6 w-6" aria-hidden />
            </div>
            <h3 className="text-lg font-semibold text-slate-100">{s.title}</h3>
            <p className="mt-2 text-sm text-slate-400">{s.description}</p>
            <span className="mt-3 inline-block btn-link-cta">
              Get quote →
            </span>
          </a>
        ))}
      </div>
    </SectionWrapper>
  );
}
