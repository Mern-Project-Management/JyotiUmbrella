"use client";

import React from "react";
import Navbar from "@/components/Navbar";
import FooterNew from "@/components/FooterNew";
import PageBanner from "@/components/PageBanner";
import IndiaMapSection from "@/components/india-presence/IndiaMapSection";
import { Globe } from "lucide-react";
import IndiaStatsSection from "@/components/india-presence/IndiaStatsSection";

export default function IndiaPresencePage() {
  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-[#f8fafc] text-zinc-900 selection:bg-[#ed2690] selection:text-white overflow-x-hidden">
        {/* Banner Section: standard mb-[30px] lg:mb-[50px] */}
        <PageBanner
          title="Pan India Presence"
          subtitle="Our Network"
          description="With a robust distribution network spanning across India, Jyoti Umbrella ensures our storm-defense umbrellas and rainwear reach commercial hubs, distributors, and customers in every corner of the nation."
          breadcrumbItems={[{ label: "India Presence" }]}
          icon={<Globe className="w-8 h-8 text-[#ed2690]" />}
          backgroundImage="/banner1.png"
        />
        {/* HERO SECTION: Match reference layout & map with exact mb-[30px] lg:mb-[50px] */}
        <IndiaMapSection />

        {/* STATS SECTION: Image matching card UI with GSAP 20% scroll counter trigger */}
        <IndiaStatsSection />

      </main>

      <FooterNew />
    </>
  );
}
