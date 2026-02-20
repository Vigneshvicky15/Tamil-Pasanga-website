import React from "react";
import { Shield, Users, IndianRupee, Clock, Truck, Headphones } from "lucide-react";
import { SectionHeading } from "../ui/SectionHeading";
import { useScrollAnimation } from "../../hooks/useScrollAnimation";
import { useCountUp } from "../../hooks/useCountUp";

const features = [
  { icon: Shield, title: "Insured Moves", text: "Your goods are covered during transit." },
  { icon: Users, title: "Trained Staff", text: "Experienced packers and movers." },
  { icon: IndianRupee, title: "Transparent Pricing", text: "No hidden charges; clear quotes." },
  { icon: Clock, title: "On-Time Delivery", text: "We respect your schedule." },
  { icon: Truck, title: "Safe Vehicles", text: "Well-maintained fleet for Chennai roads." },
  { icon: Headphones, title: "Support", text: "Dedicated contact for every move." },
];

export function WhyChooseUs() {
  const { ref, isVisible } = useScrollAnimation();
  const years = useCountUp(12, 1200, false);
  const moves = useCountUp(2500, 1400, false);

  React.useEffect(() => {
    if (isVisible) {
      years.start();
      moves.start();
    }
  }, [isVisible]);

  return (
    <section
      id="why-us"
      ref={ref}
      className={`section-padding bg-slate-900/30 overflow-visible fade-in-up ${isVisible ? "is-visible" : ""}`}
    >
      <div className="container-default">
        <SectionHeading
          eyebrow="Why us"
          title="Why Choose Us"
          subtitle="Trusted by hundreds of families and businesses in Chennai."
          align="center"
        />
        <div className="mb-12 flex flex-wrap justify-center gap-8 text-center">
          <div>
            <span className="block text-3xl font-bold text-brand-400">{years.value}+</span>
            <span className="text-xs text-slate-400">Years Experience</span>
          </div>
          <div>
            <span className="block text-3xl font-bold text-brand-400">{moves.value}+</span>
            <span className="text-xs text-slate-400">Moves Completed</span>
          </div>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f, i) => (
            <div
              key={f.title}
              className="why-choose-card group glass-card relative p-6 transition-all duration-300 hover:border-brand-500/40 hover:shadow-lg"
            >
              <span className="absolute top-4 right-4 text-2xl font-bold text-slate-700/80">{i + 1}</span>
              <div className="mb-4 inline-flex rounded-xl bg-brand-500/20 p-3 text-brand-400 transition-transform duration-300 group-hover:scale-110">
                <f.icon className="h-6 w-6" aria-hidden />
              </div>
              <h3 className="why-choose-title font-semibold text-slate-100">{f.title}</h3>
              <p className="mt-2 text-sm text-slate-400">{f.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
