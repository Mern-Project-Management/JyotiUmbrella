"use client";

import dynamic from "next/dynamic";
import Navbar from "@/components/Navbar";
import VideoScrollHero from "@/components/sections/VideoScrollHero";
import WhoWeAreSection from "@/components/sections/WhoWeAreSection";
import ProductCategoriesSection from "@/components/sections/ProductCategoriesSection";
import OurBrandsSection from "@/components/sections/OurBrandsSection";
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

      {/* 3. Section 2: Product Categories (Black / Dark Module · Umbrella Left) */}
      <ProductCategoriesSection />

      {/* 4. Section 3: Our Brands (White / Light Module · Umbrella Center Orbit) */}
      <OurBrandsSection />

      {/* 5. Section 4: Why Choose Us — scroll video */}
      {/* <WhyChooseUsSection /> */}

      {/* 5b. Why Choose Us 2 — marquee cards */}
      <WhyChooseUs2 />

      {/* 6. Section 5: Feature Products (White / Light Module · Umbrella Left + Push-in) */}
      <FeatureProductsSection />

      {/* 7. Section 6: Testimonials (Black / Dark Module · Umbrella Center Reduced) */}
      <TestimonialSection />

      {/* 8. Section 7: CTA (White / Light Module · Umbrella Center Heroic) */}
      <CtaNewSection />

      {/* 9. Section 8: Blogs (Black / Dark Module · Umbrella Opposite Side) */}
      <BlogsSection />

      {/* 10. Section 9: Footer (Black Obsidian Module · Umbrella Center Resting) */}
      <FooterNew />
    </main>
  );
}
