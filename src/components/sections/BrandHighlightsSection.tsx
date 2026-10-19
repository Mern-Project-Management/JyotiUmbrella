"use client";

import { Home, LayoutGrid, ShieldCheck, Star } from "lucide-react";

interface PillarItem {
  id: string;
  title: string;
  desc: string;
  icon: any;
}

const PILLARS: PillarItem[] = [
  {
    id: "in-house",
    title: "In-house, made in India",
    desc: "High-quality rib structure, manufactured by our own team.",
    icon: Home,
  },
  {
    id: "bank-of-designs",
    title: "Bank of designs",
    desc: "A wide library of designs to choose from.",
    icon: LayoutGrid,
  },
  {
    id: "complaint-free",
    title: "Complaint-free operation",
    desc: "Smooth, reliable use you can count on, every time.",
    icon: ShieldCheck,
  },
  {
    id: "fabrics",
    title: "High-quality fabrics",
    desc: "Durable, carefully selected fabrics that last.",
    icon: Star,
  },
];

export default function BrandHighlightsSection() {
  return (
    <section
      id="brand-pillars"
      className="relative w-full pt-10 sm:pt-14 pb-16 sm:pb-20 bg-[#f8fafc] text-zinc-900 border-t border-zinc-200/80 overflow-hidden"
    >
      <div className="w-full max-w-6xl mx-auto px-6 md:px-10 lg:px-12">
        {/* Header: Title & Subtitle matching the brand section font family */}
        <div className="mb-10 sm:mb-12 max-w-2xl">
          <div className="flex items-center gap-3 mb-2.5">
            <span className="w-5 h-px bg-[#ed2690]" />
            <span className="text-[10px] font-mono tracking-[0.34em] uppercase font-bold text-zinc-500">
              04 — Built Right
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-bold text-zinc-950 tracking-tight leading-[1.15]">
            Built right, start to finish
          </h2>
          <p className="mt-3 text-[15px] text-zinc-500 leading-relaxed font-normal">
            From the frame to the fabric, everything is made with care and checked before it reaches you.
          </p>
        </div>

        {/* 2x2 Grid of Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
          {PILLARS.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <div
                key={pillar.id}
                className="relative flex items-center gap-5 p-6 sm:p-7 rounded-2xl bg-white border border-slate-200/90 border-l-4 border-l-[#ed2690] shadow-[0_4px_16px_rgba(0,0,0,0.03)] hover:shadow-[0_8px_24px_rgba(237,38,144,0.08)] transition-all duration-300"
              >
                {/* Circular Pink Icon Badge */}
                <div className="w-14 h-14 rounded-full bg-[#ed2690]/10 flex items-center justify-center shrink-0">
                  <Icon className="w-6 h-6 text-[#ed2690] stroke-[1.8]" />
                </div>

                {/* Text Content */}
                <div className="min-w-0">
                  <h3 className="text-lg sm:text-[19px] font-bold text-zinc-950 tracking-tight leading-snug">
                    {pillar.title}
                  </h3>
                  <p className="mt-1 text-sm text-zinc-500 leading-relaxed font-normal">
                    {pillar.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
