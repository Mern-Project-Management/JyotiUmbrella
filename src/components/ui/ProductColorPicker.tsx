"use client";

import { useState } from "react";
import { Check } from "lucide-react";

interface ColorItem {
  name: string;
  hex?: string;
}

interface QuickStat {
  label: string;
  value: string;
}

interface ProductColorPickerProps {
  colors: ColorItem[];
  quickStats: QuickStat[];
}

export default function ProductColorPicker({ colors, quickStats }: ProductColorPickerProps) {
  const [selectedIndex, setSelectedIndex] = useState(0);

  return (
    <div className="space-y-4">
      {/* ── Color swatches ── */}
      {colors.length > 0 && (
        <div>
          <div className="flex items-center justify-between mb-2.5">
            <span className="text-[10px] font-bold uppercase tracking-[0.1em] text-zinc-500">
              Available Canopy Colors:
            </span>
            <span className="text-[11px] font-semibold text-zinc-700">
              {colors[selectedIndex]?.name ?? ""}
            </span>
          </div>
          <div className="flex items-center gap-2.5">
            {colors.map((color, idx) => {
              const isActive = idx === selectedIndex;
              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setSelectedIndex(idx)}
                  title={color.name}
                  className={`relative w-9 h-9 rounded-full transition-all duration-200 focus:outline-none ${
                    isActive
                      ? "ring-2 ring-[#ed2690] ring-offset-2"
                      : "ring-1 ring-zinc-200 hover:ring-zinc-400"
                  }`}
                  style={{ backgroundColor: color.hex ?? "#888888" }}
                >
                  {isActive && (
                    <span className="absolute inset-0 flex items-center justify-center">
                      <Check className="w-4 h-4 text-white drop-shadow-sm" strokeWidth={3} />
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* ── Quick stats bar ── */}
      {quickStats.length > 0 && (
        <div className="rounded-xl bg-zinc-50 border border-zinc-200/80 px-4 py-3">
          <div className="grid grid-cols-4 divide-x divide-zinc-200">
            {quickStats.map(({ label, value }) => (
              <div key={label} className="flex flex-col items-center px-2 first:pl-0 last:pr-0">
                <span className="text-[9px] font-bold uppercase tracking-[0.08em] text-zinc-400 mb-1">
                  {label}
                </span>
                <span className="text-sm font-extrabold text-zinc-900 leading-tight">{value}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
