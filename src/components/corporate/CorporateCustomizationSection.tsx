"use client";

import { useRef, useEffect } from "react";
import { Check, ChevronRight, Layers, Palette, Sparkles, Box, Shield, Cpu, ArrowRight } from "lucide-react";
import { CUSTOMIZATION_STAGES } from "./corporateData";

interface CorporateCustomizationSectionProps {
  currentStage: number;
  onStageChange: (stage: number) => void;
  selectedColorHex: string;
  onColorChange: (hex: string) => void;
  selectedFabricId: string;
  onFabricChange: (id: string) => void;
  selectedBrandingId: string;
  onBrandingChange: (id: string) => void;
  selectedComponentId: string;
  onComponentChange: (id: string) => void;
  selectedPackagingId: string;
  onPackagingChange: (id: string) => void;
  onStartCustomSolution: () => void;
}

export default function CorporateCustomizationSection({
  currentStage,
  onStageChange,
  selectedColorHex,
  onColorChange,
  selectedFabricId,
  onFabricChange,
  selectedBrandingId,
  onBrandingChange,
  selectedComponentId,
  onComponentChange,
  selectedPackagingId,
  onPackagingChange,
  onStartCustomSolution,
}: CorporateCustomizationSectionProps) {
  const activeStageData = CUSTOMIZATION_STAGES[currentStage] || CUSTOMIZATION_STAGES[0];

  const stageIcons = [Layers, Palette, Sparkles, Cpu, Box];
  const IconComponent = stageIcons[currentStage] || Layers;

  return (
    <section
      id="corporate-customization"
      className="relative min-h-screen w-full bg-white text-zinc-900 py-24 md:py-32 px-6 md:px-12 lg:px-20 border-t border-zinc-200"
    >
      {/* Subtle architectural grid pattern */}
      <div className="absolute inset-0 bg-[radial-gradient(#e4e4e7_1px,transparent_1px)] [background-size:24px_24px] opacity-60 pointer-events-none" />

      <div className="relative max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="max-w-3xl mb-12 md:mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-zinc-200 bg-zinc-50 text-[11px] font-mono tracking-widest uppercase text-zinc-600 mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-[#ed2690]" />
            <span>BESPOKE ENGINEERING</span>
            <span className="text-zinc-300">•</span>
            <span>CUSTOMIZATION STAGES</span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-light tracking-tight text-zinc-950 leading-[1.1]">
            Built Around <br className="hidden sm:inline" />
            <span className="font-extrabold text-zinc-900">Your Brand</span>
          </h2>

          <p className="mt-4 text-base md:text-lg text-zinc-600 font-normal leading-relaxed">
            From fabric and color to branding and packaging, customize every important detail
            of your corporate umbrella. Experience how one umbrella transforms across five precision stages.
          </p>
        </div>

        {/* Stage Progress Nav Tabs */}
        <div className="relative z-30 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2 md:gap-3 mb-12 pointer-events-auto">
          {CUSTOMIZATION_STAGES.map((stg, idx) => {
            const isActive = idx === currentStage;
            const isCompleted = idx < currentStage;
            const TabIcon = stageIcons[idx];

            return (
              <button
                key={stg.id}
                onClick={() => onStageChange(idx)}
                className={`relative flex flex-col p-3.5 md:p-4 rounded-xl border text-left transition-all duration-300 cursor-pointer ${
                  isActive
                    ? "bg-zinc-950 text-white border-zinc-950 shadow-lg scale-[1.02]"
                    : "bg-zinc-50 text-zinc-700 border-zinc-200 hover:bg-zinc-100 hover:border-zinc-300"
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <span
                    className={`text-[10px] font-mono uppercase tracking-wider font-semibold ${
                      isActive ? "text-[#ed2690]" : "text-zinc-500"
                    }`}
                  >
                    {stg.step}
                  </span>
                  <TabIcon
                    className={`w-4 h-4 ${
                      isActive ? "text-white" : isCompleted ? "text-[#ed2690]" : "text-zinc-400"
                    }`}
                  />
                </div>
                <div
                  className={`text-xs md:text-sm font-bold tracking-tight ${
                    isActive ? "text-white" : "text-zinc-900"
                  }`}
                >
                  {stg.category}
                </div>
              </button>
            );
          })}
        </div>

        {/* Stage Viewport Layout: 2-Column on Desktop (Left = Controls/Specs, Right = 3D Space reserved for sticky canvas) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start min-h-[550px]">
          {/* Left Column: Stage Details & Interactive Controls */}
          <div className="relative z-30 pointer-events-auto lg:col-span-6 space-y-8 bg-zinc-50/90 backdrop-blur-md p-6 sm:p-8 rounded-3xl border border-zinc-200/80 shadow-sm">
            {/* Stage Eyebrow & Title */}
            <div>
              <div className="flex items-center gap-2 text-xs font-mono font-bold text-[#ed2690] uppercase tracking-wider mb-2">
                <IconComponent className="w-4 h-4" />
                <span>
                  {activeStageData.step} — {activeStageData.category}
                </span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-zinc-950 tracking-tight">
                {activeStageData.title}
              </h3>
              <p className="mt-3 text-sm sm:text-base text-zinc-600 leading-relaxed">
                {activeStageData.description}
              </p>
            </div>

            {/* Interactive Options per Stage */}
            <div className="pt-2">
              <div className="text-xs font-mono uppercase tracking-wider text-zinc-500 font-bold mb-3">
                {currentStage === 0 && "SELECT CANOPY MATERIAL"}
                {currentStage === 1 && "SELECT CORPORATE COLOR PALETTE"}
                {currentStage === 2 && "SELECT BRAND PRINTING LAYOUT"}
                {currentStage === 3 && "SELECT FRAMEWORK & HANDLE FINISH"}
                {currentStage === 4 && "SELECT PRESENTATION PACKAGING"}
              </div>

              {/* STAGE 01: FABRIC OPTIONS */}
              {currentStage === 0 && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {activeStageData.options?.map((opt) => (
                    <button
                      key={opt.id}
                      onClick={() => onFabricChange(opt.id)}
                      className={`p-3.5 rounded-xl border text-left transition-all cursor-pointer ${
                        selectedFabricId === opt.id
                          ? "bg-zinc-900 text-white border-zinc-900 shadow-md"
                          : "bg-white text-zinc-800 border-zinc-200 hover:border-zinc-400"
                      }`}
                    >
                      <div className="flex items-center justify-between font-bold text-xs">
                        <span>{opt.label}</span>
                        {selectedFabricId === opt.id && (
                          <Check className="w-3.5 h-3.5 text-[#ed2690]" />
                        )}
                      </div>
                      <div
                        className={`text-[11px] mt-1 ${
                          selectedFabricId === opt.id ? "text-zinc-300" : "text-zinc-500"
                        }`}
                      >
                        {opt.value}
                      </div>
                    </button>
                  ))}
                </div>
              )}

              {/* STAGE 02: COLOR OPTIONS */}
              {currentStage === 1 && (
                <div className="space-y-4">
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                    {activeStageData.options?.map((opt) => {
                      const isSelected = selectedColorHex.toLowerCase() === (opt.hex || "").toLowerCase();
                      return (
                        <button
                          key={opt.id}
                          onClick={() => onColorChange(opt.hex || "#121214")}
                          className={`flex items-center gap-3 p-3 rounded-xl border transition-all text-left cursor-pointer ${
                            isSelected
                              ? "bg-white border-zinc-900 shadow-md ring-2 ring-zinc-900"
                              : "bg-white border-zinc-200 hover:border-zinc-400"
                          }`}
                        >
                          <span
                            className="w-6 h-6 rounded-full shrink-0 shadow-inner border border-zinc-300"
                            style={{ backgroundColor: opt.hex }}
                          />
                          <div className="overflow-hidden">
                            <div className="text-xs font-bold text-zinc-900 truncate">
                              {opt.label}
                            </div>
                            <div className="text-[10px] font-mono text-zinc-500">{opt.sublabel}</div>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                  <p className="text-[11px] font-mono text-zinc-500">
                    * Need a custom corporate hue? We match exact Pantone (PMS) formulas for bulk runs.
                  </p>
                </div>
              )}

              {/* STAGE 03: BRANDING OPTIONS */}
              {currentStage === 2 && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {activeStageData.options?.map((opt) => (
                    <button
                      key={opt.id}
                      onClick={() => onBrandingChange(opt.id)}
                      className={`p-3.5 rounded-xl border text-left transition-all cursor-pointer ${
                        selectedBrandingId === opt.id
                          ? "bg-zinc-900 text-white border-zinc-900 shadow-md"
                          : "bg-white text-zinc-800 border-zinc-200 hover:border-zinc-400"
                      }`}
                    >
                      <div className="flex items-center justify-between font-bold text-xs">
                        <span>{opt.label}</span>
                        {selectedBrandingId === opt.id && (
                          <Check className="w-3.5 h-3.5 text-[#ed2690]" />
                        )}
                      </div>
                      <div
                        className={`text-[11px] mt-1 ${
                          selectedBrandingId === opt.id ? "text-zinc-300" : "text-zinc-500"
                        }`}
                      >
                        {opt.value}
                      </div>
                      <div className="text-[10px] font-mono text-[#ed2690] mt-1.5 font-semibold">
                        {opt.sublabel}
                      </div>
                    </button>
                  ))}
                </div>
              )}

              {/* STAGE 04: COMPONENTS OPTIONS */}
              {currentStage === 3 && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {activeStageData.options?.map((opt) => (
                    <button
                      key={opt.id}
                      onClick={() => onComponentChange(opt.id)}
                      className={`p-3.5 rounded-xl border text-left transition-all cursor-pointer ${
                        selectedComponentId === opt.id
                          ? "bg-zinc-900 text-white border-zinc-900 shadow-md"
                          : "bg-white text-zinc-800 border-zinc-200 hover:border-zinc-400"
                      }`}
                    >
                      <div className="flex items-center justify-between font-bold text-xs">
                        <span>{opt.label}</span>
                        {selectedComponentId === opt.id && (
                          <Check className="w-3.5 h-3.5 text-[#ed2690]" />
                        )}
                      </div>
                      <div
                        className={`text-[11px] mt-1 ${
                          selectedComponentId === opt.id ? "text-zinc-300" : "text-zinc-500"
                        }`}
                      >
                        {opt.value}
                      </div>
                    </button>
                  ))}
                </div>
              )}

              {/* STAGE 05: PACKAGING OPTIONS */}
              {currentStage === 4 && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {activeStageData.options?.map((opt) => (
                    <button
                      key={opt.id}
                      onClick={() => onPackagingChange(opt.id)}
                      className={`p-3.5 rounded-xl border text-left transition-all cursor-pointer ${
                        selectedPackagingId === opt.id
                          ? "bg-zinc-900 text-white border-zinc-900 shadow-md"
                          : "bg-white text-zinc-800 border-zinc-200 hover:border-zinc-400"
                      }`}
                    >
                      <div className="flex items-center justify-between font-bold text-xs">
                        <span>{opt.label}</span>
                        {selectedPackagingId === opt.id && (
                          <Check className="w-3.5 h-3.5 text-[#ed2690]" />
                        )}
                      </div>
                      <div
                        className={`text-[11px] mt-1 ${
                          selectedPackagingId === opt.id ? "text-zinc-300" : "text-zinc-500"
                        }`}
                      >
                        {opt.value}
                      </div>
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Technical Specifications Callout Table */}
            <div className="border-t border-zinc-200 pt-5">
              <div className="text-[11px] font-mono uppercase tracking-wider text-zinc-500 font-bold mb-3 flex items-center gap-2">
                <Shield className="w-3.5 h-3.5 text-[#ed2690]" />
                <span>Engineering & Lab Specifications</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {activeStageData.technicalSpecs.map((spec, i) => (
                  <div key={i} className="bg-white p-3 rounded-xl border border-zinc-200/80">
                    <div className="text-[10px] font-mono text-zinc-500 uppercase">{spec.label}</div>
                    <div className="text-xs font-semibold text-zinc-900 mt-0.5">{spec.value}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Stage Step Forward & Back Controls */}
            <div className="flex items-center justify-between pt-4 border-t border-zinc-200">
              <button
                disabled={currentStage === 0}
                onClick={() => onStageChange(Math.max(0, currentStage - 1))}
                className="text-xs font-mono uppercase tracking-wider text-zinc-500 hover:text-zinc-900 disabled:opacity-30 disabled:pointer-events-none transition-colors cursor-pointer"
              >
                ← Previous Stage
              </button>

              {currentStage < CUSTOMIZATION_STAGES.length - 1 ? (
                <button
                  onClick={() => onStageChange(currentStage + 1)}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-zinc-950 text-white font-semibold text-xs tracking-wider uppercase hover:bg-zinc-800 transition-all cursor-pointer"
                >
                  <span>Next: {CUSTOMIZATION_STAGES[currentStage + 1].category}</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              ) : (
                <button
                  onClick={onStartCustomSolution}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#ed2690] text-white font-bold text-xs tracking-wider uppercase hover:bg-[#d81b7f] shadow-lg shadow-[#ed2690]/25 transition-all hover:scale-105 cursor-pointer"
                >
                  <span>Start Your Custom Solution</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>

          {/* Right Column: Visual Stage Guide Indicator over the 3D Umbrella Viewport */}
          <div className="lg:col-span-6 relative min-h-[380px] lg:min-h-[520px] flex flex-col justify-between p-6 pointer-events-none">
            {/* Technical Crosshairs / Stage overlay indicators */}
            <div className="flex justify-between items-start">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg border border-zinc-300 bg-white/80 backdrop-blur-md shadow-sm">
                <span className="w-2 h-2 rounded-full bg-[#ed2690] animate-ping" />
                <span className="text-[11px] font-mono font-bold text-zinc-800 uppercase">
                  3D REAL-TIME INSPECTOR
                </span>
              </div>
              <div className="text-[11px] font-mono text-zinc-400">
                STAGE [ 0{currentStage + 1} / 05 ]
              </div>
            </div>

            {/* Bottom Callout Banner */}
            <div className="mt-auto pointer-events-auto bg-white/90 backdrop-blur-md border border-zinc-200/90 p-4 rounded-2xl shadow-xl flex items-center justify-between gap-4">
              <div>
                <div className="text-[10px] font-mono uppercase text-zinc-400 font-semibold">
                  LIVE CONFIGURATION
                </div>
                <div className="text-xs font-bold text-zinc-900">
                  {activeStageData.category} • Stage Active
                </div>
              </div>

              <button
                onClick={onStartCustomSolution}
                className="px-4 py-2 rounded-xl bg-zinc-900 text-white font-semibold text-xs hover:bg-[#ed2690] transition-colors cursor-pointer"
              >
                Quote This Setup →
              </button>
            </div>
          </div>
        </div>

        {/* Milestone Completion Banner at Section End */}
        <div className="relative z-30 pointer-events-auto mt-20 pt-12 border-t border-zinc-200 text-center max-w-2xl mx-auto space-y-4">
          <div className="text-xs font-mono uppercase tracking-widest text-[#ed2690] font-bold">
            FINISHED CUSTOM SPECIFICATION
          </div>
          <h4 className="text-2xl sm:text-3xl font-extrabold text-zinc-950">
            YOUR CORPORATE UMBRELLA
          </h4>
          <p className="text-sm text-zinc-600">
            Every component is calibrated for your corporate fleet. Ready to test physical samples
            and review bulk tiered pricing?
          </p>
          <div className="pt-2">
            <button
              onClick={onStartCustomSolution}
              className="inline-flex items-center gap-3 px-8 py-4 rounded-full bg-zinc-950 text-white font-bold text-xs tracking-wider uppercase hover:bg-[#ed2690] transition-all hover:scale-105 shadow-xl cursor-pointer"
            >
              <span>START YOUR CUSTOM SOLUTION</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
