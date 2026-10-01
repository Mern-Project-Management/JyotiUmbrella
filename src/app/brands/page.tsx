"use client";

import Navbar from "@/components/Navbar";
import PageBanner from "@/components/PageBanner";
import FooterNew from "@/components/FooterNew";
import { Tag, Construction } from "lucide-react";
import Link from "next/link";

export default function BrandsPage() {
  return (
    <>
      <Navbar />
      
      <main className="min-h-screen bg-gradient-to-br from-zinc-100/80 via-white/60 to-zinc-50/80 backdrop-blur-sm">
        {/* Banner */}
        <PageBanner
          title="Jyoti Brand Portfolio"
          subtitle="Our Collections"
          description="Discover our range of umbrella brands, each designed for specific lifestyles and weather protection needs."
          breadcrumbItems={[{ label: "Brands" }]}
          icon={<Tag className="w-8 h-8 text-[#ed2690]" />}
          backgroundImage="/banner4.png"
        />

        {/* Coming Soon Section */}
        <section className="py-20 sm:py-32 px-5 text-center flex flex-col items-center">
          <div className="w-20 h-20 rounded-full bg-[#ed2690]/10 flex items-center justify-center mb-6">
            <Construction className="w-10 h-10 text-[#ed2690]" />
          </div>
          <h2 className="text-3xl sm:text-3xl font-black text-zinc-900 mb-4 tracking-tight">
            Coming Soon
          </h2>
          <p className="text-sm sm:text-sm text-zinc-600 mb-8 max-w-lg mx-auto leading-relaxed">
            We are currently curating and building out our dedicated brand portfolio pages. Check back soon to explore our premium collections in detail.
          </p>
          <Link 
            href="/"
            className="inline-flex items-center justify-center px-6 py-3 text-[13px] font-bold text-white bg-zinc-900 rounded-xl hover:bg-[#ed2690] transition-colors duration-300"
          >
            Return Home
          </Link>
        </section>
      </main>

      <FooterNew />
    </>
  );
}
