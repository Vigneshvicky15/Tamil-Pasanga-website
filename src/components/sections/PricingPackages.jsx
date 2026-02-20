import React from "react";
import { SectionWrapper } from "../layout/SectionWrapper";
import { SectionHeading } from "../ui/SectionHeading";

export const PRICING_STORAGE_KEY = "tpp_pricing_packages";

const defaultPackages = [
  { id: "basic", name: "Basic", price: "From ₹8,000", points: ["Local move (within 15 km)", "1BHK / 2BHK", "Basic loading/unloading", "No packing"] },
  { id: "standard", name: "Standard", price: "From ₹15,000", points: ["Up to 30 km", "2BHK / 3BHK", "Loading/unloading", "Optional packing add-on"], featured: true },
  { id: "premium", name: "Premium", price: "From ₹25,000", points: ["Any distance in Chennai", "3BHK / Office", "Full packing & unpacking", "Dedicated team"] },
];

function getPackages() {
  if (typeof window === "undefined") return defaultPackages;
  try {
    const stored = localStorage.getItem(PRICING_STORAGE_KEY);
    return stored ? JSON.parse(stored) : defaultPackages;
  } catch {
    return defaultPackages;
  }
}

export function PricingPackages() {
  const [packages, setPackages] = React.useState(defaultPackages);

  React.useEffect(() => {
    setPackages(getPackages());
  }, []);

  return (
    <SectionWrapper id="pricing" className="bg-slate-900/30">
      <SectionHeading
        eyebrow="Plans"
        title="Pricing Packages"
        subtitle="Indicative starting prices. Use the calculator for a custom estimate."
        align="center"
      />
      <div className="grid gap-6 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
        {packages.map((pkg) => (
          <div
            key={pkg.id}
            className={`glass-card p-6 ${pkg.featured ? "ring-2 ring-brand-500/60" : ""}`}
          >
            {pkg.featured && (
              <span className="mb-2 inline-block rounded-full bg-brand-500/20 px-2 py-0.5 text-[10px] font-medium uppercase text-brand-400">
                Popular
              </span>
            )}
            <h3 className="text-xl font-semibold text-slate-100">{pkg.name}</h3>
            <p className="mt-2 text-2xl font-bold text-brand-400">{pkg.price}</p>
            <ul className="mt-4 space-y-2 text-sm text-slate-400">
              {pkg.points.map((point) => (
                <li key={point} className="flex items-start gap-2">
                  <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-500" />
                  {point}
                </li>
              ))}
            </ul>
            <a
              href="#booking"
              className="mt-6 block w-full rounded-full bg-brand-500 py-2.5 text-center text-sm font-semibold text-slate-950 transition-all duration-300 hover:bg-brand-600 hover:scale-[1.02] active:scale-[0.98] no-underline"
            >
              Get Quote
            </a>
          </div>
        ))}
      </div>
    </SectionWrapper>
  );
}
