import React from "react";

export function SectionHeading({ eyebrow, title, subtitle, align = "left" }) {
  const alignment = align === "center" ? "items-center text-center" : "items-start text-left";

  return (
    <div className={`flex flex-col gap-2 mb-8 ${alignment}`}>
      {eyebrow && <div className="text-[11px] uppercase tracking-[0.2em] text-brand-400">{eyebrow}</div>}
      <h2 className="text-2xl md:text-3xl font-semibold text-slate-50 no-underline">{title}</h2>
      {subtitle && <p className="max-w-2xl text-xs md:text-sm text-slate-400">{subtitle}</p>}
    </div>
  );
}

