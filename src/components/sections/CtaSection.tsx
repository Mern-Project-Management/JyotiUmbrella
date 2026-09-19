"use client";

import { ArrowRight, ShieldCheck, Truck, RotateCcw } from "lucide-react";

export default function CtaSection() {
  return (
    <section className="relative z-20 py-24 px-6 md:px-12 max-w-7xl mx-auto">
      <div className="relative overflow-hidden rounded-3xl bg-zinc-950 border border-zinc-800 p-10 md:p-16 text-center shadow-2xl">
        {/* Subtle accent glow */}
        <div className="absolute -top-24 -left-24 w-80 h-80 bg-[#ed2690]/15 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 -right-24 w-80 h-80 bg-white/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 max-w-2xl mx-auto">
          <div className="inline-block text-xs font-mono font-bold tracking-widest text-[#ed2690] uppercase bg-[#ed2690]/10 border border-[#ed2690]/30 px-4 py-1.5 rounded-full mb-6">
            Immediate Dispatch & Global Express
          </div>

          <h2 className="text-4xl sm:text-5xl font-extrabold text-white tracking-tight leading-tight mb-6">
            Ready to Upgrade Your Rain Defense?
          </h2>

          <p className="text-zinc-400 text-base sm:text-lg mb-8 leading-relaxed">
            Experience the unmatched fusion of aerodynamic balance,
            hydrophobic science, and timeless Jyoti heritage.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
            <button className="w-full sm:w-auto px-8 py-4 rounded-xl bg-[#ed2690] hover:bg-[#d81b7f] text-white font-bold text-sm tracking-wider uppercase transition-all duration-300 shadow-xl shadow-[#ed2690]/25 flex items-center justify-center gap-2 hover:-translate-y-0.5">
              <span>Order Storm-Shield Elite</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <button className="w-full sm:w-auto px-8 py-4 rounded-xl bg-white/10 hover:bg-white/15 text-white font-semibold text-sm tracking-wider uppercase border border-white/20 backdrop-blur-md transition-all duration-300">
              Download Tech Dossier
            </button>
          </div>

          {/* Guarantees */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-8 border-t border-zinc-800 text-xs text-zinc-400">
            <div className="flex items-center justify-center gap-2">
              <ShieldCheck className="w-4 h-4 text-[#ed2690]" />
              <span>Lifetime Mechanism Guarantee</span>
            </div>
            <div className="flex items-center justify-center gap-2">
              <Truck className="w-4 h-4 text-[#ed2690]" />
              <span>Express Insured Shipping</span>
            </div>
            <div className="flex items-center justify-center gap-2">
              <RotateCcw className="w-4 h-4 text-[#ed2690]" />
              <span>30-Day Field Test Returns</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
