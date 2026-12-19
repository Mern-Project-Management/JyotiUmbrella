"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import Navbar from "@/components/Navbar";
import FooterNew from "@/components/FooterNew";
import PageBanner from "@/components/PageBanner";
import { Layers, ArrowRight, ArrowUpRight, Search, X } from "lucide-react";

interface CategoryItem {
  _id: string;
  name: string;
  slug: string;
  type?: string;
  shortDescription?: string;
  description?: string;
  productCount?: number;
}

interface ProductItem {
  _id: string;
  name: string;
  slug: string;
  modelCode?: string;
  srNo?: string;
  brand?: string;
  category?: string;
  categorySlug?: string;
  shortDescription?: string;
  description?: string;
  primaryImage?: string;
  thumbnail?: string;
  gallery?: { url: string }[];
}

export default function ProductsLandingPage() {
  const [categories, setCategories] = useState<CategoryItem[]>([]);
  const [products, setProducts] = useState<ProductItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedSlug, setSelectedSlug] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState<string>("");

  useEffect(() => {
    async function load() {
      try {
        const [cRes, pRes] = await Promise.all([
          fetch("/api/categories", { cache: "no-store" }),
          fetch("/api/products", { cache: "no-store" }),
        ]);
        if (cRes.ok) {
          const cJson = await cRes.json();
          setCategories(cJson.data || []);
        }
        if (pRes.ok) {
          const pJson = await pRes.json();
          setProducts(Array.isArray(pJson) ? pJson : pJson.data || []);
        }
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  const visibleCategories = useMemo(() => {
    if (selectedSlug === "all") return categories;
    return categories.filter((c) => c.slug === selectedSlug);
  }, [categories, selectedSlug]);

  const q = searchQuery.trim().toLowerCase();

  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-[#fcf9f8] text-[#171717]">
        <PageBanner
          title="Our Umbrella Categories"
          subtitle="Product Catalogue"
          description="Explore our complete range of precision-engineered umbrellas organized by category."
          breadcrumbItems={[{ label: "Products" }]}
          icon={<Layers className="w-8 h-8 text-[#D72D80]" />}
          backgroundImage="/banner2.png"
        />

        <section className="max-w-7xl mx-auto px-4 sm:px-8 py-8 sm:py-10">
          {/* Top Controls: Category Filter + Search */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-8 border-b border-[#EAEAEA]">
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setSelectedSlug("all")}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-medium border transition-all cursor-pointer ${
                  selectedSlug === "all"
                    ? "bg-[#FFFFFF] border-[#D72D80] text-[#D72D80]"
                    : "bg-[#F7F7F7] border-[#EAEAEA] text-[#171717] hover:border-[#D72D80]/50"
                }`}
              >
                All Categories ({products.length})
              </button>
              {categories.map((cat) => (
                <button
                  key={cat._id}
                  type="button"
                  onClick={() => setSelectedSlug(cat.slug)}
                  className={`px-3.5 py-1.5 rounded-lg text-xs font-medium border transition-all cursor-pointer ${
                    selectedSlug === cat.slug
                      ? "bg-[#FFFFFF] border-[#D72D80] text-[#D72D80]"
                      : "bg-[#F7F7F7] border-[#EAEAEA] text-[#171717] hover:border-[#D72D80]/50"
                  }`}
                >
                  {cat.name} ({cat.productCount ?? 0})
                </button>
              ))}
            </div>

            <div className="relative w-full lg:w-72 shrink-0">
              <Search className="w-4 h-4 text-[#777777] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search products..."
                className="w-full pl-10 pr-8 py-2 rounded-lg bg-[#FFFFFF] border border-[#EAEAEA] text-xs text-[#171717] placeholder:text-[#777777] focus:outline-none focus:border-[#D72D80]"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#777777] hover:text-[#171717] cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>

          {/* Category-wise Product Lists */}
          {loading ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 pt-8">
              {[...Array(8)].map((_, i) => (
                <div
                  key={i}
                  className="h-52 rounded-xl bg-[#F7F7F7] border border-[#EAEAEA] animate-pulse"
                />
              ))}
            </div>
          ) : (
            <div className="space-y-10 pt-8">
              {visibleCategories.map((cat) => {
                const catProducts = products.filter((p) => {
                  const pSlug =
                    p.categorySlug ||
                    (String(p.category || "").toLowerCase() === "ladies" ? "ladies" : "gents");
                  if (pSlug !== cat.slug) return false;
                  if (!q) return true;
                  return [p.name, p.modelCode, p.srNo, p.brand, p.description, p.shortDescription]
                    .filter(Boolean)
                    .join(" ")
                    .toLowerCase()
                    .includes(q);
                });

                if (catProducts.length === 0) return null;

                return (
                  <div key={cat._id} className="space-y-6">
                    <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#EAEAEA] pb-4">
                      <div>
                        <span className="text-[11px] font-medium uppercase tracking-[0.06em] text-[#D72D80]">
                          {cat.type || cat.name} • {catProducts.length} Products
                        </span>
                        <h2 className="font-serif text-2xl sm:text-3xl font-medium text-[#171717] mt-0.5">
                          {cat.name}
                        </h2>
                      </div>
                      <Link
                        href={`/${cat.slug}`}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#171717] hover:text-[#D72D80] transition-colors"
                      >
                        <span>View {cat.name} Page</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
                      {catProducts.map((product) => {
                        const img =
                          product.primaryImage ||
                          product.thumbnail ||
                          product.gallery?.[0]?.url ||
                          "/banner2.png";
                        return (
                          <Link
                            key={product._id}
                            href={`/${cat.slug}/${product.slug}`}
                            className="group rounded-xl bg-[#FFFFFF] border border-[#EAEAEA] hover:border-[#D72D80] hover:shadow-[0_6px_18px_rgba(23,23,23,0.07)] transition-all duration-200 overflow-hidden flex flex-col"
                          >
                            {/* Image */}
                            <div className="relative aspect-[4/3]  overflow-hidden">
                              <Image
                                src={img}
                                alt={product.name}
                                fill
                                sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                                className="object-contain p-2.5 group-hover:scale-105 transition-transform duration-500"
                              />
                              {/* Model code badge */}
                              {(product.modelCode || product.srNo) && (
                                <span className="absolute top-2 right-2 px-1.5 py-0.5 rounded-md bg-white/90 border border-[#EAEAEA] text-[9px] font-mono font-semibold text-[#777777] leading-none">
                                  {product.modelCode || product.srNo}
                                </span>
                              )}
                            </div>

                            {/* Content */}
                            <div className="px-3 pt-2.5 pb-3 flex-1 flex flex-col justify-between gap-2 bg-[#F5F3F2]">
                              <div>
                                <span className="text-[10px] font-semibold uppercase tracking-[0.05em] text-[#D72D80]">
                                  {product.brand || "JYOTI"}
                                </span>
                                <h3 className="text-[13px] font-semibold text-[#171717] group-hover:text-[#D72D80] transition-colors leading-snug mt-0.5 line-clamp-2">
                                  {product.name}
                                </h3>
                                {(product.shortDescription || product.description) && (
                                  <p className="text-[11px] text-[#888888] mt-1 line-clamp-1 leading-relaxed">
                                    {product.shortDescription || product.description}
                                  </p>
                                )}
                              </div>
                              <div className="pt-2 border-t border-[#F0F0F0] flex items-center justify-between">
                                <span className="text-[11px] font-medium text-[#555555]">View Details</span>
                                <ArrowUpRight className="w-3.5 h-3.5 text-[#D72D80] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                              </div>
                            </div>
                          </Link>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </section>
      </main>

      <FooterNew />
    </>
  );
}
