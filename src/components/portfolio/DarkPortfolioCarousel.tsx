"use client";

import { useState, useRef } from "react";
import Image from "next/image";
import { Sparkles, ChevronLeft, ChevronRight } from "lucide-react";
import AnimatedTextTitle from "@/components/about/AnimatedTextTitle";

export const PORTFOLIO_IMAGES = [
  {
    id: "pf-01",
    src: "/portfolio/21.5-inch-3-fold-umbrella-63295020485375.jpg.webp",
    alt: "21.5 Inch 3-Fold Compact Umbrella",
  },
  {
    id: "pf-02",
    src: "/portfolio/24-inch-2-fold-umbrella-79991145156709.jpg.webp",
    alt: "24 Inch 2-Fold Executive Umbrella",
  },
  {
    id: "pf-03",
    src: "/portfolio/24-inch-2-fold-umbrella-for-event-conference-and-bulk-giveaway-17227995099343.jpg.webp",
    alt: "24 Inch Event & Conference Umbrella",
  },
  {
    id: "pf-04",
    src: "/portfolio/25-inch-umbrella-63606614299625.jpg.webp",
    alt: "25 Inch StormShield Walking Umbrella",
  },
  {
    id: "pf-05",
    src: "/portfolio/IFM_Bulk_Golf_Umbrella_Overview.webp",
    alt: "30 Inch Tournament Golf Umbrella",
  },
  {
    id: "pf-06",
    src: "/portfolio/IFM_Promotional_Umbrella_23_Inch_Red_white_Overview.webp",
    alt: "23 Inch Dual-Tone Promotional Umbrella",
  },
  {
    id: "pf-07",
    src: "/portfolio/IN_Single-Fold-Umbrella_Overview.webp",
    alt: "Heritage Single-Fold Walking Umbrella",
  },
  {
    id: "pf-08",
    src: "/portfolio/c02b09_29c732a1e4034697873f7299978faa9d~mv2.avif",
    alt: "Bespoke Monogram Umbrella",
  },
  {
    id: "pf-09",
    src: "/portfolio/matic-automatic-open-close-umbrella-24318758648479.jpg.webp",
    alt: "Matic Automatic Open-Close Umbrella",
  },
];

interface DarkPortfolioCarouselProps {
  onSelectModel?: (modelTitle: string, specsHint?: string) => void;
  content?: {
    badge?: string;
    title?: string;
    subtitle?: string;
    items?: { src?: string; alt?: string }[];
  };
}

