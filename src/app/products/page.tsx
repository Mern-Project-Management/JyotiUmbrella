"use client";

import { useState } from "react";
import Link from "next/link";
import { PRODUCT_CATEGORIES } from "@/data/productCategoriesData";
import Navbar from "@/components/Navbar";
import PageBanner from "@/components/PageBanner";
import FooterNew from "@/components/FooterNew";
import { ArrowRight, Package, Filter } from "lucide-react";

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
      
      <main className="min-h-screen bg-[#dacfc5] relative overflow-hidden">
        {/* SVG Pattern Background */}
        <div className="absolute inset-0 opacity-5 pointer-events-none">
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
          icon={<Package className="w-8 h-8 text-[#7faa8a]" />}
        />

        {/* Filter Section */}
        <section className="px-[30px] lg:px-[50px] mb-[30px] lg:mb-[50px] relative z-10">
          <div className="max-w-7xl mx-auto">
            <div className="flex items-center gap-4 mb-6">
              <Filter className="w-5 h-5 text-[#7faa8a]" />
              <span className="text-sm font-light text-zinc-900 uppercase tracking-wider">
                Filter by Type
              </span>
            </div>
            <div className="flex flex-wrap gap-3">
              {tags.map((tag) => (
                <button
                  key={tag}
                  onClick={() => setSelectedTag(tag)}
                  className={`px-5 py-2 sm:px-6 sm:py-2.5 rounded-full text-xs sm:text-sm font-light uppercase tracking-wider transition-all duration-300 ${
                    selectedTag === tag
                      ? "bg-[#7faa8a] text-white shadow-lg scale-105"
                      : "bg-white/60 backdrop-blur-sm text-zinc-900 hover:bg-white border border-white/40"
                  }`}
                >
                  {tag}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Products Grid */}
        <section className="px-[30px] lg:px-[50px] mb-[30px] lg:mb-[50px] relative z-10">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[30px] lg:gap-[50px]">
              {filteredCategories.map((category) => (
                <Link
                  href={`/products/${category.slug}`}
                  key={category.id}
                  className="group relative bg-white/60 backdrop-blur-md rounded-2xl overflow-hidden border border-white/60 hover:border-[#7faa8a] transition-all duration-500 hover:shadow-2xl hover:-translate-y-2"
                >
                  {/* Color Preview Bar */}
                  <div
                    className="h-48 w-full relative overflow-hidden"
                    style={{
                      background: `linear-gradient(135deg, ${category.theme.color} 0%, ${category.theme.color}dd 100%)`,
                    }}
                  >
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                    <div className="absolute top-4 right-4 px-3 py-1 rounded-full bg-white/90 backdrop-blur-sm">
                      <span className="text-xs font-mono font-light text-zinc-900">
                        {category.id}
                      </span>
                    </div>
                    <div className="absolute bottom-4 left-4">
                      <span className="inline-block px-3 py-1 rounded-full bg-white/90 text-[#7faa8a] text-xs font-light uppercase backdrop-blur-sm">
                        {category.tag}
                      </span>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-6 sm:p-[30px]">
                    <h3 className="text-2xl font-light text-zinc-900 mb-2 group-hover:text-[#7faa8a] transition-colors tracking-tight">
                      {category.name}
                    </h3>
                    <p className="text-sm font-mono uppercase tracking-wider text-zinc-400 mb-3 font-light">
                      {category.headline}
                    </p>
                    <p className="text-sm text-zinc-700 leading-relaxed mb-4 font-light">
                      {category.description}
                    </p>

                    {/* Specs */}
                    <div className="space-y-2 mb-4">
                      {category.specs.slice(0, 2).map((spec, idx) => (
                        <div
                          key={idx}
                          className="flex items-center gap-2 text-xs text-zinc-600 font-light"
                        >
                          <div className="w-1.5 h-1.5 rounded-full bg-[#ce615b]" />
                          <span>{spec}</span>
                        </div>
                      ))}
                    </div>

                    {/* Footer */}
                    <div className="flex items-center justify-between pt-4 border-t border-zinc-200/50">
                      <span className="text-sm font-light text-zinc-700">
                        {category.productCount} Products
                      </span>
                      <div className="flex items-center gap-2 text-[#7faa8a] font-light text-sm group-hover:gap-3 transition-all">
                        <span>Explore</span>
                        <ArrowRight className="w-4 h-4" />
                      </div>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="px-[30px] lg:px-[50px] mb-[30px] lg:mb-[50px] relative z-10">
          <div className="max-w-4xl mx-auto text-center bg-white/40 backdrop-blur-md rounded-3xl p-[30px] lg:p-[50px] border border-white/60">
            <h2 className="text-3xl md:text-4xl font-light text-zinc-900 mb-4 tracking-tight">
              Need Help Choosing?
            </h2>
            <p className="text-lg text-zinc-700 mb-8 font-light">
              Our experts are ready to guide you to the perfect umbrella for your
              needs.
            </p>
            <Link
              href="/#cta"
              className="inline-flex items-center gap-2 px-8 py-4 bg-[#7faa8a] text-white rounded-full font-light uppercase tracking-wider hover:bg-[#6d9479] transition-all shadow-lg"
            >
              Contact Us
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </section>
      </main>

      <FooterNew />
    </>
  );
}
