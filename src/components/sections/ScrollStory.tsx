"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Droplet, Compass, Layers, ShieldAlert } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

interface ScrollStoryProps {
  onProgressChange: (progress: number) => void;
}

const steps = [
  {
    id: "canopy",
    badge: "01 / SURFACE SCIENCE",
    icon: Droplet,
    title: "210T Hydrophobic Nano-Weave",
    description:
      "Treated with advanced Teflon™ EcoElite molecular barrier. Droplets bead on contact with a 135° contact angle, rolling off immediately without a single ounce of fabric saturation.",
    stats: [
      { label: "Contact Angle", val: "135° Lotus Effect" },
      { label: "Thread Count", val: "210T Ultra-Dense" },
      { label: "Dry Time", val: "< 3 Seconds" },
    ],
  },
  {
    id: "ribs",
    badge: "02 / STRUCTURAL INTEGRITY",
    icon: ShieldAlert,
    title: "8-Rib Flex-Carbon Architecture",
    description:
      "Engineered using aerospace tempered fiberglass and flex-carbon joints. If inverted by severe cyclonic drafts, our patented tension joints flex back effortlessly with zero frame distortion.",
    stats: [
      { label: "Rib Density", val: "8-Point Triangulated" },
      { label: "Flex Angle", val: "180° Invert Safe" },
      { label: "Wind Rating", val: "120 km/h Tested" },
    ],
  },
  {
    id: "mechanism",
    badge: "03 / KINETIC ENGINEERING",
    icon: Layers,
    title: "Instant Dual-Action Deployment",
    description:
      "Equipped with a high-tensile stainless steel compression core. Open and close in 0.2 seconds with a tactile, single-click thumb actuator tested for over 15,000 continuous cycles.",
    stats: [
      { label: "Cycle Rating", val: "15,000+ Clicks" },
      { label: "Deploy Speed", val: "0.20 Seconds" },
      { label: "Shaft Material", val: "Titanium Alloy" },
    ],
  },
  {
    id: "grip",
    badge: "04 / ERGONOMIC PERFECTION",
    icon: Compass,
    title: "Zero-Slip Tactile Master Grip",
    description:
      "Sculpted with a weighted center-of-gravity counterbalance and matte vulcanized silicone texture. Designed to sit naturally in the palm, eliminating wrist strain during torrential downpours.",
    stats: [
      { label: "Grip Texture", val: "Vulcanized Matte" },
      { label: "Weight Balance", val: "50/50 CoG Pivot" },
      { label: "Hardware Cap", val: "Laser-Etched Disc" },
    ],
  },
];

export default function ScrollStory({ onProgressChange }: ScrollStoryProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeStep, setActiveStep] = useState(0);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const trigger = ScrollTrigger.create({
      trigger: el,
      start: "top top",
      end: "bottom bottom",
      scrub: 0.5,
      onUpdate: (self) => {
        const p = self.progress;
        onProgressChange(p);

        if (p < 0.25) setActiveStep(0);
        else if (p < 0.52) setActiveStep(1);
        else if (p < 0.78) setActiveStep(2);
        else setActiveStep(3);
      },
    });

    return () => {
      trigger.kill();
    };
  }, [onProgressChange]);

  return (
    <section
      id="story"
      ref={containerRef}
      className="relative w-full h-[400vh]"
    >
      {/* Pinned Viewport Container */}
      <div className="sticky top-0 h-screen w-full flex items-center justify-between pointer-events-none px-6 md:px-16 overflow-hidden">
        {/* Left Side: Step Card Overlay */}
        <div className="pointer-events-auto max-w-xl w-full z-20">
          {steps.map((step, idx) => {
            const Icon = step.icon;
            const isActive = activeStep === idx;

            return (
              <div
                key={step.id}
                className={`transition-all duration-700 ease-out transform ${
                  isActive
                    ? "opacity-100 translate-y-0 scale-100 pointer-events-auto relative block"
                    : "opacity-0 translate-y-8 scale-95 pointer-events-none absolute hidden"
                }`}
              >
                {/* Clean Light Card */}
                <div className="p-8 sm:p-10 rounded-3xl bg-white/95 border border-zinc-200/90 backdrop-blur-xl shadow-xl shadow-zinc-900/5">
                  {/* Badge & Step indicator */}
                  <div className="flex items-center justify-between mb-4">
                    <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono font-bold tracking-widest text-[#ed2690] bg-[#ed2690]/10 border border-[#ed2690]/25">
                      <Icon className="w-3.5 h-3.5" />
                      {step.badge}
                    </span>
                    <span className="text-xs font-mono text-zinc-400">
                      Phase 0{idx + 1} / 04
                    </span>
                  </div>

                  {/* Title */}
                  <h2 className="text-3xl sm:text-4xl font-extrabold text-zinc-950 mb-4 tracking-tight leading-snug">
                    {step.title}
                  </h2>

                  {/* Description */}
                  <p className="text-zinc-600 text-sm sm:text-base leading-relaxed mb-8">
                    {step.description}
                  </p>

                  {/* Metrics grid */}
                  <div className="grid grid-cols-3 gap-3 pt-6 border-t border-zinc-100">
                    {step.stats.map((stat) => (
                      <div key={stat.label}>
                        <div className="text-xs text-zinc-500 mb-1">
                          {stat.label}
                        </div>
                        <div className="text-xs sm:text-sm font-bold text-zinc-950 font-mono">
                          {stat.val}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Right Side: Step Indicator Dots */}
        <div className="pointer-events-auto hidden md:flex flex-col gap-4 z-20 pr-4">
          {steps.map((s, idx) => (
            <button
              key={s.id}
              onClick={() => {
                const targetScroll =
                  (containerRef.current?.offsetTop || 0) +
                  (containerRef.current?.clientHeight || 0) * (idx / 4);
                window.scrollTo({ top: targetScroll, behavior: "smooth" });
              }}
              className="group flex items-center gap-3 text-right"
              aria-label={`Jump to ${s.title}`}
            >
              <span
                className={`text-xs font-mono tracking-wider transition-colors duration-300 ${
                  activeStep === idx
                    ? "text-[#ed2690] font-bold"
                    : "text-zinc-400 group-hover:text-zinc-700"
                }`}
              >
                0{idx + 1}
              </span>
              <div
                className={`h-2.5 rounded-full transition-all duration-300 ${
                  activeStep === idx
                    ? "w-8 bg-[#ed2690] shadow-sm"
                    : "w-2.5 bg-zinc-300 group-hover:bg-zinc-400"
                }`}
              />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
