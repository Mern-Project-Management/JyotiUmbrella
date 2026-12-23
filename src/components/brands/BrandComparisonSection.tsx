"use client";

import Image from "next/image";
import { BrandItem } from "./types";

interface BrandComparisonSectionProps {
  heading: string;
  brands: BrandItem[];
  onSelectBrand: (slug: string) => void;
}

export default function BrandComparisonSection({
  heading,
  brands,
  onSelectBrand,
}: BrandComparisonSectionProps) {
  return (
    <section className="py-24 sm:py-28 bg-zinc-950 text-white border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="text-xs font-mono uppercase tracking-[0.25em] text-zinc-500 mb-3">
            House of Brands
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">
            {heading}
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {brands.map((brand, idx) => {
            const displayName = brand.name || brand.title;
            const logoSrc = brand.logo || brand.image;
            return (
              <button
                key={brand.slug}
                type="button"
                onClick={() => onSelectBrand(brand.slug)}
                className="group text-left p-8 rounded-3xl bg-zinc-900/60 border border-white/10 hover:border-white/25 hover:bg-zinc-900 transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-8">
                    <span className="text-xs font-mono text-zinc-500">
                      0{idx + 1}
                    </span>
                    <span className="text-[11px] uppercase tracking-widest text-zinc-400 group-hover:text-white transition-colors">
                      Explore →
                    </span>
                  </div>

                  {logoSrc ? (
                    <div className="relative h-9 w-32 mb-6">
                      <Image
                        src={logoSrc}
                        alt={brand.altText || displayName}
                        fill
                        className="object-contain object-left opacity-90 group-hover:opacity-100 transition-opacity"
                      />
                    </div>
                  ) : (
                    <h3 className="text-2xl font-bold mb-4">{displayName}</h3>
                  )}
                </div>

                <div>
                  <p className="text-base font-medium text-white mb-2">
                    {displayName} — {brand.tagline || "Distinctive Identity"}
                  </p>
                  <p className="text-sm text-zinc-400 leading-relaxed line-clamp-2">
                    {brand.shortDescription}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
