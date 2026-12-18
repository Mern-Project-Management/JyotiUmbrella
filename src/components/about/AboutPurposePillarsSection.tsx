"use client";

import { useEffect, useRef } from "react";
import { Check, Umbrella } from "lucide-react";
import AnimatedTextTitle from "./AnimatedTextTitle";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

interface PillarItem {
  title: string;
  description: string;
  points?: string[];
}

interface AboutPurposePillarsSectionProps {
  content?: {
    badge?: string;
    title?: string;
    subtitle?: string;
    pillars?: PillarItem[];
  };
}

export default function AboutPurposePillarsSection({
  content,
}: AboutPurposePillarsSectionProps = {}) {
  const mission = content?.pillars?.[0];
  const vision = content?.pillars?.[1];
  const values = content?.pillars?.[2];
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
    <section className="w-full pt-8 sm:pt-10 pb-8 sm:pb-12">
      <div className="w-full max-w-[1408px] mx-auto px-6 md:px-12">
        {/* Header with Hyginelab-style Character Text Spring Animation */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-pink-50 border border-pink-100 text-[#ed2690] text-[13px] font-bold uppercase tracking-wider mb-6 sm:mb-8">
            <Umbrella className="w-3.5 h-3.5 text-[#ed2690]" />
            <span>{content?.badge || "Our Purpose & Pillars"}</span>
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-3xl font-medium tracking-tight leading-tight mb-3">
            <AnimatedTextTitle
              text={content?.title || "Driven by Purpose, Guided by Vision, Anchored in Core Values"}
              textColor="#18181b"
              className="text-zinc-900"
            />
          </h2>
          <p className="text-zinc-600 text-sm sm:text-sm leading-relaxed font-normal">
            {content?.subtitle ||
              "At Jyoti Umbrella, our commitment extends beyond traditional manufacturing. We build sustainable weather defense ecosystems that protect health, enhance corporate value, and foster manufacturing excellence."}
          </p>
        </div>

        {/* 3 Pillars Grid with Scroll Reveal */}
        <div ref={cardsRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {(content?.pillars && content.pillars.length > 0
            ? content.pillars
            : [
                {
                  title: "OUR MISSION",
                  description: "Delivering top-tier umbrella engineering, eco-friendly hydrophobic canopy materials, and precision kinetic frames to protect lives in all weather.",
                  points: ["100% Quality & Deluge Standards", "Certified Eco-Friendly Formulations", "24/7 Dedicated Client & B2B Support"],
                },
                {
                  title: "OUR VISION",
                  description: "To become India's premier precision weather-defense & umbrella manufacturing enterprise, setting global benchmarks in kinetic design and durability.",
                  points: ["Pan-India Operational Expansion", "Continuous Technical Crew Training", "Advanced Automated Mechanized Equipment"],
                },
                {
                  title: "CORE VALUES",
                  description: "Uncompromising integrity, environmental responsibility, technical precision, and absolute dedication to customer safety and satisfaction.",
                  points: ["Integrity & Transparent SLAs", "Eco-Safety & Zero Toxicity", "Accountable Punctual Execution"],
                },
              ]
          ).map((pillar, idx) => {
            const themes = [
              { bar: "from-[#ed2690] to-pink-400", pill: "bg-pink-50 border-pink-100 text-[#ed2690]", check: "bg-pink-50 text-[#ed2690]" },
              { bar: "from-blue-600 to-indigo-500", pill: "bg-blue-50 border-blue-100 text-blue-600", check: "bg-blue-50 text-blue-600" },
              { bar: "from-purple-600 to-fuchsia-500", pill: "bg-purple-50 border-purple-100 text-purple-600", check: "bg-purple-50 text-purple-600" },
            ];
            const t = themes[idx % themes.length];
            return (
              <div key={idx} className="pillar-card relative bg-white/85 backdrop-blur-md rounded-3xl p-6 sm:p-8 border border-[#dfd2c4]/80 shadow-lg shadow-[#baa596]/15 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between overflow-hidden group">
                <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${t.bar}`} />
                <div>
                  <div className="flex items-center justify-start mb-2">
                    <span className={`px-3 py-1 rounded-full border text-[11px] font-bold uppercase tracking-wider ${t.pill}`}>+ {pillar.title}</span>
                  </div>
                  <p className="text-xs sm:text-[16px] text-zinc-600 leading-relaxed font-normal">{pillar.description}</p>
                </div>
                <div>
                  <div className="w-full h-px bg-zinc-100 my-5" />
                  <div className="space-y-2.5 text-xs text-zinc-700 font-medium">
                    {(pillar.points || []).map((pt, pIdx) => (
                      <div key={pIdx} className="flex items-center gap-2.5">
                        <div className={`w-4 h-4 rounded-full flex items-center justify-center flex-shrink-0 ${t.check}`}>
                          <Check className="w-3 h-3 stroke-[3]" />
                        </div>
                        <span>{pt}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
