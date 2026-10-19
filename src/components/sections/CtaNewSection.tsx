"use client";

import Link from "next/link";
import {
  ArrowRight,
  MessageSquare,
  Clock,
  ShieldCheck,
  Building2,
  Sparkles,
} from "lucide-react";
import AnimatedTextTitle from "@/components/about/AnimatedTextTitle";

export default function CtaNewSection() {
  return (
    <section
      id="cta"
      className="relative w-full py-20 sm:py-28 bg-white text-zinc-900 overflow-hidden border-t border-zinc-200/80"
    >
      {/* Soft ambient radial glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 65% 55% at 50% 50%, rgba(237,38,144,0.06) 0%, transparent 70%)",
        }}
      />

      <div className="relative z-30 w-full max-w-4xl mx-auto px-6 sm:px-8 text-center flex flex-col items-center justify-center">
        {/* Section Header */}
        <div className="text-[10px] font-mono tracking-[0.25em] uppercase text-zinc-500 mb-4 inline-flex items-center gap-3">
          <span className="w-6 h-px bg-[#ed2690]" />
          <span className="font-bold">07 — THE INVITATION</span>
          <span className="w-6 h-px bg-[#ed2690]" />
        </div>

        <h2 className="text-3xl sm:text-4xl xl:text-5xl font-light tracking-tight text-zinc-950 leading-tight mb-4">
          <AnimatedTextTitle text="Ready for Your" textColor="#18181b" />{" "}
          <strong className="font-black text-black">
            <AnimatedTextTitle text="Next Season?" textColor="#09090b" delay={0.35} />
          </strong>
        </h2>

        <p className="text-[14px] sm:text-[16px] text-zinc-600 max-w-xl mx-auto font-normal mb-8 leading-relaxed">
          Request custom wholesale catalog pricing and tailored quotations for corporate gifting, bulk supply, or bespoke brand manufacturing.
        </p>

        {/* Inquiry Button Redirecting to Contact Us Page & Direct Form Area */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            href="/contact-us#contact-form"
            className="group inline-flex items-center gap-3 px-8 py-4 rounded-full bg-[#ed2690] text-white font-mono text-xs uppercase tracking-wider font-bold shadow-[0_12px_28px_rgba(237,38,144,0.3)] hover:shadow-[0_18px_36px_rgba(237,38,144,0.45)] hover:bg-[#d61b7e] hover:-translate-y-0.5 active:translate-y-0 transition-all duration-300"
          >
            <MessageSquare className="w-4 h-4 transition-transform group-hover:scale-110" />
            <span>Send An Inquiry</span>
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        {/* Trust & Guarantee Indicators */}
        <div className="mt-12 pt-8 border-t border-zinc-100 flex flex-wrap items-center justify-center gap-6 sm:gap-10 text-[11px] font-mono text-zinc-500">
          <div className="flex items-center gap-2">
            <Clock className="w-3.5 h-3.5 text-[#ed2690]" />
            <span>Avg. response &lt; 2 hrs</span>
          </div>
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
            <span>Direct Factory Supply</span>
          </div>
          <div className="flex items-center gap-2">
            <Building2 className="w-3.5 h-3.5 text-[#ed2690]" />
            <span>Pan-India B2B &amp; Corporate Delivery</span>
          </div>
        </div>
      </div>
    </section>
  );
}
