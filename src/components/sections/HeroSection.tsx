"use client";

import { Wind, ShieldCheck, Zap } from "lucide-react";

export default function HeroSection() {
  const scrollToStory = () => {
    const el = document.getElementById("story");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="relative min-h-screen flex flex-col justify-between pt-32 pb-16 px-6 md:px-12 max-w-7xl mx-auto z-20">
      {/* Top Banner & Headline */}
      <div className="max-w-2xl mt-8">
        {/* Status Pill */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#ed2690]/10 border border-[#ed2690]/25 text-[#ed2690] text-xs font-semibold tracking-wider uppercase mb-6 backdrop-blur-md">
          <span>🇮🇳</span>
          <span>PROUD INDIAN MANUFACTURER • EST. 1983</span>
        </div>

        {/* Title */}
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-zinc-950 leading-[1.08] mb-5">
          SHIELDING WITH <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-black via-zinc-800 to-zinc-600">
            STYLE, COMFORT &amp; DURABILITY.
          </span>
        </h1>

        {/* Short Bullet Points */}
        <ul className="space-y-2 mb-8 max-w-xl text-zinc-700 font-medium text-sm sm:text-base">
          <li className="flex items-center gap-2.5">
            <span className="w-2 h-2 rounded-full bg-[#ed2690] shrink-0" />
            <span><strong>Made in India:</strong> 43+ years of experience | Mumbai &amp; Umbergaon plants</span>
          </li>
          <li className="flex items-center gap-2.5">
            <span className="w-2 h-2 rounded-full bg-[#ed2690] shrink-0" />
            <span><strong>Storm Resilient:</strong> Anti-inversion tempered alloy springs</span>
          </li>
          <li className="flex items-center gap-2.5">
            <span className="w-2 h-2 rounded-full bg-[#ed2690] shrink-0" />
            <span><strong>Quality Standard:</strong> ISO 9001:2015 with &lt; 1% rejection rate</span>
          </li>
        </ul>

        {/* Action Buttons */}
        <div className="flex flex-wrap items-center gap-4">
          <button
            onClick={scrollToStory}
            className="px-7 py-3.5 rounded-xl bg-black hover:bg-zinc-800 text-white font-bold text-sm tracking-wider uppercase transition-all duration-300 shadow-lg shadow-black/10 hover:-translate-y-0.5 active:translate-y-0"
          >
            Explore 3D Anatomy
          </button>
          <a
            href="#who-we-are"
            className="px-7 py-3.5 rounded-xl bg-white hover:bg-zinc-50 text-zinc-900 font-semibold text-sm tracking-wider uppercase border border-zinc-300 shadow-sm transition-all duration-300 hover:border-[#ed2690] hover:text-[#ed2690]"
          >
            Our Manufacturing
          </a>
        </div>
      </div>

      {/* Floating Specs Bar */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-12 border-t border-zinc-200 max-w-3xl">
        <div className="flex items-center gap-3.5 p-3 rounded-xl bg-white/90 border border-zinc-200 shadow-sm backdrop-blur-sm">
          <div className="w-10 h-10 rounded-lg bg-zinc-100 flex items-center justify-center text-zinc-900">
            <Wind className="w-5 h-5" />
          </div>
          <div>
            <div className="text-xl font-bold text-zinc-950">43+ Years</div>
            <div className="text-xs text-zinc-500">Years Of Experience</div>
          </div>
        </div>

        <div className="flex items-center gap-3.5 p-3 rounded-xl bg-white/90 border border-zinc-200 shadow-sm backdrop-blur-sm">
          <div className="w-10 h-10 rounded-lg bg-zinc-100 flex items-center justify-center text-zinc-900">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <div>
            <div className="text-xl font-bold text-zinc-950">&lt; 1% Defect</div>
            <div className="text-xs text-zinc-500">5-Stage QC Precision</div>
          </div>
        </div>

        <div className="flex items-center gap-3.5 p-3 rounded-xl bg-white/90 border border-zinc-200 shadow-sm backdrop-blur-sm">
          <div className="w-10 h-10 rounded-lg bg-[#ed2690]/10 flex items-center justify-center text-[#ed2690]">
            <Zap className="w-5 h-5" />
          </div>
          <div>
            <div className="text-xl font-bold text-zinc-950">500+ Designs</div>
            <div className="text-xs text-zinc-500">E-Series • Kidrella • Vevey</div>
          </div>
        </div>
      </div>

      {/* Scroll Down Prompt */}
      <div className="absolute bottom-6 right-8 hidden lg:flex items-center gap-3 text-zinc-400 text-xs font-mono tracking-widest uppercase">
        <span>Scroll to animate</span>
        <div className="w-7 h-11 rounded-full border-2 border-zinc-300 flex items-start justify-center p-1.5">
          <div className="w-1.5 h-2.5 bg-[#ed2690] rounded-full animate-bounce" />
        </div>
      </div>
    </section>
  );
}
