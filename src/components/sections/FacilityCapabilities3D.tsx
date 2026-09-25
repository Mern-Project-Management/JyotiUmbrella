"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Cog, CheckCircle2, Shield, ArrowUpRight } from "lucide-react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

interface CapabilityCard {
  id: string;
  step: string;
  title: string;
  subtitle: string;
  description: string;
  tag: string;
  spec: string;
  metric: string;
  accentColor: string;
  icon: React.ReactNode;
}

const CAPABILITY_CARDS: CapabilityCard[] = [
  {
    id: "automation",
    step: "01",
    title: "Automation",
    subtitle: "High-Precision CNC Assembly",
    description:
      "Precision CNC machinery and automated assembly lines delivering micron-level manufacturing accuracy.",
    tag: "High Precision",
    spec: "8-Axis Robotic Articulation",
    metric: "±0.05mm Tolerance",
    accentColor: "#ed2690",
    icon: <Cog className="w-5 h-5 text-[#ed2690]" />,
  },
  {
    id: "quality-control",
    step: "02",
    title: "Quality Control",
    subtitle: "Gale-Force & Deluge Testing",
    description:
      "Multi-stage gale-force aerodynamic wind-tunnel testing and continuous high-pressure water stream audits.",
    tag: "Certified Audit",
    spec: "120 km/h Wind Tunnel",
    metric: "100% Inversion Proof",
    accentColor: "#0284c7",
    icon: <CheckCircle2 className="w-5 h-5 text-[#0284c7]" />,
  },
  {
    id: "certified-standards",
    step: "03",
    title: "Certified Standards",
    subtitle: "International ISO Benchmarks",
    description:
      "ISO certified manufacturing processes, hydrophobic nanocoatings, and recyclable eco-friendly casing.",
    tag: "ISO 9001:2015",
    spec: "Eco-FSC & REACH Compliant",
    metric: "Global Export Quality",
    accentColor: "#7c3aed",
    icon: <Shield className="w-5 h-5 text-[#7c3aed]" />,
  },
];

function CapabilityCardContent({ card }: { card: CapabilityCard }) {
  return (
    <>
      {/* Subtle pristine white gloss overlay */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "linear-gradient(135deg, rgba(255,255,255,0.9) 0%, rgba(255,255,255,0.4) 50%, transparent 100%)",
        }}
      />
     

      {/* Card Top Row: Logo/Icon + Step + Pill Badge */}
      <div className="relative z-10 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2.5">
          {/* Icon Box with colored inner glow and border */}
          <div
            className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl flex items-center justify-center shadow-2xs"
            style={{
              backgroundColor: `${card.accentColor}12`,
              border: `1.2px solid ${card.accentColor}40`,
            }}
          >
            {card.icon}
          </div>
         
        </div>

        {/* Pill Badge */}
        <div
          className="inline-flex items-center gap-1.5 px-2.5 py-0.5 sm:py-1 rounded-full text-[9px] sm:text-[10px] font-mono tracking-wider uppercase shadow-2xs"
          style={{
            backgroundColor: `${card.accentColor}0e`,
            border: `1px solid ${card.accentColor}30`,
            color: "#334155",
          }}
        >
          <span
            className="w-1.5 h-1.5 rounded-full"
            style={{ backgroundColor: card.accentColor }}
          />
          <span className="font-semibold">{card.tag}</span>
        </div>
      </div>

      {/* Card Center: High-Contrast Pure Black Title & Readable Content */}
      <div className="relative z-10 my-auto pt-2">
        <div className="flex items-center justify-between mb-0.5">
          <h3 className="text-xl sm:text-2xl font-extrabold tracking-tight text-zinc-950">
            {card.title}
          </h3>
          <ArrowUpRight className="w-4 h-4 text-zinc-400 group-hover:text-zinc-900 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-200" />
        </div>

        <p
          className="text-xs font-bold tracking-wide mb-1"
          style={{ color: card.accentColor }}
        >
          {card.subtitle}
        </p>

        <p className="text-[12px] sm:text-xs text-zinc-600 font-normal leading-relaxed">
          {card.description}
        </p>
      </div>

    
    </>
  );
}

