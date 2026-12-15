"use client";

import { useState, useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import PageBanner from "@/components/PageBanner";
import FooterNew from "@/components/FooterNew";
import InquireButton from "@/components/ui/InquireButton";
import { PRODUCT_CATEGORIES } from "@/data/productCategoriesData";
import { getProductsByCategory, ALL_PRODUCTS } from "@/data/productsData";
import { getCategoryDetails } from "@/data/categoryDetailsData";
import {
  Search,
  ChevronDown,
  ChevronUp,
  Download,
  Send,
  Package,
} from "lucide-react";

interface CategoryCatalogPageContentProps {
  categorySlug: string;
}

export default function CategoryCatalogPageContent({
  categorySlug,
}: CategoryCatalogPageContentProps) {
  // 1. Fetch category metadata
  const category =
    PRODUCT_CATEGORIES.find((c) => c.slug === categorySlug) || {
      id: "01",
      name: "Umbrella Collection",
      slug: categorySlug,
      headline: "Engineered Storm Protection",
      description: "High-performance umbrellas engineered with premium materials and aerodynamic designs.",
      productCount: 12,
      tag: "Engineered",
      link: `/products/${categorySlug}`,
      images: {
        duo: `/images/products/categories/${categorySlug}/duo.jpg`,
        open: `/images/products/categories/${categorySlug}/open.jpg`,
        closed: `/images/products/categories/${categorySlug}/closed.jpg`,
      },
      gallery: [],
      specs: ["Aerospace Materials", "Teflon™ Coated", "Wind Tunnel Tested"],
      theme: { color: "#ed2690", scale: 0.85, metalness: 0.2, roughness: 0.4 },
    };

  // 2. Fetch products for this category (fallback to all products if none found)
  const categoryProducts = useMemo(() => {
    const list = getProductsByCategory(categorySlug);
    if (list.length > 0) return list;
    return ALL_PRODUCTS.slice(0, 9);
  }, [categorySlug]);

  // 3. Fetch category in-depth guide and FAQs
  const categoryDetails = getCategoryDetails(categorySlug);

  // Search query state
  const [searchQuery, setSearchQuery] = useState("");

  // Pagination state
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 9;

  // In-depth description expand/collapse state
  const [isDescriptionExpanded, setIsDescriptionExpanded] = useState(false);

  // Filter products by search query
  const filteredProducts = useMemo(() => {
    if (!searchQuery.trim()) return categoryProducts;
    const q = searchQuery.toLowerCase().trim();
    return categoryProducts.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.id.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.form.toLowerCase().includes(q)
    );
  }, [searchQuery, categoryProducts]);

  // Pagination calculations
  const totalItems = filteredProducts.length;
  const totalPages = Math.ceil(totalItems / itemsPerPage) || 1;
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = Math.min(startIndex + itemsPerPage, totalItems);
  const currentProducts = filteredProducts.slice(startIndex, endIndex);

  // Handle page change
  const handlePageChange = (newPage: number) => {
    if (newPage >= 1 && newPage <= totalPages) {
      setCurrentPage(newPage);
      const catalogEl = document.getElementById("catalog-section");
      if (catalogEl) {
        catalogEl.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }
  };

  // Product detail link helper
  const getProductHref = (slug: string) => {
    return `/${categorySlug}/${slug}`;
  };

  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-[#f8f9fa] text-zinc-900">
        {/* 1. Page Header Hero Banner (Exact Hyginelab Layout) */}
        <PageBanner
          title={category.name}
          subtitle={`${category.headline} • Category ${category.id}`}
          description={category.description}
          breadcrumbItems={[
            { label: "Products", href: "/products" },
            { label: category.name },
          ]}
          icon={<Package className="w-8 h-8 text-[#ed2690]" />}
          backgroundImage="/banner2.png"
        />

        {/* Main Content Container matching Hyginelab container py-5 */}
        <div id="catalog-section" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
          
          {/* 2. Catalog Control Bar */}
          <div className="bg-white p-3.5 sm:p-5 rounded-2xl shadow-sm border border-zinc-200/80 mb-6 sm:mb-8">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4">
              <div>
                <div className="flex items-center gap-2 mb-1.5 flex-wrap">
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] sm:text-[11px] font-bold text-white bg-[#ed2690] shadow-xs uppercase tracking-wider">
                    Jyoti Brand
                  </span>
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] sm:text-[11px] font-bold text-white bg-zinc-800 shadow-xs uppercase tracking-wider">
                    {totalItems} Products
                  </span>
                </div>
                <h2 className="text-lg sm:text-xl font-bold text-zinc-900 mb-0 leading-tight">
                  {category.name} Catalog
                </h2>
              </div>

              <div className="text-left md:text-right mt-1 md:mt-0">
                <span className="text-zinc-500 text-[11px] sm:text-xs font-semibold block">
                  Showing{" "}
                  <span className="text-[#ed2690] font-bold">
                    {totalItems > 0 ? startIndex + 1 : 0}–{endIndex}
                  </span>{" "}
                  of {totalItems}
                  <span className="hidden sm:inline">
                    {" "}
                    (Page {currentPage} of {totalPages})
                  </span>
                </span>
              </div>
            </div>

            {/* Search Input with Clear Button */}
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                <Search className="h-3.5 w-3.5 text-zinc-400" />
              </div>
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setCurrentPage(1);
                }}
                placeholder={`Search ${category.name} by model name, code, or feature...`}
                className="w-full pl-9 pr-4 py-2 bg-zinc-50 hover:bg-zinc-100/70 focus:bg-white text-zinc-900 text-[12px] sm:text-[13px] rounded-xl border border-zinc-200/90 focus:border-[#ed2690] focus:ring-2 focus:ring-[#ed2690]/20 transition-all outline-none"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-[10px] sm:text-[11px] text-zinc-400 hover:text-zinc-700 font-bold uppercase tracking-wider"
                >
                  Clear
                </button>
              )}
            </div>
          </div>

          {/* 3. Product Cards Grid (3 Columns matching Hyginelab col-12 col-sm-6 col-lg-4) */}
          {currentProducts.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 mb-8 sm:mb-10">
              {currentProducts.map((product) => (
                <div
                  key={product.id}
                  className="group relative bg-white rounded-[20px] sm:rounded-[16px] p-3.5 sm:p-4 border border-zinc-200/80 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1 flex flex-col justify-between"
                >
                  {/* Full Card Clickable Area */}
                  <Link 
                    href={getProductHref(product.slug)} 
                    className="absolute inset-0 z-0" 
                    aria-label={`View ${product.name} specifications`} 
                  />

                  {/* 1. Image Container with Internal Padding & Clean Rounded Corners */}
                  <div className="pointer-events-none">
                    <div className="relative w-full aspect-[4/3] rounded-[12px] sm:rounded-[10px] overflow-hidden bg-gradient-to-b from-[#eeeaf3] to-[#e4dfea]">
                      <div className="block w-full h-full relative">
                        <Image
                          src={product.images[0]?.src || `/images/products/categories/${categorySlug}/duo.jpg`}
                          alt={product.name}
                          fill
                          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                          className="object-contain object-center group-hover:scale-105 transition-transform duration-500 ease-out"
                        />
                      </div>

                      {/* Top-Right Pill Badge (Brand instead of Category) */}
                      <div className="absolute top-3 right-3 bg-white/95 backdrop-blur-md rounded-xl px-3 py-1.5 flex items-center justify-center shadow-sm border border-black/5 z-10">
                        <span className="text-[9px] sm:text-[10px] font-bold uppercase tracking-wider text-[#ed2690] leading-none mt-[1px]">
                          {product.brand}
                        </span>
                      </div>

                      {/* Top-Left Code Tag */}
                      <span className="absolute top-3 left-3 bg-zinc-900/95 text-white font-mono text-[9px] sm:text-[10px] font-bold px-2 py-1 rounded-md shadow-xs z-10">
                        {product.id}
                      </span>
                    </div>

                    {/* 2. Text Content Area */}
                    <div className="pt-3 sm:pt-4">
                      <h3 className="text-[15px] sm:text-[16px] font-bold text-zinc-900 group-hover:text-[#ed2690] transition-colors leading-snug line-clamp-1">
                        {product.name}
                      </h3>

                      <p className="text-[11px] sm:text-[12px] text-slate-500 leading-relaxed line-clamp-2 mt-1 font-normal mb-3">
                        {product.description}
                      </p>

                      {/* Specification Pills */}
                      <div className="flex flex-wrap gap-1.5 mb-2">
                        <span className="px-1.5 py-0.5 rounded bg-zinc-100 text-zinc-600 text-[10px] font-medium border border-zinc-200/60">
                          Folded: {product.specs.foldedLength}
                        </span>
                        <span className="px-1.5 py-0.5 rounded bg-zinc-100 text-zinc-600 text-[10px] font-medium border border-zinc-200/60">
                          Weight: {product.specs.weight}
                        </span>
                        <span className="px-1.5 py-0.5 rounded bg-zinc-100 text-zinc-600 text-[10px] font-medium border border-zinc-200/60">
                          Arc: {product.specs.openDiameter}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* 3. Card Footer with Action Buttons */}
                  <div className="pt-2 relative z-10">
                    <div className="border-t border-slate-100 mb-2.5 pointer-events-none" />
                    <div className="flex items-center justify-between gap-2">
                      <InquireButton
                        href={getProductHref(product.slug)}
                        text="View Specs"
                        variant="dark"
                        size="sm"
                      />
                      <InquireButton
                        href={`/contact-us?subject=Commercial Quote for ${encodeURIComponent(product.name)} (${product.id})`}
                        text="Quote"
                        icon={Send}
                        variant="pink"
                        size="sm"
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="bg-white rounded-2xl p-12 text-center border border-zinc-200 mb-8">
              <Package className="w-12 h-12 text-zinc-300 mx-auto mb-3" />
              <h3 className="text-lg font-bold text-zinc-800 mb-1">No products found</h3>
              <p className="text-zinc-500 text-sm mb-4">
                No {category.name} models matched your query &quot;{searchQuery}&quot;.
              </p>
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                className="px-4 py-2 bg-zinc-900 text-white text-xs font-bold rounded-xl hover:bg-[#ed2690] transition-colors"
              >
                Clear Search Filter
              </button>
            </div>
          )}

          {/* 4. Pagination Component */}
          {totalPages > 1 && (
            <div className="flex flex-col sm:flex-row justify-center items-center gap-2 my-6 sm:my-8">
              <button
                type="button"
                disabled={currentPage === 1}
                onClick={() => handlePageChange(currentPage - 1)}
                className="px-4 py-1.5 rounded-full border border-zinc-300 text-xs sm:text-sm font-bold text-zinc-700 hover:bg-zinc-100 disabled:opacity-40 disabled:cursor-not-allowed transition-all"
              >
                « Previous
              </button>

              <div className="flex gap-2 flex-wrap justify-center">
                {Array.from({ length: totalPages }, (_, i) => i + 1).map((pageNum) => (
                  <button
                    key={pageNum}
                    type="button"
                    onClick={() => handlePageChange(pageNum)}
                    className={`w-9 h-9 rounded-full text-xs sm:text-sm font-bold transition-all ${
                      currentPage === pageNum
                        ? "bg-[#ed2690] text-white shadow-md shadow-[#ed2690]/25 scale-105"
                        : "bg-white text-zinc-700 border border-zinc-300 hover:bg-zinc-100"
                    }`}
                  >
                    {pageNum}
                  </button>
                ))}
              </div>

              <button
                type="button"
                disabled={currentPage === totalPages}
                onClick={() => handlePageChange(currentPage + 1)}
                className="px-4 py-1.5 rounded-full border border-zinc-300 text-xs sm:text-sm font-bold text-zinc-700 hover:bg-zinc-100 disabled:opacity-40 disabled:cursor-not-allowed transition-all"
              >
                Next »
              </button>
            </div>
          )}

          {/* 5. "About [Category]" / Technical Overview Block */}
          <div className="p-4 sm:p-6 bg-zinc-50 rounded-2xl border border-zinc-200 shadow-sm mb-6 sm:mb-8">
            <div className="flex items-center gap-2 mb-3 flex-wrap">
              <span className="px-3 py-1 rounded-full text-xs font-semibold text-white bg-[#ed2690]">
                Jyoti Brand
              </span>
              <span className="px-3 py-1 rounded-full text-xs font-semibold text-white bg-zinc-900">
                Technical Overview
              </span>
            </div>
            <h3 className="text-xl sm:text-2xl font-bold text-zinc-900 mb-2">
              About {category.name}
            </h3>
            <p className="text-zinc-600 text-sm sm:text-base leading-relaxed mb-0 font-normal">
              {categoryDetails.about}
            </p>
          </div>

          {/* 6. In-Depth Category Description & Technical Guide with Expandable "Show More" */}
          <div className="bg-white p-5 sm:p-8 rounded-2xl shadow-sm border border-zinc-200 mb-6 sm:mb-8 relative">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 mb-4 border-b border-zinc-100 pb-3">
              <h3 className="text-lg sm:text-xl font-bold text-zinc-900 mb-0">
                {categoryDetails.inDepthTitle}
              </h3>
              <span className="px-3 py-1 rounded-full text-xs font-semibold text-[#ed2690] bg-pink-50 border border-pink-200 shrink-0">
                Jyoti Brand Guide
              </span>
            </div>

            {/* Collapsible Content with gradient fade overlay */}
            <div
              className={`transition-all duration-500 overflow-hidden relative ${
                isDescriptionExpanded ? "max-h-none" : "max-h-[220px]"
              }`}
            >
              <div className="text-zinc-600 text-sm leading-relaxed space-y-4 font-normal">
                {categoryDetails.inDepthParagraphs.map((para, idx) => (
                  <p key={idx}>{para}</p>
                ))}
              </div>

              {/* Gradient Fade Overlay */}
              {!isDescriptionExpanded && (
                <div className="h-24 bg-gradient-to-t from-white via-white/80 to-transparent pointer-events-none absolute bottom-0 left-0 w-full" />
              )}
            </div>

            {/* Toggle Button */}
            <div className="text-center pt-3 border-t border-zinc-100 mt-4 relative z-10">
              <button
                type="button"
                onClick={() => setIsDescriptionExpanded(!isDescriptionExpanded)}
                className={`inline-flex items-center gap-2 px-5 py-2 rounded-full text-xs sm:text-sm font-bold transition-all shadow-xs ${
                  isDescriptionExpanded
                    ? "bg-pink-50 text-[#ed2690] border border-pink-200"
                    : "bg-white text-[#ed2690] border border-[#ed2690] hover:bg-[#ed2690] hover:text-white"
                }`}
              >
                <span>
                  {isDescriptionExpanded
                    ? "Show Less Description"
                    : "Show More Description & Technical Details"}
                </span>
                {isDescriptionExpanded ? (
                  <ChevronUp className="w-4 h-4" />
                ) : (
                  <ChevronDown className="w-4 h-4" />
                )}
              </button>
            </div>
          </div>

          {/* 7. Frequently Asked Questions (2-Column Grid) */}
          <div className="bg-zinc-50 p-5 sm:p-8 rounded-2xl border border-zinc-200 shadow-sm mb-6 sm:mb-8">
            <div className="text-center mb-6 sm:mb-8">
              <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold text-white bg-zinc-800 mb-2">
                {category.name} FAQs
              </span>
              <h3 className="text-xl sm:text-2xl font-bold text-zinc-900 mb-0">
                Frequently Asked Questions
              </h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {categoryDetails.faqs.map((faq, idx) => (
                <div
                  key={idx}
                  className="p-4 sm:p-5 bg-white rounded-xl border border-zinc-200/80 shadow-xs h-full flex flex-col justify-between"
                >
                  <div>
                    <h4 className="font-bold text-zinc-900 text-sm sm:text-base mb-2 leading-snug">
                      Q: {faq.question}
                    </h4>
                    <p className="text-zinc-600 text-xs sm:text-sm leading-relaxed mb-0 font-normal">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* 8. Bottom Commercial CTA Banner */}
          <div className="p-6 sm:p-10 rounded-2xl bg-[#1a204c] text-white text-center shadow-xl relative overflow-hidden mb-6">
            <div className="relative z-10 max-w-2xl mx-auto">
              <h3 className="text-xl sm:text-2xl md:text-3xl font-bold text-white mb-2">
                Need Technical Specifications or Bulk Wholesale Rates?
              </h3>
              <p className="text-zinc-300 text-xs sm:text-sm mb-6 font-normal">
                Download our complete Jyoti Brand official catalog or contact our commercial sales team.
              </p>

              <div className="flex flex-col sm:flex-row justify-center items-center gap-3">
                <InquireButton
                  href="/contact-us?subject=Catalog Download Request"
                  text="Download Official Catalog PDF"
                  icon={Download}
                  variant="white"
                  size="md"
                />

                <InquireButton
                  href="/contact-us"
                  text="Request Commercial Quote"
                  variant="pink"
                  size="md"
                />
              </div>
            </div>
          </div>

        </div>
      </main>

      <FooterNew />
    </>
  );
}
