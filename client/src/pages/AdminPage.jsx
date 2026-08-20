import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../utils/api";
import AdminDashboard from "./AdminDashboard";

export default function AdminPage() {
  const [user, setUser] = useState(null);
  const [form, setForm] = useState({ username: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!localStorage.getItem("tpp_admin_token")) return;
    api.get("/auth/me").then((response) => setUser(response.data.data.user)).catch(() => localStorage.removeItem("tpp_admin_token"));
  }, []);

  const login = async (event) => {
    event.preventDefault(); setLoading(true); setError("");
    try { const response = await api.post("/auth/login", form); localStorage.setItem("tpp_admin_token", response.data.data.token); setUser(response.data.data.user); }
    catch (requestError) { setError(requestError.response?.data?.message || "Unable to sign in"); }
    finally { setLoading(false); }
  };
  const logout = () => { localStorage.removeItem("tpp_admin_token"); setUser(null); };
  if (user) return <AdminDashboard user={user} onLogout={logout} />;
  return <main className="flex min-h-screen items-center justify-center bg-slate-950 px-4 text-slate-50"><form onSubmit={login} className="glass-card w-full max-w-md space-y-5 p-8"><div><p className="text-xs uppercase tracking-[0.2em] text-brand-400">Tamil Pasanga</p><h1 className="mt-2 text-2xl font-semibold">Admin sign in</h1><p className="mt-2 text-sm text-slate-400">Access customer enquiries securely.</p></div><label className="block"><span className="mb-1 block text-sm text-slate-300">Username or email</span><input className="input-admin w-full" value={form.username} onChange={(event) => setForm((current) => ({ ...current, username: event.target.value }))} required autoComplete="username" /></label><label className="block"><span className="mb-1 block text-sm text-slate-300">Password</span><input className="input-admin w-full" type="password" value={form.password} onChange={(event) => setForm((current) => ({ ...current, password: event.target.value }))} required autoComplete="current-password" /></label>{error && <p className="text-sm text-red-300" role="alert">{error}</p>}<button className="btn-primary-cta w-full" disabled={loading}>{loading ? "Signing in..." : "Sign in"}</button><Link to="/" className="block text-center text-sm text-slate-400 hover:text-brand-400">Back to website</Link></form></main>;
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
