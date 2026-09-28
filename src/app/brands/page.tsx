"use client";

import Navbar from "@/components/Navbar";
import PageBanner from "@/components/PageBanner";
import FooterNew from "@/components/FooterNew";
import InquireButton from "@/components/ui/InquireButton";
import { Tag, Star, TrendingUp } from "lucide-react";
import Image from "next/image";

export default function BrandsPage() {
  const brands = [
    {
      id: 1,
      name: "Jyoti Premium",
      tagline: "Luxury Crafted Umbrellas",
      description: "Our flagship premium line featuring Italian craftsmanship and bespoke materials.",
      color: "from-amber-600 to-amber-800",
    },
    {
      id: 2,
      name: "Jyoti Pro",
      tagline: "Professional Weather Protection",
      description: "Engineered for business professionals with windproof and auto-open technology.",
      color: "from-blue-600 to-blue-800",
    },
    {
      id: 3,
      name: "Jyoti Sport",
      tagline: "Built for the Outdoors",
      description: "Golf umbrellas and outdoor protection with maximum coverage and durability.",
      color: "from-green-600 to-green-800",
    },
    {
      id: 4,
      name: "Jyoti Compact",
      tagline: "Everyday Carry Essentials",
      description: "Ultra-lightweight, foldable designs perfect for daily commuters.",
      color: "from-[#ed2690] to-[#c71f7a]",
    },
  ];

  return (
    <>
      <Navbar />
      
      <main className="min-h-screen bg-gradient-to-br from-zinc-100/80 via-white/60 to-zinc-50/80 backdrop-blur-sm">
        {/* Banner */}
        <PageBanner
          title="Jyoti Brand Portfolio"
          subtitle="Our Collections"
          description="Discover our range of umbrella brands, each designed for specific lifestyles and weather protection needs. From premium luxury to everyday essentials."
          breadcrumbItems={[{ label: "Brands" }]}
          icon={<Tag className="w-8 h-8 text-[#ed2690]" />}
          backgroundImage="/banner4.png"
        />

        {/* Brands Grid */}
        <section className="px-[30px] lg:px-[50px] mb-[30px] lg:mb-[50px]">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-[30px] lg:gap-[50px]">
              {brands.map((brand) => (
                <div
                  key={brand.id}
                  className="group relative bg-white/40 backdrop-blur-md rounded-3xl overflow-hidden border border-white/60 hover:shadow-2xl transition-all duration-500"
                >
                  <div className={`h-48 bg-gradient-to-br ${brand.color} relative`}>
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                    <div className="absolute top-6 right-6 w-12 h-12 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center">
                      <Star className="w-6 h-6 text-white" />
                    </div>
                  </div>

                  <div className="p-[30px] lg:p-[50px]">
                    <h3 className="text-3xl font-light text-zinc-900 mb-2 tracking-tight">
                      {brand.name}
                    </h3>
                    <p className="text-sm font-mono uppercase tracking-wider text-zinc-400 mb-4 font-light">
                      {brand.tagline}
                    </p>
                    <p className="text-zinc-600 leading-relaxed mb-6 font-light">
                      {brand.description}
                    </p>
                    <InquireButton
                      href="/products"
                      text="Explore Collection"
                      variant="pink"
                      size="sm"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <FooterNew />
    </>
  );
}
