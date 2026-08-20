import React, { useState } from "react";
import { validateBooking } from "../../utils/validation";
import { CHENNAI_AREAS, HOUSE_SIZES } from "../../utils/constants";
import { getStoredBookings, saveBookings } from "../../admin/mockBookings";
import api from "../../utils/api";
import { SectionWrapper } from "../layout/SectionWrapper";
import { SectionHeading } from "../ui/SectionHeading";

const inputClass =
  "w-full rounded-xl border border-slate-600/80 bg-slate-900/60 px-4 py-3 text-slate-100 placeholder-slate-500 transition-all duration-200 focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/30 hover:border-slate-500";

const initialValues = {
  name: "",
  phone: "",
  email: "",
  fromArea: "",
  toArea: "",
  moveDate: "",
  houseSize: "",
  message: "",
};

export function BookingForm() {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [submittedContact, setSubmittedContact] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const nextErrors = validateBooking(values);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setSubmitting(true);
    setSubmitError("");
    try {
      await api.post("/enquiries", { ...values, fromLocation: values.fromArea, toLocation: values.toArea, movingDate: values.moveDate, serviceType: values.houseSize });
    } catch (error) {
      if (error.response) {
        setSubmitError(error.response.data?.message || "We could not submit your request. Please try again.");
        setSubmitting(false);
        return;
      }
      const fallback = { ...values, id: Date.now().toString(), createdAt: new Date().toISOString() };
      saveBookings([fallback, ...getStoredBookings()]);
    }
    setSubmittedContact(values.phone || values.email);
    setValues(initialValues);
    setSubmitted(true);
    setSubmitting(false);
  };

  return (
    <SectionWrapper id="booking" className="bg-slate-950/50 overflow-visible">
      <>
        <SectionHeading
          eyebrow="Book now"
          title="Online Booking"
          subtitle="Submit your move details and we’ll get back with a confirmed quote."
          align="center"
        />
        {submitted ? (
          <div className="glass-card mx-auto max-w-md p-10 text-center animate-fade-in-up">
            <p className="text-lg font-medium text-slate-100">Thank you for your inquiry.</p>
            <p className="mt-2 text-sm text-slate-400">
              We’ll contact you shortly at {submittedContact} to confirm your move and quote.
            </p>
            <button
              type="button"
              onClick={() => { setSubmitted(false); setSubmitError(""); }}
              className="btn-ghost mt-6"
            >
              Submit another request
            </button>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="glass-card mx-auto max-w-2xl w-full p-8 md:p-10 space-y-6 bg-gradient-to-b from-slate-900/80 to-slate-900/50 overflow-visible"
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block">
                <span className="mb-1.5 block text-sm font-medium text-slate-300">Name *</span>
                <input
                  type="text"
                  name="name"
                  value={values.name}
                  onChange={handleChange}
                  className={inputClass}
                  placeholder="Your name"
                />
                {errors.name && <p className="mt-1 text-xs text-red-400">{errors.name}</p>}
              </label>
              <label className="block">
                <span className="mb-1.5 block text-sm font-medium text-slate-300">Phone *</span>
                <input
                  type="tel"
                  name="phone"
                  value={values.phone}
                  onChange={handleChange}
                  className={inputClass}
                  placeholder="+91 98765 43210"
                />
                {errors.phone && <p className="mt-1 text-xs text-red-400">{errors.phone}</p>}
              </label>
            </div>
            <label className="block">
              <span className="mb-1.5 block text-sm font-medium text-slate-300">Email *</span>
              <input
                type="email"
                name="email"
                value={values.email}
                onChange={handleChange}
                className={inputClass}
                placeholder="you@example.com"
              />
              {errors.email && <p className="mt-1 text-xs text-red-400">{errors.email}</p>}
            </label>
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block">
                <span className="mb-1.5 block text-sm font-medium text-slate-300">From Area *</span>
                <select name="fromArea" value={values.fromArea} onChange={handleChange} className={inputClass}>
                  <option value="">Select area</option>
                  {CHENNAI_AREAS.map((a) => (
                    <option key={a} value={a}>{a}</option>
                  ))}
                </select>
                {errors.fromArea && <p className="mt-1 text-xs text-red-400">{errors.fromArea}</p>}
              </label>
              <label className="block">
                <span className="mb-1.5 block text-sm font-medium text-slate-300">To Area *</span>
                <select name="toArea" value={values.toArea} onChange={handleChange} className={inputClass}>
                  <option value="">Select area</option>
                  {CHENNAI_AREAS.map((a) => (
                    <option key={a} value={a}>{a}</option>
                  ))}
                </select>
                {errors.toArea && <p className="mt-1 text-xs text-red-400">{errors.toArea}</p>}
              </label>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block">
                <span className="mb-1.5 block text-sm font-medium text-slate-300">Preferred moving date *</span>
                <input type="date" name="moveDate" value={values.moveDate} onChange={handleChange} className={inputClass} />
                {errors.moveDate && <p className="mt-1 text-xs text-red-400">{errors.moveDate}</p>}
              </label>
              <label className="block">
                <span className="mb-1.5 block text-sm font-medium text-slate-300">House size *</span>
                <select name="houseSize" value={values.houseSize} onChange={handleChange} className={inputClass}>
                  <option value="">Select</option>
                  {HOUSE_SIZES.map((s) => (
                    <option key={s} value={s}>{s}</option>
                  ))}
                </select>
                {errors.houseSize && <p className="mt-1 text-xs text-red-400">{errors.houseSize}</p>}
              </label>
            </div>
            <label className="block">
              <span className="mb-1.5 block text-sm font-medium text-slate-300">Message (optional)</span>
              <textarea
                name="message"
                value={values.message}
                onChange={handleChange}
                rows={3}
                className={`${inputClass} resize-none`}
                placeholder="Special requirements, floor, lift, packing needed, etc."
              />
            </label>
            {submitError && <p className="rounded-lg border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-300" role="alert">{submitError}</p>}
            <div className="pt-2">
              <button type="submit" disabled={submitting} className="btn-primary-cta w-full sm:w-auto disabled:cursor-not-allowed disabled:opacity-60">
                {submitting ? "Submitting..." : "Submit booking request"}
              </button>
            </div>
          </form>
        )}
      </>
    </SectionWrapper>
  );
}
