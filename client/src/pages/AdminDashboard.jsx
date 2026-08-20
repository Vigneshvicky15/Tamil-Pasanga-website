import React, { useEffect, useState } from "react";
import { Trash2, RefreshCw, LogOut } from "lucide-react";
import api from "../utils/api";

const statuses = ["Pending", "Contacted", "Quoted", "Confirmed", "Completed", "Cancelled"];

export default function AdminDashboard({ user, onLogout }) {
  const [data, setData] = useState({ enquiries: [], counts: [] });
  const [filters, setFilters] = useState({ search: "", status: "" });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const load = async () => {
    setLoading(true);
    try { const response = await api.get("/enquiries", { params: filters }); setData(response.data.data); setError(""); }
    catch (requestError) { setError(requestError.response?.data?.message || "Unable to load enquiries"); }
    finally { setLoading(false); }
  };
  useEffect(() => { load(); }, [filters.status]);
  const count = (status) => data.counts.find((item) => item._id === status)?.count || 0;
  const updateStatus = async (id, status) => { await api.put(`/enquiries/${id}`, { status }); await load(); };
  const remove = async (id) => { if (!window.confirm("Delete this enquiry?")) return; await api.delete(`/enquiries/${id}`); await load(); };

  return <div className="min-h-screen bg-slate-950 text-slate-50">
    <header className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 px-4 py-5 md:px-8">
      <div><p className="text-xs uppercase tracking-[0.2em] text-brand-400">Tamil Pasanga</p><h1 className="mt-1 text-xl font-semibold">Enquiry dashboard</h1><p className="text-sm text-slate-400">Signed in as {user.username}</p></div>
      <button type="button" onClick={onLogout} className="btn-ghost"><LogOut className="mr-2 h-4 w-4" />Sign out</button>
    </header>
    <main className="mx-auto max-w-7xl space-y-6 p-4 md:p-8">
      <div className="grid grid-cols-2 gap-3 md:grid-cols-5">{["Pending", "Contacted", "Quoted", "Confirmed", "Completed"].map((status) => <div key={status} className="glass-card p-4"><p className="text-xs text-slate-400">{status}</p><p className="mt-2 text-2xl font-semibold text-brand-400">{count(status)}</p></div>)}</div>
      <section className="glass-card overflow-hidden">
        <div className="flex flex-col gap-3 border-b border-slate-800 p-4 md:flex-row md:items-center md:justify-between"><div><h2 className="font-semibold">Booking requests</h2><p className="text-sm text-slate-400">Manage customer enquiries from one secure place.</p></div><button type="button" onClick={load} className="btn-ghost self-start"><RefreshCw className="mr-2 h-4 w-4" />Refresh</button></div>
        <div className="flex flex-col gap-3 border-b border-slate-800 p-4 sm:flex-row"><input value={filters.search} onChange={(event) => setFilters((current) => ({ ...current, search: event.target.value }))} onKeyDown={(event) => event.key === "Enter" && load()} className="input-admin" placeholder="Search name, phone or enquiry ID" /><select value={filters.status} onChange={(event) => setFilters((current) => ({ ...current, status: event.target.value }))} className="input-admin sm:max-w-52"><option value="">All statuses</option>{statuses.map((status) => <option key={status}>{status}</option>)}</select></div>
        {loading ? <p className="p-8 text-sm text-slate-400">Loading enquiries...</p> : error ? <p className="p-8 text-sm text-red-300">{error}</p> : data.enquiries.length === 0 ? <p className="p-8 text-sm text-slate-400">No enquiries match these filters.</p> : <div className="divide-y divide-slate-800">{data.enquiries.map((item) => <article key={item._id} className="grid gap-3 p-4 md:grid-cols-[1fr_1fr_1fr_auto] md:items-center"><div><p className="font-medium">{item.name}</p><p className="text-xs text-slate-500">{item.enquiryId} · {new Date(item.createdAt).toLocaleString()}</p></div><div className="text-sm text-slate-400"><p>{item.phone} · {item.email}</p><p>{item.fromLocation} → {item.toLocation}</p></div><div className="text-sm text-slate-400"><p>Move: {item.movingDate} · {item.serviceType}</p><select value={item.status} onChange={(event) => updateStatus(item._id, event.target.value)} className="mt-2 rounded border border-slate-700 bg-slate-900 px-2 py-1 text-xs text-slate-200">{statuses.map((status) => <option key={status}>{status}</option>)}</select></div><button type="button" onClick={() => remove(item._id)} className="justify-self-start rounded p-2 text-red-300 hover:bg-red-500/10" title="Delete enquiry"><Trash2 className="h-4 w-4" /></button></article>)}</div>}
      </section>
    </main>
  </div>;
}
