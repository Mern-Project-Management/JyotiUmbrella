"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Sparkles } from "lucide-react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

interface Milestone {
  year: string;
  step: string;
  title: string;
  description: string;
}

const MILESTONES: Milestone[] = [
  {
    year: "2021",
    step: "01 / 2021",
    title: "Facility Modernization",
    description: "Expanded our Mumbai precision facility with automated CNC rib bending and frame calibration lines.",
  },
  {
    year: "2022",
    step: "02 / 2022",
    title: "FRP & Kinetic Innovation",
    description: "Engineered ultra-flexible polymer fiberglass joints certified for 100+ km/h storm wind tunnels.",
  },
  {
    year: "2023",
    step: "03 / 2023",
    title: "Corporate Studio Launch",
    description: "Established our turnkey B2B branding hub with digital Pantone dye matching and laser handle engraving.",
  },
  {
    year: "2024",
    step: "04 / 2024",
    title: "Pan-India Grid Expansion",
    description: "Scaled statewide distribution network and regional fulfillment hubs reaching 28+ states across India.",
  },
  {
    year: "2026",
    step: "05 / 2026",
    title: "Eco Ultrasonic Robotics",
    description: "Pioneered ultrasonic molecular fabric welding and eco-certified non-toxic hydrophobic canopy textiles.",
  },
];

export default function AboutHistorySection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const pinSectionRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const scrollToYear = (index: number) => {
    setActiveIndex(index);
    const track = trackRef.current;
    const pinSection = pinSectionRef.current;
    if (!track || !pinSection) return;

    const cards = track.querySelectorAll(".timeline-card");
    if (cards[index]) {
      const card = cards[index] as HTMLElement;
      const scrollDistance = track.scrollWidth - window.innerWidth;
      const targetScroll =
        pinSection.offsetTop +
        (card.offsetLeft / Math.max(scrollDistance, 1)) *
          (window.innerWidth * 1.5);

      window.scrollTo({
        top: targetScroll,
        behavior: "smooth",
      });
    }
  };

  useEffect(() => {
    const pinSection = pinSectionRef.current;
    const track = trackRef.current;
    if (!pinSection || !track) return;

    // Force track to start at 0
    gsap.set(track, { x: 0 });

    const ctx = gsap.context(() => {
      const getScrollDistance = () => Math.max(0, track.scrollWidth - window.innerWidth);

      gsap.fromTo(
        track,
        { x: 0 },
        {
          x: () => -getScrollDistance(),
          ease: "none",
          immediateRender: false,
          scrollTrigger: {
            trigger: pinSection,
            start: "top top",
            end: () => `+=${getScrollDistance() + 400}`,
            pin: true,
            pinSpacing: true,
            scrub: 0.5,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              const progress = self.progress;
              const newIndex = Math.min(
                MILESTONES.length - 1,
                Math.floor(progress * MILESTONES.length)
              );
              setActiveIndex(newIndex);
            },
          },
        }
      );

      // Refresh ScrollTrigger after DOM has fully rendered
      ScrollTrigger.refresh();
    }, pinSection);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="w-full relative bg-transparent">
      {/* ── 1. Static Introduction Header (Scrolls naturally upwards out of view) ── */}
      <section className="w-full pt-6 sm:pt-10 pb-6 sm:pb-8 px-6 sm:px-10 lg:px-16 max-w-[1408px] mx-auto bg-transparent">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 border-b border-[#dfd5cb]/50 pb-8">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-pink-50/80 border border-pink-200/80 text-[#ed2690] text-[11px] font-mono tracking-widest uppercase font-semibold mb-3">
              <Sparkles className="w-3.5 h-3.5 fill-[#ed2690]" />
              <span>02 // OUR HERITAGE JOURNEY</span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-light text-zinc-900 tracking-tight leading-tight">
              Five years,{" "}
              <span className="font-semibold text-[#ed2690]">
                five turning points.
              </span>
            </h2>

            <p className="text-zinc-600 text-sm sm:text-base leading-relaxed font-normal mt-3 max-w-2xl">
              From automated facility modernization in 2021 to eco-robotic manufacturing in 2026, explore our key milestones across the last five years.
            </p>
          </div>

        </div>
      </section>

      {/* ── 2. Pinned Fullscreen Stage (Shifted slightly upperside) ── */}
      <section
        ref={pinSectionRef}
        id="about-history-section"
        className="relative w-full h-screen overflow-hidden text-zinc-900 select-none flex items-center justify-start bg-transparent selection:bg-[#ed2690] selection:text-white"
      >
        {/* ── Horizontal Baseline Line (Shifted upperside to ~44% viewport) ── */}
        <div className="absolute left-0 right-0 top-[44%] -translate-y-1/2 h-[2px] bg-gradient-to-r from-[#ed2690] via-[#ed2690]/50 to-[#ed2690]/20 z-10 pointer-events-none" />

        {/* ── Moving Horizontal Track with Upper (Year) & Lower (Info) Balanced Structure ── */}
        <div
          ref={trackRef}
          className="relative z-20 flex flex-nowrap items-center justify-start pl-8 sm:pl-16 lg:pl-24 pr-[25vw] sm:pr-[40vw] will-change-transform h-full shrink-0 -translate-y-[6vh]"
        >
          {MILESTONES.map((item, idx) => {
            const isActive = activeIndex === idx;

            return (
              <div
                key={item.year}
                className="timeline-card relative flex-shrink-0 w-[300px] sm:w-[380px] lg:w-[460px] mr-16 sm:mr-28 lg:mr-40 group select-none flex flex-col items-start justify-center h-full"
              >
                {/* ── UPPER SIDE (Above Baseline): Large Year ── */}
                <div className="w-full flex flex-col justify-end items-start pt-12 pb-7 sm:pb-9 flex-1">
                  {/* Giant Clean Watermark Year */}
                  <div
                    className={`text-[80px] sm:text-[110px] lg:text-[135px] font-semibold tracking-tight leading-none transition-all duration-500 select-none pointer-events-none ${
                      isActive
                        ? "text-[#ed2690]/35 scale-105"
                        : "text-zinc-400/20 group-hover:text-[#ed2690]/25"
                    }`}
                    style={{
                      fontFamily: "var(--font-inter), sans-serif",
                      letterSpacing: "-0.04em",
                    }}
                  >
                    {item.year}
                  </div>
                </div>

                {/* ── LOWER SIDE (Below Center Line): Title & 1-Line Description ── */}
                <div className="w-full flex flex-col justify-start items-start pt-8 sm:pt-10 flex-1">
                  {/* Title (Short & clean font-medium) */}
                  <h3
                    className={`text-2xl sm:text-3xl font-medium tracking-tight leading-tight mb-3 transition-colors ${
                      isActive ? "text-zinc-950" : "text-zinc-800 group-hover:text-zinc-950"
                    }`}
                  >
                    {item.title}
                  </h3>

                  {/* 1-Line Description */}
                  <p className="text-xs sm:text-sm text-zinc-600 font-normal leading-relaxed max-w-sm sm:max-w-md line-clamp-2">
                    {item.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

      </section>
    </div>
  );
}
