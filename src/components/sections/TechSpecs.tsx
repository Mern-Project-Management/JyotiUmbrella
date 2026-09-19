"use client";

import {
  ShieldAlert,
  Droplets,
  Wind,
  Feather,
  SunMedium,
  Award,
} from "lucide-react";

const specs = [
  {
    icon: Droplets,
    title: "Teflon™ EcoElite Treatment",
    desc: "Bio-based water repellency allows rain to bead instantly and slide off without moisture absorption.",
    highlight: "Zero Soaking",
  },
  {
    icon: Wind,
    title: "120 km/h Gale Stability",
    desc: "Aerodynamically profiled canopy channels wind pressure over the dome, eliminating forceful updraft drag.",
    highlight: "Storm Proof",
  },
  {
    icon: ShieldAlert,
    title: "Tempered Fiberglass Ribs",
    desc: "Flexible high-tensile ribs bend to extreme angles and bounce back into original posture without bending.",
    highlight: "Unbreakable",
  },
  {
    icon: Feather,
    title: "Ultra-Lightweight 340g",
    desc: "Hollow-core titanium and carbon-fiber lattice provides industrial strength at featherlight pack weight.",
    highlight: "Everyday Carry",
  },
  {
    icon: SunMedium,
    title: "UPF 50+ UV Solar Shield",
    desc: "Dual-layer micro-weave blocks 99.8% of harmful ultraviolet radiation and reduces heat underneath.",
    highlight: "All-Weather",
  },
  {
    icon: Award,
    title: "Jyoti Heritage Craftsmanship",
    desc: "Every component is precision machined, hand-inspected, and backed by a comprehensive lifetime warranty.",
    highlight: "Built To Last",
  },
];

export default function TechSpecs() {
  return (
    <section id="specs" className="relative z-20 py-24 px-6 md:px-12 max-w-7xl mx-auto">
      <div className="text-center max-w-2xl mx-auto mb-16">
        <span className="inline-block text-xs font-mono font-bold tracking-widest text-[#ed2690] uppercase bg-[#ed2690]/10 border border-[#ed2690]/25 px-3.5 py-1 rounded-full mb-3">
          Lab Tested & Certified
        </span>
        <h2 className="text-3xl sm:text-5xl font-extrabold text-zinc-950 tracking-tight mb-4">
          Architected for the Extreme.
        </h2>
        <p className="text-zinc-600 text-sm sm:text-base">
          From torrential monsoons to scorching sun, the Jyoti Storm-Shield
          delivers uncompromising protection through scientific precision.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {specs.map((item, idx) => {
          const Icon = item.icon;
          return (
            <div
              key={idx}
              className="group p-8 rounded-2xl bg-white border border-zinc-200 hover:border-[#ed2690]/40 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="flex items-center justify-between mb-6">
                <div className="w-12 h-12 rounded-xl bg-zinc-100 flex items-center justify-center text-zinc-900 group-hover:scale-110 group-hover:bg-[#ed2690]/10 group-hover:text-[#ed2690] transition-all duration-300">
                  <Icon className="w-6 h-6" />
                </div>
                <span className="text-[11px] font-mono font-semibold px-2.5 py-1 rounded-full bg-zinc-100 border border-zinc-200 text-zinc-700">
                  {item.highlight}
                </span>
              </div>
              <h3 className="text-xl font-bold text-zinc-950 mb-2 group-hover:text-[#ed2690] transition-colors">
                {item.title}
              </h3>
              <p className="text-sm text-zinc-600 leading-relaxed">
                {item.desc}
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
