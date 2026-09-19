"use client";

import { Check, Palette } from "lucide-react";

export interface ColorOption {
  id: string;
  name: string;
  hex: string;
  badge: string;
  description: string;
}

export const colorOptions: ColorOption[] = [
  {
    id: "black",
    name: "Onyx Black",
    hex: "#09090b",
    badge: "Stealth Classic",
    description: "Deep obsidian black with an anti-reflective satin clearcoat.",
  },
  {
    id: "white",
    name: "Glacier White",
    hex: "#f4f4f5",
    badge: "High Contrast",
    description: "Clean architectural white engineered for maximum solar heat reflection.",
  },
  {
    id: "magenta",
    name: "Signature Magenta",
    hex: "#ed2690",
    badge: "Iconic Accent",
    description: "Vibrant high-fashion storm warning hue with deep optical saturation.",
  },
  {
    id: "slate",
    name: "Carbon Slate",
    hex: "#27272a",
    badge: "Industrial Edition",
    description: "Dark gunmetal grey with an aerospace woven matte texture.",
  },
];

interface ColorCustomizerProps {
  currentColor: string;
  onSelectColor: (hex: string) => void;
}

export default function ColorCustomizer({
  currentColor,
  onSelectColor,
}: ColorCustomizerProps) {
  const activeOption =
    colorOptions.find((c) => c.hex.toLowerCase() === currentColor.toLowerCase()) ||
    colorOptions[0];

  return (
    <section
      id="customizer"
      className="relative z-20 py-24 px-6 md:px-12 max-w-7xl mx-auto"
    >
      <div className="rounded-3xl bg-zinc-50 border border-zinc-200 p-8 md:p-14 shadow-xl">
        <div className="max-w-xl">
          {/* Tag */}
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#ed2690]/10 border border-[#ed2690]/25 text-[#ed2690] text-xs font-mono font-bold tracking-wider uppercase mb-4">
            <Palette className="w-3.5 h-3.5" />
            <span>Interactive Canopy Studio</span>
          </div>

          <h2 className="text-3xl md:text-5xl font-extrabold text-zinc-950 tracking-tight mb-4">
            Personalize Your Canopy Finish.
          </h2>

          <p className="text-zinc-600 text-sm md:text-base leading-relaxed mb-8">
            Click any signature finish below to preview it dynamically rendered
            in real-time on the 3D model above.
          </p>

          {/* Color buttons */}
          <div className="flex flex-wrap gap-4 mb-8">
            {colorOptions.map((c) => {
              const isSelected = currentColor.toLowerCase() === c.hex.toLowerCase();
              return (
                <button
                  key={c.id}
                  onClick={() => onSelectColor(c.hex)}
                  className={`group relative flex items-center gap-3 px-4 py-2.5 rounded-2xl border transition-all duration-300 ${
                    isSelected
                      ? "bg-white border-[#ed2690] shadow-md scale-105"
                      : "bg-white/80 border-zinc-200 hover:border-zinc-300 hover:bg-white"
                  }`}
                >
                  <span
                    className="w-5 h-5 rounded-full border border-zinc-300 flex items-center justify-center transition-transform group-hover:scale-110"
                    style={{ backgroundColor: c.hex }}
                  >
                    {isSelected && (
                      <Check
                        className={`w-3 h-3 drop-shadow ${
                          c.hex === "#f4f4f5" ? "text-zinc-900" : "text-white"
                        }`}
                      />
                    )}
                  </span>
                  <span className="text-xs font-semibold text-zinc-900">
                    {c.name}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Selected finish detail */}
          <div className="p-5 rounded-2xl bg-white border border-zinc-200 flex items-start gap-4 shadow-sm">
            <div
              className="w-12 h-12 rounded-xl flex-shrink-0 border border-zinc-200 shadow-sm"
              style={{ backgroundColor: activeOption.hex }}
            />
            <div>
              <div className="flex items-center gap-2 mb-1">
                <h4 className="text-sm font-bold text-zinc-950">
                  {activeOption.name}
                </h4>
                <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-[#ed2690]/10 text-[#ed2690] border border-[#ed2690]/20">
                  {activeOption.badge}
                </span>
              </div>
              <p className="text-xs text-zinc-600 leading-relaxed">
                {activeOption.description}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