export default function DarkPortfolioCarousel({ content }: DarkPortfolioCarouselProps) {
  const [hoveredCardId, setHoveredCardId] = useState<string | null>(null);
  const [isPaused, setIsPaused] = useState<boolean>(false);
  const trackRef = useRef<HTMLDivElement>(null);

  const activeImages =
    content?.items && content.items.length > 0
      ? content.items.map((item, idx) => ({
          id: `pf-${idx + 1}`,
          src: item.src || PORTFOLIO_IMAGES[idx % PORTFOLIO_IMAGES.length].src,
          alt: item.alt || PORTFOLIO_IMAGES[idx % PORTFOLIO_IMAGES.length].alt,
        }))
      : PORTFOLIO_IMAGES;

  // Repeat items 4 times to ensure seamless infinite looping marquee
  const loopImages = [
    ...activeImages,
    ...activeImages,
    ...activeImages,
    ...activeImages,
  ];

  const handleStepScroll = (dir: "left" | "right") => {
    if (trackRef.current) {
      const scrollAmount = 380;
      trackRef.current.scrollBy({
        left: dir === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth",
      });
    }
  };

  return (
    <section
      id="portfolio-section"
      className="relative bg-[#07090e] text-white py-16 sm:py-24 overflow-hidden border-y border-zinc-800/80"
    >
      {/* ── Ambient Background Lighting ───────────────────────────────── */}
      <div className="absolute inset-0 bg-[radial-gradient(#1e293b_1px,transparent_1px)] [background-size:28px_28px] opacity-25 pointer-events-none" />
      <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-[#ed2690]/10 rounded-full blur-[160px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-blue-600/10 rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 mb-8 sm:mb-12">
        {/* ── Clean Section Header ────────────────────────────────────── */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#ed2690]/15 border border-[#ed2690]/30 text-[#ed2690] text-xs font-mono font-bold uppercase tracking-wider mb-5">
              <Sparkles className="w-3.5 h-3.5" />
              <span>{content?.badge || "Past Projects & Custom Portfolio"}</span>
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-3xl font-medium tracking-tight text-white leading-tight">
              <AnimatedTextTitle
                text={content?.title || "Production Showcase"}
                textColor="#ffffff"
                className="text-white"
              />{" "}
            
            </h2>
            <p className="text-zinc-400 text-[11px] sm:text-xs mt-5 max-w-xl leading-relaxed">
              {content?.subtitle ||
                "Authentic batch deliveries manufactured in our Mumbai industrial plant. Hover over any umbrella to preview the smooth multi-layer depth cascade."}
            </p>
          </div>

          {/* Clean Navigation Arrows */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => handleStepScroll("left")}
              aria-label="Previous Project"
              className="p-3 rounded-full bg-zinc-900/90 hover:bg-zinc-800 text-zinc-300 hover:text-white border border-zinc-800 hover:border-[#ed2690]/50 transition-colors"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={() => handleStepScroll("right")}
              aria-label="Next Project"
              className="p-3 rounded-full bg-zinc-900/90 hover:bg-zinc-800 text-zinc-300 hover:text-white border border-zinc-800 hover:border-[#ed2690]/50 transition-colors"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>

      {/* ── Infinite Continuous Smooth Marquee Carousel ──────────────── */}
      <div
        ref={trackRef}
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        className="w-full overflow-x-auto no-scrollbar py-8 relative"
        style={{ scrollbarWidth: "none" }}
      >
        {/* Soft edge fade masks */}
        <div className="absolute left-0 top-0 bottom-0 w-12 sm:w-28 bg-gradient-to-r from-[#07090e] to-transparent z-20 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-12 sm:w-28 bg-gradient-to-l from-[#07090e] to-transparent z-20 pointer-events-none" />

        <div
          className="animate-marquee-left flex gap-6 px-4"
          style={
            {
              "--marquee-duration": "36s",
              animationPlayState: isPaused ? "paused" : "running",
            } as React.CSSProperties
          }
        >
          {loopImages.map((item, idx) => {
            const isHovered = hoveredCardId === `${item.id}-${idx}`;

            return (
              <div
                key={`${item.id}-${idx}`}
                onMouseEnter={() => setHoveredCardId(`${item.id}-${idx}`)}
                onMouseLeave={() => setHoveredCardId(null)}
                className="group relative flex-shrink-0 w-[300px] h-[345px] sm:w-[350px] sm:h-[400px] md:w-[390px] md:h-[440px] flex items-center justify-center cursor-pointer select-none"
              >
                {/* Ambient glow on hover */}
                <div
                  className={`absolute inset-4 rounded-3xl bg-[#ed2690]/25 blur-2xl transition-opacity duration-700 pointer-events-none ${
                    isHovered ? "opacity-100" : "opacity-0"
                  }`}
                />

                {/* ── REPEATED CLONE 4 (Farthest back) ── */}
                <div
                  className="absolute w-[260px] h-[312px] sm:w-[310px] sm:h-[368px] md:w-[350px] md:h-[408px] rounded-2xl sm:rounded-2xl overflow-hidden pointer-events-none border border-white/10 shadow-xl transition-all duration-500 ease-out"
                  style={{
                    transform: isHovered
                      ? "translate3d(40px, -18px, 0) rotate(5deg) scale(0.90)"
                      : "translate3d(0, 0, 0) rotate(0deg) scale(1)",
                    opacity: isHovered ? 0.35 : 0,
                    zIndex: 1,
                    filter: isHovered ? "blur(1.5px)" : "blur(0)",
                  }}
                >
                  <Image
                    src={item.src}
                    alt=""
                    fill
                    sizes="(max-width: 768px) 310px, 350px"
                    className="object-cover object-center w-full h-full"
                  />
                </div>

                {/* ── REPEATED CLONE 3 (Mid-back) ── */}
                <div
                  className="absolute w-[260px] h-[312px] sm:w-[310px] sm:h-[368px] md:w-[350px] md:h-[408px] rounded-2xl sm:rounded-3xl overflow-hidden pointer-events-none border border-[#ed2690]/30 shadow-xl transition-all duration-500 ease-out"
                  style={{
                    transform: isHovered
                      ? "translate3d(26px, -12px, 0) rotate(3.5deg) scale(0.93)"
                      : "translate3d(0, 0, 0) rotate(0deg) scale(1)",
                    opacity: isHovered ? 0.55 : 0,
                    zIndex: 2,
                    filter: isHovered ? "blur(0.8px)" : "blur(0)",
                  }}
                >
                  <Image
                    src={item.src}
                    alt=""
                    fill
                    sizes="(max-width: 768px) 310px, 350px"
                    className="object-cover object-center w-full h-full"
                  />
                </div>

                {/* ── REPEATED CLONE 2 (Near-back) ── */}
                <div
                  className="absolute w-[260px] h-[312px] sm:w-[310px] sm:h-[368px] md:w-[350px] md:h-[408px] rounded-2xl sm:rounded-3xl overflow-hidden pointer-events-none border border-white/20 shadow-xl transition-all duration-500 ease-out"
                  style={{
                    transform: isHovered
                      ? "translate3d(13px, -6px, 0) rotate(2deg) scale(0.97)"
                      : "translate3d(0, 0, 0) rotate(0deg) scale(1)",
                    opacity: isHovered ? 0.75 : 0,
                    zIndex: 3,
                  }}
                >
                  <Image
                    src={item.src}
                    alt=""
                    fill
                    sizes="(max-width: 768px) 310px, 350px"
                    className="object-cover object-center w-full h-full"
                  />
                </div>

                {/* ── PRIMARY FOREGROUND IMAGE (VERTICAL / PORTRAIT FULL COVER) ── */}
                <div
                  className="relative w-[260px] h-[312px] sm:w-[310px] sm:h-[368px] md:w-[350px] md:h-[408px] rounded-2xl sm:rounded-2xl overflow-hidden border border-zinc-800/90 group-hover:border-[#ed2690] bg-zinc-950 transition-all duration-500 shadow-2xl"
                  style={{
                    zIndex: 10,
                    transform: isHovered ? "scale(1.02)" : "scale(1)",
                  }}
                >
                  <Image
                    src={item.src}
                    alt={item.alt}
                    fill
                    sizes="(max-width: 768px) 310px, 350px"
                    className="object-cover object-center w-full h-full group-hover:scale-105 transition-transform duration-700"
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
