"use client";

import React, { useState } from "react";
import { Clock, ExternalLink, Menu, X } from "lucide-react";
import { BrandLogo } from "@/components/BrandLogo";
import { SITE_CONFIG } from "@/data/site";

const NAV_LINKS = [
  { href: "#beranda", label: "Beranda" },
  { href: "#tentang", label: "Tentang" },
  { href: "#menu", label: "Menu" },
  { href: "#paket", label: "Paket" },
  { href: "#catering", label: "Katering" },
  { href: "#lokasi", label: "Lokasi" },
  { href: "#kontak", label: "Kontak" },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#111111]/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        <a
          href="#beranda"
          className="rounded-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-orange"
          aria-label="Beranda Sate Taichan Perintis"
        >
          <BrandLogo compact />
        </a>

        {/* Desktop Nav */}
        <nav aria-label="Navigasi utama" className="hidden items-center gap-6 lg:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-semibold text-white/80 transition-colors hover:text-brand-orange focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-orange"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Right Actions */}
        <div className="hidden items-center gap-3 md:flex">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-brand-surface px-3 py-1.5 text-xs font-medium text-brand-amber">
            <Clock className="h-3.5 w-3.5 text-brand-orange" aria-hidden="true" />
            {SITE_CONFIG.hours.shortDisplay}
          </span>
          <a
            href={SITE_CONFIG.links.grabFood}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg bg-brand-orange px-4 py-2 text-xs font-extrabold uppercase tracking-wider text-white transition-all hover:bg-[#ff7e36] hover:shadow-glow focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-amber"
          >
            PESAN DI GRABFOOD
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation"
          aria-label={mobileOpen ? "Tutup menu navigasi" : "Buka menu navigasi"}
          className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/15 bg-brand-surface text-white transition-colors hover:border-brand-orange lg:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div
          id="mobile-navigation"
          className="border-t border-white/10 bg-[#141414] px-4 pb-5 pt-3 lg:hidden"
        >
          <nav aria-label="Navigasi seluler" className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-2.5 text-sm font-semibold text-white/90 transition-colors hover:bg-brand-surface hover:text-brand-orange"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="mt-4 flex flex-col gap-2.5 border-t border-white/10 pt-4">
            <div className="flex items-center gap-2 text-xs font-medium text-brand-amber">
              <Clock className="h-4 w-4 text-brand-orange" aria-hidden="true" />
              <span>{SITE_CONFIG.hours.display}</span>
            </div>
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
              <a
                href={SITE_CONFIG.links.grabFood}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileOpen(false)}
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-brand-orange px-4 py-3 text-xs font-extrabold uppercase tracking-wider text-white"
              >
                PESAN DI GRABFOOD
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              <a
                href="#catering"
                onClick={() => setMobileOpen(false)}
                className="inline-flex items-center justify-center rounded-lg border border-brand-amber/40 bg-brand-surface px-4 py-3 text-xs font-extrabold uppercase tracking-wider text-brand-amber"
              >
                PESAN UNTUK ACARA
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
