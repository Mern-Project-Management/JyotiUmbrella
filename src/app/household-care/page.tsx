// src/app/household-care/page.tsx
import React from "react";
import Link from "next/link";
import products from "@/data/products.json";
import Image from "next/image";

// Group products by their category (simple string)
const categories = products.reduce((acc: Record<string, any[]>, prod) => {
  const cat = prod.category || "Uncategorized";
  if (!acc[cat]) acc[cat] = [];
  acc[cat].push(prod);
  return acc;
}, {} as Record<string, any[]>);

// SEO metadata for the page
export const metadata = {
  title: "Household Care – Products",
  description: "Explore our household‑care products – cleaning, toilet cleaners, phenyl, and more.",
};

export default function HouseholdCarePage() {
  return (
    <section className="relative min-h-screen bg-[#040404] text-white py-16">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <h1 className="text-4xl font-black mb-12 text-center">Household Care Products</h1>
        {Object.entries(categories).map(([cat, items]) => (
          <div key={cat} className="mb-16">
            <h2 className="text-2xl font-bold mb-8" id={cat.replace(/\s+/g, "-").toLowerCase()}>"{cat}"</h2>
            <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
              {items.map((p) => (
                <Link key={p.id} href={`/household-care/${p.slug}`} className="group block bg-[#1a1a1a] rounded-lg overflow-hidden hover:shadow-xl transition-shadow">
                  <div className="relative w-full h-48">
                    <Image src={p.image} alt={p.name} fill className="object-cover group-hover:scale-105 transition-transform" />
                  </div>
                  <div className="p-4">
                    <h3 className="text-lg font-semibold mb-2 group-hover:text-[#ca8a04] transition-colors">{p.name}</h3>
                    <p className="text-sm text-gray-400 mb-2">{p.price}</p>
                    <p className="text-xs text-gray-500 line-clamp-2">{p.description}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
