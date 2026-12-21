"use client";

import { useState } from "react";
import { Check } from "lucide-react";

interface SpecRow {
  label: string;
  value: string;
}

interface ProductTabsProps {
  productName: string;
  description: string;
  features: string[];
  specRows: SpecRow[];
}

export default function ProductTabs({
  productName,
  description,
  features,
  specRows,
}: ProductTabsProps) {
  const [activeTab, setActiveTab] = useState<"features" | "specs">("features");

  return (
    <div className="bg-white rounded-2xl border border-zinc-200/90 shadow-sm p-5 sm:p-8 mb-8">
      {/* Tab nav */}
      <div className="flex items-center gap-1.5 border-b border-zinc-200 pb-3 overflow-x-auto scrollbar-none mb-6">
        <button
          type="button"
          onClick={() => setActiveTab("features")}
          className={`px-3 py-1.5 rounded-md text-[10px] sm:text-[11px] font-bold transition-all whitespace-nowrap cursor-pointer uppercase tracking-wider ${
            activeTab === "features"
              ? "bg-zinc-900 text-white shadow-xs"
              : "text-zinc-600 hover:text-zinc-900 hover:bg-zinc-100"
          }`}
        >
          Features &amp; Highlights
        </button>
        {specRows.length > 0 && (
          <button
            type="button"
            onClick={() => setActiveTab("specs")}
            className={`px-3 py-1.5 rounded-md text-[10px] sm:text-[11px] font-bold transition-all whitespace-nowrap cursor-pointer uppercase tracking-wider ${
              activeTab === "specs"
                ? "bg-zinc-900 text-white shadow-xs"
                : "text-zinc-600 hover:text-zinc-900 hover:bg-zinc-100"
            }`}
          >
            Engineering Specifications
          </button>
        )}
      </div>

      {/* Features tab */}
      {activeTab === "features" && (
        <div className="space-y-5 animate-in fade-in duration-200">
          <div className="max-w-3xl mb-5">
            <h3 className="text-lg font-bold text-zinc-900 mb-1.5">
              Engineering Highlights of {productName}
            </h3>
            {description && (
              <div
                className="text-xs text-zinc-600 leading-relaxed font-normal prose prose-sm max-w-none"
                dangerouslySetInnerHTML={{ __html: description }}
              />
            )}
          </div>

          {features.length > 0 && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {features.map((feat, idx) => (
                <div
                  key={idx}
                  className="flex items-center gap-3 p-3 rounded-xl bg-zinc-50 border border-zinc-200/80"
                >
                  <div className="w-5 h-5 rounded-full bg-[#ed2690]/10 flex items-center justify-center shrink-0">
                    <Check className="w-3 h-3 text-[#ed2690]" />
                  </div>
                  <span className="text-[13px] text-zinc-700 font-medium leading-snug">{feat}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Specs tab */}
      {activeTab === "specs" && specRows.length > 0 && (
        <div className="space-y-5 animate-in fade-in duration-200">
          <div className="max-w-2xl mb-3">
            <h3 className="text-lg font-bold text-zinc-900 mb-0.5">
              Technical Laboratory Parameters
            </h3>
            <p className="text-[11px] text-zinc-500">
              Standardized metrics measured in accordance with ASTM &amp; ISO umbrella compliance.
            </p>
          </div>

          <div className="border border-zinc-200 rounded-xl overflow-hidden divide-y divide-zinc-200 bg-white text-[11px] sm:text-xs shadow-xs">
            {specRows.map(({ label, value }, idx) => (
              <div
                key={label}
                className={`grid grid-cols-1 sm:grid-cols-3 p-3 ${idx % 2 === 0 ? "bg-zinc-50" : ""}`}
              >
                <span className="font-bold text-zinc-900">{label}</span>
                <span className="sm:col-span-2 text-zinc-700">{value}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
