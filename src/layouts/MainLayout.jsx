import React from "react";
import { Header } from "../components/layout/Header";
import { Footer } from "../components/layout/Footer";

export function MainLayout({ children }) {
  return (
    <div id="top" className="min-h-screen bg-slate-950 text-slate-50 overflow-x-hidden">
      <Header />
      <main className="pt-20 md:pt-24 overflow-visible">{children}</main>
      <Footer />
    </div>
  );
}

