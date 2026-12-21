import React from "react";
import { Clock, ExternalLink, MapPin, MessageCircle } from "lucide-react";
import { BrandLogo } from "@/components/BrandLogo";
import { InstagramIcon } from "@/components/InstagramIcon";
import { SITE_CONFIG } from "@/data/site";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#0B0B0B] text-white">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          {/* Brand */}
          <div className="md:col-span-5">
            <BrandLogo />
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-brand-muted">
              Sate taichan bakar arang khas kaki lima malam di Danau Marakash, Babelan.
              Daging paha empuk dan gurih, kulit renyah, saus mentai, dan tambah sambal
              gratis setiap hari.
            </p>
            <div className="mt-5 flex flex-wrap gap-2.5">
              <a
                href={SITE_CONFIG.links.grabFood}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg bg-brand-orange px-3.5 py-2 text-xs font-extrabold uppercase tracking-wider text-white transition-colors hover:bg-[#ff7d34]"
              >
                PESAN DI GRABFOOD
                <ExternalLink className="h-3 w-3" aria-hidden="true" />
              </a>
              <a
                href={SITE_CONFIG.links.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-brand-surface px-3.5 py-2 text-xs font-bold text-white transition-colors hover:border-brand-amber"
              >
                <InstagramIcon className="h-3.5 w-3.5 text-brand-amber" />
                {SITE_CONFIG.links.instagramHandle}
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div className="md:col-span-3">
            <h3 className="font-display text-xl tracking-wider text-brand-amber">
              NAVIGASI
            </h3>
            <ul className="mt-3 space-y-2 text-sm text-brand-muted">
              <li>
                <a href="#beranda" className="hover:text-brand-orange">
                  Beranda
                </a>
              </li>
              <li>
                <a href="#tentang" className="hover:text-brand-orange">
                  Tentang Kami
                </a>
              </li>
              <li>
                <a href="#menu" className="hover:text-brand-orange">
                  Menu Sate &amp; Minuman
                </a>
              </li>
              <li>
                <a href="#paket" className="hover:text-brand-orange">
                  Paket Spesial
                </a>
              </li>
              <li>
                <a href="#catering" className="hover:text-brand-orange">
                  Pesanan Besar &amp; Katering
                </a>
              </li>
              <li>
                <a href="#lokasi" className="hover:text-brand-orange">
                  Lokasi &amp; Jam Buka
                </a>
              </li>
            </ul>
          </div>

          {/* Outlet Details */}
          <div className="md:col-span-4">
            <h3 className="font-display text-xl tracking-wider text-brand-amber">
              INFO KEDAI
            </h3>
            <ul className="mt-3 space-y-3 text-sm text-brand-muted">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand-orange" />
                <span>{SITE_CONFIG.location.fullAddress}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-brand-orange" />
                <span>{SITE_CONFIG.hours.display}</span>
              </li>
              {SITE_CONFIG.whatsappContacts.map((wa) => (
                <li key={wa.id} className="flex items-start gap-2.5">
                  <MessageCircle className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                  <a
                    href={wa.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white"
                  >
                    {wa.label}: {wa.displayNumber}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-xs text-brand-muted sm:flex-row">
          <p>&copy; {year} Sate Taichan Perintis. Seluruh hak cipta dilindungi.</p>
          <p>Danau Marakash, Bahagia, Kec. Babelan, Kab. Bekasi 17610</p>
        </div>
      </div>
    </footer>
  );
}
