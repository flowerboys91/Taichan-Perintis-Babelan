import React from "react";
import { Coffee, Sparkles } from "lucide-react";
import type { BeverageItem } from "@/data/menu";

interface BeverageCardProps {
  item: BeverageItem;
}

export function BeverageCard({ item }: BeverageCardProps) {
  return (
    <article
      className={`group flex items-start justify-between gap-3 rounded-xl border p-4 transition-all hover:-translate-y-0.5 ${
        item.featured
          ? "border-brand-amber/35 bg-[#1F1B16] hover:border-brand-amber"
          : "border-white/10 bg-brand-surface hover:border-brand-orange/50"
      }`}
    >
      <div className="min-w-0">
        <div className="flex items-center gap-2">
          <Coffee
            className={`h-4 w-4 shrink-0 ${
              item.featured ? "text-brand-amber" : "text-brand-orange"
            }`}
            aria-hidden="true"
          />
          <h4 className="truncate font-bold text-white">{item.name}</h4>
          {item.featured && (
            <span className="inline-flex items-center gap-1 rounded-full bg-brand-amber/20 px-2 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-brand-amber">
              <Sparkles className="h-2.5 w-2.5" aria-hidden="true" />
              Favorit
            </span>
          )}
        </div>
        <p className="mt-1 text-xs leading-relaxed text-brand-muted">
          {item.note}
        </p>
      </div>
      <span className="shrink-0 rounded-lg border border-white/10 bg-[#111111] px-2.5 py-1 font-display text-lg tracking-wide text-brand-amber">
        {item.priceLabel}
      </span>
    </article>
  );
}
