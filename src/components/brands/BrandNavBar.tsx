"use client";

import Image from "next/image";
import { BrandItem } from "./types";

interface BrandNavBarProps {
  brands: BrandItem[];
  activeSlug: string;
  onSelectBrand: (slug: string) => void;
}

export default function BrandNavBar({
  brands,
  activeSlug,
  onSelectBrand,
}: BrandNavBarProps) {
  return (
    <nav
      aria-label="Brand sections navigation"
      className="sticky top-[68px] z-30 bg-zinc-950/90 backdrop-blur-md border-y border-white/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between sm:justify-center gap-4 sm:gap-12 overflow-x-auto no-scrollbar py-3.5">
          {brands.map((brand, idx) => {
            const num = String(idx + 1).padStart(2, "0");
            const displayName = brand.name || brand.title;
            const logoSrc = brand.logo || brand.image;
            const isActive = activeSlug === brand.slug;

            return (
              <button
                key={brand.slug}
                type="button"
                onClick={() => onSelectBrand(brand.slug)}
                className={`group relative flex items-center gap-3 py-1.5 px-2 text-left transition-colors shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-white/60 rounded ${
                  isActive
                    ? "text-white"
                    : "text-zinc-400 hover:text-zinc-200"
                }`}
              >
                <span className="text-[11px] font-mono tracking-widest text-zinc-500 group-hover:text-zinc-300 transition-colors">
                  {num} /
                </span>

                {logoSrc ? (
                  <div className="relative h-5 w-16 sm:w-20 flex items-center">
                    <Image
                      src={logoSrc}
                      alt={brand.altText || displayName}
                      fill
                      className={`object-contain object-left transition-opacity duration-300 ${
                        isActive ? "opacity-100" : "opacity-65 group-hover:opacity-90"
                      }`}
                    />
                  </div>
                ) : (
                  <span className="text-sm font-semibold tracking-wide">
                    {displayName}
                  </span>
                )}

                {/* Animated underline */}
                <span
                  className={`absolute bottom-0 left-0 h-[1.5px] bg-white transition-all duration-300 ease-out ${
                    isActive ? "w-full opacity-100" : "w-0 opacity-0 group-hover:w-1/2 group-hover:opacity-50"
                  }`}
                />
              </button>
            );
          })}
        </div>
      </div>
    </nav>
  );
}
