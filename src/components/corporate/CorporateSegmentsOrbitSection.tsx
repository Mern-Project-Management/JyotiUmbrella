"use client";

import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight, CheckCircle2, ArrowRight, ShieldCheck, Clock, Layers } from "lucide-react";
import { BUSINESS_SEGMENTS, BusinessSegment } from "./corporateData";

interface CorporateSegmentsOrbitSectionProps {
  activeIndex: number;
  onSegmentChange: (index: number) => void;
  onSelectForQuote: (segment: BusinessSegment) => void;
}

export default function CorporateSegmentsOrbitSection({
  activeIndex,
  onSegmentChange,
  onSelectForQuote,
}: CorporateSegmentsOrbitSectionProps) {
  const activeSegment = BUSINESS_SEGMENTS[activeIndex] || BUSINESS_SEGMENTS[0];

  const handlePrev = () => {
    const next = (activeIndex - 1 + BUSINESS_SEGMENTS.length) % BUSINESS_SEGMENTS.length;
    onSegmentChange(next);
  };

  const handleNext = () => {
    const next = (activeIndex + 1) % BUSINESS_SEGMENTS.length;
    onSegmentChange(next);
  };

  return (
    <section
      id="corporate-segments"
      className="relative min-h-screen w-full bg-[#07080a] text-white py-24 md:py-32 px-6 md:px-12 lg:px-20 overflow-hidden border-t border-zinc-900"
    >
      {/* Background glow and subtle orbital ring decoration */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] lg:w-[1000px] h-[550px] lg:h-[700px] rounded-full border border-zinc-800/40 opacity-40 [transform:rotateX(68deg)]" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[450px] lg:w-[650px] h-[350px] lg:h-[450px] rounded-full border border-dashed border-zinc-800/60 opacity-30 [transform:rotateX(68deg)]" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[400px] bg-gradient-to-b from-[#ed2690]/10 via-transparent to-transparent rounded-full blur-3xl opacity-30" />
      </div>

      <div className="relative z-30 pointer-events-auto max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 md:mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-zinc-800 bg-zinc-900/90 backdrop-blur-md text-[11px] font-mono tracking-widest uppercase text-zinc-400 mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-[#ed2690]" />
            <span>INDUSTRY APPLIED FLEETS</span>
            <span className="text-zinc-600">•</span>
            <span>SPATIAL NAVIGATION</span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-light tracking-tight text-white leading-[1.1]">
            Solutions For <br className="hidden sm:inline" />
            <span className="font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-white via-zinc-200 to-zinc-400">
              Every Business
            </span>
          </h2>

          <p className="mt-4 text-sm sm:text-base md:text-lg text-zinc-400 font-normal leading-relaxed">
            Purpose-built umbrella solutions for different industries, environments and brand experiences.
            Rotate through each sector to see customized configurations and production benchmarks.
          </p>
        </div>

        {/* 3D Spatial Orbit Carousel on Desktop */}
        <div className="relative w-full h-[380px] lg:h-[420px] hidden md:flex items-center justify-center mb-8">
          {BUSINESS_SEGMENTS.map((seg, idx) => {
            const count = BUSINESS_SEGMENTS.length;
            // Angle around ellipse
            const angle = ((idx - activeIndex) * (2 * Math.PI)) / count;
            const radiusX = 380; // horizontal stretch
            const radiusZ = 160; // depth

            const x = Math.sin(angle) * radiusX;
            const z = Math.cos(angle) * radiusZ;

            // Depth calculation
            const normalizedZ = (z + radiusZ) / (2 * radiusZ); // 0 (far) to 1 (near)
            const scale = 0.72 + normalizedZ * 0.38;
            const opacity = 0.28 + normalizedZ * 0.72;
            const blurAmount = Math.max(0, (1 - normalizedZ) * 6);
            const zIndex = Math.round(normalizedZ * 50);
            const isCurrent = idx === activeIndex;

            return (
              <button
                key={seg.id}
                onClick={() => onSegmentChange(idx)}
                style={{
                  transform: `translate3d(${x}px, ${-z * 0.2}px, 0) scale(${scale})`,
                  opacity,
                  filter: `blur(${blurAmount}px)`,
                  zIndex,
                }}
                className={`absolute w-[240px] lg:w-[270px] p-5 rounded-2xl border text-left transition-all duration-500 cursor-pointer select-none backdrop-blur-md ${
                  isCurrent
                    ? "bg-zinc-900/95 border-[#ed2690] shadow-[0_0_35px_rgba(237,38,144,0.3)] ring-1 ring-[#ed2690]"
                    : "bg-zinc-950/70 border-zinc-800 hover:border-zinc-600 hover:opacity-80"
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-mono font-bold text-[#ed2690]">
                    {seg.number}
                  </span>
                  <span className="text-[10px] font-mono uppercase tracking-wider text-zinc-400 px-2 py-0.5 rounded bg-zinc-800/80">
                    MOQ: {seg.moq}
                  </span>
                </div>

                <h3 className="text-lg font-bold text-white tracking-tight">{seg.name}</h3>
                <p className="text-[11px] text-zinc-400 mt-1 line-clamp-2 leading-relaxed">
                  {seg.subtitle}
                </p>

                {isCurrent && (
                  <div className="mt-3 pt-3 border-t border-zinc-800 flex items-center justify-between text-[11px] font-mono text-[#ed2690]">
                    <span>ACTIVE FOCUS</span>
                    <span>VIEW SPECS ↓</span>
                  </div>
                )}
              </button>
            );
          })}
        </div>

        {/* Mobile Horizontal Carousel Tabs */}
        <div className="md:hidden flex gap-2 overflow-x-auto pb-4 mb-6 scrollbar-none snap-x">
          {BUSINESS_SEGMENTS.map((seg, idx) => {
            const isCurrent = idx === activeIndex;
            return (
              <button
                key={seg.id}
                onClick={() => onSegmentChange(idx)}
                className={`snap-center shrink-0 px-4 py-2.5 rounded-xl border text-xs font-mono font-bold tracking-wider uppercase transition-all ${
                  isCurrent
                    ? "bg-[#ed2690] text-white border-[#ed2690]"
                    : "bg-zinc-900 text-zinc-400 border-zinc-800"
                }`}
              >
                {seg.number} {seg.name}
              </button>
            );
          })}
        </div>

        {/* Orbit Navigation Controls */}
        <div className="flex items-center justify-center gap-4 mb-8">
          <button
            onClick={handlePrev}
            aria-label="Previous sector"
            className="p-3 rounded-full border border-zinc-800 bg-zinc-900 hover:border-zinc-600 hover:bg-zinc-800 text-zinc-300 transition-all cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          <div className="flex items-center gap-2">
            {BUSINESS_SEGMENTS.map((_, i) => (
              <button
                key={i}
                onClick={() => onSegmentChange(i)}
                aria-label={`Go to slide ${i + 1}`}
                className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                  i === activeIndex ? "w-8 bg-[#ed2690]" : "w-2 bg-zinc-800 hover:bg-zinc-600"
                }`}
              />
            ))}
          </div>

          <button
            onClick={handleNext}
            aria-label="Next sector"
            className="p-3 rounded-full border border-zinc-800 bg-zinc-900 hover:border-zinc-600 hover:bg-zinc-800 text-zinc-300 transition-all cursor-pointer"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>

        {/* Selected Sector Deep-Dive Detail Card */}
        <div className="bg-zinc-900/80 backdrop-blur-xl border border-zinc-800 rounded-3xl p-6 sm:p-8 lg:p-10 shadow-2xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Left Content */}
            <div className="lg:col-span-7 space-y-4">
              <div className="flex items-center gap-2 text-xs font-mono font-bold text-[#ed2690] uppercase tracking-wider">
                <span>SECTOR [ {activeSegment.number} / 06 ]</span>
                <span className="text-zinc-600">•</span>
                <span>{activeSegment.highlightTag}</span>
              </div>

              <h3 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
                {activeSegment.name} FLEET SOLUTIONS
              </h3>

              <p className="text-sm sm:text-base text-zinc-300 leading-relaxed">
                {activeSegment.description}
              </p>

              {/* Subcategories Tags */}
              <div className="pt-2 flex flex-wrap gap-2">
                {activeSegment.subcategories.map((sub, i) => (
                  <span
                    key={i}
                    className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-zinc-950/80 border border-zinc-800 text-xs text-zinc-300 font-medium"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#ed2690]" />
                    <span>{sub}</span>
                  </span>
                ))}
              </div>
            </div>

            {/* Right Metric Card & Action */}
            <div className="lg:col-span-5 bg-zinc-950/90 border border-zinc-800/90 rounded-2xl p-6 space-y-5">
              <div className="text-xs font-mono uppercase tracking-wider text-zinc-500 font-bold">
                RECOMMENDED CONFIGURATION
              </div>

              <div className="text-sm font-semibold text-white border-b border-zinc-800 pb-3">
                {activeSegment.recommendedModel}
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <div className="flex items-center gap-1.5 text-[11px] font-mono text-zinc-500 uppercase">
                    <Layers className="w-3 h-3 text-[#ed2690]" />
                    <span>Min Quantity</span>
                  </div>
                  <div className="text-lg font-bold text-white mt-0.5">{activeSegment.moq}</div>
                </div>

                <div>
                  <div className="flex items-center gap-1.5 text-[11px] font-mono text-zinc-500 uppercase">
                    <Clock className="w-3 h-3 text-[#ed2690]" />
                    <span>Turnaround</span>
                  </div>
                  <div className="text-lg font-bold text-white mt-0.5">
                    {activeSegment.turnaround}
                  </div>
                </div>
              </div>

              <button
                onClick={() => onSelectForQuote(activeSegment)}
                className="w-full inline-flex items-center justify-center gap-2 py-3 px-6 rounded-xl bg-white text-zinc-950 font-bold text-xs tracking-wider uppercase hover:bg-[#ed2690] hover:text-white transition-all cursor-pointer shadow-lg"
              >
                <span>Request {activeSegment.name} Quote</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
