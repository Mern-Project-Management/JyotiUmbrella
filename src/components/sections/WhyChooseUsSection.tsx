"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ShieldCheck,
  Gem,
  Sparkles,
  Settings,
  Leaf,
  Headphones,
} from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

export default function WhyChooseUsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const listRef = useRef<HTMLDivElement>(null);

  const features = [
    {
      icon: ShieldCheck,
      title: "Reliable Protection",
      description: "Engineered to provide dependable protection against rain, wind and changing weather.",
    },
    {
      icon: Gem,
      title: "Premium Materials",
      description: "Carefully selected fabrics, frames, handles and components for lasting performance.",
    },
    {
      icon: Sparkles,
      title: "Modern Design",
      description: "Contemporary silhouettes and refined finishes that complement modern lifestyles.",
    },
    {
      icon: Settings,
      title: "Precision Engineering",
      description: "Thoughtful construction and quality-focused manufacturing across every component.",
    },
    {
      icon: Leaf,
      title: "Responsible Approach",
      description: "We continuously explore better materials, processes and packaging for a more responsible future.",
    },
    {
      icon: Headphones,
      title: "Customer Support",
      description: "Dedicated support to help customers select the right umbrella for their needs.",
    },
  ];

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (listRef.current) {
        gsap.from(listRef.current.children, {
          scrollTrigger: {
            trigger: listRef.current,
            start: "top 85%",
            toggleActions: "play none none none",
            once: true,
          },
          y: 35,
          opacity: 0,
          stagger: 0.1,
          duration: 0.8,
          ease: "power3.out",
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="why-choose-us"
      className="relative w-full min-h-screen py-24 sm:py-32 bg-white text-black overflow-hidden border-t border-zinc-200"
    >
      <div className="relative z-30 max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Content & 6 Features (6 cols) */}
          <div className="lg:col-span-6 flex flex-col justify-center">
            <div className="text-[11px] font-mono tracking-[0.25em] uppercase text-zinc-500 mb-6 flex items-center gap-3">
              <span className="w-6 h-px bg-zinc-400" />
              <span>04 — WHY CHOOSE US</span>
            </div>

            <div className="text-xs font-mono uppercase tracking-widest text-zinc-500 font-bold mb-3">
              Built for Weather. Designed for Life.
            </div>

            <h2 className="text-4xl sm:text-6xl lg:text-7xl font-light tracking-tight text-black leading-[1.04] mb-8">
              Why <br />
              <strong className="font-bold">Choose Us.</strong>
            </h2>

            <div
              ref={listRef}
              className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-6 border-t border-zinc-200"
            >
              {features.map((feat, idx) => {
                const Icon = feat.icon;
                return (
                  <div
                    key={idx}
                    className="p-5 rounded-2xl bg-zinc-50 border border-zinc-200/80 hover:border-black transition-colors"
                  >
                    <div className="w-9 h-9 rounded-xl bg-white border border-zinc-200 flex items-center justify-center text-black mb-4 shadow-sm">
                      <Icon className="w-4 h-4" />
                    </div>
                    <h3 className="text-base font-bold text-black mb-2">
                      {feat.title}
                    </h3>
                    <p className="text-xs text-zinc-600 leading-relaxed font-normal">
                      {feat.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Column: 3D Umbrella Focus Area (6 cols) */}
          <div className="lg:col-span-6 min-h-[400px] lg:min-h-[560px] pointer-events-none flex items-center justify-center relative">
            {/* Visual spacer where the persistent 3D umbrella floats seamlessly on the right */}
            <div className="text-center opacity-0 select-none">
              [3D Model Floating Right in High Definition]
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
