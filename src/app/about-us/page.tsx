"use client";

import { useEffect, useState } from "react";
import defaultAboutContent from "@/data/aboutContent.json";
import Navbar from "@/components/Navbar";
import PageBanner from "@/components/PageBanner";
import FooterNew from "@/components/FooterNew";
import { Users } from "lucide-react";
import AboutOverviewSection from "@/components/about/AboutOverviewSection";
import AboutPurposePillarsSection from "@/components/about/AboutPurposePillarsSection";
import AboutStatsStripSection from "@/components/about/AboutStatsStripSection";
import AboutHistorySection from "@/components/about/AboutHistorySection";
import IndiaMapSection from "@/components/india-presence/IndiaMapSection";
import IndiaStatsSection from "@/components/india-presence/IndiaStatsSection";

export default function AboutUsPage() {
  const [aboutData, setAboutData] = useState(defaultAboutContent);

  useEffect(() => {
    fetch("/api/about-content", { cache: "no-store" })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data) setAboutData(data);
      })
      .catch(() => {});
  }, []);

  return (
    <>
      <Navbar />
      
      <main className="min-h-screen bg-gradient-to-b from-[#dfd5cb]/20 via-[#f5efe9]/20 to-[#ebdccf]/20 relative overflow-hidden">
        {/* Ambient atmospheric studio glows matching banner1.png warm sand & rose tones */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden select-none z-0">
          <div className="absolute top-[12%] right-[8%] w-[600px] h-[600px] bg-[#baa596]/20 rounded-full blur-[140px]" />
          <div className="absolute top-[42%] left-[5%] w-[500px] h-[500px] bg-[#ab8484]/15 rounded-full blur-[140px]" />
          <div className="absolute top-[72%] right-[10%] w-[550px] h-[550px] bg-[#c0afa0]/20 rounded-full blur-[140px]" />
        </div>

        {/* Banner */}
        <PageBanner
          title={aboutData.banner?.title || "About Jyoti Umbrella"}
          subtitle={aboutData.banner?.subtitle || "Our Story"}
          description={
            aboutData.banner?.description ||
            "Leading the umbrella manufacturing industry with innovation, quality, and craftsmanship. Our commitment to excellence has made us a trusted name across India and beyond."
          }
          breadcrumbItems={[{ label: "About Us" }]}
          icon={<Users className="w-8 h-8 text-[#ed2690]" />}
          backgroundImage={aboutData.banner?.backgroundImage || "/banner1.png"}
        />

        {/* 1. Company Overview Section */}
        <AboutOverviewSection content={aboutData.overview} />
    
        {/* 2. Panoramic Stats Counter Strip */}
        <AboutStatsStripSection />

        {/* 3. Purpose & Pillars (Mission, Vision, Core Values) Section */}
        <AboutPurposePillarsSection content={aboutData.purposePillars} />

        {/* 4. Company Heritage & History Timeline (1983 - 2026) */}
        <AboutHistorySection
          headerContent={aboutData.historyHeader}
          yearsContent={aboutData.historyYears}
        />

        {/* 5. Pan-India Network & Distribution Presence */}
        <div id="india-presence" className="scroll-mt-20">
          <IndiaMapSection content={aboutData.network} />
          <IndiaStatsSection statsContent={aboutData.network?.stats} />
        </div>
      </main>

      <FooterNew />
    </>
  );
}
