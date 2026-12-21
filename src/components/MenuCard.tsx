import React from "react";
import Image from "next/image";
import { Flame } from "lucide-react";
import type { SateMenuItem } from "@/data/menu";

interface MenuCardProps {
  item: SateMenuItem;
}

export function MenuCard({ item }: MenuCardProps) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-brand-surface transition-all duration-300 hover:-translate-y-1 hover:border-brand-orange/60 hover:shadow-glow">
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#161616]">
        <Image
          src={item.image}
          alt={item.imageAlt}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
        {!item.hasPosterText && (
          <>
            <div className="absolute inset-0 bg-gradient-to-t from-[#1B1B1B] via-transparent to-transparent opacity-80" />

            {item.badge && (
              <span className="absolute left-3.5 top-3.5 inline-flex items-center gap-1 rounded-full bg-brand-orange px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider text-white shadow">
                <Flame className="h-3 w-3" aria-hidden="true" />
                {item.badge}
              </span>
            )}

            <span className="absolute bottom-3 left-3.5 rounded-md border border-white/15 bg-[#111111]/90 px-2.5 py-1 text-xs font-semibold text-brand-amber">
              {item.portion}
            </span>
          </>
        )}
      </div>

      <div className="flex flex-1 flex-col justify-between p-5">
        <div>
          {item.hasPosterText && (
            <div className="mb-2.5 flex flex-wrap items-center gap-2">
              {item.badge && (
                <span className="inline-flex items-center gap-1 rounded-full bg-brand-orange px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-white">
                  <Flame className="h-2.5 w-2.5" aria-hidden="true" />
                  {item.badge}
                </span>
              )}
              <span className="rounded-md border border-white/15 bg-[#111111] px-2 py-0.5 text-[11px] font-semibold text-brand-amber">
                {item.portion}
              </span>
            </div>
          )}

          <div className="flex items-start justify-between gap-3">
            <h3 className="font-display text-2xl leading-tight tracking-wide text-white">
              {item.name}
            </h3>
            <span className="shrink-0 rounded-lg bg-brand-orange/15 px-2.5 py-1 font-display text-xl tracking-wide text-brand-amber">
              {item.priceLabel}
            </span>
          </div>
          <p className="mt-2.5 text-sm leading-relaxed text-brand-muted">
            {item.description}
          </p>
        </div>

        <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-3.5 text-xs">
          <span className="font-semibold text-white/80">{item.spiceNote}</span>
          <span className="font-bold uppercase tracking-wider text-brand-orange">
            Bakar Arang
          </span>
        </div>
      </div>
    </article>
  );
}
