"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ExternalLink } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const brands = [
  { name: "Totes", tagline: "EST. 1923", color: "#e8d5b7" },
  { name: "Blunt", tagline: "AERODYNAMIC", color: "#b7d5e8" },
  { name: "Fulton", tagline: "BRITISH DESIGN", color: "#d5b7e8" },
  { name: "Knirps", tagline: "SINCE 1928", color: "#b7e8d5" },
  { name: "Repel", tagline: "WINDPROOF", color: "#e8b7b7" },
  { name: "GustBuster", tagline: "STORM PROOF", color: "#e8e2b7" },
  { name: "Davek", tagline: "LIFETIME WARRANTY", color: "#c5e8b7" },
  { name: "ShedRain", tagline: "PACIFIC CRAFT", color: "#b7c5e8" },
  { name: "Weather Station", tagline: "PRECISION", color: "#e8b7d5" },
  { name: "London Fog", tagline: "ICONIC STYLE", color: "#d5e8b7" },
];

// Duplicate for seamless infinite loop
const marqueeItems = [...brands, ...brands];

export default function OurBrandsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const track1Ref = useRef<HTMLDivElement>(null);
  const track2Ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Header entrance
      if (headerRef.current) {
        gsap.from(headerRef.current.children, {
          scrollTrigger: {
            trigger: headerRef.current,
            start: "top 85%",
            toggleActions: "play none none none",
            once: true,
          },
          y: 30,
          opacity: 0,
          stagger: 0.1,
          duration: 0.8,
          ease: "power3.out",
        });
      }
    }, sectionRef);

    // Pure CSS-based marquee via JS for smoothness
    const animate = (el: HTMLDivElement | null, dir: number) => {
      if (!el) return;
      let x = 0;
      const speed = 0.5 * dir;
      const totalW = el.scrollWidth / 2;

      const tick = () => {
        x -= speed;
        if (Math.abs(x) >= totalW) x = 0;
        el.style.transform = `translateX(${x}px)`;
        raf = requestAnimationFrame(tick);
      };

      let raf = requestAnimationFrame(tick);
      return () => cancelAnimationFrame(raf);
    };

    const cancel1 = animate(track1Ref.current, 1);
    const cancel2 = animate(track2Ref.current, -1);

    return () => {
      ctx.revert();
      cancel1?.();
      cancel2?.();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="our-brands"
      className="relative w-full py-24 sm:py-32 text-black overflow-hidden border-t border-zinc-200"
    >
      {/* Light background */}
      <div className="absolute inset-0 bg-[#f7f7f5] -z-10" />

      <div className="relative z-30">
        {/* Header */}
        <div ref={headerRef} className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 mb-16">
          <div className="text-[11px] font-mono tracking-[0.25em] uppercase text-zinc-500 mb-4 flex items-center gap-3">
            <span className="w-6 h-px bg-zinc-400" />
            <span>03 — HOUSE OF BRANDS</span>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6">
            <div>
              <div className="text-xs font-mono uppercase tracking-widest text-zinc-500 font-bold mb-3">
                Recognized Names. Trusted Protection.
              </div>
              <h2 className="text-4xl sm:text-6xl lg:text-7xl font-light tracking-tight text-black leading-[1.04]">
                Our <strong className="font-bold">Brands.</strong>
              </h2>
            </div>
            <p className="text-sm sm:text-base text-zinc-600 font-normal leading-relaxed max-w-sm sm:text-right">
              Discover leading umbrella brands known for design, craftsmanship, innovation and reliable weather protection.
            </p>
          </div>
        </div>

        {/* ── Marquee Row 1 (left → right) ── */}
        <div className="overflow-hidden py-4 border-y border-zinc-200">
          <div
            ref={track1Ref}
            className="flex gap-6 will-change-transform"
            style={{ width: "max-content" }}
          >
            {marqueeItems.map((brand, i) => (
              <div
                key={i}
                className="flex-none flex items-center gap-4 px-7 py-4 rounded-2xl bg-white border border-zinc-200 hover:border-black hover:shadow-lg transition-all duration-300 group cursor-pointer min-w-[220px]"
              >
                {/* Color dot as brand identifier */}
                <div
                  className="w-10 h-10 rounded-full flex-shrink-0 flex items-center justify-center text-[10px] font-black text-black/60 border border-black/10"
                  style={{ background: brand.color }}
                >
                  {brand.name.slice(0, 1)}
                </div>
                <div>
                  <div className="text-sm font-bold tracking-tight text-black group-hover:text-zinc-700 transition-colors whitespace-nowrap">
                    {brand.name}
                  </div>
                  <div className="text-[10px] font-mono uppercase tracking-widest text-zinc-500 whitespace-nowrap">
                    {brand.tagline}
                  </div>
                </div>
                <ExternalLink className="w-3.5 h-3.5 text-zinc-300 group-hover:text-black transition-colors ml-auto flex-shrink-0" />
              </div>
            ))}
          </div>
        </div>

        {/* ── Marquee Row 2 (right → left) ── */}
        <div className="overflow-hidden py-4 border-b border-zinc-200">
          <div
            ref={track2Ref}
            className="flex gap-6 will-change-transform"
            style={{ width: "max-content" }}
          >
            {[...marqueeItems].reverse().map((brand, i) => (
              <div
                key={i}
                className="flex-none flex items-center gap-4 px-7 py-4 rounded-2xl bg-zinc-50 border border-zinc-200 hover:border-black hover:shadow-lg transition-all duration-300 group cursor-pointer min-w-[220px]"
              >
                <div
                  className="w-10 h-10 rounded-full flex-shrink-0 flex items-center justify-center text-[10px] font-black text-black/60 border border-black/10"
                  style={{ background: brand.color }}
                >
                  {brand.name.slice(0, 1)}
                </div>
                <div>
                  <div className="text-sm font-bold tracking-tight text-black group-hover:text-zinc-700 transition-colors whitespace-nowrap">
                    {brand.name}
                  </div>
                  <div className="text-[10px] font-mono uppercase tracking-widest text-zinc-500 whitespace-nowrap">
                    {brand.tagline}
                  </div>
                </div>
                <ExternalLink className="w-3.5 h-3.5 text-zinc-300 group-hover:text-black transition-colors ml-auto flex-shrink-0" />
              </div>
            ))}
          </div>
        </div>

        {/* Stats strip below marquee */}
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 mt-16">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-8 pt-8 border-t border-zinc-200">
            {[
              { value: "10+", label: "Partner Brands" },
              { value: "50+", label: "Product Lines" },
              { value: "25+", label: "Markets Served" },
              { value: "1M+", label: "Umbrellas Distributed" },
            ].map((stat, i) => (
              <div key={i} className="text-center sm:text-left">
                <div className="text-3xl sm:text-4xl font-black text-black tracking-tight mb-1">
                  {stat.value}
                </div>
                <div className="text-[11px] font-mono uppercase tracking-widest text-zinc-500">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
