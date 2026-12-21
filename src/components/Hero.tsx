"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import {
  ArrowDownRight,
  Clock,
  ExternalLink,
  Flame,
  MapPin,
  Sparkles,
  Utensils,
} from "lucide-react";
import { SITE_CONFIG } from "@/data/site";
import { Reveal } from "@/components/Reveal";

function getWibOpenStatus(): { isOpen: boolean; label: string } {
  const now = new Date();
  const wibHour = Number(
    new Intl.DateTimeFormat("en-US", {
      timeZone: "Asia/Jakarta",
      hour: "numeric",
      hour12: false,
    }).format(now)
  );

  const isOpen =
    wibHour >= SITE_CONFIG.hours.openHourWib &&
    wibHour < SITE_CONFIG.hours.closeHourWib;

  return isOpen
    ? { isOpen: true, label: "Sedang Buka Sekarang • 17:00–23:00 WIB" }
    : { isOpen: false, label: "Buka Setiap Hari • 17:00–23:00 WIB" };
}

export function Hero() {
  const [status, setStatus] = useState<{ isOpen: boolean; label: string }>({
    isOpen: false,
    label: "Buka Setiap Hari • 17:00–23:00 WIB",
  });

  useEffect(() => {
    setStatus(getWibOpenStatus());
  }, []);

  return (
    <>
      <section
        id="beranda"
        className="relative overflow-hidden border-b border-white/10 bg-brand-bg"
      >
        {/* Subtle night market charcoal ambiance behind hero */}
        <div className="pointer-events-none absolute inset-0">
          <Image
            src={SITE_CONFIG.images.atmosphere}
            alt=""
            fill
            priority
            className="object-cover opacity-20"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#111111]/90 via-[#111111]/85 to-[#111111]" />
          <div className="absolute -left-24 top-16 h-72 w-72 rounded-full bg-brand-orange/20 blur-[110px]" />
          <div className="absolute right-0 top-1/3 h-80 w-80 rounded-full bg-brand-amber/10 blur-[120px]" />
        </div>

        <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-4 py-12 sm:px-6 md:py-16 lg:grid-cols-12 lg:gap-12 lg:px-8 lg:py-20">
          {/* Left Copy Column */}
          <div className="lg:col-span-6">
            <div className="inline-flex flex-wrap items-center gap-2 rounded-full border border-brand-orange/35 bg-brand-surface/90 px-3.5 py-1.5 text-xs font-semibold text-brand-amber">
              <span
                className={`h-2 w-2 rounded-full ${
                  status.isOpen ? "bg-emerald-400 animate-pulse" : "bg-brand-orange"
                }`}
                aria-hidden="true"
              />
              <Clock className="h-3.5 w-3.5 text-brand-orange" aria-hidden="true" />
              <span>{status.label}</span>
            </div>

            <p className="mt-6 text-xs font-extrabold uppercase tracking-[0.26em] text-brand-orange sm:text-sm">
              {SITE_CONFIG.brandName} • {SITE_CONFIG.location.area.toUpperCase()}
            </p>

            <h1 className="mt-3 font-display text-5xl leading-[0.95] tracking-[0.03em] text-white sm:text-6xl lg:text-7xl xl:text-[5.25rem]">
              RASA BERANI.
              <span className="block text-brand-orange">GIGITAN TAK TERLUPAKAN.</span>
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-white/85 sm:text-lg">
              Nikmati sensasi sate taichan bakar arang khas kaki lima malam di Danau
              Marakash, Babelan. Daging paha empuk dan gurih, kulit renyah garing, saus
              mentai lembut, perasan jeruk limau segar, dan sambal pedas nendang dengan{" "}
              <span className="font-bold text-brand-amber">tambah sambal gratis</span>.
            </p>

            {/* Primary CTAs */}
            <div className="mt-8 flex flex-col gap-3.5 sm:flex-row sm:flex-wrap sm:items-center">
              <a
                href="#menu"
                className="inline-flex items-center justify-center gap-2.5 rounded-xl bg-brand-orange px-7 py-4 text-sm font-extrabold uppercase tracking-wider text-white transition-all hover:-translate-y-0.5 hover:bg-[#ff7d34] hover:shadow-glow focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-amber"
              >
                JELAJAHI MENU
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={SITE_CONFIG.links.grabFood}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 rounded-xl border border-brand-amber/40 bg-brand-surface px-7 py-4 text-sm font-extrabold uppercase tracking-wider text-brand-amber transition-all hover:-translate-y-0.5 hover:border-brand-amber hover:bg-[#242424] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-orange"
              >
                PESAN VIA GRABFOOD
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>

            {/* Trust / Street Credibility Strip */}
            <div className="mt-8 grid grid-cols-3 gap-3 border-t border-white/10 pt-6 sm:gap-5">
              <div>
                <p className="font-display text-xl tracking-wide text-brand-amber sm:text-3xl">
                  100% ARANG
                </p>
                <p className="mt-0.5 text-xs text-brand-muted">
                  Bakar langsung tiap pesanan
                </p>
              </div>
              <div>
                <p className="font-display text-xl tracking-wide text-white sm:text-3xl">
                  SAMBAL GRATIS
                </p>
                <p className="mt-0.5 text-xs text-brand-muted">
                  Tambah sambal sepuasnya
                </p>
              </div>
              <div>
                <p className="font-display text-xl tracking-wide text-brand-orange sm:text-3xl">
                  RP25.000
                </p>
                <p className="mt-0.5 text-xs text-brand-muted">
                  10 tusuk porsi reguler
                </p>
              </div>
            </div>
          </div>

          {/* Right Hero Photography Showcase */}
          <div className="lg:col-span-6">
            <div className="relative overflow-hidden rounded-2xl border border-white/15 bg-brand-surface shadow-2xl">
              <div className="relative aspect-[16/10] w-full sm:aspect-[16/11]">
                <Image
                  src={SITE_CONFIG.images.hero}
                  alt="Sate Taichan Perintis bakar arang disajikan dengan sambal taichan merah menyala dan jeruk limau"
                  fill
                  priority
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#111111]/90 via-transparent to-transparent" />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 bg-[#151515] px-5 py-4">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-brand-orange/15 text-brand-orange">
                    <Flame className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-xs font-extrabold uppercase tracking-wider text-white">
                      Langsung Dari Bara Arang
                    </p>
                    <p className="text-xs text-brand-muted">
                      Daging paha, kulit renyah &amp; sambal racikan harian
                    </p>
                  </div>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-brand-surface px-3 py-1.5 text-xs font-semibold text-brand-amber">
                  <MapPin className="h-3.5 w-3.5 text-brand-orange" aria-hidden="true" />
                  Danau Marakash, Babelan
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* BELOW HERO: Brand Intro + Signature, Packages, Catering & Location Previews (#FFF3E5 Light Contrast Band) */}
      <section
        id="tentang"
        className="border-b border-black/10 bg-brand-cream py-14 text-[#111111] sm:py-16 lg:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
              <div className="lg:col-span-6">
                <span className="inline-flex items-center gap-2 rounded-full bg-[#111111] px-3.5 py-1 text-xs font-bold uppercase tracking-[0.2em] text-brand-amber">
                  <Flame className="h-3.5 w-3.5 text-brand-orange" aria-hidden="true" />
                  Cerita Rasa Jalanan
                </span>
                <h2 className="mt-4 font-display text-4xl leading-none tracking-wide text-[#111111] sm:text-5xl">
                  AROMA BARA ARANG, SAMBAL PEDAS NENDANG SETIAP MALAM.
                </h2>
                <p className="mt-4 text-base leading-relaxed text-[#2b2b2b]">
                  Berawal dari semangat jajanan malam di kawasan{" "}
                  <strong>Danau Marakash, Babelan</strong>, Sate Taichan Perintis hadir
                  membawa sate taichan otentik tanpa bumbu kacang atau kecap—hanya daging
                  ayam segar yang dimarinasi sempurna, dibakar di atas bara arang, lalu
                  disajikan bersama sambal cabai rawit segar, bawang goreng renyah, dan
                  kucuran jeruk limau.
                </p>
                <p className="mt-3 text-base leading-relaxed text-[#2b2b2b]">
                  Mau makan langsung di tempat, bungkus bawa pulang, pesan lewat{" "}
                  <strong>GrabFood</strong>, atau bikin acara makin meriah dengan{" "}
                  <strong>pesanan catering</strong>—semuanya kami siapkan hangat dari
                  panggangan.
                </p>
              </div>

              <div className="lg:col-span-6">
                <div className="relative overflow-hidden rounded-2xl border-2 border-[#111111]/15 bg-[#111111] shadow-xl">
                  <div className="relative aspect-[4/3] w-full sm:aspect-[16/10]">
                    <Image
                      src={SITE_CONFIG.images.atmosphere}
                      alt="Suasana area duduk malam hari kedai Sate Taichan Perintis dengan lampu gantung hangat dan meja kayu"
                      fill
                      className="object-cover object-[50%_62%]"
                      sizes="(max-width: 1024px) 100vw, 50vw"
                    />
                  </div>
                  <div className="flex flex-wrap items-center justify-between gap-2 bg-[#111111] px-5 py-3.5 text-white">
                    <span className="text-xs font-bold uppercase tracking-wider text-brand-amber">
                      Suasana Kuliner Malam • Bekasi
                    </span>
                    <span className="text-xs text-brand-muted">
                      Makan di Tempat • Bawa Pulang • GrabFood • Katering
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>

          {/* 4 Quick Previews: Signature Menu, Special Packages, Catering Promo, Location */}
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <Reveal delayMs={0}>
              <a
                href="#menu"
                className="group flex h-full flex-col justify-between rounded-2xl border border-[#111111]/10 bg-white p-5 shadow-sm transition-all hover:-translate-y-1 hover:border-brand-orange hover:shadow-md"
              >
                <div>
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-orange/15 text-brand-orange">
                    <Utensils className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="mt-4 font-display text-2xl tracking-wide text-[#111111]">
                    MENU ANDALAN
                  </h3>
                  <p className="mt-1.5 text-sm text-[#444444]">
                    Daging Paha, Kulit Renyah, Campur, hingga Sate Taichan Mentai mulai
                    Rp25.000.
                  </p>
                </div>
                <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-brand-orange group-hover:gap-2.5 transition-all">
                  Lihat Daftar Menu
                  <ArrowDownRight className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </a>
            </Reveal>

            <Reveal delayMs={75}>
              <a
                href="#paket"
                className="group flex h-full flex-col justify-between rounded-2xl border border-[#111111]/10 bg-white p-5 shadow-sm transition-all hover:-translate-y-1 hover:border-brand-orange hover:shadow-md"
              >
                <div>
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-amber/25 text-[#b56300]">
                    <Sparkles className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="mt-4 font-display text-2xl tracking-wide text-[#111111]">
                    PAKET SPESIAL
                  </h3>
                  <p className="mt-1.5 text-sm text-[#444444]">
                    Oishii Kuma Set dengan Coffee Bear hingga Paket Nongkrong untuk
                    berempat.
                  </p>
                </div>
                <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-brand-orange group-hover:gap-2.5 transition-all">
                  Pilih Paket Hemat
                  <ArrowDownRight className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </a>
            </Reveal>

            <Reveal delayMs={150}>
              <a
                href="#catering"
                className="group flex h-full flex-col justify-between rounded-2xl border border-[#111111]/10 bg-[#111111] p-5 text-white shadow-sm transition-all hover:-translate-y-1 hover:border-brand-orange hover:shadow-md"
              >
                <div>
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-orange text-white">
                    <Flame className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="mt-4 font-display text-2xl tracking-wide text-brand-amber">
                    KATERING &amp; ACARA
                  </h3>
                  <p className="mt-1.5 text-sm text-white/80">
                    Pesanan besar 10–100+ tusuk untuk acara keluarga, kampus, kantor, &amp;
                    komunitas.
                  </p>
                </div>
                <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-brand-orange group-hover:gap-2.5 transition-all">
                  PESAN UNTUK ACARA
                  <ArrowDownRight className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </a>
            </Reveal>

            <Reveal delayMs={225}>
              <a
                href="#lokasi"
                className="group flex h-full flex-col justify-between rounded-2xl border border-[#111111]/10 bg-white p-5 shadow-sm transition-all hover:-translate-y-1 hover:border-brand-orange hover:shadow-md"
              >
                <div>
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-orange/15 text-brand-orange">
                    <MapPin className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="mt-4 font-display text-2xl tracking-wide text-[#111111]">
                    LOKASI KEDAI
                  </h3>
                  <p className="mt-1.5 text-sm text-[#444444]">
                    Danau Marakash, Bahagia, Babelan, Bekasi. Buka tiap malam 17:00–23:00
                    WIB.
                  </p>
                </div>
                <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-brand-orange group-hover:gap-2.5 transition-all">
                  Petunjuk Arah
                  <ArrowDownRight className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </a>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
