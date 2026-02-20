import React, { useState, useEffect } from "react";
import { AdminLayout } from "../layouts/AdminLayout";
import { getStoredBookings, saveBookings } from "../admin/mockBookings";
import {
  INITIAL_TESTIMONIALS,
  TESTIMONIALS_STORAGE_KEY,
} from "../admin/mockTestimonials";

const TAB_LIST = [
  { id: "bookings", label: "Bookings" },
  { id: "testimonials", label: "Testimonials" },
  { id: "pricing", label: "Pricing" },
];

const PRICING_STORAGE_KEY = "tpp_pricing_packages";

const defaultPackages = [
  { id: "basic", name: "Basic", price: "From ₹8,000", points: ["Local move (within 15 km)", "1BHK / 2BHK", "Basic loading/unloading", "No packing"] },
  { id: "standard", name: "Standard", price: "From ₹15,000", points: ["Up to 30 km", "2BHK / 3BHK", "Loading/unloading", "Optional packing add-on"], featured: true },
  { id: "premium", name: "Premium", price: "From ₹25,000", points: ["Any distance in Chennai", "3BHK / Office", "Full packing & unpacking", "Dedicated team"] },
];

function getStoredTestimonials() {
  try {
    const raw = localStorage.getItem(TESTIMONIALS_STORAGE_KEY);
    return raw ? JSON.parse(raw) : INITIAL_TESTIMONIALS;
  } catch {
    return INITIAL_TESTIMONIALS;
  }
}

function getStoredPricing() {
  try {
    const raw = localStorage.getItem(PRICING_STORAGE_KEY);
    return raw ? JSON.parse(raw) : defaultPackages;
  } catch {
    return defaultPackages;
  }
}

function saveTestimonials(list) {
  localStorage.setItem(TESTIMONIALS_STORAGE_KEY, JSON.stringify(list));
}

function savePricing(list) {
  localStorage.setItem(PRICING_STORAGE_KEY, JSON.stringify(list));
}

export default function AdminPage() {
  const [tab, setTab] = useState("bookings");
  const [bookings, setBookings] = useState([]);
  const [testimonials, setTestimonials] = useState(INITIAL_TESTIMONIALS);
  const [packages, setPackages] = useState(defaultPackages);

  useEffect(() => {
    setBookings(getStoredBookings());
    setTestimonials(getStoredTestimonials());
    setPackages(getStoredPricing());
  }, []);

  const removeBooking = (id) => {
    const next = bookings.filter((b) => b.id !== id);
    setBookings(next);
    saveBookings(next);
  };

  const addTestimonial = (item) => {
    const next = [...testimonials, { ...item, id: Date.now().toString() }];
    setTestimonials(next);
    saveTestimonials(next);
  };

  const removeTestimonial = (id) => {
    const next = testimonials.filter((t) => t.id !== id);
    setTestimonials(next);
    saveTestimonials(next);
  };

  const updatePricing = (updated) => {
    setPackages(updated);
    savePricing(updated);
  };

  const content =
    tab === "bookings" ? (
      <BookingsPanel bookings={bookings} onRemove={removeBooking} />
    ) : tab === "testimonials" ? (
      <TestimonialsPanel
        testimonials={testimonials}
        onAdd={addTestimonial}
        onRemove={removeTestimonial}
      />
    ) : (
      <PricingPanel packages={packages} onUpdate={updatePricing} />
    );

  return (
    <AdminLayout
      currentTab={tab}
      onTabChange={setTab}
      tabList={TAB_LIST}
    >
      {content}
    </AdminLayout>
  );
}

