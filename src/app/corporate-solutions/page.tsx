"use client";

import Navbar from "@/components/Navbar";
import FooterNew from "@/components/FooterNew";

export default function CorporateSolutionsPage() {
  return (
    <div className="relative min-h-screen bg-white text-gray-900 selection:bg-[#ed2690] selection:text-white flex flex-col overflow-x-hidden">
      <Navbar />

      <main className="flex-grow flex items-center justify-center py-32 px-4 relative z-10">
        <div className="text-center max-w-2xl mx-auto">
          <h1 className="text-3xl md:text-3xl font-bold tracking-tighter mb-4">
            Coming <span className="text-[#ed2690]">Soon</span>
          </h1>
          <p className="text-gray-600 text-base md:text-sm">
            We are crafting an exceptional corporate solutions experience. Check back soon for premium, customized umbrellas tailored to elevate your brand.
          </p>
        </div>
      </main>

      <FooterNew />
    </div>
  );
}
