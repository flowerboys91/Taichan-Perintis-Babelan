import React from "react";
import Image from "next/image";
import { SITE_CONFIG } from "@/data/site";

interface BrandLogoProps {
  className?: string;
  compact?: boolean;
}

/**
 * Logo resmi Sate Taichan Perintis.
 */
export function BrandLogo({ className = "", compact = false }: BrandLogoProps) {
  return (
    <div className={`inline-flex items-center gap-3 ${className}`}>
      <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-xl border border-brand-orange/40 bg-white p-0.5 shadow-glow sm:h-11 sm:w-11">
        <Image
          src={SITE_CONFIG.images.logo}
          alt="Logo Sate Taichan Perintis"
          fill
          className="object-contain p-0.5"
          sizes="44px"
          priority
        />
      </div>
      <div className="flex flex-col leading-none">
        <span className="font-display text-xl tracking-[0.06em] text-white sm:text-2xl">
          SATE TAICHAN <span className="text-brand-orange">PERINTIS</span>
        </span>
        {!compact && (
          <span className="mt-0.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-brand-amber">
            Danau Marakash • Babelan
          </span>
        )}
      </div>
    </div>
  );
}
