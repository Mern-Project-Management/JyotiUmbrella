"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

interface BrandCtaSectionProps {
  heading: string;
  description: string;
  onExploreCollections: () => void;
}

export default function BrandCtaSection({
  heading,
  description,
  onExploreCollections,
}: BrandCtaSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const el = sectionRef.current;
    if (!el) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        el.querySelectorAll(".cta-reveal"),
        { opacity: 0, y: 24 },
        {
          opacity: 1,
          y: 0,
          duration: 0.7,
          stagger: 0.1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: el,
            start: "top 85%",
            end: "bottom 15%",
            toggleActions: "play reverse play reverse",
          },
        }
      );
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="relative overflow-hidden py-12 sm:py-16 bg-zinc-950 text-white">
      {/* Dramatic studio radial lighting */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_30%,rgba(237,38,144,0.12),transparent_60%)]" />

      <div className="cta-reveal relative max-w-[1408px] mx-auto px-[30px] lg:px-[50px] text-center">
        <p className="text-[11px] font-mono uppercase tracking-[0.25em] text-[#ed2690] mb-2">
          Jyoti Umbrella
        </p>
        <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight">
          {heading}
        </h2>
        <p className="mt-3 text-sm sm:text-base text-zinc-400 max-w-xl mx-auto leading-relaxed">
          {description}
        </p>

        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={onExploreCollections}
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-gradient-to-r from-[#ed2690] to-zinc-900 text-white text-xs sm:text-sm font-semibold hover:from-[#d81e80] hover:to-black transition-colors cursor-pointer"
          >
            Explore Collections
            <ArrowRight className="w-4 h-4" />
          </button>
          <Link
            href="/contact-us"
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full border border-white/25 text-white text-xs sm:text-sm font-semibold hover:bg-white/10 transition-colors"
          >
            Contact Our Team
          </Link>
        </div>
      </div>
    </section>
  );
}
