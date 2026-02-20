import React, { useState, useMemo } from "react";
import { estimateMovePrice } from "../../utils/priceEstimator";
import { CHENNAI_AREAS, HOUSE_SIZES } from "../../utils/constants";
import { SectionWrapper } from "../layout/SectionWrapper";
import { SectionHeading } from "../ui/SectionHeading";

const defaultForm = {
  fromArea: "",
  toArea: "",
  houseSize: "",
  floorLevel: "0",
  hasLift: false,
  packingRequired: false,
  distanceKm: "",
};

export function PriceCalculator() {
  const [form, setForm] = useState(defaultForm);

  const estimate = useMemo(() => {
    const houseSize = form.houseSize || "2BHK";
    const distanceKm = Math.max(0, parseFloat(form.distanceKm) || 0);
    const floorLevel = Math.max(0, parseInt(form.floorLevel, 10) || 0);
    if (!form.houseSize) return null;
    return estimateMovePrice({
      houseSize,
      distanceKm,
      floorLevel,
      hasLift: form.hasLift,
      packingRequired: form.packingRequired,
    });
  }, [form.houseSize, form.distanceKm, form.floorLevel, form.hasLift, form.packingRequired]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  return (
    <SectionWrapper id="calculator" className="bg-slate-900/30">
      <SectionHeading
        eyebrow="Estimate"
        title="Price Estimate Calculator"
        subtitle="Get an approximate moving cost based on Chennai market rates. Final quote may vary after we assess your move."
        align="center"
      />
      <div className="mx-auto max-w-3xl">
        <div className="glass-card overflow-hidden p-0 md:p-0">
          {/* From → To row */}
          <div className="grid gap-4 border-b border-slate-700/60 p-6 sm:grid-cols-2">
            <label className="block">
              <span className="mb-2 block text-xs font-semibold uppercase tracking-wider text-slate-400">From Area</span>
              <select
                name="fromArea"
                value={form.fromArea}
                onChange={handleChange}
                className="calculator-input w-full rounded-xl border border-slate-600 bg-slate-800/80 px-4 py-3 text-slate-100 focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/30"
              >
                <option value="">Select area</option>
                {CHENNAI_AREAS.map((a) => (
                  <option key={a} value={a}>{a}</option>
                ))}
              </select>
            </label>
            <label className="block">
              <span className="mb-2 block text-xs font-semibold uppercase tracking-wider text-slate-400">To Area</span>
              <select
                name="toArea"
                value={form.toArea}
                onChange={handleChange}
                className="calculator-input w-full rounded-xl border border-slate-600 bg-slate-800/80 px-4 py-3 text-slate-100 focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/30"
              >
                <option value="">Select area</option>
                {CHENNAI_AREAS.map((a) => (
                  <option key={a} value={a}>{a}</option>
                ))}
              </select>
            </label>
          </div>
          <div className="grid gap-4 p-6 sm:grid-cols-2">
            <label className="block">
              <span className="mb-2 block text-xs font-semibold uppercase tracking-wider text-slate-400">House Size</span>
              <select
                name="houseSize"
                value={form.houseSize}
                onChange={handleChange}
                className="calculator-input w-full rounded-xl border border-slate-600 bg-slate-800/80 px-4 py-3 text-slate-100 focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/30"
              >
                <option value="">Select</option>
                {HOUSE_SIZES.map((s) => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
            </label>
            <label className="block">
              <span className="mb-2 block text-xs font-semibold uppercase tracking-wider text-slate-400">Distance (km)</span>
              <input
                type="number"
                name="distanceKm"
                value={form.distanceKm}
                onChange={handleChange}
                min="0"
                step="1"
                className="calculator-input w-full rounded-xl border border-slate-600 bg-slate-800/80 px-4 py-3 text-slate-100 focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/30"
                placeholder="e.g. 15"
              />
            </label>
            <label className="block">
              <span className="mb-2 block text-xs font-semibold uppercase tracking-wider text-slate-400">Floor level</span>
              <input
                type="number"
                name="floorLevel"
                value={form.floorLevel}
                onChange={handleChange}
                min="0"
                className="calculator-input w-full rounded-xl border border-slate-600 bg-slate-800/80 px-4 py-3 text-slate-100 focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/30"
              />
            </label>
            <div className="flex flex-col justify-end gap-4 sm:flex-row sm:items-end sm:gap-6">
              <label className="flex cursor-pointer items-center gap-3 text-sm text-slate-300">
                <input
                  type="checkbox"
                  name="hasLift"
                  checked={form.hasLift}
                  onChange={handleChange}
                  className="h-4 w-4 rounded border-slate-600 bg-slate-800 text-brand-500 focus:ring-brand-500"
                />
                Lift available
              </label>
              <label className="flex cursor-pointer items-center gap-3 text-sm text-slate-300">
                <input
                  type="checkbox"
                  name="packingRequired"
                  checked={form.packingRequired}
                  onChange={handleChange}
                  className="h-4 w-4 rounded border-slate-600 bg-slate-800 text-brand-500 focus:ring-brand-500"
                />
                Packing required
              </label>
            </div>
          </div>

          {estimate && (
            <div className="calculator-result border-t border-slate-700/60 bg-brand-500/5 px-6 py-6 text-center">
              <p className="text-xs font-semibold uppercase tracking-wider text-brand-400">
                Estimated price range
              </p>
              <p className="mt-2 text-3xl font-bold tracking-tight text-slate-100">
                ₹{estimate.min.toLocaleString("en-IN")} – ₹{estimate.max.toLocaleString("en-IN")}
              </p>
              <p className="mt-2 text-sm text-slate-400">
                Indicative only. Final quote depends on actual survey and items.
              </p>
              <a href="#booking" className="btn-primary-cta mt-5 inline-block no-underline">
                Get a confirmed quote
              </a>
            </div>
          )}
        </div>
      </div>
    </SectionWrapper>
  );
}
