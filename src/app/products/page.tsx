"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { ALL_PRODUCTS, BRANDS_LIST } from "@/data/productsData";
import Navbar from "@/components/Navbar";
import PageBanner from "@/components/PageBanner";
import FooterNew from "@/components/FooterNew";
import { Package, Filter, Sparkles, ArrowRight } from "lucide-react";

const CATEGORIES = ["All", "GENTS", "LADIES"] as const;

export default function ProductsPage() {
  const [selectedBrand, setSelectedBrand] = useState<string>("All");
  const [selectedCategory, setSelectedCategory] = useState<string>("All");

  const isKidrella = selectedBrand === "KIDRELLA";

  const filteredProducts = useMemo(() => {
    if (isKidrella) return [];
    return ALL_PRODUCTS.filter((p) => {
      const brandMatch = selectedBrand === "All" || p.brand === selectedBrand;
      const catMatch =
        selectedCategory === "All" || p.categoryName === selectedCategory;
      return brandMatch && catMatch;
    });
  }, [selectedBrand, selectedCategory, isKidrella]);

  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-gradient-to-b from-[#ded8e7] via-[#f5f2f8] to-[#ece7f2] relative overflow-hidden">
        {/* Subtle Umbrella & Raindrop Doodle SVG Pattern */}
        <div className="absolute inset-0 opacity-[0.045] pointer-events-none text-zinc-900 z-0">
          <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern
                id="umbrella-doodle-pattern"
                x="0"
                y="0"
                width="260"
                height="260"
                patternUnits="userSpaceOnUse"
              >
                {/* Open Umbrella 1 (top-left, tilted) */}
                <g transform="translate(55, 55) rotate(-18)" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M-36,0 C-36,-24 -18,-36 0,-36 C18,-36 36,-24 36,0 Q27,-6 18,0 Q9,-6 0,0 Q-9,-6 -18,0 Q-27,-6 -36,0 Z" />
                  <path d="M0,-36 C-12,-24 -12,-10 -18,0 M0,-36 C12,-24 12,-10 18,0 M0,-36 L0,28 C0,34 8,34 8,28" />
                </g>

                {/* Closed Umbrella (top-right, tilted) */}
                <g transform="translate(185, 55) rotate(22)" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M0,-34 L-9,18 Q0,22 9,18 Z" />
                  <line x1="0" y1="-38" x2="0" y2="30" />
                  <path d="M0,30 C0,36 7,36 7,30" />
                </g>

                {/* Open Umbrella 2 (bottom-right, tilted) */}
                <g transform="translate(195, 190) rotate(14)" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M-34,0 C-34,-22 -17,-34 0,-34 C17,-34 34,-22 34,0 Q25,-5 17,0 Q8,-5 0,0 Q-8,-5 -17,0 Q-25,-5 -34,0 Z" />
                  <path d="M0,-34 C-11,-22 -11,-9 -17,0 M0,-34 C11,-22 11,-9 17,0 M0,-34 L0,26 C0,32 -8,32 -8,26" />
                </g>

                {/* Closed Umbrella 2 (bottom-left, tilted) */}
                <g transform="translate(65, 190) rotate(-25)" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M0,-32 L-8,16 Q0,20 8,16 Z" />
                  <line x1="0" y1="-36" x2="0" y2="28" />
                  <path d="M0,28 C0,34 -7,34 -7,28" />
                </g>

                {/* Raindrops */}
                <path d="M125,25 C125,25 120,33 120,36 A5,5 0 0,0 130,36 C130,33 125,25 125,25 Z" fill="none" stroke="currentColor" strokeWidth="1.4" />
                <path d="M235,120 C235,120 231,126 231,129 A4,4 0 0,0 239,129 C239,126 235,120 235,120 Z" fill="currentColor" />
                <path d="M130,135 C130,135 126,141 126,144 A4,4 0 0,0 134,144 C134,141 130,135 130,135 Z" fill="none" stroke="currentColor" strokeWidth="1.4" />
                <path d="M25,125 C25,125 21,131 21,134 A4,4 0 0,0 29,134 C29,131 25,125 25,125 Z" fill="currentColor" />
                <path d="M135,225 C135,225 131,231 131,234 A4,4 0 0,0 139,234 C139,231 135,225 135,225 Z" fill="currentColor" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#umbrella-doodle-pattern)" />
          </svg>
        </div>
        <PageBanner
          title="Brand & Category Product Catalog"
          subtitle="Product Collections"
          description="Explore our complete range of umbrella models organized by brand and category."
          breadcrumbItems={[{ label: "Products" }]}
          icon={<Package className="w-8 h-8 text-[#ed2690]" />}
          backgroundImage="/banner2.png"
        />

        {/* Brand & Category Filters */}
        <section className="px-[30px] lg:px-[50px] relative z-10">
          <div className="max-w-7xl mx-auto pt-12 lg:pt-16 pb-8 space-y-6">
            {/* Brand Filter */}
            <div>
              <div className="flex items-center gap-3 mb-3">
                <Filter className="w-4 h-4 text-[#ed2690]" />
                <span className="text-xs font-bold text-zinc-900 uppercase tracking-wider">
                  Filter by Brand
                </span>
              </div>
              <div className="flex flex-wrap gap-2.5">
                {["All", ...BRANDS_LIST].map((brand) => (
                  <button
                    key={brand}
                    onClick={() => {
                      setSelectedBrand(brand);
                      if (brand === "KIDRELLA") setSelectedCategory("All");
                    }}
                    className={`px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider transition-all duration-200 flex items-center gap-2 ${
                      selectedBrand === brand
                        ? brand === "KIDRELLA"
                          ? "bg-amber-500 text-white shadow-md shadow-amber-500/25"
                          : "bg-[#ed2690] text-white shadow-md shadow-[#ed2690]/25"
                        : "bg-white/85 text-zinc-700 hover:bg-white border border-zinc-200/70"
                    }`}
                  >
                    <span>{brand === "All" ? "All Brands" : brand}</span>
                    {brand === "KIDRELLA" && (
                      <span className="px-1.5 py-0.5 text-[9px] rounded-full bg-amber-100 text-amber-800 font-extrabold">
                        Coming Soon
                      </span>
                    )}
                  </button>
                ))}
              </div>
            </div>

            {/* Category Filter */}
            {!isKidrella && (
              <div>
                <span className="text-xs font-bold text-zinc-900 uppercase tracking-wider block mb-3">
                  Filter by Category
                </span>
                <div className="flex flex-wrap gap-2.5">
                  {CATEGORIES.map((cat) => (
                    <button
                      key={cat}
                      onClick={() => setSelectedCategory(cat)}
                      className={`px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider transition-all duration-200 ${
                        selectedCategory === cat
                          ? "bg-zinc-900 text-white shadow-sm"
                          : "bg-white/85 text-zinc-600 hover:bg-white border border-zinc-200/70"
                      }`}
                    >
                      {cat === "All" ? "All Categories" : cat}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </section>

        {/* Products Grid or Kidrella Coming Soon */}
        <section className="px-[30px] lg:px-[50px] pb-20 lg:pb-28 relative z-10">
          <div className="max-w-7xl mx-auto">
            {isKidrella ? (
              <div className="rounded-3xl bg-gradient-to-br from-amber-50 via-white to-amber-50/70 border-2 border-amber-300/80 p-10 sm:p-16 text-center shadow-sm">
                <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-500 text-white text-xs font-bold uppercase tracking-widest mb-5 shadow-sm">
                  <Sparkles className="w-3.5 h-3.5" />
                  Coming Soon
                </div>
                <h2 className="text-2xl sm:text-4xl font-black text-zinc-900 tracking-tight mb-3">
                  KIDRELLA
                </h2>
                <p className="text-sm sm:text-base text-zinc-600 max-w-md mx-auto">
                  Kidrella products are launching soon. Stay tuned for our upcoming collection.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7">
                {filteredProducts.map((product) => (
                  <Link
                    key={product.id}
                    href={`/products/${product.slug}`}
                    className="group relative self-start bg-white/95 backdrop-blur-sm rounded-2xl border border-zinc-200/80 overflow-hidden shadow-xs hover:shadow-xl hover:shadow-zinc-900/5 hover:-translate-y-1 transition-all duration-300 flex flex-col"
                  >
                    <svg
                      className="absolute inset-0 w-full h-full opacity-[0.04] pointer-events-none text-zinc-900 z-0"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <rect width="100%" height="100%" fill="url(#umbrella-doodle-pattern)" />
                    </svg>
                    <div className="relative z-10">
                      <div className="relative w-full h-[350px] p-[16px] bg-gradient-to-b from-zinc-50 to-zinc-100/70 overflow-hidden">
                        <img
                          src={product.images.length > 1 ? product.images[1]?.src : product.images[0]?.src}
                          alt={product.name}
                          className={`w-full h-full object-cover transition-all duration-500 ${
                            product.images.length > 1
                              ? "group-hover:opacity-0 group-hover:scale-105"
                              : "group-hover:scale-105"
                          }`}
                          loading="lazy"
                        />
                        {product.images.length > 1 && (
                          <img
                            src={product.images[0]?.src}
                            alt={`${product.name} alternate view`}
                            className="absolute inset-0 w-full h-full p-[3px] object-contain opacity-0 group-hover:opacity-100 group-hover:scale-105 transition-all duration-500"
                            loading="lazy"
                          />
                        )}
                        {/* {product.images.length > 1 && (
                          <span className="absolute bottom-3 right-3 px-2.5 py-0.5 rounded-full bg-zinc-900/75 backdrop-blur-xs text-white text-[10px] font-bold">
                            +{product.images.length - 1} photos
                          </span>
                        )} */}
                      </div>

                      <div className="p-4">
                        <div className="flex items-center justify-between gap-2 mb-2">
                          <span className="px-2.5 py-0.5 rounded-full bg-[#ed2690]/10 text-[#ed2690] text-[10px] font-bold uppercase tracking-wider">
                            {product.brand}
                          </span>
                          <span className="px-2.5 py-0.5 rounded-full bg-zinc-100 text-zinc-600 text-[10px] font-bold uppercase tracking-wider">
                            {product.categoryName}
                          </span>
                        </div>

                        <h4 className="text-base sm:text-md font-light text-zinc-900 group-hover:text-[#ed2690] transition-colors leading-snug mb-1.5">
                          {product.name}
                        </h4>
                        <div className="flex flex-wrap items-center gap-1.5 mt-2">
                          <span className="px-2 py-0.5 rounded-md bg-zinc-100/90 border border-zinc-200/60 text-zinc-600 text-[10px] font-medium">
                            {product.spec}
                          </span>
                          <span className="px-2 py-0.5 rounded-md bg-zinc-100/90 border border-zinc-200/60 text-zinc-600 text-[10px] font-medium">
                            {product.usp}
                          </span>
                          <span className="px-2 py-0.5 rounded-md bg-zinc-100/90 border border-zinc-200/60 text-zinc-600 text-[10px] font-medium">
                            {product.size}
                          </span>
                        </div>

                      </div>
                    </div>

              
                  </Link>
                ))}
              </div>
            )}
          </div>
        </section>
      </main>

      <FooterNew />
    </>
  );
}
