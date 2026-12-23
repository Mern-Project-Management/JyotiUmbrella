"use client";

import { useState, useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Sparkles } from "lucide-react";
import { BrandItem, BrandProduct } from "./types";

interface BrandCollectionsSectionProps {
  brands: BrandItem[];
  products: BrandProduct[];
  activeTab: string;
  onTabChange: (slug: string) => void;
}

function matchesBrand(productBrand: string, brand: BrandItem): boolean {
  const pb = (productBrand || "").toLowerCase();
  const slug = brand.slug.toLowerCase();
  const title = (brand.title || "").toLowerCase();
  const name = (brand.name || "").toLowerCase();

  if (slug === "eseries" || title === "eseries") {
    return pb === "eseries" || pb === "e·series" || pb === "e-series";
  }
  if (slug === "arya-by-vevey" || slug === "vevey" || name === "vevey") {
    return pb.includes("vevey");
  }
  if (slug === "kidrella" || name === "kidrella") {
    return pb.includes("kidrella");
  }
  return pb === title || pb === name;
}

export default function BrandCollectionsSection({
  brands,
  products,
  activeTab,
  onTabChange,
}: BrandCollectionsSectionProps) {
  const [showAll, setShowAll] = useState(false);

  const filteredProducts = useMemo(() => {
    if (activeTab === "all") return products;
    const selectedBrand = brands.find((b) => b.slug === activeTab);
    if (!selectedBrand) return products;
    return products.filter((p) => matchesBrand(p.brand, selectedBrand));
  }, [activeTab, brands, products]);

  const initialLimit = 8;
  const displayedProducts = showAll
    ? filteredProducts
    : filteredProducts.slice(0, initialLimit);

  const activeBrandObj = brands.find((b) => b.slug === activeTab);

  return (
    <section
      id="collections"
      className="py-24 sm:py-32 bg-white text-zinc-900 border-t border-zinc-200"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-2xl mb-12">
          <p className="text-xs font-mono uppercase tracking-[0.25em] text-zinc-500 mb-3">
            Curated Catalogue
          </p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-zinc-950">
            Explore the Collections
          </h2>
          <p className="mt-4 text-base text-zinc-600 leading-relaxed">
            Discover umbrella designs from each of our distinctive brand
            collections.
          </p>
        </div>

        {/* Interactive Brand Tabs */}
        <div
          role="tablist"
          aria-label="Filter collections by brand"
          className="flex flex-wrap items-center gap-2 sm:gap-3 mb-12 border-b border-zinc-200 pb-4"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === "all"}
            onClick={() => {
              onTabChange("all");
              setShowAll(false);
            }}
            className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all ${
              activeTab === "all"
                ? "bg-gradient-to-r from-[#ed2690] to-zinc-900 text-white shadow-sm"
                : "bg-zinc-100 text-zinc-600 hover:bg-zinc-200 hover:text-zinc-900"
            }`}
          >
            All Collections
          </button>

          {brands.map((brand) => {
            const label = brand.name || brand.title;
            const isSelected = activeTab === brand.slug;
            return (
              <button
                key={brand.slug}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => {
                  onTabChange(brand.slug);
                  setShowAll(false);
                }}
                className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all ${
                  isSelected
                    ? "bg-gradient-to-r from-[#ed2690] to-zinc-900 text-white shadow-sm"
                    : "bg-zinc-100 text-zinc-600 hover:bg-zinc-200 hover:text-zinc-900"
                }`}
              >
                {label}
              </button>
            );
          })}
        </div>

        {/* Product Grid or Coming Soon */}
        {filteredProducts.length === 0 ? (
          <div className="py-20 px-6 text-center rounded-3xl bg-zinc-50 border border-zinc-200/80">
            <div className="w-12 h-12 rounded-full bg-zinc-900/5 flex items-center justify-center mx-auto mb-4">
              <Sparkles className="w-5 h-5 text-[#ed2690]" />
            </div>
            <h3 className="text-xl font-semibold text-zinc-900 mb-2">
              {activeBrandObj
                ? `${activeBrandObj.name || activeBrandObj.title} Collection Coming Soon`
                : "Collection Coming Soon"}
            </h3>
            <p className="text-sm text-zinc-600 max-w-md mx-auto">
              We are currently curating new umbrella models for this brand.
              Check back soon or contact our team for upcoming releases.
            </p>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
              {displayedProducts.map((product) => {
                const imgSrc =
                  product.primaryImage ||
                  product.thumbnail ||
                  "/images/brands/eseries.png";
                const href = `/${product.categorySlug}/${product.slug}`;

                return (
                  <Link
                    key={product._id}
                    href={href}
                    className="group flex flex-col bg-zinc-50/70 rounded-2xl border border-zinc-200/70 overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_20px_40px_-15px_rgba(0,0,0,0.08)] hover:border-zinc-300"
                  >
                    <div className="p-[1.5px] rounded-t-2xl bg-[#96265f]">
                      <div className="relative aspect-[4/3] w-full bg-white rounded-t-[14px] overflow-hidden p-5">
                      <Image
                        src={imgSrc}
                        alt={product.name}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                        className="object-contain p-5 transition-transform duration-500 ease-out group-hover:scale-105"
                      />
                      </div>
                    </div>

                    <div className="flex flex-col flex-1 p-3.5 bg-gradient-to-r from-[#d62a84] to-zinc-950 text-white">
                      <div className="flex items-center justify-between gap-2 text-[11px] font-medium uppercase tracking-wider text-white/80 mb-1.5">
                        <span>{product.brand}</span>
                        <span className="truncate">{product.categoryName}</span>
                      </div>

                      <h3 className="text-base font-semibold text-white group-hover:text-white/90 transition-colors line-clamp-1">
                        {product.name}
                      </h3>
                    </div>
                  </Link>
                );
              })}
            </div>

            {filteredProducts.length > initialLimit && (
              <div className="mt-12 text-center">
                <button
                  type="button"
                  onClick={() => setShowAll((prev) => !prev)}
                  className="inline-flex items-center justify-center px-8 py-3.5 rounded-full text-sm font-semibold border border-zinc-300 text-zinc-900 hover:bg-zinc-950 hover:text-white hover:border-zinc-950 transition-all duration-300"
                >
                  {showAll
                    ? "Show Fewer Products"
                    : `View All Products (${filteredProducts.length})`}
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </section>
  );
}
