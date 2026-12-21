import React from "react";
import { Clock, ExternalLink, MapPin, Navigation } from "lucide-react";
import { SITE_CONFIG } from "@/data/site";
import { Reveal } from "@/components/Reveal";

export function LocationSection() {
  return (
    <section
      id="lokasi"
      className="border-b border-white/10 bg-brand-bg py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
            {/* Info Column */}
            <div className="lg:col-span-5">
              <span className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.26em] text-brand-orange">
                <MapPin className="h-4 w-4" aria-hidden="true" />
                Lokasi Kedai
              </span>
              <h2 className="mt-2 font-display text-4xl tracking-wide text-white sm:text-5xl">
                MAMPIR KE LAPAK KAMI DI{" "}
                <span className="text-brand-amber">DANAU MARAKASH</span>
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-brand-muted">
                Nikmati sate taichan yang baru diangkat dari bara arang untuk makan di
                tempat atau bawa pulang langsung di kawasan Danau Marakash, Babelan,
                Bekasi.
              </p>

              <div className="mt-6 space-y-4">
                <div className="rounded-2xl border border-white/10 bg-brand-surface p-5">
                  <div className="flex items-start gap-3">
                    <MapPin
                      className="mt-0.5 h-5 w-5 shrink-0 text-brand-orange"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wider text-brand-amber">
                        Alamat Lengkap
                      </p>
                      <p className="mt-1 text-sm font-medium leading-relaxed text-white">
                        {SITE_CONFIG.location.fullAddress}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="rounded-2xl border border-white/10 bg-brand-surface p-5">
                  <div className="flex items-start gap-3">
                    <Clock
                      className="mt-0.5 h-5 w-5 shrink-0 text-brand-orange"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wider text-brand-amber">
                        Jam Operasional
                      </p>
                      <p className="mt-1 text-sm font-semibold text-white">
                        {SITE_CONFIG.hours.display}
                      </p>
                      <p className="mt-0.5 text-xs text-brand-muted">
                        Makan di tempat &amp; bawa pulang langsung • Pesan antar khusus
                        GrabFood
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href={SITE_CONFIG.location.mapsSearchUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 rounded-xl bg-brand-orange px-6 py-3.5 text-xs font-extrabold uppercase tracking-wider text-white transition-all hover:bg-[#ff7d34] hover:shadow-glow"
                >
                  <Navigation className="h-4 w-4" aria-hidden="true" />
                  Buka Petunjuk Arah Google Maps
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>

            {/* Map Embed Column */}
            <div className="lg:col-span-7">
              <div className="overflow-hidden rounded-2xl border border-white/15 bg-brand-surface shadow-2xl">
                <div className="aspect-[16/11] w-full bg-[#181818]">
                  <iframe
                    title="Peta Lokasi Sate Taichan Perintis di Danau Marakash, Babelan"
                    src={SITE_CONFIG.location.mapsEmbedUrl}
                    className="h-full w-full border-0"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                </div>
                <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/10 px-5 py-3 text-xs text-brand-muted">
                  <span>Area Kuliner Danau Marakash • Bahagia, Kec. Babelan</span>
                  <a
                    href={SITE_CONFIG.location.mapsSearchUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-bold text-brand-amber hover:text-brand-orange"
                  >
                    Lihat Peta Lebih Besar →
                  </a>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