function BookingsPanel({ bookings, onRemove }) {
  return (
    <div>
      <h2 className="text-lg font-semibold text-slate-100 mb-4">Booking requests</h2>
      {bookings.length === 0 ? (
        <p className="text-sm text-slate-400">No booking requests yet. They appear when someone submits the form on the website.</p>
      ) : (
        <div className="space-y-4">
          {bookings.map((b) => (
            <div
              key={b.id}
              className="rounded-lg border border-slate-700 bg-slate-900/60 p-4 text-sm"
            >
              <div className="flex flex-wrap justify-between gap-2">
                <span className="font-medium text-slate-200">{b.name}</span>
                <span className="text-slate-500 text-xs">{new Date(b.createdAt).toLocaleString()}</span>
              </div>
              <p className="mt-1 text-slate-400">Phone: {b.phone} · Email: {b.email}</p>
              <p className="text-slate-400">From: {b.fromArea} → To: {b.toArea} · {b.houseSize}</p>
              <p className="text-slate-400">Move date: {b.moveDate}</p>
              {b.message && <p className="text-slate-500 mt-1">Message: {b.message}</p>}
              <button
                type="button"
                onClick={() => onRemove(b.id)}
                className="mt-3 rounded bg-red-900/40 px-2 py-1 text-xs text-red-300 hover:bg-red-900/60"
              >
                Delete
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function TestimonialsPanel({ testimonials, onAdd, onRemove }) {
  const [quote, setQuote] = useState("");
  const [author, setAuthor] = useState("");
  const [location, setLocation] = useState("");

  const handleAdd = (e) => {
    e.preventDefault();
    if (!quote.trim() || !author.trim()) return;
    onAdd({ quote: quote.trim(), author: author.trim(), location: location.trim() });
    setQuote("");
    setAuthor("");
    setLocation("");
  };

  return (
    <div>
      <h2 className="text-lg font-semibold text-slate-100 mb-4">Testimonials</h2>
      <form onSubmit={handleAdd} className="mb-8 rounded-lg border border-slate-700 bg-slate-900/60 p-4 space-y-3 max-w-md">
        <label className="block">
          <span className="text-xs text-slate-400">Quote</span>
          <textarea
            value={quote}
            onChange={(e) => setQuote(e.target.value)}
            rows={2}
            className="mt-1 w-full rounded border border-slate-600 bg-slate-800 px-2 py-1 text-slate-100 text-sm"
            required
          />
        </label>
        <label className="block">
          <span className="text-xs text-slate-400">Author</span>
          <input
            type="text"
            value={author}
            onChange={(e) => setAuthor(e.target.value)}
            className="mt-1 w-full rounded border border-slate-600 bg-slate-800 px-2 py-1 text-slate-100 text-sm"
            required
          />
        </label>
        <label className="block">
          <span className="text-xs text-slate-400">Location (optional)</span>
          <input
            type="text"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            className="mt-1 w-full rounded border border-slate-600 bg-slate-800 px-2 py-1 text-slate-100 text-sm"
          />
        </label>
        <button type="submit" className="rounded bg-brand-500 px-3 py-1.5 text-sm font-medium text-slate-950">
          Add testimonial
        </button>
      </form>
      <div className="space-y-3">
        {testimonials.map((t) => (
          <div key={t.id} className="rounded-lg border border-slate-700 bg-slate-900/60 p-3 text-sm">
            <p className="text-slate-200">"{t.quote}"</p>
            <p className="mt-1 text-slate-400">— {t.author}{t.location ? `, ${t.location}` : ""}</p>
            <button
              type="button"
              onClick={() => onRemove(t.id)}
              className="mt-2 rounded bg-red-900/40 px-2 py-1 text-xs text-red-300 hover:bg-red-900/60"
            >
              Delete
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

function PricingPanel({ packages, onUpdate }) {
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState({ name: "", price: "", points: "" });

  const startEdit = (pkg) => {
    setEditing(pkg.id);
    setForm({
      name: pkg.name,
      price: pkg.price,
      points: pkg.points.join("\n"),
    });
  };

  const saveEdit = () => {
    if (!editing) return;
    const points = form.points.split("\n").map((s) => s.trim()).filter(Boolean);
    const next = packages.map((p) =>
      p.id === editing
        ? { ...p, name: form.name, price: form.price, points }
        : p
    );
    onUpdate(next);
    setEditing(null);
  };

  return (
    <div>
      <h2 className="text-lg font-semibold text-slate-100 mb-4">Pricing packages</h2>
      <p className="text-sm text-slate-400 mb-4">These appear on the main site. Edit below (stored in this browser only).</p>
      <div className="space-y-4">
        {packages.map((pkg) => (
          <div key={pkg.id} className="rounded-lg border border-slate-700 bg-slate-900/60 p-4">
            {editing === pkg.id ? (
              <>
                <input
                  value={form.name}
                  onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                  className="mb-2 w-full rounded border border-slate-600 bg-slate-800 px-2 py-1 text-slate-100"
                  placeholder="Package name"
                />
                <input
                  value={form.price}
                  onChange={(e) => setForm((f) => ({ ...f, price: e.target.value }))}
                  className="mb-2 w-full rounded border border-slate-600 bg-slate-800 px-2 py-1 text-slate-100"
                  placeholder="e.g. From ₹15,000"
                />
                <textarea
                  value={form.points}
                  onChange={(e) => setForm((f) => ({ ...f, points: e.target.value }))}
                  rows={4}
                  className="mb-2 w-full rounded border border-slate-600 bg-slate-800 px-2 py-1 text-slate-100 text-sm"
                  placeholder="One feature per line"
                />
                <div className="flex gap-2">
                  <button type="button" onClick={saveEdit} className="rounded bg-brand-500 px-3 py-1 text-sm text-slate-950">Save</button>
                  <button type="button" onClick={() => setEditing(null)} className="rounded bg-slate-700 px-3 py-1 text-sm text-slate-200">Cancel</button>
                </div>
              </>
            ) : (
              <>
                <h3 className="font-medium text-slate-100">{pkg.name}</h3>
                <p className="text-brand-400">{pkg.price}</p>
                <ul className="mt-2 text-sm text-slate-400 list-disc list-inside">
                  {pkg.points.map((pt, i) => (
                    <li key={i}>{pt}</li>
                  ))}
                </ul>
                <button type="button" onClick={() => startEdit(pkg)} className="mt-2 rounded bg-slate-700 px-2 py-1 text-xs text-slate-200">Edit</button>
              </>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
