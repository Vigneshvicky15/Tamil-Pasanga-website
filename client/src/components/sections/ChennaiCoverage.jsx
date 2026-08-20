import React from "react";
import { MapPin } from "lucide-react";
import { SectionWrapper } from "../layout/SectionWrapper";
import { SectionHeading } from "../ui/SectionHeading";
import { CHENNAI_AREAS } from "../../utils/constants";

export function ChennaiCoverage() {
  return (
    <SectionWrapper id="coverage" className="bg-slate-950/50">
      <SectionHeading
        eyebrow="Service area"
        title="Chennai Coverage"
        subtitle="We serve all localities in Chennai. Below are some of the areas we frequently operate in."
        align="center"
      />
      <div className="flex flex-wrap items-center justify-center gap-2 text-sm text-slate-400">
        {CHENNAI_AREAS.map((area) => (
          <span
            key={area}
            className="inline-flex items-center gap-1 rounded-full border border-slate-700 bg-slate-900/60 px-3 py-1.5"
          >
            <MapPin className="h-3.5 w-3.5 text-brand-500/80" aria-hidden />
            {area}
          </span>
        ))}
      </div>
      <p className="mt-6 text-center text-xs text-slate-500">
        Not listed? We still cover you — mention your locality in the booking form or call us.
      </p>
    </SectionWrapper>
  );
}
