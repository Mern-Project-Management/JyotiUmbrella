"use client";

import { useEffect, useState, useCallback } from "react";
import { Award } from "lucide-react";
import PageBanner from "@/components/PageBanner";
import type { BrandsPageContent } from "@/app/api/brands-page/route";
import type { BrandItem, BrandProduct } from "./types";
import BrandShowcaseSections from "./BrandShowcaseSections";
import BrandCollectionsSection from "./BrandCollectionsSection";
import BrandComparisonSection from "./BrandComparisonSection";
import BrandFaqSection from "./BrandFaqSection";
import BrandCtaSection from "./BrandCtaSection";

interface BrandsShowroomClientProps {
  brands: BrandItem[];
  products: BrandProduct[];
  pageContent: BrandsPageContent;
}

export default function BrandsShowroomClient({
  brands,
  products,
  pageContent,
}: BrandsShowroomClientProps) {
  const [activeBrandSlug, setActiveBrandSlug] = useState<string>(
    brands[0]?.slug || "eseries"
  );
  const [collectionTab, setCollectionTab] = useState<string>("all");

  // IntersectionObserver for active brand highlight
  useEffect(() => {
    const sections = document.querySelectorAll<HTMLElement>("[data-brand-section]");
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const slug = entry.target.getAttribute("data-brand-section");
            if (slug) setActiveBrandSlug(slug);
          }
        }
      },
      { rootMargin: "-35% 0px -45% 0px", threshold: 0.05 }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, [brands]);

  const scrollToBrand = useCallback((slug: string) => {
    const el = document.getElementById(`brand-${slug}`);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, []);

  const scrollToCollections = useCallback((brandSlug?: string) => {
    if (brandSlug) {
      setCollectionTab(brandSlug);
    }
    const el = document.getElementById("collections");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, []);

  const headingLines = (pageContent.heroHeading || "").split("\n");

  return (
    <main className="min-h-screen bg-zinc-950 text-white">
      {/* Banner */}
      <PageBanner
        title={headingLines.join(" ") || "Our Brands"}
        subtitle={pageContent.heroEyebrow || "House of Brands"}
        description={
          pageContent.heroDescription ||
          "Discover the specialized umbrella collections engineered under the Jyoti Umbrella."
        }
        breadcrumbItems={[{ label: "Brands" }]}
        icon={<Award className="w-8 h-8 text-[#ed2690]" />}
        backgroundImage="/banner1.png"
      />

      {/* SECTIONS 03, 04, 05 — BRAND SHOWCASES */}
      <BrandShowcaseSections
        brands={brands}
        products={products}
        onExploreCollections={scrollToCollections}
      />

      {/* SECTION 06 — BRAND-WISE PRODUCT COLLECTIONS */}
      <BrandCollectionsSection
        brands={brands}
        products={products}
        activeTab={collectionTab}
        onTabChange={setCollectionTab}
      />

     
      {/* SECTION 08 — FAQ SECTION */}
      <BrandFaqSection
        heading={pageContent.faqHeading}
        faqs={pageContent.faqs}
      />

      {/* SECTION 09 — FINAL CALL TO ACTION */}
      <BrandCtaSection
        heading={pageContent.ctaHeading}
        description={pageContent.ctaDescription}
        onExploreCollections={() => scrollToCollections("all")}
      />
    </main>
  );
}
