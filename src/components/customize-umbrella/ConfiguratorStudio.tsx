"use client";

import { Sparkles, ArrowRight, Check } from "lucide-react";
import AnimatedTextTitle from "@/components/about/AnimatedTextTitle";

export interface ConfiguratorStudioProps {
  selectedModel: string;
  setSelectedModel: (model: string) => void;
  selectedColor: { name: string; hex: string; bgClass: string };
  setSelectedColor: (color: { name: string; hex: string; bgClass: string }) => void;
  selectedPlacement: string;
  setSelectedPlacement: (placement: string) => void;
  selectedHandle: string;
  setSelectedHandle: (handle: string) => void;
  selectedUvProtection: boolean;
  setSelectedUvProtection: (val: boolean) => void;
  selectedWindVents: boolean;
  setSelectedWindVents: (val: boolean) => void;
  selectedCustomBox: boolean;
  setSelectedCustomBox: (val: boolean) => void;
  onApplyConfig: () => void;
}

export const COLOR_SWATCHES = [
  { name: "Executive Midnight Navy", hex: "#1a253c", bgClass: "bg-[#1a253c]" },
  { name: "Matte Stealth Black", hex: "#18181b", bgClass: "bg-[#18181b]" },
  { name: "British Racing Green", hex: "#15422d", bgClass: "bg-[#15422d]" },
  { name: "Crimson Heritage Red", hex: "#991b1b", bgClass: "bg-[#991b1b]" },
  { name: "Warm Titanium Silver", hex: "#94a3b8", bgClass: "bg-[#94a3b8]" },
  { name: "Signature Jyoti Pink", hex: "#ed2690", bgClass: "bg-[#ed2690]" },
  { name: "Sunlight Canary Amber", hex: "#d97706", bgClass: "bg-[#d97706]" },
];

