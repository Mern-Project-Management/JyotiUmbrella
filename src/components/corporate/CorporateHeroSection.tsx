"use client";

import { useEffect, useState } from "react";
import { ArrowDown, ArrowRight, ShieldCheck, Sparkles } from "lucide-react";
import { HERO_FLOATING_LABELS } from "./corporateData";
import { ProjectedCoordinates } from "./CorporateUmbrellaCanvas";

interface CorporateHeroSectionProps {
  coordinates?: ProjectedCoordinates | null;
  onExploreClick: () => void;
}

export default function CorporateHeroSection({
  coordinates,
  onExploreClick,
}: CorporateHeroSectionProps) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <section
      id="corporate-hero"
      className="relative min-h-screen w-full flex flex-col justify-between items-center px-6 md:px-12 lg:px-20 pt-28 pb-12 overflow-hidden bg-[#07080a] text-white select-none"
    >
      {/* Subtle architectural studio gradient */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] md:w-[900px] h-[500px] bg-gradient-to-b from-zinc-800/25 via-zinc-900/10 to-transparent rounded-full blur-3xl opacity-60" />
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 w-full max-w-7xl h-[1px] bg-gradient-to-r from-transparent via-zinc-800 to-transparent" />
      </div>

      {/* Top Header & Eyebrow */}
      <div className="relative z-30 text-center max-w-4xl mx-auto mt-2 md:mt-4 space-y-3 pointer-events-auto">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-zinc-700/60 bg-zinc-900/80 backdrop-blur-md shadow-inner text-[11px] font-mono tracking-widest uppercase text-zinc-300">
          <span className="w-1.5 h-1.5 rounded-full bg-[#ed2690] animate-pulse" />
          <span>CORPORATE SOLUTIONS</span>
          <span className="text-zinc-500">•</span>
          <span className="text-zinc-400">ONE UMBRELLA → INFINITE POSSIBILITIES</span>
        </div>

        <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-light tracking-tight text-white leading-[1.08]">
          Umbrellas Designed <br className="hidden sm:inline" />
          <span className="font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-white via-zinc-200 to-zinc-400">
            Around Your Brand
          </span>
        </h1>

        <p className="text-xs sm:text-sm md:text-base text-zinc-400 max-w-xl mx-auto font-normal leading-relaxed">
          From custom branding to large-scale production, we create umbrella solutions
          tailored for businesses, campaigns, hospitality and corporate requirements.
        </p>
      </div>

      {/* Visual Window Reserved for the Center 3D Umbrella (Height placeholder) */}
      <div className="relative w-full h-[40vh] sm:h-[45vh] pointer-events-none flex items-center justify-center my-auto" />

      {/* Dynamic 3D Connected Floating Labels (Desktop & Tablet) */}
      <div className="hidden lg:block absolute inset-0 pointer-events-none z-30">
        {mounted &&
          HERO_FLOATING_LABELS.map((item, idx) => {
            let targetPoint = { x: window.innerWidth * 0.5, y: window.innerHeight * 0.5 };
            if (coordinates) {
              if (item.id === "branding" && coordinates.canopyEdge.visible) {
                targetPoint = coordinates.canopyEdge;
              } else if (item.id === "materials" && coordinates.tip.visible) {
                targetPoint = coordinates.tip;
              } else if (item.id === "production" && coordinates.shaftMid.visible) {
                targetPoint = coordinates.shaftMid;
              } else if (item.id === "solutions" && coordinates.handle.visible) {
                targetPoint = coordinates.handle;
              }
            }

            // Fixed position anchors on screen
            const isLeft = item.anchor.includes("left");
            const isTop = item.anchor.includes("top");

            const labelX = isLeft
              ? Math.max(60, window.innerWidth * 0.16)
              : Math.min(window.innerWidth - 60, window.innerWidth * 0.84);
            const labelY = isTop
              ? Math.max(160, window.innerHeight * 0.38)
              : Math.min(window.innerHeight - 140, window.innerHeight * 0.68);

            return (
              <div key={item.id} className="absolute inset-0">
                {/* SVG Technical Leader Line */}
                <svg className="absolute inset-0 w-full h-full pointer-events-none overflow-visible">
                  <defs>
                    <linearGradient id={`line-grad-${idx}`} x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#ed2690" stopOpacity="0.8" />
                      <stop offset="100%" stopColor="#ffffff" stopOpacity="0.1" />
                    </linearGradient>
                  </defs>
                  {/* Subtle Connecting Line */}
                  <line
                    x1={labelX}
                    y1={labelY}
                    x2={targetPoint.x}
                    y2={targetPoint.y}
                    stroke={`url(#line-grad-${idx})`}
                    strokeWidth="1"
                    strokeDasharray="4 4"
                    className="opacity-70 transition-all duration-300"
                  />
                  {/* Target 3D Point Ping Indicator */}
                  <circle
                    cx={targetPoint.x}
                    cy={targetPoint.y}
                    r="3.5"
                    fill="#ed2690"
                    className="animate-pulse"
                  />
                  <circle
                    cx={targetPoint.x}
                    cy={targetPoint.y}
                    r="8"
                    stroke="#ed2690"
                    strokeWidth="1"
                    fill="none"
                    opacity="0.4"
                  />
                </svg>

                {/* Floating Technical Badge Card */}
                <div
                  style={{
                    transform: `translate(${isLeft ? labelX - 220 : labelX}px, ${labelY - 32}px)`,
                  }}
                  className="absolute pointer-events-auto w-[220px] p-3.5 rounded-xl border border-zinc-800/80 bg-zinc-950/80 backdrop-blur-md shadow-2xl transition-all duration-300 hover:border-zinc-600 hover:scale-105"
                >
                  <div className="flex items-center gap-2 mb-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#ed2690]" />
                    <span className="text-[11px] font-mono uppercase tracking-wider font-bold text-zinc-100">
                      {item.title}
                    </span>
                  </div>
                  <p className="text-[11px] text-zinc-400 font-sans leading-snug">
                    {item.subtitle}
                  </p>
                </div>
              </div>
            );
          })}
      </div>

      {/* Mobile Floating Badges list (Stacked under umbrella area) */}
      <div className="lg:hidden relative z-20 w-full max-w-sm mx-auto my-6 grid grid-cols-2 gap-2.5">
        {HERO_FLOATING_LABELS.map((item) => (
          <div
            key={item.id}
            className="p-3 rounded-lg border border-zinc-800/80 bg-zinc-950/70 backdrop-blur-sm"
          >
            <div className="flex items-center gap-1.5 mb-0.5">
              <span className="w-1 h-1 rounded-full bg-[#ed2690]" />
              <div className="text-[10px] font-mono uppercase font-bold text-zinc-200">
                {item.title}
              </div>
            </div>
            <div className="text-[9px] text-zinc-400 line-clamp-1">{item.subtitle}</div>
          </div>
        ))}
      </div>

      {/* Bottom Actions & Scroll Indicator */}
      <div className="relative z-30 flex flex-col items-center gap-4 pt-4 pointer-events-auto">
        <button
          onClick={onExploreClick}
          className="group relative inline-flex items-center gap-3 px-8 py-3.5 rounded-full bg-white text-zinc-950 font-semibold text-xs tracking-wider uppercase transition-all duration-300 hover:bg-zinc-200 hover:scale-[1.02] active:scale-95 shadow-[0_0_30px_rgba(255,255,255,0.2)] cursor-pointer"
        >
          <span>Explore Corporate Solutions</span>
          <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
        </button>

        <div className="flex flex-col items-center gap-1.5">
          <span className="text-[10px] font-mono tracking-widest uppercase text-zinc-500">
            SCROLL TO EXPLORE ↓
          </span>
          <button
            onClick={onExploreClick}
            aria-label="Scroll to exploration"
            className="w-6 h-9 rounded-full border border-zinc-700 flex items-start justify-center p-1.5 transition-colors hover:border-white cursor-pointer"
          >
            <span className="w-1.5 h-2 rounded-full bg-[#ed2690] animate-bounce" />
          </button>
        </div>
      </div>
    </section>
  );
}