export default function FacilityCapabilities3D() {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const desktopCardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const mobileCardRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const wrapper = wrapperRef.current;
    const container = containerRef.current;
    if (!wrapper || !container) return;

    const mm = gsap.matchMedia();

    // 1. Large Screens (Desktop >= 1024px): Exact Restored 3D Scroll Assembly & Pinning Curtain
    mm.add("(min-width: 1024px)", () => {
      const cards = desktopCardRefs.current.filter(Boolean) as HTMLDivElement[];
      if (cards.length !== 3) return;

      // Pin FacilityCapabilities3D across the full scroll distance of wrapper for seamless curtain overlap
      ScrollTrigger.create({
        trigger: wrapper,
        start: "top top",
        end: "bottom top",
        pin: container,
        pinSpacing: false,
        anticipatePin: 1,
      });

      // Initial positions for 3D assembly
      gsap.set(cards[0], {
        xPercent: 0,
        yPercent: 0,
        rotationY: 0,
        rotationX: 0,
        rotationZ: 0,
        scale: 1,
        opacity: 1,
        transformPerspective: 1200,
      });

      gsap.set(cards[1], {
        xPercent: 0,
        yPercent: 55,
        rotationY: 14,
        rotationX: 10,
        rotationZ: 3,
        scale: 0.88,
        opacity: 0,
        transformPerspective: 1200,
      });

      gsap.set(cards[2], {
        xPercent: 60,
        yPercent: 65,
        rotationY: -14,
        rotationX: 12,
        rotationZ: -3,
        scale: 0.88,
        opacity: 0,
        transformPerspective: 1200,
      });

      const xOffset = 106;

      // Fast snappy card assembly during first 850px of scroll
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: wrapper,
          start: "top top",
          end: "+=850",
          scrub: 0.45,
        },
      });

      // Phase 1: Card 1 quickly glides into the left 3D position
      tl.to(
        cards[0],
        {
          xPercent: -xOffset,
          yPercent: 0,
          rotationY: 8,
          rotationX: 3,
          rotationZ: -2,
          duration: 0.7,
          ease: "power2.out",
        },
        0
      );

      // Phase 2: Card 2 quickly enters and locks in center
      tl.to(
        cards[1],
        {
          xPercent: 0,
          yPercent: -4,
          rotationY: 0,
          rotationX: 4,
          rotationZ: 1,
          scale: 1,
          opacity: 1,
          duration: 0.7,
          ease: "power2.out",
        },
        0.3
      );

      // Phase 3: Card 3 quickly enters and locks on right
      tl.to(
        cards[2],
        {
          xPercent: xOffset,
          yPercent: 0,
          rotationY: -8,
          rotationX: 3,
          rotationZ: 2,
          scale: 1,
          opacity: 1,
          duration: 0.7,
          ease: "power2.out",
        },
        0.65
      );

      // Final settle: All 3 cards perfectly set and readable
      tl.to(cards[0], { yPercent: 0, duration: 0.35, ease: "power1.inOut" }, 1.1);
      tl.to(cards[1], { yPercent: -6, duration: 0.35, ease: "power1.inOut" }, 1.1);
      tl.to(cards[2], { yPercent: 0, duration: 0.35, ease: "power1.inOut" }, 1.1);
    });

    // 2. Small & Tablet Devices (< 1024px): Alternating Left/Right Smooth Slide-In Reveal
    mm.add("(max-width: 1023px)", () => {
      const mobileCards = mobileCardRefs.current.filter(Boolean) as HTMLDivElement[];
      if (mobileCards.length > 0) {
        mobileCards.forEach((card, idx) => {
          // Even indices (0, 2) slide in from Left; Odd index (1) slides in from Right
          const isFromLeft = idx % 2 === 0;

          gsap.fromTo(
            card,
            {
              x: isFromLeft ? -85 : 85,
              opacity: 0,
              scale: 0.95,
              rotation: isFromLeft ? -2 : 2,
            },
            {
              x: 0,
              opacity: 1,
              scale: 1,
              rotation: 0,
              duration: 0.85,
              ease: "power3.out",
              scrollTrigger: {
                trigger: card,
                start: "top 85%",
                toggleActions: "play none none none",
                once: true,
              },
            }
          );
        });
      }
    });

    return () => mm.revert();
  }, []);

  return (
    <div ref={wrapperRef} className="relative w-full">
      <section
        ref={containerRef}
        id="facility-capabilities-3d"
        className="relative w-full lg:h-screen lg:min-h-screen lg:max-h-screen bg-[#f8fafc] text-zinc-900 overflow-hidden flex flex-col justify-center items-center py-[30px] lg:py-0 px-[30px] lg:px-[50px] select-none z-10 mb-[30px] lg:mb-0"
      >
        {/* Background Soft Studio Ambient Radial Glow */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse 70% 50% at 50% 50%, rgba(237,38,144,0.035) 0%, rgba(248,250,252,0.8) 60%, #f8fafc 100%)",
          }}
        />

        {/* Header */}
        <div className="relative z-20 text-center max-w-2xl mx-auto mb-6 sm:mb-8 md:mb-10 px-[30px] lg:px-[50px]">
          <div className="text-[10px] sm:text-[11px] font-mono tracking-[0.25em] uppercase text-zinc-500 mb-2 sm:mb-2.5 inline-flex items-center gap-2.5">
            <span className="w-5 h-px bg-[#ed2690]" />
            <span className="font-bold text-zinc-700">01 — FACILITY CAPABILITIES</span>
            <span className="w-5 h-px bg-[#ed2690]" />
          </div>

          <h2 className="text-2xl sm:text-3xl md:text-4xl font-light text-zinc-950 tracking-tight leading-tight mb-2">
            Advanced <strong className="font-extrabold text-black">Manufacturing Standards</strong>
          </h2>

          <p className="text-xs sm:text-sm text-zinc-600 max-w-lg mx-auto font-normal leading-relaxed">
            Explore our automated assembly lines, stress chambers, and certified benchmarks.
          </p>
        </div>

        {/* 1. Mobile & Tablet Single Column Layout (Screen < 1024px) */}
        <div className="lg:hidden w-full max-w-lg mx-auto flex flex-col gap-[30px] z-20 overflow-hidden py-1">
          {CAPABILITY_CARDS.map((card, idx) => (
            <div
              key={`mobile-${card.id}`}
              ref={(el) => {
                mobileCardRefs.current[idx] = el;
              }}
              style={{
                willChange: "transform, opacity",
                backgroundColor: "#ffffff",
                border: `1.5px solid ${card.accentColor}35`,
                boxShadow: `inset 0 0 32px ${card.accentColor}18, inset 0 2px 4px rgba(255,255,255,0.9), 0 16px 36px -8px rgba(0,0,0,0.08), 0 0 1px rgba(0,0,0,0.12)`,
              }}
              className="relative w-full min-h-[220px] rounded-[24px] sm:rounded-[28px] p-5 sm:p-6 text-zinc-900 flex flex-col justify-between overflow-hidden shadow-sm group cursor-pointer transition-all duration-300 hover:scale-[1.01]"
            >
              <CapabilityCardContent card={card} />
            </div>
          ))}
        </div>

        {/* 2. Desktop 3D Perspective 3-Column Assembly (Screen >= 1024px) */}
        <div className="hidden lg:flex relative z-10 w-full max-w-6xl h-[300px] items-center justify-center [perspective:1400px]">
          <div className="relative w-[330px] xl:w-[360px] h-[240px] flex items-center justify-center [transform-style:preserve-3d]">
            {CAPABILITY_CARDS.map((card, idx) => (
              <div
                key={`desktop-${card.id}`}
                ref={(el) => {
                  desktopCardRefs.current[idx] = el;
                }}
                style={{
                  willChange: "transform, opacity",
                  backgroundColor: "#ffffff",
                  border: `1.5px solid ${card.accentColor}35`,
                  boxShadow: `inset 0 0 32px ${card.accentColor}18, inset 0 2px 4px rgba(255,255,255,0.9), 0 20px 45px -10px rgba(0,0,0,0.08), 0 0 1px rgba(0,0,0,0.12)`,
                }}
                className="absolute inset-0 rounded-[28px] p-5 sm:p-6 text-zinc-900 flex flex-col justify-between overflow-hidden group cursor-pointer transition-all duration-300 hover:scale-[1.02]"
              >
                <CapabilityCardContent card={card} />
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Hint - shown only on Desktop 3D assembly */}
        <div className="hidden lg:block relative z-20 text-center pt-6">
          <span className="inline-flex items-center gap-2 text-[10px] font-mono uppercase tracking-[0.25em] text-zinc-400">
            <span className="w-1.5 h-1.5 rounded-full bg-[#ed2690] animate-pulse" />
            <span>Scroll down to assemble cards</span>
          </span>
        </div>
      </section>

      {/* Parallax overlap spacer: only needed on Desktop when pinned */}
      <div className="hidden lg:block h-[90vh] pointer-events-none" aria-hidden="true" />
    </div>
  );
}
