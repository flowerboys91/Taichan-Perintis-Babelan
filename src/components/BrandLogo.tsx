import React from "react";

interface BrandLogoProps {
  className?: string;
  compact?: boolean;
}

/**
 * Placeholder SVG emblem & wordmark for Sate Taichan Perintis.
 * Designed for easy swap with an official vector/PNG logo in the future.
 */
export function BrandLogo({ className = "", compact = false }: BrandLogoProps) {
  return (
    <div className={`inline-flex items-center gap-3 ${className}`}>
      <div className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-brand-orange/40 bg-brand-surface shadow-glow">
        <svg
          viewBox="0 0 40 40"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="h-7 w-7"
          aria-hidden="true"
        >
          {/* Charcoal flame */}
          <path
            d="M20 4C20 4 28 11.2 28 18.5C28 23 24.4 26.5 20 26.5C15.6 26.5 12 23 12 18.5C12 15.6 13.6 12.8 15.3 10.9C15.3 10.9 15.8 14.2 17.8 15.1C17 11.6 18.3 7.3 20 4Z"
            fill="#FF6B18"
          />
          <path
            d="M20 13.5C20 13.5 23.5 16.8 23.5 20.2C23.5 22.3 21.9 24 20 24C18.1 24 16.5 22.3 16.5 20.2C16.5 18.2 18.2 15.8 20 13.5Z"
            fill="#FFC247"
          />
          {/* Crossed sate skewers */}
          <path
            d="M8 31L32 19"
            stroke="#FFFFFF"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          <path
            d="M11 35L33 24"
            stroke="#FFC247"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        </svg>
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