export default function ConfiguratorStudio({
  selectedModel,
  setSelectedModel,
  selectedColor,
  setSelectedColor,
  selectedPlacement,
  setSelectedPlacement,
  selectedHandle,
  setSelectedHandle,
  selectedUvProtection,
  setSelectedUvProtection,
  selectedWindVents,
  setSelectedWindVents,
  selectedCustomBox,
  setSelectedCustomBox,
  onApplyConfig,
}: ConfiguratorStudioProps) {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-6 sm:-mt-10 mb-16 relative z-20">
      <div className="bg-white rounded-3xl border border-zinc-200/90 shadow-xl overflow-hidden">
        {/* Top Header Bar */}
        <div className="p-6 sm:p-8 border-b border-zinc-100 bg-gradient-to-r from-zinc-900 via-zinc-800 to-zinc-900 text-white flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#ed2690]/20 border border-[#ed2690]/40 text-[#ed2690] text-xs font-mono font-bold uppercase tracking-wider mb-2">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Interactive Studio Preview</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black tracking-tight text-white leading-tight">
              <AnimatedTextTitle
                text="Configure Your"
                textColor="#ffffff"
                className="text-white"
              />{" "}
              <AnimatedTextTitle
                text="Prototype"
                textColor="#ed2690"
                delay={0.35}
                className="text-[#ed2690]"
              />
            </h2>
            <p className="text-zinc-300 text-xs sm:text-sm mt-1 max-w-xl">
              Adjust canopy shades, handle materials, and branding placements in real-time. Apply selections directly to your formal RFQ inquiry.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onApplyConfig}
              className="px-5 py-2.5 rounded-full bg-gradient-to-r from-[#ed2690] to-zinc-900 hover:from-[#cf2680] hover:to-black text-white text-xs sm:text-sm font-bold flex items-center gap-2 transition-all shadow-md active:scale-95 cursor-pointer"
            >
              <span>Apply to Inquiry Form</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Configurator Body */}
        <div className="p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* LEFT: Live Visual Prototype Mockup Card */}
          <div className="lg:col-span-6 bg-gradient-to-b from-[#f2eef6] to-[#e4dee9] rounded-2xl p-6 sm:p-8 border border-zinc-200/80 relative flex flex-col items-center justify-center min-h-[380px]">
            {/* Status Badges */}
            <div className="absolute top-4 left-4 flex flex-col gap-1.5 z-10">
              <span className="inline-flex items-center px-2.5 py-1 rounded-md text-[11px] font-bold bg-zinc-900 text-white shadow-xs">
                {selectedModel}
              </span>
              <span className="inline-flex items-center px-2.5 py-1 rounded-md text-[11px] font-semibold bg-[#ed2690] text-white shadow-xs">
                {selectedPlacement}
              </span>
            </div>

            <div className="absolute top-4 right-4 z-10">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono font-bold bg-white/90 text-zinc-800 border border-zinc-200">
                <span
                  className="w-3 h-3 rounded-full border border-black/10 inline-block"
                  style={{ backgroundColor: selectedColor.hex }}
                />
                <span>{selectedColor.name.split(" ")[0]}</span>
              </span>
            </div>

            {/* Simulated Visual Umbrella Representation */}
            <div className="relative w-64 h-64 sm:w-72 sm:h-72 my-4 flex items-center justify-center">
              <div
                className="w-48 h-48 sm:w-56 sm:h-56 rounded-full shadow-2xl transition-all duration-500 relative flex items-center justify-center border-4 border-white/50"
                style={{ backgroundColor: selectedColor.hex }}
              >
                {/* Simulated Umbrella Segments & Logo Placement */}
                <div className="absolute inset-0 rounded-full border-2 border-white/20 pointer-events-none" />
                <div className="absolute w-full h-[1px] bg-white/25 top-1/2 left-0" />
                <div className="absolute h-full w-[1px] bg-white/25 top-0 left-1/2" />

                {/* Canopy Logo Simulation */}
                <div className="bg-white/90 backdrop-blur-xs px-3 py-1 rounded-md shadow-md text-[10px] font-black uppercase tracking-widest text-zinc-900 border border-white/80">
                  [ YOUR BRAND ]
                </div>

                {/* Wind Vents Indicator */}
                {selectedWindVents && (
                  <span className="absolute -top-3 bg-zinc-900 text-white text-[9px] font-bold px-2 py-0.5 rounded-full border border-zinc-700">
                    Dual Wind Vents
                  </span>
                )}

                {/* UV Indicator */}
                {selectedUvProtection && (
                  <span className="absolute -bottom-3 bg-blue-600 text-white text-[9px] font-bold px-2 py-0.5 rounded-full border border-blue-400">
                    UPF 50+ Titanium Shield
                  </span>
                )}
              </div>
            </div>

            {/* Bottom Handle Spec pill */}
            <div className="w-full mt-2 bg-white/80 backdrop-blur-xs rounded-xl p-3 border border-zinc-200/80 flex items-center justify-between text-xs">
              <span className="text-zinc-600 font-medium">Handle Finish:</span>
              <span className="font-bold text-zinc-900">{selectedHandle}</span>
            </div>
          </div>

          {/* RIGHT: Interactive Option Controllers */}
          <div className="lg:col-span-6 space-y-6">
            {/* 1. Umbrella Model */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-zinc-500 mb-2">
                1. Select Umbrella Architecture
              </label>
              <div className="grid grid-cols-2 gap-2 sm:gap-2.5">
                {[
                  "Executive 3-Fold Auto",
                  "Heavy-Duty Windproof",
                  '30" Double-Canopy Golf',
                  'Classic Walking 27"',
                ].map((model) => (
                  <button
                    key={model}
                    type="button"
                    onClick={() => setSelectedModel(model)}
                    className={`p-3 rounded-xl text-xs font-bold text-left transition-all border cursor-pointer ${
                      selectedModel === model
                        ? "bg-[#ed2690] text-white border-[#ed2690] shadow-sm"
                        : "bg-zinc-50 hover:bg-zinc-100 text-zinc-800 border-zinc-200"
                    }`}
                  >
                    {model}
                  </button>
                ))}
              </div>
            </div>

            {/* 2. Canopy Color Palette */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-zinc-500 mb-2">
                2. Canopy Fabric Tone (Pantone Matching Available)
              </label>
              <div className="flex flex-wrap gap-2.5 items-center">
                {COLOR_SWATCHES.map((color) => (
                  <button
                    key={color.name}
                    type="button"
                    onClick={() => setSelectedColor(color)}
                    title={color.name}
                    className={`w-9 h-9 rounded-full transition-all flex items-center justify-center border-2 cursor-pointer ${
                      selectedColor.name === color.name
                        ? "ring-2 ring-[#ed2690] ring-offset-2 scale-110 border-white"
                        : "border-zinc-300 hover:scale-105"
                    } ${color.bgClass}`}
                  >
                    {selectedColor.name === color.name && (
                      <Check className="w-4 h-4 text-white drop-shadow-md" />
                    )}
                  </button>
                ))}
                <span className="text-xs text-zinc-500 font-medium ml-2">
                  {selectedColor.name}
                </span>
              </div>
            </div>

            {/* 3. Logo Placement */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-zinc-500 mb-2">
                3. Logo Printing Panels
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {["1 Panel", "2 Panels Opposite", "4 Panels Alternating", "All 8 Panels"].map(
                  (placement) => (
                    <button
                      key={placement}
                      type="button"
                      onClick={() => setSelectedPlacement(placement)}
                      className={`py-2 px-2.5 rounded-lg text-xs font-bold text-center transition-all border cursor-pointer ${
                        selectedPlacement === placement
                          ? "bg-zinc-900 text-white border-zinc-900"
                          : "bg-white text-zinc-700 border-zinc-200 hover:border-zinc-300"
                      }`}
                    >
                      {placement}
                    </button>
                  )
                )}
              </div>
            </div>

            {/* 4. Handle Craftsmanship */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-zinc-500 mb-2">
                4. Ergonomic Handle Selection
              </label>
              <div className="grid grid-cols-2 gap-2">
                {[
                  "Solid Natural Walnut",
                  "Soft-Touch Matte Rubber",
                  "Anodized Aluminum CNC",
                  "Classic Curved Hook",
                ].map((handle) => (
                  <button
                    key={handle}
                    type="button"
                    onClick={() => setSelectedHandle(handle)}
                    className={`py-2 px-3 rounded-lg text-xs font-medium text-left transition-all border cursor-pointer ${
                      selectedHandle === handle
                        ? "bg-zinc-100 text-zinc-900 font-bold border-[#ed2690]"
                        : "bg-white text-zinc-600 border-zinc-200 hover:bg-zinc-50"
                    }`}
                  >
                    {handle}
                  </button>
                ))}
              </div>
            </div>

            {/* 5. Additional Performance Treatments */}
            <div className="pt-2 border-t border-zinc-100">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs">
                <label className="flex items-center gap-2 cursor-pointer p-2 rounded-lg bg-zinc-50 hover:bg-zinc-100">
                  <input
                    type="checkbox"
                    checked={selectedUvProtection}
                    onChange={(e) => setSelectedUvProtection(e.target.checked)}
                    className="rounded text-[#ed2690] focus:ring-[#ed2690]"
                  />
                  <span className="font-semibold text-zinc-800">UPF 50+ UV Shield</span>
                </label>

                <label className="flex items-center gap-2 cursor-pointer p-2 rounded-lg bg-zinc-50 hover:bg-zinc-100">
                  <input
                    type="checkbox"
                    checked={selectedWindVents}
                    onChange={(e) => setSelectedWindVents(e.target.checked)}
                    className="rounded text-[#ed2690] focus:ring-[#ed2690]"
                  />
                  <span className="font-semibold text-zinc-800">Wind Vents</span>
                </label>

                <label className="flex items-center gap-2 cursor-pointer p-2 rounded-lg bg-zinc-50 hover:bg-zinc-100">
                  <input
                    type="checkbox"
                    checked={selectedCustomBox}
                    onChange={(e) => setSelectedCustomBox(e.target.checked)}
                    className="rounded text-[#ed2690] focus:ring-[#ed2690]"
                  />
                  <span className="font-semibold text-zinc-800">Gift Box Packaging</span>
                </label>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
