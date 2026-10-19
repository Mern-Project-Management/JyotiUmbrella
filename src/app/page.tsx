"use client";

import dynamic from "next/dynamic";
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
  return (
    <main className="relative min-h-screen bg-[#f8fafc] text-zinc-900 selection:bg-[#ed2690] selection:text-white overflow-x-hidden">
      {/* Fixed Persistent 3D Umbrella Canvas (Smoothly active across sections 1-9) */}
      <PersistentUmbrellaCanvas />

      {/* Global Navigation */}
      <Navbar />

      {/* 1. Hero Section: 100% Untouched Video Scroll Scrub */}
      <VideoScrollHero />

      {/* 2. Section 1: Who We Are (White / Light Module · Umbrella Right) */}
      <WhoWeAreSection />

      {/* 3. Section 2: Product Categories (Light Architectural Module · Conveyor Carousel) */}
      <ProductCategoriesSection />

      {/* 4. Section 3: Our Brands (White / Light Module · Umbrella Center Orbit) */}
      <OurBrandsSection />

      {/* 4.1 Section: Brand & Manufacturing Key Pillars */}
      <BrandHighlightsSection />

      {/* 5. Section 4: Feature Products (Full-bleed Pinned Showcase) */}
      <FeatureProductsSection />

      {/* 6. Section 5: Testimonials (Full-screen 3D Stage) */}
      <TestimonialSection />

      {/* 7. Section 6: Why Choose Us (Marquee Cards) */}
      <WhyChooseUs2 />

      {/* 8. Section 7: CTA (Inquiry Form) */}
      <CtaNewSection />

      {/* 9. Section 8: Blogs (World of Umbrellas) */}
      <BlogsSection />

      {/* 10. Section 9: Footer */}
      <FooterNew />
    </main>
  );
}
