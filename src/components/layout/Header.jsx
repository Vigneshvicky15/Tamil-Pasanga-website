import React from "react";
import { PhoneCall } from "lucide-react";
import { useNavbarShrink } from "../../hooks/useNavbarShrink";
import { PHONE_1 } from "../../utils/constants";

const navItems = [
  { href: "#services", label: "Services" },
  { href: "#why-us", label: "Why Us" },
  { href: "#process", label: "Process" },
  { href: "#pricing", label: "Pricing" },
  { href: "#testimonials", label: "Testimonials" },
  { href: "#faq", label: "FAQ" },
  { href: "#booking", label: "Book Online" },
  { href: "#calculator", label: "Price Estimate" },
  { href: "#contact", label: "Contact" },
];

export function Header() {
  const shrink = useNavbarShrink();

  return (
    <header className={`fixed inset-x-0 top-0 z-40 transition-all ${shrink ? "nav-blur py-2" : "nav-blur py-4"}`}>
      <nav className="container-default flex items-center justify-between gap-4">
        <a href="#top" className="flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-500 text-slate-950 shadow-soft">
            <span className="text-lg font-black">TP</span>
          </div>
          <div className="flex flex-col leading-tight">
            <span className="text-sm font-semibold tracking-wide text-slate-50">Tamil Pasanga</span>
            <span className="text-[11px] font-medium text-slate-400">Packers &amp; Movers</span>
          </div>
        </a>

        <div className="flex items-center gap-6">
          <ul className="hidden md:flex items-center gap-5 text-xs font-medium text-slate-300">
            {navItems.map(item => (
              <li key={item.href}>
                <a href={item.href} className="transition hover:text-brand-400 no-underline">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          <a href={`tel:${PHONE_1.replace(/\s/g, "")}`} className="btn-ghost text-xs px-3 py-2 inline-flex items-center gap-1.5">
            <PhoneCall className="h-4 w-4" />
            Call
          </a>
          <a href="#booking" className="btn-primary-cta text-xs px-4 py-2">
            Book Online
          </a>
        </div>
      </nav>
    </header>
  );
}

