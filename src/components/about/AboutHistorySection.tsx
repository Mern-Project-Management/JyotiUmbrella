"use client";
import { History } from "lucide-react";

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
  description?: string;
}

const MILESTONES: Milestone[] = [
  {
    year: "1983",
    step: "01 / 1983",
    title: "FOUNDED, MFG STRAIGHT UMBRELLAS",
  },
  {
    year: "1995",
    step: "02 / 1995",
    title: "STARTED FOLDING UMBRELLAS",
  },
  {
    year: "2002",
    step: "03 / 2002",
    title: "MFG 1000 PCS PER DAY",
  },
  {
    year: "2009",
    step: "04 / 2009",
    title: "MOVED TO BIGGER FACTORY - MFG 2000 PCS PER DAY",
  },
  {
    year: "2016",
    step: "05 / 2016",
    title: "MOVE TO EVEN BIGGER FACTORY - MFG 3600 PCS PER DAY",
  },
  {
    year: "2017",
    step: "06 / 2017",
    title: "MFG RIBS INHOUSE",
  },
  {
    year: "2018",
    step: "07 / 2018",
    title: "FRP WINDPROOF MFG",
  },
  {
    year: "2022",
    step: "08 / 2022",
    title: "UNIT 2 FRAMING FACTORY STARTED, PRODUCTION INCREASED TO 6000 PCS PER DAY",
  },
  {
    year: "2023",
    step: "09 / 2023",
    title: "MOVED TO BIGGER FACTORY - MFG 10000 PCS PER DAY",
  },
  {
    year: "2026",
    step: "10 / 2026",
    title: "STARTED RIBS PUNCHING FACTORY",
  },
];

interface AboutHistorySectionProps {
  headerContent?: {
    badge?: string;
    title?: string;
    subtitle?: string;
  };
  yearsContent?: {
    items?: { year: string; step?: string; title: string; description?: string; image?: string }[];
  };
}

export default function AboutHistorySection({
  headerContent,
  yearsContent,
}: AboutHistorySectionProps = {}) {
  const activeMilestones =
    yearsContent?.items && yearsContent.items.length > 0
      ? yearsContent.items.map((m, i) => ({
          year: m.year,
          step: (m as { step?: string }).step || `${String(i + 1).padStart(2, "0")} / ${m.year}`,
          title: m.title,
          description: m.description,
        }))
      : MILESTONES;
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
            end: () => `+=${getScrollDistance() + 80}`,
            pin: true,
            pinSpacing: true,
            scrub: 0.5,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              const progress = self.progress;
              const newIndex = Math.min(
                activeMilestones.length - 1,
                Math.floor(progress * activeMilestones.length)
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
      {/* â”€â”€ 1. Static Introduction Header â”€â”€ */}
      <section className="w-full pt-4 sm:pt-6 pb-4 sm:pb-5 px-6 sm:px-10 lg:px-16 max-w-[1408px] mx-auto bg-transparent">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[#dfd5cb]/50 pb-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-pink-50/80 border border-pink-200/80 text-[#ed2690] text-xs font-mono tracking-widest uppercase font-bold mb-3">
              <History className="w-3.5 h-3.5 text-[#ed2690]" />
              <span>{headerContent?.badge || "02 // OUR HERITAGE JOURNEY"}</span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-[52px] font-normal text-zinc-900 tracking-tight leading-tight">
              <span className="font-bold text-[#ed2690]">
                {headerContent?.title || "Over 40 years of craft, scale & innovation."}
              </span>
            </h2>

            <p className="text-zinc-600 text-sm sm:text-base leading-relaxed font-normal mt-3 max-w-2xl">
              {headerContent?.subtitle ||
                "From crafting classic straight umbrellas in 1983 to scaling past 10,000 units daily with specialized framing and rib facilities in 2026."}
            </p>
          </div>

        </div>
      </section>

      {/* â”€â”€ 2. Pinned Fullscreen Stage (Centered with generous top & bottom breathing room) â”€â”€ */}
      <section
        ref={pinSectionRef}
        id="about-history-section"
        className="relative w-full h-screen overflow-hidden text-zinc-900 select-none flex flex-col justify-center items-start bg-transparent selection:bg-[#ed2690] selection:text-white pt-16 sm:pt-20"
      >
        {/* â”€â”€ Center Stage Container with Navbar Clearance & Balanced Spacing â”€â”€ */}
        <div className="relative w-full h-[62vh] min-h-[460px] max-h-[560px] flex items-center justify-start">
          {/* â”€â”€ Horizontal Baseline Line (Centered in stage) â”€â”€ */}
          <div className="absolute left-0 right-0 top-1/2 -translate-y-1/2 h-[2px] bg-gradient-to-r from-[#ed2690] via-[#ed2690]/50 to-[#ed2690]/20 z-10 pointer-events-none" />

          {/* â”€â”€ Moving Horizontal Track with Upper (Year) & Lower (Info) Balanced Structure â”€â”€ */}
          <div
            ref={trackRef}
            className="relative z-20 flex flex-nowrap items-center justify-start pl-8 sm:pl-16 lg:pl-24 pr-[15vw] sm:pr-[25vw] will-change-transform h-full shrink-0"
          >
            {activeMilestones.map((item, idx) => {
              const isActive = activeIndex === idx;

              return (
                <div
                  key={item.year}
                  className="timeline-card relative flex-shrink-0 w-[320px] sm:w-[420px] lg:w-[500px] mr-16 sm:mr-24 lg:mr-32 group select-none flex flex-col items-start justify-center h-full"
                >
                  {/* â”€â”€ UPPER SIDE (Above Baseline): Large Year â”€â”€ */}
                  <div className="w-full flex flex-col justify-end items-start pb-4 sm:pb-6 flex-1">
                    {/* Giant Clean Watermark Year */}
                    <div
                      className={`text-[86px] sm:text-[112px] lg:text-[136px] font-bold tracking-tight leading-none transition-all duration-500 select-none pointer-events-none bg-gradient-to-r from-[#ed2690] to-zinc-900 bg-clip-text text-transparent ${
                        isActive
                          ? "opacity-90 scale-105"
                          : "opacity-30 group-hover:opacity-60"
                      }`}
                      style={{
                        fontFamily: "var(--font-inter), sans-serif",
                        letterSpacing: "-0.04em",
                      }}
                    >
                      {item.year}
                    </div>
                  </div>

                  {/* â”€â”€ LOWER SIDE (Below Center Line): Title & Description â”€â”€ */}
                  <div className="w-full flex flex-col justify-start items-start pt-5 sm:pt-7 flex-1">
                    {/* Step */}
                    <span className="text-xs sm:text-[12.5px] font-mono font-bold tracking-wider text-[#ed2690] uppercase mb-2">
                      {item.step}
                    </span>

                    {/* Title */}
                    <h3
                      className={`text-2xl sm:text-3xl lg:text-[32px] font-bold tracking-tight leading-snug mb-3 transition-colors ${
                        isActive ? "text-zinc-950" : "text-zinc-800 group-hover:text-zinc-950"
                      }`}
                    >
                      {(item.title || "").toLowerCase().replace(/\b\w/g, (c) => c.toUpperCase())}
                    </h3>

                    {/* 1-Line Description */}
                    {item.description ? (
                      <p className="text-sm sm:text-base text-zinc-600 font-normal leading-relaxed max-w-sm sm:max-w-md line-clamp-2">
                        {item.description}
                      </p>
                    ) : null}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

      </section>
    </div>
  );
}
