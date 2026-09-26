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

      <main className="min-h-screen bg-[#f8fafc] text-zinc-900 selection:bg-[#ed2690] selection:text-white overflow-x-hidden">
        {/* Banner */}
        <PageBanner
          title="Advanced Manufacturing"
          subtitle="Our Process"
          description="State-of-the-art facilities combining precision automation with skilled craftsmanship. Every umbrella undergoes rigorous quality control to ensure durability and performance."
          breadcrumbItems={[{ label: "Manufacturing" }]}
          icon={<Factory className="w-8 h-8 text-[#ed2690]" />}
          backgroundImage="/banner4.png"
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
