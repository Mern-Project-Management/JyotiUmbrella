"use client";

import { useEffect, useRef } from "react";
import { Sparkles, Target, Eye, ShieldCheck, Check } from "lucide-react";
import AnimatedTextTitle from "./AnimatedTextTitle";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export default function AboutPurposePillarsSection() {
  const cardsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!cardsRef.current) return;
    const cards = cardsRef.current.querySelectorAll(".pillar-card");
    if (!cards.length) return;

    const ctx = gsap.context(() => {
      const animateCards = () => {
        gsap.fromTo(
          cards,
          {
            opacity: 0,
            y: 40,
          },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            ease: "power2.out",
            stagger: 0.18,
            delay: 0.25,
            overwrite: "auto",
          }
        );
      };

      ScrollTrigger.create({
        trigger: cardsRef.current,
        start: "top 85%",
        onEnter: animateCards,
        onEnterBack: animateCards,
      });
    }, cardsRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="w-full mb-[30px] lg:mb-[50px]">
      <div className="w-full max-w-[1408px] mx-auto px-6 md:px-12">
        {/* Header with Hyginelab-style Character Text Spring Animation */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-pink-50 border border-pink-100 text-[#ed2690] text-xs font-bold uppercase tracking-wider mb-3">
            <Sparkles className="w-3.5 h-3.5 fill-[#ed2690]" />
            <span>Our Purpose & Pillars</span>
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight leading-tight mb-3">
            <AnimatedTextTitle
              text="Driven by Purpose, Guided by Vision,"
              textColor="#18181b"
              className="text-zinc-900"
            />{" "}
            <br className="hidden sm:inline" />
            <AnimatedTextTitle
              text="Anchored in Core Values"
              textColor="#ed2690"
              delay={0.45}
              className="text-[#ed2690]"
            />
          </h2>
          <p className="text-zinc-600 text-sm sm:text-base leading-relaxed font-normal">
            At Jyoti Umbrella, our commitment extends beyond traditional manufacturing. We build sustainable weather defense ecosystems that protect health, enhance corporate value, and foster manufacturing excellence.
          </p>
        </div>

        {/* 3 Pillars Grid with Scroll Reveal */}
        <div ref={cardsRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {/* Card 1: Our Mission */}
          <div className="pillar-card relative bg-white/85 backdrop-blur-md rounded-3xl p-6 sm:p-8 border border-[#dfd2c4]/80 shadow-lg shadow-[#baa596]/15 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between overflow-hidden group">
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#ed2690] to-pink-400" />
            <div>
              <div className="flex items-center justify-between mb-5">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#ed2690] to-[#c71f7a] flex items-center justify-center text-white shadow-md shadow-[#ed2690]/25 group-hover:scale-105 transition-transform">
                  <Target className="w-6 h-6" />
                </div>
                <span className="px-3 py-1 rounded-full bg-pink-50 border border-pink-100 text-[#ed2690] text-[11px] font-bold uppercase tracking-wider">
                  + Our Mission
                </span>
              </div>
              <h3 className="text-xl font-bold text-zinc-900 mb-2">Our Mission</h3>
              <p className="text-xs sm:text-sm text-zinc-600 leading-relaxed font-normal">
                Delivering top-tier umbrella engineering, eco-friendly hydrophobic canopy materials, and precision kinetic frames to protect lives in all weather.
              </p>
            </div>
            <div>
              <div className="w-full h-px bg-zinc-100 my-5" />
              <div className="space-y-2.5 text-xs text-zinc-700 font-medium">
                <div className="flex items-center gap-2.5">
                  <div className="w-4 h-4 rounded-full bg-pink-50 text-[#ed2690] flex items-center justify-center flex-shrink-0">
                    <Check className="w-3 h-3 stroke-[3]" />
                  </div>
                  <span>100% Quality & Deluge Standards</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <div className="w-4 h-4 rounded-full bg-pink-50 text-[#ed2690] flex items-center justify-center flex-shrink-0">
                    <Check className="w-3 h-3 stroke-[3]" />
                  </div>
                  <span>Certified Eco-Friendly Formulations</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <div className="w-4 h-4 rounded-full bg-pink-50 text-[#ed2690] flex items-center justify-center flex-shrink-0">
                    <Check className="w-3 h-3 stroke-[3]" />
                  </div>
                  <span>24/7 Dedicated Client & B2B Support</span>
                </div>
              </div>
            </div>
          </div>

          {/* Card 2: Our Vision */}
          <div className="pillar-card relative bg-white/85 backdrop-blur-md rounded-3xl p-6 sm:p-8 border border-[#dfd2c4]/80 shadow-lg shadow-[#baa596]/15 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between overflow-hidden group">
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-600 to-indigo-500" />
            <div>
              <div className="flex items-center justify-between mb-5">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-blue-600 to-indigo-600 flex items-center justify-center text-white shadow-md shadow-blue-500/25 group-hover:scale-105 transition-transform">
                  <Eye className="w-6 h-6" />
                </div>
                <span className="px-3 py-1 rounded-full bg-blue-50 border border-blue-100 text-blue-600 text-[11px] font-bold uppercase tracking-wider">
                  + Our Vision
                </span>
              </div>
              <h3 className="text-xl font-bold text-zinc-900 mb-2">Our Vision</h3>
              <p className="text-xs sm:text-sm text-zinc-600 leading-relaxed font-normal">
                To become India&apos;s premier precision weather-defense & umbrella manufacturing enterprise, setting global benchmarks in kinetic design and durability.
              </p>
            </div>
            <div>
              <div className="w-full h-px bg-zinc-100 my-5" />
              <div className="space-y-2.5 text-xs text-zinc-700 font-medium">
                <div className="flex items-center gap-2.5">
                  <div className="w-4 h-4 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center flex-shrink-0">
                    <Check className="w-3 h-3 stroke-[3]" />
                  </div>
                  <span>Pan-India Operational Expansion</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <div className="w-4 h-4 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center flex-shrink-0">
                    <Check className="w-3 h-3 stroke-[3]" />
                  </div>
                  <span>Continuous Technical Crew Training</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <div className="w-4 h-4 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center flex-shrink-0">
                    <Check className="w-3 h-3 stroke-[3]" />
                  </div>
                  <span>Advanced Automated Mechanized Equipment</span>
                </div>
              </div>
            </div>
          </div>

          {/* Card 3: Our Core Values */}
          <div className="pillar-card relative bg-white/85 backdrop-blur-md rounded-3xl p-6 sm:p-8 border border-[#dfd2c4]/80 shadow-lg shadow-[#baa596]/15 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between overflow-hidden group">
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-purple-600 to-pink-500" />
            <div>
              <div className="flex items-center justify-between mb-5">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-purple-600 to-pink-600 flex items-center justify-center text-white shadow-md shadow-purple-500/25 group-hover:scale-105 transition-transform">
                  <ShieldCheck className="w-6 h-6" />
                </div>
                <span className="px-3 py-1 rounded-full bg-purple-50 border border-purple-100 text-purple-600 text-[11px] font-bold uppercase tracking-wider">
                  + Core Values
                </span>
              </div>
              <h3 className="text-xl font-bold text-zinc-900 mb-2">Our Core Values</h3>
              <p className="text-xs sm:text-sm text-zinc-600 leading-relaxed font-normal">
                Uncompromising integrity, environmental responsibility, technical precision, and absolute dedication to customer safety and satisfaction.
              </p>
            </div>
            <div>
              <div className="w-full h-px bg-zinc-100 my-5" />
              <div className="space-y-2.5 text-xs text-zinc-700 font-medium">
                <div className="flex items-center gap-2.5">
                  <div className="w-4 h-4 rounded-full bg-purple-50 text-purple-600 flex items-center justify-center flex-shrink-0">
                    <Check className="w-3 h-3 stroke-[3]" />
                  </div>
                  <span>Integrity & Transparent SLAs</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <div className="w-4 h-4 rounded-full bg-purple-50 text-purple-600 flex items-center justify-center flex-shrink-0">
                    <Check className="w-3 h-3 stroke-[3]" />
                  </div>
                  <span>Eco-Safety & Zero Toxicity</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <div className="w-4 h-4 rounded-full bg-purple-50 text-purple-600 flex items-center justify-center flex-shrink-0">
                    <Check className="w-3 h-3 stroke-[3]" />
                  </div>
                  <span>Accountable Punctual Execution</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
