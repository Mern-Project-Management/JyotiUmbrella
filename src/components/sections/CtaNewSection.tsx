"use client";

import { ArrowRight } from "lucide-react";

export default function CtaNewSection() {
  return (
    <section
      id="cta"
      className="relative w-full min-h-screen py-24 sm:py-32 bg-white text-zinc-900 overflow-hidden border-t border-zinc-200/80"
    >
      {/* Soft ambient radial glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 65% 55% at 50% 50%, rgba(237,38,144,0.045) 0%, transparent 70%)",
        }}
      />

      <div className="relative z-30 max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 text-center">
        <div className="text-[11px] font-mono tracking-[0.25em] uppercase text-zinc-500 mb-6 inline-flex items-center gap-3">
          <span className="w-6 h-px bg-[#ed2690]" />
          <span className="font-bold">07 — THE INVITATION</span>
          <span className="w-6 h-px bg-[#ed2690]" />
        </div>

        <div className="text-xs font-mono uppercase tracking-widest text-[#ed2690] font-bold mb-3">
          Protection that goes wherever life takes you.
        </div>

        <h2 className="text-4xl sm:text-6xl lg:text-7xl font-light tracking-tight text-zinc-950 leading-[1.04] mb-6">
          Ready for Your <br />
          <strong className="font-black text-black">Next Season?</strong>
        </h2>

        <p className="text-base sm:text-lg text-zinc-600 max-w-xl mx-auto font-normal mb-10 leading-relaxed">
          Explore our collection and find an umbrella designed around your lifestyle, mobility, and everyday protection.
        </p>

        {/* 3D Umbrella Focus Area Spacer (Center Heroic 1.15x scale) */}
        <div className="w-full h-[240px] sm:h-[320px] pointer-events-none flex items-center justify-center relative mb-12">
          <div className="text-center opacity-0 select-none">
            [3D Model Floating Center Heroic 1.15x Scale]
          </div>
        </div>

        {/* Action Buttons in Light Theme */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 max-w-md mx-auto">
          <a
            href="/products"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 py-4 rounded-full bg-zinc-900 text-white text-xs font-mono uppercase tracking-wider font-bold hover:bg-[#ed2690] hover:text-white transition-all duration-300 cursor-pointer shadow-md group"
          >
            <span>Explore Collection</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </a>
          <a
            href="/contact-us"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 py-4 rounded-full bg-transparent border-2 border-zinc-300 text-zinc-800 text-xs font-mono uppercase tracking-wider font-bold hover:border-zinc-900 hover:text-zinc-950 hover:bg-zinc-50 transition-all cursor-pointer shadow-2xs"
          >
            <span>Contact Us</span>
          </a>
        </div>
      </div>
    </section>
  );
}
