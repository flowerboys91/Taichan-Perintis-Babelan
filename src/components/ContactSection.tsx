import React from "react";
import {
  ArrowUpRight,
  ExternalLink,
  MessageCircle,
  ShoppingBag,
} from "lucide-react";
import { InstagramIcon } from "@/components/InstagramIcon";
import { SITE_CONFIG } from "@/data/site";
import { Reveal } from "@/components/Reveal";

export function ContactSection() {
  return (
    <section
      id="kontak"
      className="border-b border-white/10 bg-[#141414] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-extrabold uppercase tracking-[0.26em] text-brand-orange">
                Hubungi &amp; Ikuti Kami
              </p>
              <h2 className="mt-2 font-display text-4xl tracking-wide text-white sm:text-5xl">
                TERHUBUNG LANGSUNG DENGAN{" "}
                <span className="text-brand-amber">SATE TAICHAN PERINTIS</span>
              </h2>
            </div>
            <p className="max-w-md text-sm text-brand-muted">
              Punya pertanyaan seputar menu, jam buka, atau katering? Pilih kanal resmi di
              bawah ini.
            </p>
          </div>
        </Reveal>

        {/* 4 Official Contact Cards */}
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {SITE_CONFIG.whatsappContacts.map((wa, index) => (
            <Reveal key={wa.id} delayMs={index * 60}>
              <a
                href={wa.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex h-full flex-col justify-between rounded-2xl border border-white/10 bg-brand-surface p-5 transition-all hover:-translate-y-1 hover:border-emerald-400/60"
              >
                <div>
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-500/15 text-emerald-400">
                    <MessageCircle className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <p className="mt-4 text-xs font-bold uppercase tracking-wider text-brand-muted">
                    {wa.label}
                  </p>
                  <h3 className="mt-1 font-display text-2xl tracking-wide text-white">
                    {wa.displayNumber}
                  </h3>
                  <p className="mt-1 text-xs text-brand-muted">{wa.role}</p>
                </div>
                <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-emerald-400">
                  Chat WhatsApp
                  <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </a>
            </Reveal>
          ))}

          {/* Instagram */}
          <Reveal delayMs={120}>
            <a
              href={SITE_CONFIG.links.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex h-full flex-col justify-between rounded-2xl border border-white/10 bg-brand-surface p-5 transition-all hover:-translate-y-1 hover:border-brand-amber/60"
            >
              <div>
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-amber/15 text-brand-amber">
                  <InstagramIcon className="h-5 w-5" />
                </div>
                <p className="mt-4 text-xs font-bold uppercase tracking-wider text-brand-muted">
                  Instagram Resmi
                </p>
                <h3 className="mt-1 font-display text-2xl tracking-wide text-white">
                  {SITE_CONFIG.links.instagramHandle}
                </h3>
                <p className="mt-1 text-xs text-brand-muted">
                  Update promo, suasana malam &amp; menu baru
                </p>
              </div>
              <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-brand-amber">
                Kunjungi Instagram
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </span>
            </a>
          </Reveal>

          {/* GrabFood */}
          <Reveal delayMs={180}>
            <a
              href={SITE_CONFIG.links.grabFood}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex h-full flex-col justify-between rounded-2xl border border-brand-orange/40 bg-brand-surface p-5 transition-all hover:-translate-y-1 hover:border-brand-orange hover:shadow-glow"
            >
              <div>
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-orange/20 text-brand-orange">
                  <ShoppingBag className="h-5 w-5" aria-hidden="true" />
                </div>
                <p className="mt-4 text-xs font-bold uppercase tracking-wider text-brand-orange">
                  Pesan Antar Harian
                </p>
                <h3 className="mt-1 font-display text-2xl tracking-wide text-white">
                  GRABFOOD BAHAGIA
                </h3>
                <p className="mt-1 text-xs text-brand-muted">
                  Pesan antar resmi Sate Taichan Perintis
                </p>
              </div>
              <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-brand-orange">
                Buka GrabFood
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
            </a>
          </Reveal>
        </div>

        {/* Bottom Dual CTA */}
        <Reveal delayMs={100}>
          <div className="mt-10 flex flex-col items-center justify-between gap-4 rounded-2xl border border-white/10 bg-[#111111] p-6 sm:flex-row">
            <div>
              <h3 className="font-display text-2xl tracking-wide text-white sm:text-3xl">
                LAPAR MALAM INI ATAU BUTUH KATERING ACARA?
              </h3>
              <p className="mt-1 text-xs text-brand-muted sm:text-sm">
                Pesan antar harian via GrabFood atau jadwalkan pesanan acara lewat
                formulir pemesanan katering.
              </p>
            </div>
            <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
              <a
                href={SITE_CONFIG.links.grabFood}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-brand-orange px-6 py-3.5 text-xs font-extrabold uppercase tracking-wider text-white transition-all hover:bg-[#ff7d34] hover:shadow-glow"
              >
                PESAN DI GRABFOOD
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              <a
                href="#catering"
                className="inline-flex items-center justify-center rounded-xl border border-brand-amber/40 bg-brand-surface px-6 py-3.5 text-xs font-extrabold uppercase tracking-wider text-brand-amber transition-all hover:border-brand-amber"
              >
                PESAN UNTUK ACARA
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
