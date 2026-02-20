import React from "react";
import { Link } from "react-router-dom";

export function AdminLayout({ currentTab, onTabChange, tabList, children }) {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-50 flex">
      <aside className="hidden w-60 shrink-0 border-r border-slate-800 bg-slate-950/80 p-5 md:block">
        <h1 className="mb-6 text-sm font-semibold text-slate-100">Admin – Tamil Pasanga</h1>
        <nav className="space-y-1 text-xs text-slate-300">
          <p className="text-[10px] uppercase tracking-[0.2em] text-slate-500 mb-2">Sections</p>
          {tabList.map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => onTabChange(t.id)}
              className={`block w-full rounded-md px-3 py-2 text-left transition ${
                currentTab === t.id ? "bg-brand-500/20 text-brand-400" : "hover:bg-slate-800/70"
              }`}
            >
              {t.label}
            </button>
          ))}
          <Link
            to="/"
            className="mt-4 block rounded-md px-3 py-2 hover:bg-slate-800/70"
          >
            Back to Website
          </Link>
        </nav>
      </aside>
      <main className="flex-1 min-w-0">
        <div className="border-b border-slate-800 bg-slate-950/90 px-4 py-3 text-xs text-slate-300 md:px-6">
          Frontend-only admin. Data is stored in this browser only (localStorage).
        </div>
        <div className="p-4 md:p-6">{children}</div>
      </main>
    </div>
  );
}

