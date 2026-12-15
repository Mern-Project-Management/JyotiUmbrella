"use client";

import { useState } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import PageBanner from "@/components/PageBanner";
import FooterNew from "@/components/FooterNew";
import InquireButton from "@/components/ui/InquireButton";
import { ProductItem } from "@/data/productsData";
import { Package, ChevronDown, Send, Sparkles } from "lucide-react";

interface BrandCategoryPageContentProps {
  brandName: string;
  categoryName?: string;
  products: ProductItem[];
}

export default function BrandCategoryPageContent({
  brandName,
  categoryName,
  products,
}: BrandCategoryPageContentProps) {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const featuredImage =
    products[0]?.images.length > 1
      ? products[0]?.images[1]?.src
      : products[0]?.images[0]?.src || "/banner2.png";

  const title = categoryName
    ? `${brandName} — ${categoryName}`
    : brandName;

  const uniqueSpecs = Array.from(new Set(products.map((p) => p.spec)));
  const uniqueFabrics = Array.from(new Set(products.map((p) => p.fabric)));

  const faqs = [
    {
      question: `What umbrella types are available in ${title}?`,
      answer: `Our ${title} collection includes ${products.length} models featuring ${uniqueSpecs.join(", ")} constructions.`,
    },
    {
      question: `What fabrics and coatings are used in ${title}?`,
      answer: `Models in this collection are crafted with ${uniqueFabrics.join(", ")} for reliable rain and UV protection.`,
    },
    {
      question: "Can we order wholesale or custom-branded umbrellas?",
      answer:
        "Yes, we support wholesale bulk orders and custom logo printing across our ESERIES and ARYA BY VEVEY collections. Use the quote button below to request pricing.",
    },
  ];

  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-gradient-to-b from-[#ded8e7] via-[#f5f2f8] to-[#ece7f2] relative overflow-hidden">
        <PageBanner
          title={title}
          subtitle={categoryName ? `${brandName} Collection` : "Brand Collection"}
          description={`Explore ${products.length} ${title} umbrella models engineered for durability, style, and everyday weather protection.`}
          breadcrumbItems={
            categoryName
              ? [
                  { label: "Products", href: "/products" },
                  { label: brandName, href: `/brands/${brandName.toLowerCase().replace(/\s+/g, "-")}` },
                  { label: categoryName },
                ]
              : [
                  { label: "Products", href: "/products" },
                  { label: brandName },
                ]
          }
          icon={<Package className="w-8 h-8 text-[#ed2690]" />}
          backgroundImage="/banner2.png"
        />

        {/* Related Image & Details Section */}
        <section className="px-[30px] lg:px-[50px] pt-12 lg:pt-16 pb-10 relative z-10">
          <div className="max-w-7xl mx-auto bg-white/95 backdrop-blur-sm rounded-3xl border border-zinc-200/80 p-6 sm:p-10 shadow-xs grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5">
              <div className="relative w-full h-[300px] sm:h-[340px] rounded-2xl bg-zinc-50 border border-zinc-200/60 overflow-hidden p-[3px]">
                <img
                  src={featuredImage}
                  alt={title}
                  className="w-full h-full object-contain"
                />
              </div>
            </div>
            <div className="lg:col-span-7 space-y-4">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#ed2690]/10 text-[#ed2690] text-xs font-bold uppercase tracking-wider">
                <Sparkles className="w-3.5 h-3.5" />
                {categoryName ? `${brandName} • ${categoryName}` : brandName}
              </span>
              <h2 className="text-2xl sm:text-3xl font-black text-zinc-900 tracking-tight">
                {title} Collection
              </h2>
              <p className="text-sm text-zinc-600 leading-relaxed">
                Discover our {title} range featuring {products.length} factory-direct models. Built with{" "}
                {uniqueFabrics.slice(0, 3).join(", ")} and {uniqueSpecs.join(", ")} frames for dependable performance.
              </p>
              <div className="flex flex-wrap gap-2 pt-2">
                {uniqueSpecs.map((spec) => (
                  <span
                    key={spec}
                    className="px-3 py-1 rounded-lg bg-zinc-100 text-zinc-700 text-xs font-semibold"
                  >
                    {spec}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Products List */}
        <section className="px-[30px] lg:px-[50px] py-8 relative z-10">
          <div className="max-w-7xl mx-auto">
            <h3 className="text-xl sm:text-2xl font-black text-zinc-900 mb-6">
              Products ({products.length})
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7">
              {products.map((product) => (
                <Link
                  key={product.id}
                  href={`/products/${product.slug}`}
                  className="group relative self-start bg-white/95 backdrop-blur-sm rounded-2xl border border-zinc-200/80 overflow-hidden shadow-xs hover:shadow-xl hover:shadow-zinc-900/5 hover:-translate-y-1 transition-all duration-300 flex flex-col"
                >
                  <div className="relative w-full h-[350px] p-[3px] bg-gradient-to-b from-zinc-50 to-zinc-100/70 overflow-hidden">
                    <img
                      src={product.images.length > 1 ? product.images[1]?.src : product.images[0]?.src}
                      alt={product.name}
                      className={`w-full h-full object-contain transition-all duration-500 ${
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
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="px-[30px] lg:px-[50px] py-12 relative z-10">
          <div className="max-w-4xl mx-auto">
            <h3 className="text-xl sm:text-2xl font-black text-zinc-900 mb-6 text-center">
              Frequently Asked Questions
            </h3>
            <div className="space-y-3">
              {faqs.map((faq, idx) => (
                <div
                  key={idx}
                  className="bg-white/95 rounded-2xl border border-zinc-200/80 overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                    className="w-full px-6 py-4 text-left flex items-center justify-between gap-4 font-bold text-sm text-zinc-900 cursor-pointer"
                  >
                    <span>{faq.question}</span>
                    <ChevronDown
                      className={`w-4 h-4 text-zinc-500 transition-transform ${
                        openFaq === idx ? "rotate-180 text-[#ed2690]" : ""
                      }`}
                    />
                  </button>
                  {openFaq === idx && (
                    <div className="px-6 pb-4 text-xs sm:text-sm text-zinc-600 leading-relaxed">
                      {faq.answer}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="px-[30px] lg:px-[50px] pb-20 pt-4 relative z-10">
          <div className="max-w-7xl mx-auto rounded-3xl bg-zinc-900 text-white p-8 sm:p-12 flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <h3 className="text-2xl sm:text-3xl font-black tracking-tight mb-2">
                Interested in {title}?
              </h3>
              <p className="text-sm text-zinc-300 max-w-xl">
                Request wholesale pricing, sample kits, or custom corporate branding for any model in this collection.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <InquireButton
                href={`/contact-us?subject=${encodeURIComponent(`Quote for ${title}`)}`}
                text="Request Commercial Quote"
                icon={Send}
                size="md"
                variant="pink"
              />
              <InquireButton
                href="/customize-umbrella"
                text="Customize With Logo"
                size="md"
                variant="white"
              />
            </div>
          </div>
        </section>
      </main>

      <FooterNew />
    </>
  );
}
