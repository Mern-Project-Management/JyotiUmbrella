"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Globe, Truck, Store, Building2 } from "lucide-react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

interface StatMetric {
  target: number;
  suffix: string;
  decimals?: number;
  label: string;
  sublabel: string;
  icon: React.ReactNode;
}

const STATS_DATA: StatMetric[] = [
  {
    target: 28,
    suffix: "+",
    label: "STATES COVERED",
    sublabel: "Active wholesale & commercial distribution reach",
    icon: <Globe className="w-3.5 h-3.5 text-[#ed2690]" />,
  },
  {
    target: 150,
    suffix: "+",
    label: "DISTRIBUTORS",
    sublabel: "Authorized Tier-1 regional stockists & partners",
    icon: <Truck className="w-3.5 h-3.5 text-[#ed2690]" />,
  },
  {
    target: 500,
    suffix: "+",
    label: "RETAIL PARTNERS",
    sublabel: "Supermarkets, lifestyle outlets & dealer counters",
    icon: <Store className="w-3.5 h-3.5 text-[#ed2690]" />,
  },
  {
    target: 100,
    suffix: "+",
    label: "TIER-1 & 2 CITIES",
    sublabel: "Rapid 24-48h replenishment across key hubs",
    icon: <Building2 className="w-3.5 h-3.5 text-[#ed2690]" />,
  },
];

interface IndiaStatsSectionProps {
  statsContent?: { value: string; label: string; description?: string }[];
}

export default function IndiaStatsSection({ statsContent }: IndiaStatsSectionProps = {}) {
  const activeStats: StatMetric[] =
    statsContent && statsContent.length > 0
      ? statsContent.map((s, idx) => {
          const fallback = STATS_DATA[idx % STATS_DATA.length];
          const match = String(s.value || "").match(/^([\d.]+)(.*)$/);
          return {
            ...fallback,
            target: match ? Number(match[1]) : fallback.target,
            suffix: match ? match[2] : fallback.suffix,
            label: s.label || fallback.label,
            sublabel: s.description || fallback.sublabel,
          };
        })
      : STATS_DATA;
  const sectionRef = useRef<HTMLElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const counterRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const section = sectionRef.current;
    const grid = gridRef.current;
    if (!section || !grid) return;

    const ctx = gsap.context(() => {
      let counterTweens: gsap.core.Tween[] = [];

      const startCounters = () => {
        // Kill existing tweens to prevent overlap
        counterTweens.forEach((t) => t.kill());
        counterTweens = [];

        activeStats.forEach((metric, index) => {
          const el = counterRefs.current[index];
          if (!el) return;

          const counterObj = { value: 0 };
          const initialFormatted = metric.decimals ? "0.0" : "0";
          el.innerText = `${initialFormatted}${metric.suffix}`;

          const tween = gsap.to(counterObj, {
            value: metric.target,
            duration: 1.8,
            ease: "power2.out",
            delay: 0.1 + index * 0.08,
            onUpdate: () => {
              if (el) {
                const formatted = metric.decimals
                  ? counterObj.value.toFixed(metric.decimals)
                  : Math.floor(counterObj.value).toString();
                el.innerText = `${formatted}${metric.suffix}`;
              }
            },
          });
          counterTweens.push(tween);
        });
      };

      const animateEntrance = () => {
        gsap.fromTo(
          grid.children,
          { y: 25, opacity: 0, scale: 0.98 },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 0.7,
            stagger: 0.08,
            ease: "power2.out",
          }
        );
      };

      // Trigger each time the user reaches the section and scrolls 20% into view (top 80%)
      ScrollTrigger.create({
        trigger: section,
        start: "top 80%", // 20% scrolled into view
        onEnter: () => {
          animateEntrance();
          startCounters();
        },
        onEnterBack: () => {
          animateEntrance();
          startCounters();
        },
        onLeaveBack: () => {
          // Reset numbers to initial 0 state when scrolled back up
          activeStats.forEach((metric, index) => {
            const el = counterRefs.current[index];
            if (el) {
              const initial = metric.decimals ? "0.0" : "0";
              el.innerText = `${initial}${metric.suffix}`;
            }
          });
        },
      });
    }, section);

    return () => ctx.revert();
  }, [statsContent]);

  return (
    <section
      ref={sectionRef}
      className="px-4 sm:px-8 lg:px-12 pb-10 sm:pb-14"
    >
      <div className="max-w-7xl mx-auto">
        <div
          ref={gridRef}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 lg:gap-8"
        >
          {STATS_DATA.map((metric, idx) => (
            <div
              key={idx}
              className="bg-white rounded-2xl sm:rounded-[22px] p-6 sm:p-8 border border-zinc-200/90 hover:border-[#ed2690]/40 shadow-xs hover:shadow-lg hover:shadow-zinc-900/5 transition-all duration-300 flex flex-col items-center justify-center text-center group cursor-default"
            >
              {/* Top Pill Badge matching reference image */}
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-zinc-200 text-[9px] sm:text-[10px] font-mono uppercase tracking-wider text-zinc-600 mb-4 sm:mb-5 shadow-2xs">
                {metric.icon}
                <span className="font-semibold text-zinc-600">{metric.label}</span>
              </div>

              {/* Animated Counter Number with font from manufacturing section */}
              <div
                ref={(el) => {
                  counterRefs.current[idx] = el;
                }}
                className="text-3xl sm:text-3xl lg:text-3xl font-bold text-zinc-950 tracking-tight mb-2 group-hover:text-[#ed2690] transition-colors duration-300 font-sans"
              >
                0{metric.suffix}
              </div>

              {/* Subtitle / Description */}
              <p className="text-[11px] sm:text-xs text-zinc-500 font-normal leading-relaxed text-center max-w-[220px]">
                {metric.sublabel}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
