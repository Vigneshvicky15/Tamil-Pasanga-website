import React from "react";
import { SectionWrapper } from "../layout/SectionWrapper";
import { SectionHeading } from "../ui/SectionHeading";
import { OFFICE_ADDRESS, GOOGLE_MAPS_EMBED_URL } from "../../utils/constants";

export function GoogleMapsSection() {
  return (
    <SectionWrapper id="map" className="bg-slate-900/30">
      <SectionHeading
        eyebrow="Visit us"
        title="Our Office"
        subtitle={OFFICE_ADDRESS}
        align="center"
      />
      <div className="aspect-video w-full overflow-hidden rounded-2xl border border-slate-700">
        <iframe
          title="Tamil Pasanga Packers & Movers office location"
          src={GOOGLE_MAPS_EMBED_URL}
          width="100%"
          height="100%"
          style={{ border: 0 }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="min-h-[280px] md:min-h-[320px]"
        />
      </div>
    </SectionWrapper>
  );
}
