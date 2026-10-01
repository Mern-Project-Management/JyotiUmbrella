"use client";

import { useState } from "react";
import Link from "next/link";
import { PRODUCT_CATEGORIES } from "@/data/productCategoriesData";
import Navbar from "@/components/Navbar";
import PageBanner from "@/components/PageBanner";
import FooterNew from "@/components/FooterNew";
import { ArrowRight, Package, Filter } from "lucide-react";

import CategoryProductCard from "@/components/products/CategoryProductCard";

export default function ProductsPage() {
  const [selectedTag, setSelectedTag] = useState<string>("All");

  const tags = ["All", ...Array.from(new Set(PRODUCT_CATEGORIES.map((cat) => cat.tag)))];

  const filteredCategories =
    selectedTag === "All"
      ? PRODUCT_CATEGORIES
      : PRODUCT_CATEGORIES.filter((cat) => cat.tag === selectedTag);

  return (
    <>
      <Navbar />
      
      <main className="min-h-screen bg-gradient-to-b from-[#ded8e7] via-[#f5f2f8] to-[#ece7f2] relative overflow-hidden">
        {/* Atmospheric ambient glows matching the lavender studio banner & brand pink */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden select-none z-0">
          <div className="absolute top-[18%] right-[10%] w-[600px] h-[600px] bg-[#c3b8d2]/25 rounded-full blur-[130px]" />
          <div className="absolute top-[48%] left-[5%] w-[500px] h-[500px] bg-[#ed2690]/[0.035] rounded-full blur-[140px]" />
          <div className="absolute top-[78%] right-[12%] w-[550px] h-[550px] bg-[#beb2cd]/20 rounded-full blur-[130px]" />
        </div>

        {/* SVG Pattern Background */}
        <div className="absolute inset-0 opacity-[0.03] pointer-events-none text-zinc-900">
          <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="umbrella-pattern" x="0" y="0" width="200" height="200" patternUnits="userSpaceOnUse">
                {/* Minimalist umbrella silhouettes */}
                <path d="M50,80 Q50,60 60,50 Q70,40 80,40 Q90,40 100,50 Q110,60 110,80" 
                      fill="none" stroke="currentColor" strokeWidth="1.5" opacity="0.3"/>
                <line x1="80" y1="80" x2="80" y2="120" stroke="currentColor" strokeWidth="1.5" opacity="0.3"/>
                <path d="M150,120 Q150,100 160,90 Q170,80 180,80 Q190,80 200,90 Q210,100 210,120" 
                      fill="none" stroke="currentColor" strokeWidth="1.5" opacity="0.2"/>
                <line x1="180" y1="120" x2="180" y2="160" stroke="currentColor" strokeWidth="1.5" opacity="0.2"/>
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#umbrella-pattern)" />
          </svg>
        </div>

        {/* Banner */}
        <PageBanner
          title="Discover Our Umbrella Categories"
          subtitle="Product Collections"
          description="Engineered for every forecast. From automatic deployment to bespoke craftsmanship, explore our complete range of premium umbrella collections."
          breadcrumbItems={[{ label: "Products" }]}
          icon={<Package className="w-8 h-8 text-[#ed2690]" />}
          backgroundImage="/banner2.png"
        />

        {/* Filter Section */}
        <section className="px-[30px] lg:px-[50px] relative z-10">
          <div className="max-w-7xl mx-auto pt-16 lg:pt-20 pb-10 lg:pb-12">
            <div className="flex items-center gap-4 mb-6">
              <Filter className="w-5 h-5 text-[#ed2690]" />
              <span className="text-sm font-medium text-zinc-900 uppercase tracking-wider">
                Filter by Type
              </span>
            </div>
            <div className="flex flex-wrap gap-3">
              {tags.map((tag) => (
                <button
                  key={tag}
                  onClick={() => setSelectedTag(tag)}
                  className={`px-4 py-1.5 sm:px-5 sm:py-1.5 rounded-full text-[11px] sm:text-[12px] font-bold uppercase tracking-wider transition-all duration-300 ${
                    selectedTag === tag
                      ? "bg-[#ed2690] text-white shadow-md shadow-[#ed2690]/25 scale-[1.02]"
                      : "bg-white/80 backdrop-blur-sm text-zinc-600 hover:text-zinc-900 hover:bg-white border border-zinc-200/60 shadow-xs hover:shadow-sm"
                  }`}
                >
                  {tag}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Products Grid */}
        <section className="px-[30px] lg:px-[50px] pb-20 lg:pb-28 relative z-10">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[30px] lg:gap-[50px]">
              {filteredCategories.map((category, idx) => (
                <CategoryProductCard
                  key={category.id}
                  category={category}
                  index={idx}
                />
              ))}
            </div>
          </div>
        </section>

      </main>

      <FooterNew />
    </>
  );
}
