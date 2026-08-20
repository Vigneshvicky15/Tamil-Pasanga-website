import React, { useState, useEffect } from "react";
import { SectionWrapper } from "../layout/SectionWrapper";
import { SectionHeading } from "../ui/SectionHeading";
import { INITIAL_TESTIMONIALS, TESTIMONIALS_STORAGE_KEY } from "../../admin/mockTestimonials";
import { Quote } from "lucide-react";

function getTestimonials() {
  if (typeof window === "undefined") return INITIAL_TESTIMONIALS;
  try {
    const stored = localStorage.getItem(TESTIMONIALS_STORAGE_KEY);
    return stored ? JSON.parse(stored) : INITIAL_TESTIMONIALS;
  } catch {
    return INITIAL_TESTIMONIALS;
  }
}

export function Testimonials() {
  const [list, setList] = useState(INITIAL_TESTIMONIALS);
  const [index, setIndex] = useState(0);

  useEffect(() => {
    setList(getTestimonials());
  }, []);

  if (list.length === 0) return null;

  const current = list[index % list.length];

  return (
    <SectionWrapper id="testimonials" className="bg-slate-950/50">
      <SectionHeading
        eyebrow="Reviews"
        title="What Our Customers Say"
        subtitle="Trusted by families and businesses across Chennai."
        align="center"
      />
      <div className="mx-auto max-w-2xl">
        <div className="glass-card p-8 md:p-10">
          <Quote className="h-10 w-10 text-brand-500/60" aria-hidden />
          <blockquote className="mt-4 text-lg text-slate-200">"{current.quote}"</blockquote>
          <footer className="mt-4 flex flex-wrap items-center gap-2 text-sm text-slate-400">
            <strong className="text-slate-100">{current.author}</strong>
            {current.location && <span>– {current.location}</span>}
          </footer>
        </div>
        {list.length > 1 && (
          <div className="mt-6 flex justify-center gap-2">
            {list.map((_, i) => (
              <button
                key={i}
                type="button"
                onClick={() => setIndex(i)}
                className={`h-2 rounded-full transition ${
                  i === index % list.length ? "w-6 bg-brand-500" : "w-2 bg-slate-600 hover:bg-slate-500"
                }`}
                aria-label={`Go to testimonial ${i + 1}`}
              />
            ))}
          </div>
        )}
      </div>
    </SectionWrapper>
  );
}
