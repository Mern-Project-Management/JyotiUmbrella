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

// ── Orbiting Black Umbrella (decorative, animated) ───────────────────────────────
function OrbitingBlackUmbrella() {
  const umbrellaRef = useRef<SVGGElement>(null);
  const angleRef = useRef(Math.PI * 0.85);

  useEffect(() => {
    let raf: number;
    const SPEED = 0.004;
    const tick = () => {
      angleRef.current += SPEED;
      const a = angleRef.current;
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const rx = Math.min(vw * 0.265, 330);
      const ry = rx * 0.36;
      // Position umbrella on left side of the viewport for Why Choose Us
      const cx = vw * 0.2; // left side anchor
      const cy = vh * 0.5;
      const x = cx + rx * Math.cos(a);
      const y = cy + ry * Math.sin(a);
      const depth = Math.cos(a);
      const t = (depth + 1) / 2;
      const scale = 0.55 + 0.35 * t;
      const opacity = 0.18 + 0.55 * t;
      const zIndex = Math.round(4 + t * 18);
      if (umbrellaRef.current) {
        umbrellaRef.current.setAttribute(
          "transform",
          `translate(${x} ${y}) scale(${scale}) rotate(${Math.sin(a) * 8})`
        );
        umbrellaRef.current.style.opacity = String(opacity);
        umbrellaRef.current.style.zIndex = String(zIndex);
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <svg
      className="absolute inset-0 w-full h-full pointer-events-none"
      style={{ zIndex: 10 }}
    >
      <g ref={umbrellaRef} style={{ transformOrigin: "0 0", willChange: "transform, opacity" }}>
        {/* Canopy arc */}
        <path d="M-28,0 A28,26 0 0,1 28,0 Z" fill="#111111" opacity="0.92" />
        {/* Canopy ribs */}
        {[-28, -14, 0, 14, 28].map((x, i) => (
          <line key={i} x1={x} y1={0} x2={0} y2={-22} stroke="#333" strokeWidth="0.6" opacity="0.5" />
        ))}
        {/* Handle shaft */}
        <line x1={0} y1={0} x2={0} y2={22} stroke="#111" strokeWidth="1.4" strokeLinecap="round" />
        {/* Handle hook */}
        <path d="M0,22 Q4,28 0,32" fill="none" stroke="#111" strokeWidth="1.4" strokeLinecap="round" />
      </g>
    </svg>
  );
}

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
          {/* Left Column: Animated orbiting black umbrella (decorative) */}
          <div className="lg:col-span-6 min-h-[350px] lg:min-h-[560px] pointer-events-none flex items-center justify-center relative order-2 lg:order-1">
            {/* Animated black umbrella SVG that orbits around the left side */}
            <OrbitingBlackUmbrella />
          </div>

          {/* Right Column: Content & 6 Features (6 cols) - Content on RIGHT side */}
          <div className="lg:col-span-6 flex flex-col justify-center order-1 lg:order-2">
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
        </div>
      </div>
    </section>
  );
}
