"use client";

import { Factory } from "lucide-react";
import { CUSTOMIZATION_OPTIONS_LIST } from "@/data/customizationData";
import AnimatedTextTitle from "@/components/about/AnimatedTextTitle";

export default function CustomizationCapabilities() {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center max-w-3xl mx-auto mb-14">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-zinc-100 text-zinc-800 text-xs font-mono font-bold uppercase tracking-widest mb-5">
          <Factory className="w-3.5 h-3.5 text-[#ed2690]" />
          <span>Full-Stack OEM Capabilities</span>
        </div>
        <h2 className="text-3xl sm:text-4xl font-extrabold text-zinc-900 tracking-tight leading-tight">
          <AnimatedTextTitle
            text="Anatomy of Bespoke"
            textColor="#18181b"
            className="text-zinc-900"
          />{" "}
          <AnimatedTextTitle
            text="Manufacturing"
            textColor="#ed2690"
            delay={0.35}
            className="text-[#ed2690]"
          />
        </h2>
        <p className="text-zinc-600 text-sm sm:text-base mt-5 leading-relaxed">
          Every detail is engineered to exact commercial tolerances. Combine premium textiles, industrial branding methods, and certified stormproof frames.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {CUSTOMIZATION_OPTIONS_LIST.map((pillar) => (
          <div
            key={pillar.id}
            className="bg-white rounded-2xl p-6 border border-zinc-200/80 shadow-sm hover:shadow-xl hover:border-[#ed2690]/40 transition-all duration-300 flex flex-col justify-between group"
          >
            <div>
              <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#ed2690] bg-[#ed2690]/10 px-2.5 py-0.5 rounded-full inline-block mb-3">
                {pillar.category}
              </span>
              <h3 className="text-lg font-bold text-zinc-900 mb-2 group-hover:text-[#ed2690] transition-colors">
                {pillar.title}
              </h3>
              <p className="text-zinc-600 text-xs leading-relaxed mb-4">
                {pillar.description}
              </p>

              <div className="space-y-3 pt-3 border-t border-zinc-100">
                {pillar.options.map((opt, i) => (
                  <div key={i} className="text-xs">
                    <div className="font-bold text-zinc-900 flex items-center gap-1.5">
                      <div className="w-1.5 h-1.5 rounded-full bg-[#ed2690]" />
                      <span>{opt.name}</span>
                    </div>
                    <p className="text-zinc-500 text-[11px] pl-3 mt-0.5">{opt.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-4 mt-4 border-t border-zinc-100 flex items-center justify-between text-xs text-zinc-400">
              <span>Custom Tolerances</span>
              <span className="font-mono text-zinc-700 font-bold">100% Guaranteed</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
