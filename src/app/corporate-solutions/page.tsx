"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import Navbar from "@/components/Navbar";
import FooterNew from "@/components/FooterNew";
import CorporateUmbrellaCanvas, {
  ProjectedCoordinates,
} from "@/components/corporate/CorporateUmbrellaCanvas";
import CorporateHeroSection from "@/components/corporate/CorporateHeroSection";
import CorporateCustomizationSection from "@/components/corporate/CorporateCustomizationSection";
import CorporateSegmentsOrbitSection from "@/components/corporate/CorporateSegmentsOrbitSection";
import CorporateProductionSection from "@/components/corporate/CorporateProductionSection";
import CorporateCtaSection from "@/components/corporate/CorporateCtaSection";
import { BusinessSegment } from "@/components/corporate/corporateData";

export default function CorporateSolutionsPage() {
  // Master Active Section state
  const [activeSection, setActiveSection] = useState<
    "hero" | "customization" | "segments" | "production" | "cta"
  >("hero");

  // Customization section states
  const [customizationStage, setCustomizationStage] = useState<number>(0);
  const [selectedColorHex, setSelectedColorHex] = useState<string>("#121214");
  const [selectedFabricId, setSelectedFabricId] = useState<string>("pongee");
  const [selectedBrandingId, setSelectedBrandingId] = useState<string>("dual-2");
  const [selectedComponentId, setSelectedComponentId] = useState<string>("walnut");
  const [selectedPackagingId, setSelectedPackagingId] = useState<string>("matte-box");

  // Business segments orbit state
  const [activeSegmentIndex, setActiveSegmentIndex] = useState<number>(0);
  const [selectedSegmentForQuote, setSelectedSegmentForQuote] = useState<string>("Corporate");

  // Production step state
  const [activeProductionStep, setActiveProductionStep] = useState<number>(0);

  // CTA form trigger state
  const [ctaFormActive, setCtaFormActive] = useState<boolean>(false);

  // Real-time projected 3D coordinates for SVG connecting leader lines
  const [coordinates, setCoordinates] = useState<ProjectedCoordinates | null>(null);

  // Canvas visibility (fades out at footer)
  const [canvasVisible, setCanvasVisible] = useState<boolean>(true);

  // Scroll Progress Percentage
  const [scrollProgress, setScrollProgress] = useState<number>(0);

  // Handle 3D coordinates projection callback
  const handleUpdateCoordinates = useCallback((coords: ProjectedCoordinates) => {
    setCoordinates(coords);
  }, []);

  // Smooth scroll to target element
  const scrollToId = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  // IntersectionObserver & Scroll Listener to coordinate 3D umbrella state with viewport
  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? (scrollY / docHeight) * 100 : 0;
      setScrollProgress(progress);

      // Check footer proximity to smoothly hide canvas behind footer
      const footerEl = document.querySelector("footer");
      if (footerEl) {
        const footerRect = footerEl.getBoundingClientRect();
        if (footerRect.top <= window.innerHeight * 0.4) {
          setCanvasVisible(false);
        } else {
          setCanvasVisible(true);
        }
      }

      // Check sections positions
      const heroEl = document.getElementById("corporate-hero");
      const custEl = document.getElementById("corporate-customization");
      const segsEl = document.getElementById("corporate-segments");
      const prodEl = document.getElementById("corporate-production");
      const ctaEl = document.getElementById("corporate-cta");

      const midView = window.innerHeight * 0.45;

      if (ctaEl && ctaEl.getBoundingClientRect().top <= midView) {
        setActiveSection("cta");
      } else if (prodEl && prodEl.getBoundingClientRect().top <= midView) {
        setActiveSection("production");
      } else if (segsEl && segsEl.getBoundingClientRect().top <= midView) {
        setActiveSection("segments");
      } else if (custEl && custEl.getBoundingClientRect().top <= midView) {
        setActiveSection("customization");
      } else {
        setActiveSection("hero");
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Handle quote selection from business segment orbit
  const handleSelectSegmentForQuote = (segment: BusinessSegment) => {
    setSelectedSegmentForQuote(segment.name);
    setCtaFormActive(true);
    scrollToId("corporate-cta");
  };

  // Handle customization section finish
  const handleStartCustomSolution = () => {
    setCtaFormActive(true);
    scrollToId("corporate-cta");
  };

  // Navigation items for vertical progress bar
  const navDots = [
    { id: "corporate-hero", label: "01 HERO", key: "hero" },
    { id: "corporate-customization", label: "02 CUSTOMIZE", key: "customization" },
    { id: "corporate-segments", label: "03 SECTORS", key: "segments" },
    { id: "corporate-production", label: "04 PROCESS", key: "production" },
    { id: "corporate-cta", label: "05 INQUIRY", key: "cta" },
  ];

  return (
    <div className="relative min-h-screen bg-[#07080a] text-white selection:bg-[#ed2690] selection:text-white overflow-x-hidden">
      {/* Existing Navbar */}
      <Navbar />

      {/* Top Thin Scroll Progress Bar */}
      <div
        className="fixed top-0 left-0 h-[2.5px] bg-gradient-to-r from-[#ed2690] via-rose-500 to-amber-400 z-50 transition-all duration-100 ease-out"
        style={{ width: `${scrollProgress}%` }}
      />

      {/* Floating Vertical Section Dots Navigation (Desktop) */}
      <nav
        aria-label="Section Navigation"
        className="hidden xl:flex fixed right-8 top-1/2 -translate-y-1/2 z-40 flex-col items-end gap-3.5 pointer-events-auto"
      >
        {navDots.map((dot) => {
          const isActive = activeSection === dot.key;
          return (
            <button
              key={dot.id}
              onClick={() => scrollToId(dot.id)}
              className="group flex items-center gap-2.5 py-1 text-right cursor-pointer"
            >
              <span
                className={`text-[10px] font-mono tracking-widest uppercase transition-all duration-300 opacity-0 group-hover:opacity-100 -translate-x-1 group-hover:translate-x-0 ${
                  isActive ? "text-[#ed2690] font-bold opacity-100" : "text-zinc-400"
                }`}
              >
                {dot.label}
              </span>
              <span
                className={`w-2 h-2 rounded-full transition-all duration-300 ${
                  isActive
                    ? "bg-[#ed2690] ring-4 ring-[#ed2690]/30 scale-125"
                    : "bg-zinc-600 group-hover:bg-zinc-300"
                }`}
              />
            </button>
          );
        })}
      </nav>

      {/* Central Persistent 3D WebGL Canvas Layer */}
      <div
        className={`fixed inset-0 pointer-events-none z-20 transition-opacity duration-700 ${
          canvasVisible ? "opacity-100" : "opacity-0"
        }`}
      >
        <CorporateUmbrellaCanvas
          activeSection={activeSection}
          customizationStage={customizationStage}
          selectedColorHex={selectedColorHex}
          selectedFabricId={selectedFabricId}
          selectedBrandingId={selectedBrandingId}
          selectedComponentId={selectedComponentId}
          selectedPackagingId={selectedPackagingId}
          activeSegmentIndex={activeSegmentIndex}
          activeProductionStep={activeProductionStep}
          ctaFormActive={ctaFormActive}
          onUpdateCoordinates={handleUpdateCoordinates}
        />
      </div>

      <main className="relative z-10">
        {/* SECTION 1: CORPORATE SOLUTIONS HERO (Deep Black) */}
        <CorporateHeroSection
          coordinates={coordinates}
          onExploreClick={() => scrollToId("corporate-customization")}
        />

        {/* SECTION 2: CUSTOMIZATION (White) */}
        <CorporateCustomizationSection
          currentStage={customizationStage}
          onStageChange={setCustomizationStage}
          selectedColorHex={selectedColorHex}
          onColorChange={setSelectedColorHex}
          selectedFabricId={selectedFabricId}
          onFabricChange={setSelectedFabricId}
          selectedBrandingId={selectedBrandingId}
          onBrandingChange={setSelectedBrandingId}
          selectedComponentId={selectedComponentId}
          onComponentChange={setSelectedComponentId}
          selectedPackagingId={selectedPackagingId}
          onPackagingChange={setSelectedPackagingId}
          onStartCustomSolution={handleStartCustomSolution}
        />

        {/* SECTION 3: SUITABLE BUSINESS SEGMENTS (Black, 3D Spatial Orbit) */}
        <CorporateSegmentsOrbitSection
          activeIndex={activeSegmentIndex}
          onSegmentChange={setActiveSegmentIndex}
          onSelectForQuote={handleSelectSegmentForQuote}
        />

        {/* SECTION 4: FROM IDEA TO PRODUCTION (White, 5 Manufacturing Phases) */}
        <CorporateProductionSection
          currentStep={activeProductionStep}
          onStepChange={setActiveProductionStep}
          onJumpToCta={() => {
            setCtaFormActive(true);
            scrollToId("corporate-cta");
          }}
        />

        {/* SECTION 5: CORPORATE SOLUTION CTA (Very Dark Black, Inquiry Form) */}
        <CorporateCtaSection
          isFormOpen={ctaFormActive}
          onOpenForm={() => setCtaFormActive(true)}
          selectedSegmentName={selectedSegmentForQuote}
          selectedColorHex={selectedColorHex}
          selectedFabricId={selectedFabricId}
          selectedComponentId={selectedComponentId}
        />
      </main>

      {/* Existing Footer */}
      <FooterNew />
    </div>
  );
}
