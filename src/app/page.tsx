"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import defaultHomeContent from "@/data/homeContent.json";
import Navbar from "@/components/Navbar";
import VideoScrollHero from "@/components/sections/VideoScrollHero";
import WhoWeAreSection from "@/components/sections/WhoWeAreSection";
import ProductCategoriesSection from "@/components/sections/ProductCategoriesSection";
import OurBrandsSection from "@/components/sections/OurBrandsSection";
import BrandHighlightsSection from "@/components/sections/BrandHighlightsSection";
import WhyChooseUsSection from "@/components/sections/WhyChooseUsSection";
import WhyChooseUs2 from "@/components/sections/WhyChooseUs2";
import FeatureProductsSection from "@/components/sections/FeatureProductsSection";
import TestimonialSection from "@/components/sections/TestimonialSection";
import CtaNewSection from "@/components/sections/CtaNewSection";
import BlogsSection from "@/components/sections/BlogsSection";
import FooterNew from "@/components/FooterNew";

// Dynamically import Three.js persistent canvas with SSR disabled
const PersistentUmbrellaCanvas = dynamic(
  () => import("@/components/canvas/PersistentUmbrellaCanvas"),
  { ssr: false }
);

export default function Home() {
  const [sections, setSections] = useState(defaultHomeContent);

  useEffect(() => {
    fetch("/api/home-content", { cache: "no-store" })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data) setSections(data);
      })
      .catch(() => {});
  }, []);

  return (
    <main className="relative min-h-screen bg-[#f8fafc] text-zinc-900 selection:bg-[#ed2690] selection:text-white overflow-x-hidden">
      {/* Fixed Persistent 3D Umbrella Canvas (Smoothly active across sections 1-9) */}
      <PersistentUmbrellaCanvas
        whoWeAreColor={(sections.whoWeAre as { modelColor?: string })?.modelColor}
        whoWeAreModelPath={(sections.whoWeAre as { modelPath?: string })?.modelPath}
      />

      {/* Global Navigation */}
      <Navbar />

      {/* 1. Hero Section: 100% Untouched Video Scroll Scrub */}
      {sections.hero?.enabled !== false && <VideoScrollHero />}

      {/* 2. Section 1: Who We Are (White / Light Module · Umbrella Right) */}
      {sections.whoWeAre?.enabled !== false && (
        <WhoWeAreSection content={sections.whoWeAre} />
      )}

      {/* 3. Section 2: Product Categories (Light Architectural Module · Conveyor Carousel) */}
      {sections.productCategories?.enabled !== false && (
        <ProductCategoriesSection content={sections.productCategories} />
      )}

      {/* 4. Section 3: Our Brands (White / Light Module · Umbrella Center Orbit) */}
      {sections.ourBrands?.enabled !== false && (
        <OurBrandsSection content={sections.ourBrands} />
      )}

      {/* 5. Section 4: Feature Products (Full-bleed Pinned Showcase) */}
      {/* {sections.featureProducts?.enabled !== false && <FeatureProductsSection />} */}

      {/* 6. Section 5: Testimonials (Full-screen 3D Stage) */}
      {sections.testimonials?.enabled !== false && (
        <TestimonialSection content={sections.testimonials} />
      )}

      {/* 7. Section 6: Why Choose Us (Marquee Cards) */}
      {sections.whyChooseUs?.enabled !== false && (
        <WhyChooseUs2 content={sections.whyChooseUs} />
      )}

      {/* 8. Section 7: CTA (Inquiry Form) */}
      {sections.cta?.enabled !== false && (
        <CtaNewSection content={sections.cta} />
      )}

      {/* 9. Section 8: Blogs (World of Umbrellas) */}
      {sections.blogs?.enabled !== false && (
        <BlogsSection content={sections.blogs} />
      )}

      {/* 10. Section 9: Footer */}
      <FooterNew />
    </main>
  );
}
