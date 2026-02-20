import React from "react";
import { MessageSquare, FileText, Package, Truck, Layout } from "lucide-react";
import { SectionWrapper } from "../layout/SectionWrapper";
import { SectionHeading } from "../ui/SectionHeading";

const steps = [
  { icon: MessageSquare, title: "Inquiry", text: "Share your move details via form or call." },
  { icon: FileText, title: "Quote", text: "Get a transparent price estimate." },
  { icon: Package, title: "Packing", text: "We pack with quality materials." },
  { icon: Truck, title: "Move", text: "Safe transport to your new location." },
  { icon: Layout, title: "Unpack", text: "Optional unpacking at destination." },
];

export function Process() {
  return (
    <SectionWrapper id="process" className="bg-slate-950/50">
      <SectionHeading
        eyebrow="How it works"
        title="Moving Process"
        subtitle="Simple, stress-free steps from inquiry to delivery."
        align="center"
      />
      <div className="relative">
        <div className="absolute left-1/2 top-0 hidden h-full w-px -translate-x-px bg-slate-700 md:block" />
        <ul className="space-y-8 md:space-y-12">
          {steps.map((step, i) => (
            <li
              key={step.title}
              className={`flex flex-col gap-4 md:flex-row md:items-center ${
                i % 2 === 1 ? "md:flex-row-reverse" : ""
              }`}
            >
              <div className="flex flex-1 items-center gap-4 md:justify-end md:pr-12 [.md:flex-row-reverse_&]:md:pl-12 [.md:flex-row-reverse_&]:md:pr-0">
                <div className="glass-card flex flex-1 max-w-md flex-col p-5">
                  <div className="mb-2 inline-flex w-10 items-center justify-center rounded-lg bg-brand-500/20 text-brand-400">
                    <step.icon className="h-5 w-5" aria-hidden />
                  </div>
                  <h3 className="font-semibold text-slate-100">{step.title}</h3>
                  <p className="mt-1 text-sm text-slate-400">{step.text}</p>
                </div>
              </div>
              <div className="flex shrink-0 justify-center md:w-12">
                <span className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-brand-500 bg-slate-950 text-xs font-bold text-brand-400">
                  {i + 1}
                </span>
              </div>
              <div className="hidden flex-1 md:block" />
            </li>
          ))}
        </ul>
      </div>
    </SectionWrapper>
  );
}
