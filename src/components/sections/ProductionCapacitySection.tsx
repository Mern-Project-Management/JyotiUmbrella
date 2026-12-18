"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Factory, Sparkles, TrendingUp, ShieldCheck, Clock } from "lucide-react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

interface CounterMetric {
  target: number;
  suffix: string;
  decimals?: number;
  label: string;
  sublabel: string;
  icon: React.ReactNode;
}

const METRICS: CounterMetric[] = [
  {
    target: 50,
    suffix: "K+",
    label: "Monthly Output",
    sublabel: "Aviation-grade precision umbrellas",
    icon: <TrendingUp className="w-4 h-4 text-[#ed2690]" />,
  },
  {
    target: 24,
    suffix: "/7",
    label: "Operations",
    sublabel: "Multi-shift robotic manufacturing",
    icon: <Clock className="w-4 h-4 text-[#ed2690]" />,
  },
  {
    target: 99.8,
    suffix: "%",
    decimals: 1,
    label: "Quality Pass Rate",
    sublabel: "Aerodynamic & stress audit verified",
    icon: <ShieldCheck className="w-4 h-4 text-[#ed2690]" />,
  },
];

interface ProductionCapacitySectionProps {
  content?: {
    badge?: string;
    title?: string;
    subtitle?: string;
    items?: {
      value?: string;
      label?: string;
      description?: string;
    }[];
  };
}

export default function ProductionCapacitySection({
  content,
}: ProductionCapacitySectionProps = {}) {
  const activeMetrics =
    content?.items && content.items.length > 0
      ? content.items.map((item, idx) => {
          const fallback = METRICS[idx % METRICS.length];
          const valStr = String(item.value || "");
          const match = valStr.match(/^([\d.]+)(.*)$/);
          const hasDecimal = match && match[1].includes(".");
          return {
            ...fallback,
            target: match ? Number(match[1]) : fallback.target,
            suffix: match ? match[2] : fallback.suffix,
            decimals: hasDecimal ? 1 : 0,
            label: item.label || fallback.label,
            sublabel: item.description || fallback.sublabel,
          };
        })
      : METRICS;
  const sectionRef = useRef<HTMLElement>(null);
  const cardBoxRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const counterRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const section = sectionRef.current;
    const cardBox = cardBoxRef.current;
    if (!section || !cardBox) return;

    const ctx = gsap.context(() => {
      let counterTweens: gsap.core.Tween[] = [];

      const startCounters = () => {
        // Kill any previous running tweens to prevent overlapping animations
        counterTweens.forEach((t) => t.kill());
        counterTweens = [];

        activeMetrics.forEach((metric, index) => {
          const el = counterRefs.current[index];
          if (!el) return;

          const counterObj = { value: 0 };
          const initialFormatted = metric.decimals ? "0.0" : "0";
          el.innerText = `${initialFormatted}${metric.suffix}`;

          const tween = gsap.to(counterObj, {
            value: metric.target,
            duration: 2.0,
            ease: "power2.out",
            delay: 0.12 + index * 0.1,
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
          cardBox,
          { y: 35, opacity: 0, scale: 0.98 },
          { y: 0, opacity: 1, scale: 1, duration: 0.85, ease: "power3.out" }
        );

        if (headerRef.current) {
          gsap.fromTo(
            headerRef.current.children,
            { y: 20, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.7, stagger: 0.1, ease: "power2.out", delay: 0.08 }
          );
        }
      };

      // Trigger each time the section comes into view at 20% scroll (top 80%)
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
        onLeave: () => {
          // Reset numbers to 0 when scrolled past so it replays fresh on return
          activeMetrics.forEach((metric, index) => {
            const el = counterRefs.current[index];
            if (el) {
              const initial = metric.decimals ? "0.0" : "0";
              el.innerText = `${initial}${metric.suffix}`;
            }
          });
        },
        onLeaveBack: () => {
          // Reset numbers to 0 when scrolled back up
          activeMetrics.forEach((metric, index) => {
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
  }, [content]);

  return (
    
    <section
      ref={sectionRef}
      id="production-capacity"
      className="relative w-full  bg-transparent text-zinc-900 overflow-hidden"
    >
         {/* Subtle Ambient Pink Glow Gradient at the Top */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                "radial-gradient(ellipse 75% 45% at 50% 0%, rgba(237,38,144,0.045) 0%, rgba(248,250,252,0) 70%)",
            }}
          />
      <div className="max-w-7xl mx-auto px-[30px] lg:px-[50px]">
        {/* Main Light Card Container with Soft Pink Glow & Crisp Border */}
        <div
          ref={cardBoxRef}
          className="max-w-5xl mx-auto rounded-3xl px-[30px] lg:px-[50px] py-8 sm:py-12"
        >
       

          <div ref={headerRef} className="relative z-10 text-center">
            {/* Pill Badge */}
            <div className="text-[11px] font-mono tracking-[0.25em] uppercase text-zinc-500 mb-5 inline-flex items-center gap-3">
              <span className="w-6 h-px bg-[#ed2690]" />
              <span className="font-bold text-zinc-700">
                {content?.badge || "03 — PRODUCTION SCALE"}
              </span>
              <span className="w-6 h-px bg-[#ed2690]" />
            </div>

            {/* Heading in Signature Clean Light Typography */}
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-light tracking-tight text-zinc-950 mb-4 leading-[1.1]">
              {content?.title ? (
                <span className="font-extrabold text-black">{content.title}</span>
              ) : (
                <>
                  Global <strong className="font-extrabold text-black">Production Capacity</strong>
                </>
              )}
            </h2>

            {/* Description */}
            <p className="text-[13px] sm:text-sm text-zinc-600 max-w-2xl mx-auto mb-8 sm:mb-10 leading-relaxed font-normal">
              {content?.subtitle ||
                "Our advanced facilities produce over 1 million umbrellas annually with automated multi-axis precision, continuous stress audits, and guaranteed on-time global distribution."}
            </p>

            {/* 3 Metric Cards with Animated Counters */}
            <div className="grid grid-cols-1 sm:grid-cols-4 gap-[30px] lg:gap-[50px] max-w-4xl mx-auto pt-[30px] lg:pt-[50px] border-t border-zinc-200/80">
              {activeMetrics.map((metric, idx) => (
                <div
                  key={idx}
                  className="bg-zinc-50/80 rounded-2xl p-5 sm:p-6 border border-zinc-200/80 hover:border-[#ed2690]/40 hover:bg-white hover:shadow-md transition-all duration-300 flex flex-col items-center justify-center group"
                >
                  {/* Metric Top Label + Icon */}
                  <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white border border-zinc-200 text-[10px] font-mono uppercase tracking-wider text-zinc-500 mb-3 shadow-2xs">
                    {metric.icon}
                    <span>{metric.label}</span>
                  </div>

                  {/* Animated Counter Number with Pink Accent */}
                  <div
                    ref={(el) => {
                      counterRefs.current[idx] = el;
                    }}
                    className="text-2xl sm:text-3xl font-black text-zinc-950 tracking-tight mb-1.5 group-hover:text-[#ed2690] transition-colors duration-300 font-medium whitespace-nowrap"
                  >
                    0{metric.suffix}
                  </div>

                  {/* Subtitle / Description */}
                  <p className="text-xs sm:text-[13px] text-zinc-500 font-normal leading-relaxed text-center">
                    {metric.sublabel}
                  </p>
                </div>
              ))}
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
