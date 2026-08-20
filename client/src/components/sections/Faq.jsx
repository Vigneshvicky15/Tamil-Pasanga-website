import React from "react";
import { Accordion } from "react-bootstrap";
import { SectionWrapper } from "../layout/SectionWrapper";
import { SectionHeading } from "../ui/SectionHeading";

const faqs = [
  {
    q: "Which areas do you cover in Chennai?",
    a: "We cover all areas in Chennai including Tambaram, Chromepet, Velachery, Medavakkam, Guindy, T Nagar, Adyar, Anna Nagar, Porur, Sholinganallur, OMR, ECR, Perambur, Ambattur and more.",
  },
  {
    q: "Is packing included in the quote?",
    a: "Packing can be added as an optional service. Use our price calculator or mention it in the booking form to get a quote that includes professional packing and unpacking.",
  },
  {
    q: "How is payment handled?",
    a: "We accept cash and digital payment. A part advance may be required to confirm the move; the balance can be paid on delivery. Details will be shared when we confirm your booking.",
  },
  {
    q: "Do you provide materials for packing?",
    a: "Yes. We bring cartons, bubble wrap, and other materials. This can be included in your package or quoted separately based on the size of your move.",
  },
  {
    q: "How far in advance should I book?",
    a: "We recommend booking at least 3–5 days in advance for a smooth schedule. For last-minute moves, call us and we will try to accommodate.",
  },
  {
    q: "What if I need to reschedule?",
    a: "Contact us as soon as possible. We will reschedule your move to a suitable date at no extra charge, subject to availability.",
  },
];

export function Faq() {
  return (
    <SectionWrapper id="faq" className="bg-slate-900/30 overflow-visible">
      <SectionHeading
        eyebrow="FAQ"
        title="Frequently Asked Questions"
        subtitle="Quick answers about our moving and packing services."
        align="center"
      />
      <div className="mx-auto max-w-3xl w-full overflow-visible">
        <Accordion defaultActiveKey="0" className="accordion-dark overflow-visible">
          {faqs.map((item, i) => (
            <Accordion.Item
              key={i}
              eventKey={String(i)}
              className="border-slate-700 bg-slate-900/60 text-slate-100"
            >
              <Accordion.Header className="text-slate-100 focus:ring-2 focus:ring-brand-500">
                {item.q}
              </Accordion.Header>
              <Accordion.Body className="bg-slate-900/40 text-slate-300">
                {item.a}
              </Accordion.Body>
            </Accordion.Item>
          ))}
        </Accordion>
      </div>
    </SectionWrapper>
  );
}
