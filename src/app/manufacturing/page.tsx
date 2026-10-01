"use client";

import Navbar from "@/components/Navbar";
import PageBanner from "@/components/PageBanner";
import FooterNew from "@/components/FooterNew";
import ManufacturingTimeline from "@/components/sections/ManufacturingTimeline";
import FacilityCapabilities3D from "@/components/sections/FacilityCapabilities3D";
import MaterialSelectionSection from "@/components/sections/MaterialSelectionSection";
import QualityControlProcessSection from "@/components/sections/QualityControlProcessSection";
import ProductionCapacitySection from "@/components/sections/ProductionCapacitySection";
import { Factory } from "lucide-react";

export default function ManufacturingPage() {
  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-gradient-to-b  from-[#ded8e7]/30 via-[#f5f2f8]/30 to-[#ece7f2]/30 text-zinc-900 selection:bg-[#ed2690] selection:text-white overflow-x-hidden relative">
        {/* Atmospheric ambient glows matching banner2.png lavender/lilac studio tones */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden select-none z-0">
          <div className="absolute top-[12%] right-[8%] w-[600px] h-[600px] bg-[#c3b8d2]/25 rounded-full blur-[140px]" />
          <div className="absolute top-[45%] left-[5%] w-[500px] h-[500px] bg-[#ed2690]/[0.035] rounded-full blur-[140px]" />
          <div className="absolute top-[75%] right-[10%] w-[550px] h-[550px] bg-[#beb2cd]/20 rounded-full blur-[140px]" />
        </div>

        {/* Banner */}
        <PageBanner
          title="Advanced Manufacturing"
          subtitle="Our Process"
          description="State-of-the-art facilities combining precision automation with skilled craftsmanship. Every umbrella undergoes rigorous quality control to ensure durability and performance."
          breadcrumbItems={[{ label: "Manufacturing" }]}
          icon={<Factory className="w-8 h-8 text-[#ed2690]" />}
          backgroundImage="/banner2.png"
        />

        {/* 1. Facility Capabilities - 3D Scroll Perspective Cards */}
        <FacilityCapabilities3D />

        {/* 2. Material Selection & Metallurgy - Interactive Materials Engineering */}
        <MaterialSelectionSection />

        {/* 3. Precision Timeline - 3D Frame-by-Frame Scroll Showcase */}
        <ManufacturingTimeline />

        {/* 4. Quality Control & Validation Protocol - 6-Tier Laboratory Testing */}
        <QualityControlProcessSection />

        {/* 5. Capacity Section - Light Layout with GSAP Scroll Trigger Counters */}
        <ProductionCapacitySection />
      </main>

      <FooterNew />
    </>
  );
}
