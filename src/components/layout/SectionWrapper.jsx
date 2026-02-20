import React from "react";

export function SectionWrapper({ id, className = "", children }) {
  return (
    <section
      id={id}
      className={`section-padding overflow-visible ${className} fade-in-up is-visible`}
    >
      <div className="container-default w-full">{children}</div>
    </section>
  );
}

