"use client";

import { useState } from "react";
import Link from "next/link";
import { PRODUCT_CATEGORIES } from "@/data/productCategoriesData";
import Navbar from "@/components/Navbar";
import Breadcrumbs from "@/components/Breadcrumbs";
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
      
      <main className="min-h-screen bg-gradient-to-br from-zinc-50 via-white to-zinc-100 pt-20">
        {/* Breadcrumbs */}
        <Breadcrumbs items={[{ label: "Products" }]} />

        {/* Hero Section */}
        <section className="py-16 px-6 md:px-12">
          <div className="max-w-7xl mx-auto">
            <div className="flex items-center gap-3 mb-6">
              <Package className="w-8 h-8 text-[#ed2690]" />
              <span className="text-xs font-mono tracking-[0.3em] uppercase text-zinc-500 font-bold">
                Product Collections
              </span>
            </div>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-black text-zinc-900 mb-6 leading-tight">
              Discover Our
              <br />
              <span className="text-[#ed2690]">Umbrella Categories</span>
            </h1>
            <p className="text-lg text-zinc-600 max-w-2xl leading-relaxed">
              Engineered for every forecast. From automatic deployment to
              bespoke craftsmanship, explore our complete range of premium
              umbrella collections.
            </p>
          </div>
        </section>

        {/* Filter Section */}
        <section className="px-6 md:px-12 mb-12">
          <div className="max-w-7xl mx-auto">
            <div className="flex items-center gap-4 mb-8">
              <Filter className="w-5 h-5 text-zinc-400" />
              <span className="text-sm font-semibold text-zinc-700 uppercase tracking-wider">
                Filter by Type
              </span>
            </div>
            <div className="flex flex-wrap gap-3">
              {tags.map((tag) => (
                <button
                  key={tag}
                  onClick={() => setSelectedTag(tag)}
                  className={`px-6 py-2.5 rounded-full text-sm font-semibold uppercase tracking-wider transition-all duration-300 ${
                    selectedTag === tag
                      ? "bg-[#ed2690] text-white shadow-lg scale-105"
                      : "bg-white text-zinc-700 hover:bg-zinc-100 border border-zinc-200"
                  }`}
                >
                  {tag}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Products Grid */}
        <section className="px-6 md:px-12 pb-24">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredCategories.map((category) => (
                <Link
                  href={`/products/${category.slug}`}
                  key={category.id}
                  className="group relative bg-white rounded-2xl overflow-hidden border border-zinc-200 hover:border-[#ed2690] transition-all duration-500 hover:shadow-2xl hover:-translate-y-2"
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
                      <span className="text-xs font-mono font-bold text-zinc-900">
                        {category.id}
                      </span>
                    </div>
                    <div className="absolute bottom-4 left-4">
                      <span className="inline-block px-3 py-1 rounded-full bg-white text-[#ed2690] text-xs font-bold uppercase">
                        {category.tag}
                      </span>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-6">
                    <h3 className="text-2xl font-bold text-zinc-900 mb-2 group-hover:text-[#ed2690] transition-colors">
                      {category.name}
                    </h3>
                    <p className="text-sm font-mono uppercase tracking-wider text-zinc-500 mb-3">
                      {category.headline}
                    </p>
                    <p className="text-sm text-zinc-600 leading-relaxed mb-4">
                      {category.description}
                    </p>

                    {/* Specs */}
                    <div className="space-y-2 mb-4">
                      {category.specs.slice(0, 2).map((spec, idx) => (
                        <div
                          key={idx}
                          className="flex items-center gap-2 text-xs text-zinc-500"
                        >
                          <div className="w-1.5 h-1.5 rounded-full bg-[#ed2690]" />
                          <span>{spec}</span>
                        </div>
                      ))}
                    </div>

                    {/* Footer */}
                    <div className="flex items-center justify-between pt-4 border-t border-zinc-100">
                      <span className="text-sm font-semibold text-zinc-700">
                        {category.productCount} Products
                      </span>
                      <div className="flex items-center gap-2 text-[#ed2690] font-semibold text-sm group-hover:gap-3 transition-all">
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
        <section className="px-6 md:px-12 pb-24">
          <div className="max-w-4xl mx-auto text-center bg-gradient-to-br from-[#ed2690] to-[#c71f7a] rounded-3xl p-12 text-white">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Need Help Choosing?
            </h2>
            <p className="text-lg opacity-90 mb-8">
              Our experts are ready to guide you to the perfect umbrella for your
              needs.
            </p>
            <Link
              href="/#cta"
              className="inline-flex items-center gap-2 px-8 py-4 bg-white text-[#ed2690] rounded-full font-bold uppercase tracking-wider hover:bg-zinc-100 transition-all"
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
