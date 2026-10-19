"use client";

import { useEffect, useRef } from "react";
import { Building2, Users, Award, ShieldCheck } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

interface StatItem {
  target: number;
  suffix: string;
  decimals?: number;
  label: string;
  icon: any;
}

const STATS: StatItem[] = [
  {
    target: 43,
    suffix: "+",
    label: "Years Of Experience",
    icon: Award,
  },
  {
    target: 500,
    suffix: "+",
    label: "Umbrella Designs",
    icon: ShieldCheck,
  },
  {
    target: 25,
    suffix: "+",
    label: "Markets Served",
    icon: Building2,
  },
  {
    target: 3.6,
    decimals: 1,
    suffix: "M",
    label: "Manufacturing / Year",
    icon: Users,
  },
];

export default function AboutStatsStripSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const counterRefs = useRef<(HTMLSpanElement | null)[]>([]);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const ctx = gsap.context(() => {
      let counterTweens: gsap.core.Tween[] = [];

      const startCounters = () => {
        // Kill existing running tweens to prevent overlapping
        counterTweens.forEach((t) => t.kill());
        counterTweens = [];

        STATS.forEach((stat, idx) => {
          const numEl = counterRefs.current[idx];
          if (!numEl) return;

          const counterObj = { val: 0 };
          numEl.innerText = "0";

          const tween = gsap.to(counterObj, {
            val: stat.target,
            duration: 1.8,
            ease: "power2.out",
            delay: 0.1 + idx * 0.08,
            onUpdate: () => {
              if (numEl) {
                numEl.innerText = stat.decimals
                  ? counterObj.val.toFixed(stat.decimals)
                  : Math.floor(counterObj.val).toString();
              }
            },
          });
          counterTweens.push(tween);
        });
      };

      ScrollTrigger.create({
        trigger: el,
        start: "top 85%",
        onEnter: startCounters,
        onEnterBack: startCounters,
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="w-full ">
      <div className="w-full max-w-[1408px] mx-auto px-6 md:px-12">
        <div className="relative rounded-3xl bg-gradient-to-r from-[#0d0d12] via-[#17101e] to-[#0d0d12] p-6 sm:p-8 lg:p-10 shadow-2xl shadow-black/60 overflow-hidden border border-white/10">
          
          {/* Top Cyber-Pink Accent Glow Line */}
          <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-[#ed2690] to-transparent pointer-events-none" />
          
          {/* Ambient Cyber-Pink Radial Glow */}
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_70%_at_50%_-10%,rgba(237,38,144,0.18),transparent)] pointer-events-none" />

          {/* Right SVG: Aerodynamic Wind Shear Curves & Hydrophobic Rain Splash */}
          <div className="absolute -right-4 sm:right-0 top-0 bottom-0 w-44 sm:w-56 lg:w-64 pointer-events-none overflow-hidden opacity-80 sm:opacity-90 z-0">
            <svg viewBox="0 0 200 200" className="w-full h-full" fill="none">
              <defs>
                <linearGradient id="wind-curve-grad" x1="1" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#ed2690" stopOpacity="0.85" />
                  <stop offset="50%" stopColor="#ffffff" stopOpacity="0.4" />
                  <stop offset="100%" stopColor="transparent" stopOpacity="0" />
                </linearGradient>
                <radialGradient id="hydrophobic-drop" cx="35%" cy="30%" r="70%">
                  <stop offset="0%" stopColor="#ffffff" stopOpacity="0.95" />
                  <stop offset="40%" stopColor="#f472b6" stopOpacity="0.65" />
                  <stop offset="100%" stopColor="#ed2690" stopOpacity="0.25" />
                </radialGradient>
              </defs>

              {/* Aerodynamic Wind Shear Streamlines */}
              <path d="M 20,40 C 75,45 135,78 175,138" stroke="url(#wind-curve-grad)" strokeWidth="2.5" strokeLinecap="round" opacity="0.75" />
              <path d="M 45,22 C 95,30 155,66 185,118" stroke="url(#wind-curve-grad)" strokeWidth="1.8" strokeLinecap="round" strokeDasharray="8 5" opacity="0.55" />
              <path d="M 60,62 C 105,72 145,108 168,162" stroke="url(#wind-curve-grad)" strokeWidth="2" strokeLinecap="round" opacity="0.65" />

              {/* Hydrophobic Lotus Droplets with Specular Highlights */}
              <ellipse cx="140" cy="58" rx="9" ry="12" fill="url(#hydrophobic-drop)" />
              <circle cx="138" cy="55" r="2.5" fill="#ffffff" opacity="0.9" />

              <ellipse cx="168" cy="108" rx="12" ry="15" fill="url(#hydrophobic-drop)" />
              <circle cx="165" cy="104" r="3" fill="#ffffff" opacity="0.95" />

              <ellipse cx="112" cy="115" rx="7" ry="9" fill="url(#hydrophobic-drop)" />
              <circle cx="110" cy="113" r="1.8" fill="#ffffff" opacity="0.85" />

              <ellipse cx="152" cy="158" rx="10" ry="13" fill="url(#hydrophobic-drop)" />
              <circle cx="149" cy="154" r="2.5" fill="#ffffff" opacity="0.9" />

              <ellipse cx="85" cy="85" rx="6" ry="8" fill="url(#hydrophobic-drop)" />
              <circle cx="83" cy="83" r="1.6" fill="#ffffff" opacity="0.85" />
            </svg>
          </div>

          {/* Counter Items Grid with Responsive Layout & Hairline Dividers */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 lg:gap-0 lg:divide-x divide-white/10 relative z-10">
            {STATS.map((stat, idx) => {
              const Icon = stat.icon;
              return (
                <div
                  key={idx}
                  className="group flex flex-col sm:flex-row items-start sm:items-center gap-3 sm:gap-4 py-3 sm:py-4 px-2 sm:px-6 first:pl-0 last:pr-0"
                >
                  <div className="w-11 h-11 sm:w-13 sm:h-13 rounded-2xl bg-white/5 border border-white/10 ring-1 ring-[#ed2690]/30 flex items-center justify-center flex-shrink-0 shadow-lg group-hover:scale-105 group-hover:ring-[#ed2690] group-hover:bg-[#ed2690]/10 transition-all duration-300 backdrop-blur-md">
                    <Icon className="w-5 h-5 sm:w-6 sm:h-6 text-[#ed2690]" />
                  </div>
                  <div>
                    <div className="text-2xl sm:text-3xl lg:text-4xl font-black text-white tracking-tight leading-none flex items-baseline whitespace-nowrap">
                      <span
                        ref={(el) => {
                          counterRefs.current[idx] = el;
                        }}
                      >
                        0
                      </span>
                      <span className="text-[#ed2690]">{stat.suffix}</span>
                    </div>
                    <div className="text-[10px] sm:text-xs font-bold uppercase tracking-wider text-zinc-300 leading-snug mt-1.5 max-w-[160px]">
                      {stat.label}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

        </div>
      </div>
    </section>
  );
}
