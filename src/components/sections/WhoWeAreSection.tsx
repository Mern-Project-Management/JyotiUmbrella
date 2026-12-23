"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight } from "lucide-react";
import InquireButton from "@/components/ui/InquireButton";
import AnimatedTextTitle from "@/components/about/AnimatedTextTitle";

gsap.registerPlugin(ScrollTrigger);

interface WhoWeAreSectionProps {
  content?: {
    eyebrow?: string;
    badge?: string;
    title?: string;
    subtitle?: string;
    secondarySubtitle?: string;
    stats?: { value: string; label: string }[];
  };
}

export default function WhoWeAreSection({ content }: WhoWeAreSectionProps = {}) {
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      // Pin Who We Are section while umbrella is opening
      ScrollTrigger.create({
        id: "who-we-are-pin",
        trigger: section,
        start: "top top",
        end: "+=110%",
        pin: true,
        pinSpacing: true,
        anticipatePin: 1,
        onUpdate: (self) => {
          if (typeof window !== "undefined") {
            (window as any).__WHO_WE_ARE_PIN_PROGRESS = self.progress;
          }
        },
      });

      if (contentRef.current) {
        gsap.from(contentRef.current.children, {
          scrollTrigger: {
            trigger: section,
            start: "top 85%",
            toggleActions: "play none none none",
            once: true,
          },
          y: 40,
          opacity: 0,
          stagger: 0.12,
          duration: 0.85,
          ease: "power3.out",
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const stats = [
    { value: "43+", label: "Years of Experience" },
    { value: "500+", label: "Umbrella Designs" },
    { value: "25+", label: "Markets Served" },
    { value: "3.6M", label: "Manufacturing / Year" },
  ];

  return (
    <section
      ref={sectionRef}
      id="who-we-are"
      className="relative w-full min-h-screen py-16 sm:py-24 bg-[#f8fafc] text-zinc-900 overflow-hidden border-t border-zinc-200/80 flex flex-col justify-center"
    >
      {/* Soft luminous radial glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 65% 55% at 75% 50%, rgba(237,38,144,0.035) 0%, transparent 65%)",
        }}
      />

      <div className="relative z-30 w-full max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Editorial Content (6 cols) */}
          <div ref={contentRef} className="order-2 lg:order-1 lg:col-span-6 flex flex-col justify-center">
            <div className="text-[11px] font-mono tracking-[0.25em] uppercase text-zinc-500 mb-6 flex items-center gap-3">
              <span className="w-6 h-px bg-[#ed2690]" />
              <span className="font-bold">{content?.eyebrow || "01 — WHO WE ARE"}</span>
            </div>

            <div className="text-xs font-mono uppercase tracking-widest text-[#ed2690] font-bold mb-3">
              {content?.badge || "Crafting Shelter. Defining Style."}
            </div>

            <h2 className="text-4xl sm:text-5xl xl:text-[54px] font-light tracking-tight text-zinc-950 leading-tight mb-8">
              {(() => {
                const rawTitle = (content?.title || "Who We Are.").trim();
                const lastSpace = rawTitle.lastIndexOf(" ");
                const firstPart = lastSpace > 0 ? rawTitle.slice(0, lastSpace) : rawTitle;
                const lastPart = lastSpace > 0 ? rawTitle.slice(lastSpace + 1) : "";
                return (
                  <>
                    <AnimatedTextTitle text={firstPart} textColor="#18181b" />
                    {lastPart && (
                      <>
                        {" "}
                        <strong className="font-black text-black">
                          <AnimatedTextTitle text={lastPart} textColor="#09090b" delay={0.3} />
                        </strong>
                      </>
                    )}
                  </>
                );
              })()}
            </h2>

            <div
              className="text-base sm:text-sm text-zinc-500 leading-relaxed font-normal mb-4 max-w-lg"
              dangerouslySetInnerHTML={{
                __html:
                  content?.subtitle ||
                  "We create premium umbrellas that combine thoughtful engineering, refined materials, and contemporary design. From everyday protection to statement pieces, every umbrella is designed to deliver reliable performance with an unmistakable sense of style.",
              }}
            />

            <p className="text-sm text-zinc-500 leading-relaxed font-normal mb-8 max-w-lg">
              {content?.secondarySubtitle ||
                "Precision engineered umbrellas designed for durability, generational protection and modern everyday living."}
            </p>

            {/* Metrics Responsive Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 pt-6 border-t border-zinc-200/90 mb-8 w-full max-w-2xl">
              {(content?.stats && content.stats.length > 0 ? content.stats : stats).map((s, i) => (
                <div
                  key={i}
                  className="flex flex-col justify-between p-3.5 sm:p-4 rounded-2xl bg-white border border-zinc-200/90 shadow-xs hover:shadow-md hover:border-[#ed2690]/40 transition-all duration-300 min-h-[96px] sm:min-h-[104px]"
                >
                  <div className="text-2xl sm:text-3xl lg:text-[32px] font-black text-zinc-950 tracking-tight leading-none whitespace-nowrap mb-1.5">
                    {s.value}
                  </div>
                  <div className="text-[10px] sm:text-[11px] font-mono uppercase tracking-wider text-zinc-600 font-semibold leading-tight">
                    {s.label}
                  </div>
                </div>
              ))}
            </div>

            <div>
              <InquireButton
                href="/about-us"
                text="Discover Our Story"
                size="md"
                variant="dark"
              />
            </div>
          </div>

          {/* Right Column: 3D Umbrella Focus Area (6 cols) */}
          <div className="order-1 lg:order-2 lg:col-span-6 min-h-[240px] sm:min-h-[320px] lg:min-h-[540px] pointer-events-none flex items-center justify-center relative">
            {/* Visual spacer where the persistent 3D umbrella floats seamlessly on the right */}
            <div className="text-center opacity-0 select-none">
              [3D Model Floating Right]
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
