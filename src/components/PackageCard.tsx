import React from "react";
import Image from "next/image";
import { CheckCircle2, ExternalLink } from "lucide-react";
import type { SpecialPackageItem } from "@/data/menu";
import { SITE_CONFIG } from "@/data/site";

interface PackageCardProps {
  pkg: SpecialPackageItem;
}

export function PackageCard({ pkg }: PackageCardProps) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-brand-surface transition-all duration-300 hover:-translate-y-1 hover:border-brand-amber/60 hover:shadow-glow">
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#141414]">
        <Image
          src={pkg.image}
          alt={pkg.imageAlt}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
        {!pkg.hasPosterText && (
          <>
            <div className="absolute inset-0 bg-gradient-to-t from-[#1B1B1B] via-[#1B1B1B]/20 to-transparent" />
            <span className="absolute left-3.5 top-3.5 rounded-full border border-brand-amber/40 bg-[#111111]/90 px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider text-brand-amber">
              {pkg.tag}
            </span>
          </>
        )}
      </div>

      <div className="flex flex-1 flex-col justify-between p-5">
        <div>
          {pkg.hasPosterText && (
            <span className="mb-2.5 inline-block rounded-full border border-brand-amber/40 bg-[#111111] px-3 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-brand-amber">
              {pkg.tag}
            </span>
          )}

          <div className="flex items-start justify-between gap-3">
            <h3 className="font-display text-2xl leading-tight tracking-wide text-white">
              {pkg.name}
            </h3>
            <span className="shrink-0 rounded-lg bg-brand-orange px-3 py-1 font-display text-xl tracking-wide text-white">
              {pkg.priceLabel}
            </span>
          </div>

          <p className="mt-1.5 text-xs font-bold uppercase tracking-wider text-brand-amber">
            {pkg.contents}
          </p>

          <p className="mt-2.5 text-sm leading-relaxed text-brand-muted">
            {pkg.description}
          </p>

          <ul className="mt-4 space-y-1.5">
            {pkg.highlights.map((item) => (
              <li
                key={item}
                className="flex items-center gap-2 text-xs font-medium text-white/90"
              >
                <CheckCircle2
                  className="h-3.5 w-3.5 shrink-0 text-brand-orange"
                  aria-hidden="true"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-5 border-t border-white/10 pt-4">
          <a
            href={SITE_CONFIG.links.grabFood}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-brand-orange/40 bg-[#111111] px-4 py-2.5 text-xs font-extrabold uppercase tracking-wider text-brand-amber transition-colors hover:border-brand-orange hover:bg-brand-orange hover:text-white"
          >
            Pesan via GrabFood
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </article>
  );
}
