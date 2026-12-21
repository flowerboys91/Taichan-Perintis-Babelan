"use client";

import React, { useState } from "react";
import Image from "next/image";
import {
  Check,
  ExternalLink,
  Flame,
  Info,
  Package,
  Store,
  Truck,
  Users,
} from "lucide-react";
import {
  BEVERAGES,
  BEVERAGE_CATEGORIES,
  SATE_MENU,
  SATE_MENU_NOTE,
  SPECIAL_PACKAGES,
  type BeverageCategory,
} from "@/data/menu";
import { SITE_CONFIG } from "@/data/site";
import { MenuCard } from "@/components/MenuCard";
import { BeverageCard } from "@/components/BeverageCard";
import { PackageCard } from "@/components/PackageCard";
import { Reveal } from "@/components/Reveal";

export function MenuSection() {
  const [selectedBevCategory, setSelectedBevCategory] =
    useState<BeverageCategory>("Semua");

  const filteredBeverages =
    selectedBevCategory === "Semua"
      ? BEVERAGES
      : BEVERAGES.filter((item) => item.category === selectedBevCategory);

  return (
    <section id="menu" className="border-b border-white/10 bg-brand-bg py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <Reveal>
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-extrabold uppercase tracking-[0.26em] text-brand-orange">
                Menu Kami
              </p>
              <h2 className="mt-2 font-display text-4xl tracking-wide text-white sm:text-5xl lg:text-6xl">
                PILIHAN SATE, MINUMAN &amp;{" "}
                <span className="text-brand-amber">PAKET SPESIAL</span>
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-brand-muted">
              Semua sate dibakar di atas bara arang asli setiap hari. Tersedia untuk
              makan di tempat, bawa pulang langsung, dan pesan antar via GrabFood.
            </p>
          </div>
        </Reveal>

        {/* SATE MENU */}
        <div className="mt-10">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h3 className="font-display text-3xl tracking-wide text-white">
              SATE TAICHAN &amp; LONTONG
            </h3>
            <span className="inline-flex items-center gap-2 rounded-full border border-brand-orange/35 bg-brand-surface px-4 py-1.5 text-xs font-semibold text-brand-amber">
              <Flame className="h-3.5 w-3.5 text-brand-orange" aria-hidden="true" />
              Gratis Tambah Sambal
            </span>
          </div>

          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {SATE_MENU.map((item, index) => (
              <Reveal key={item.id} delayMs={index * 60}>
                <MenuCard item={item} />
              </Reveal>
            ))}
          </div>

          {/* Regular Portion Note */}
          <Reveal delayMs={100}>
            <div className="mt-6 flex items-start gap-3 rounded-2xl border border-brand-amber/30 bg-brand-surface px-5 py-4">
              <Info
                className="mt-0.5 h-5 w-5 shrink-0 text-brand-amber"
                aria-hidden="true"
              />
              <p className="text-sm font-medium leading-relaxed text-white/90">
                {SATE_MENU_NOTE}
              </p>
            </div>
          </Reveal>
        </div>

        {/* BEVERAGES */}
        <div id="minuman" className="mt-16 border-t border-white/10 pt-14">
          <Reveal>
            <div className="grid items-center gap-8 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-brand-surface">
                  <div className="relative aspect-[4/3] w-full">
                    <Image
                      src={SITE_CONFIG.images.beverages}
                      alt="Pilihan minuman dingin Sate Taichan Perintis seperti Coffee Bear, Es Teh Manis, dan Matcha Latte"
                      fill
                      className="object-cover"
                      sizes="(max-width: 1024px) 100vw, 42vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#111111]/90 via-transparent to-transparent" />
                  </div>
                  <div className="p-5">
                    <span className="text-xs font-extrabold uppercase tracking-[0.2em] text-brand-orange">
                      Minuman Dingin &amp; Hangat
                    </span>
                    <h3 className="mt-1 font-display text-3xl tracking-wide text-white">
                      PENYEJUK SETELAH PEDASNYA SAMBAL
                    </h3>
                    <p className="mt-2 text-sm text-brand-muted">
                      Dari Coffee Bear andalan, Matcha Latte, hingga Es Teh Manis dan
                      Nutrisari—lengkap mulai Rp1.000 sampai Rp15.000.
                    </p>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-7">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <h3 className="font-display text-3xl tracking-wide text-white">
                    DAFTAR MINUMAN ({BEVERAGES.length} PILIHAN)
                  </h3>
                  <div
                    role="tablist"
                    aria-label="Filter kategori minuman"
                    className="flex flex-wrap gap-2"
                  >
                    {BEVERAGE_CATEGORIES.map((category) => {
                      const active = selectedBevCategory === category;
                      return (
                        <button
                          key={category}
                          type="button"
                          role="tab"
                          aria-selected={active}
                          onClick={() => setSelectedBevCategory(category)}
                          className={`rounded-lg px-3 py-1.5 text-xs font-bold transition-all ${
                            active
                              ? "bg-brand-orange text-white shadow"
                              : "border border-white/10 bg-brand-surface text-white/75 hover:border-brand-orange/50 hover:text-white"
                          }`}
                        >
                          {category}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="mt-5 grid gap-3 sm:grid-cols-2">
                  {filteredBeverages.map((bev) => (
                    <BeverageCard key={bev.id} item={bev} />
                  ))}
                </div>
              </div>
            </div>
          </Reveal>
        </div>

        {/* SPECIAL PACKAGES */}
        <div id="paket" className="mt-16 border-t border-white/10 pt-14">
          <Reveal>
            <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <div>
                <span className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.26em] text-brand-amber">
                  <Package className="h-4 w-4 text-brand-orange" aria-hidden="true" />
                  Paket Spesial Hemat
                </span>
                <h3 className="mt-2 font-display text-4xl tracking-wide text-white sm:text-5xl">
                  KOMBINASI PAS UNTUK SENDIRI HINGGA{" "}
                  <span className="text-brand-orange">NONGKRONG BARENG</span>
                </h3>
              </div>
              <p className="max-w-md text-sm text-brand-muted">
                Lebih praktis dan hemat dengan paket kombinasi sate, lontong, hingga
                Coffee Bear atau Es Teh Manis.
              </p>
            </div>
          </Reveal>

          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {SPECIAL_PACKAGES.map((pkg, index) => (
              <Reveal key={pkg.id} delayMs={index * 60}>
                <PackageCard pkg={pkg} />
              </Reveal>
            ))}
          </div>
        </div>

        {/* ORDERING SYSTEM CALLOUT (NO CART / NO CHECKOUT) */}
        <Reveal delayMs={80}>
          <div className="mt-16 rounded-3xl border border-brand-orange/35 bg-gradient-to-br from-[#1B1B1B] via-[#171412] to-[#111111] p-6 sm:p-8 lg:p-10">
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
              <div className="max-w-2xl">
                <span className="inline-block rounded-full bg-brand-orange/15 px-3 py-1 text-xs font-extrabold uppercase tracking-[0.2em] text-brand-orange">
                  Cara Pemesanan Resmi
                </span>
                <h3 className="mt-3 font-display text-3xl tracking-wide text-white sm:text-4xl">
                  PESAN LANGSUNG DI KEDAI, GRABFOOD, ATAU PESAN ACARA
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-brand-muted">
                  Untuk menjaga kualitas sate selalu hangat dari panggangan, kami tidak
                  menggunakan keranjang belanja otomatis di website. Pilih jalur
                  pemesanan sesuai kebutuhanmu:
                </p>

                <div className="mt-5 grid gap-3 sm:grid-cols-3">
                  <div className="rounded-xl border border-white/10 bg-[#111111]/80 p-3.5">
                    <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-brand-amber">
                      <Store className="h-4 w-4 text-brand-orange" aria-hidden="true" />
                      Makan di Tempat &amp; Bawa Pulang
                    </div>
                    <p className="mt-1.5 text-xs text-white/80">
                      Kunjungi langsung lapak di Danau Marakash (17:00–23:00 WIB).
                    </p>
                  </div>
                  <div className="rounded-xl border border-white/10 bg-[#111111]/80 p-3.5">
                    <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-brand-amber">
                      <Truck className="h-4 w-4 text-brand-orange" aria-hidden="true" />
                      Pesan Antar Harian
                    </div>
                    <p className="mt-1.5 text-xs text-white/80">
                      Pesan antar harian khusus melalui aplikasi GrabFood.
                    </p>
                  </div>
                  <div className="rounded-xl border border-white/10 bg-[#111111]/80 p-3.5">
                    <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-brand-amber">
                      <Users className="h-4 w-4 text-brand-orange" aria-hidden="true" />
                      Pesanan Besar &amp; Acara
                    </div>
                    <p className="mt-1.5 text-xs text-white/80">
                      Isi formulir pemesanan katering untuk dikirim via WhatsApp.
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex shrink-0 flex-col gap-3 sm:flex-row lg:flex-col">
                <a
                  href={SITE_CONFIG.links.grabFood}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2.5 rounded-xl bg-brand-orange px-6 py-4 text-xs font-extrabold uppercase tracking-wider text-white transition-all hover:bg-[#ff7d34] hover:shadow-glow"
                >
                  PESAN DI GRABFOOD
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </a>
                <a
                  href="#catering"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-brand-amber/40 bg-[#111111] px-6 py-4 text-xs font-extrabold uppercase tracking-wider text-brand-amber transition-all hover:border-brand-amber hover:bg-brand-surface"
                >
                  <Check className="h-4 w-4 text-brand-orange" aria-hidden="true" />
                  PESAN UNTUK ACARA
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
