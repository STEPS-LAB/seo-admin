"use client";

import { Sparkles } from "lucide-react";
import Link from "next/link";

const navLinks = [
  { href: "#hero", label: "Home" },
  { href: "#catalog", label: "Catalog" },
  { href: "#about", label: "About" },
];

export function Header() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-slate-100/80 bg-white/70 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6">
        <Link href="#hero" className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-600 text-white">
            <Sparkles className="h-4 w-4" />
          </div>
          <span className="font-semibold text-slate-900">Store</span>
        </Link>
        <nav className="hidden items-center gap-6 sm:flex" aria-label="Main">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm text-slate-600 transition-colors hover:text-slate-900"
            >
              {link.label}
            </a>
          ))}
        </nav>
        <Link
          href="/admin"
          className="rounded-lg border border-slate-100 bg-white px-3 py-1.5 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50"
        >
          Admin
        </Link>
      </div>
    </header>
  );
}
