"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function ProductCategoriesSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

  const categories = [
    {
      id: "01",
      name: "Classic Umbrellas",
      slug: "classic-umbrellas",
      description:
        "Timeless walking canopies with wind-tunnel protection and hand-carved chestnut appointments built to last a lifetime.",
      link: "/products/classic-umbrellas",
      accent: "#d4a96a",
      accentRgb: "212,169,106",
      tag: "Heritage",
      features: ["UV Protection", "Wind-Proof", "Auto-Open"],
    },
    {
      id: "02",
      name: "Automatic Umbrellas",
      slug: "automatic-umbrellas",
      description:
        "Compact 3-fold canopies with 0.3-second rapid deployment and anti-rebound kinetic safety springs.",
      link: "/products/automatic-umbrellas",
      accent: "#6a9fd4",
      accentRgb: "106,159,212",
      tag: "Performance",
      features: ["0.3s Deploy", "Compact Fold", "Teflon Coat"],
    },
    {
      id: "03",
      name: "Golf & Luxury",
      slug: "golf-umbrellas",
      description:
        "Extended 155cm double-canopy with aerodynamic bypass vents and titanium-grade hardware for the discerning user.",
      link: "/products/golf-umbrellas",
      accent: "#6ad4a0",
      accentRgb: "106,212,160",
      tag: "Premium",
      features: ["155cm Span", "Double-Canopy", "Titanium"],
    },
  ];

  useEffect(() => {
    const ctx = gsap.context(() => {
      // y-only animation: cards are always visible, just slide up on enter
      if (cardsRef.current) {
        gsap.from(cardsRef.current.children, {
          scrollTrigger: {
            trigger: cardsRef.current,
            start: "top 88%",
            once: true,
          },
          y: 36,
          stagger: 0.12,
          duration: 0.85,
          ease: "power3.out",
        });
      }
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="product-categories"
      className="relative w-full py-20 sm:py-28 overflow-hidden"
      style={{ background: "#f5f4f0" }}
    >
      {/* Top edge */}
      <div
        className="absolute top-0 left-0 right-0 h-px"
        style={{
          background:
            "linear-gradient(90deg,transparent,rgba(0,0,0,0.1),transparent)",
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">

        {/* ── Header ── */}
        <div className="mb-12 sm:mb-16">
          <div className="flex items-center gap-3 mb-5">
            <span className="w-6 h-px bg-zinc-400" />
            <span className="text-[10px] font-mono tracking-[0.28em] uppercase text-zinc-500">
              02 — Product Categories
            </span>
          </div>
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-5">
            <div>
              <p className="text-[10px] font-mono uppercase tracking-[0.22em] text-zinc-400 font-semibold mb-3">
                Protection Designed Around You
              </p>
              <h2 className="text-4xl sm:text-5xl lg:text-6xl font-light tracking-tight text-black leading-[1.05]">
                Every style.{" "}
                <strong className="font-black">Every need.</strong>
              </h2>
            </div>
            <p className="text-sm text-zinc-500 leading-relaxed max-w-xs">
              40 years of manufacturing precision,
              <br className="hidden sm:block" />
              engineered for every lifestyle.
            </p>
          </div>
        </div>

        {/* ── 3-Column Grid ── */}
        <div
          ref={cardsRef}
          className="grid grid-cols-1 md:grid-cols-3 gap-5"
        >
          {categories.map((cat, idx) => (
            <div
              key={cat.id}
              className="flex flex-col rounded-2xl overflow-hidden border border-zinc-200/80 bg-white hover:border-zinc-800 hover:shadow-[0_20px_60px_-12px_rgba(0,0,0,0.14)] transition-all duration-500"
            >
              {/* ── 3D Dock Viewport ──────────────────────────────────
                  The PersistentUmbrellaCanvas (position:fixed, z-20) renders
                  the 3D umbrella on top of this dark panel — the panel just
                  acts as a visual frame and positioning anchor.
                  Card body is z-30 so text/buttons sit above the canvas.
              ──────────────────────────────────────────────────────── */}
              <div
                id={`cat-umbrella-dock-${idx}`}
                className="relative w-full overflow-hidden flex-shrink-0"
                style={{
                  height: "270px",
                  background:
                    "linear-gradient(150deg,#15171c 0%,#0a0b0e 60%,#111318 100%)",
                }}
              >
                {/* Subtle architectural grid */}
                <div
                  className="absolute inset-0 pointer-events-none"
                  style={{
                    backgroundImage:
                      "linear-gradient(rgba(255,255,255,0.04) 1px,transparent 1px)," +
                      "linear-gradient(90deg,rgba(255,255,255,0.04) 1px,transparent 1px)",
                    backgroundSize: "28px 28px",
                  }}
                />

                {/* Umbrella canopy shadow color aura */}
                <div
                  className="absolute inset-0 pointer-events-none"
                  style={{
                    background: `radial-gradient(ellipse 65% 55% at 50% 46%, rgba(${cat.accentRgb},0.24) 0%, rgba(${cat.accentRgb},0.07) 42%, transparent 72%)`,
                  }}
                />

                {/* Accent shadow glow at base of dock */}
                <div
                  className="absolute bottom-0 left-0 right-0 pointer-events-none"
                  style={{
                    height: "95px",
                    background: `radial-gradient(ellipse at 50% 100%,rgba(${cat.accentRgb},0.38) 0%, rgba(${cat.accentRgb},0.12) 50%, transparent 75%)`,
                  }}
                />

                {/* Shadow color indicator */}
                <div className="absolute bottom-3 left-1/2 -translate-x-1/2 z-10 pointer-events-none">
                  <span
                    className="text-[8.5px] font-mono tracking-[0.2em] uppercase px-2.5 py-0.5 rounded-full flex items-center gap-1.5 shadow-sm"
                    style={{
                      background: "rgba(10,12,16,0.8)",
                      border: `1px solid rgba(${cat.accentRgb},0.35)`,
                      color: cat.accent,
                    }}
                  >
                    <span
                      className="w-1.5 h-1.5 rounded-full inline-block"
                      style={{ background: cat.accent, boxShadow: `0 0 6px ${cat.accent}` }}
                    />
                    {idx === 0 ? "Amber Shadow" : idx === 1 ? "Azure Shadow" : "Emerald Shadow"}
                  </span>
                </div>

                {/* Corner dots */}
                <div className="absolute top-3 left-3 w-1 h-1 rounded-full bg-white/20 pointer-events-none" />
                <div className="absolute top-3 right-12 w-1 h-1 rounded-full bg-white/20 pointer-events-none" />
                <div className="absolute bottom-3 left-3 w-1 h-1 rounded-full bg-white/20 pointer-events-none" />
                <div className="absolute bottom-3 right-3 w-1 h-1 rounded-full bg-white/20 pointer-events-none" />

                {/* Series badge */}
                <div className="absolute top-3.5 left-3.5 z-10 pointer-events-none">
                  <span
                    className="text-[9px] font-mono tracking-[0.22em] uppercase px-2 py-0.5 rounded-full"
                    style={{
                      background: "rgba(255,255,255,0.06)",
                      border: "1px solid rgba(255,255,255,0.1)",
                      color: "rgba(255,255,255,0.5)",
                    }}
                  >
                    SERIES {cat.id}
                  </span>
                </div>

                {/* Tag badge */}
                <div className="absolute top-3.5 right-3.5 z-10 pointer-events-none">
                  <span
                    className="text-[9px] font-mono tracking-[0.18em] uppercase px-2 py-0.5 rounded-full font-semibold"
                    style={{
                      color: cat.accent,
                      border: `1px solid rgba(${cat.accentRgb},0.3)`,
                      background: `rgba(${cat.accentRgb},0.08)`,
                    }}
                  >
                    {cat.tag}
                  </span>
                </div>

                {/* Bottom edge shimmer */}
                <div
                  className="absolute bottom-0 left-0 right-0 h-px pointer-events-none"
                  style={{
                    background:
                      "linear-gradient(90deg,transparent,rgba(255,255,255,0.07),transparent)",
                  }}
                />
              </div>

              {/* ── Card Body — z-30 sits ABOVE the fixed canvas (z-20) ── */}
              <div
                className="relative flex flex-col flex-1 p-5 sm:p-6 bg-white"
                style={{ zIndex: 30 }}
              >
                {/* Meta */}
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-[9px] font-mono tracking-[0.22em] uppercase font-semibold text-zinc-400">
                    {cat.id} · {cat.slug.replace(/-/g, " ")}
                  </span>
                  <div className="flex-1 h-px bg-zinc-100" />
                </div>

                {/* Name */}
                <h3 className="text-lg font-bold tracking-tight text-black mb-2 leading-snug">
                  {cat.name}
                </h3>

                {/* Description */}
                <p className="text-[13px] text-zinc-500 leading-relaxed mb-4">
                  {cat.description}
                </p>

                {/* Feature pills */}
                <div className="flex flex-wrap gap-1.5 mb-5">
                  {cat.features.map((f) => (
                    <span
                      key={f}
                      className="text-[10px] font-mono uppercase tracking-wider px-2.5 py-0.5 rounded-full font-semibold"
                      style={{
                        color: cat.accent,
                        border: `1px solid rgba(${cat.accentRgb},0.28)`,
                        background: `rgba(${cat.accentRgb},0.08)`,
                      }}
                    >
                      {f}
                    </span>
                  ))}
                </div>

                {/* CTA */}
                <a
                  href={cat.link}
                  className="mt-auto flex items-center justify-between w-full rounded-xl px-4 py-3 bg-black text-white font-mono uppercase tracking-widest text-[11px] font-bold hover:bg-zinc-800 active:scale-[0.98] transition-all duration-200"
                >
                  <span>View Collection</span>
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                    <path
                      d="M2 7H12M8 3L12 7L8 11"
                      stroke="white"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* ── Bottom bar ── */}
        <div
          className="relative mt-14 flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-8"
          style={{ zIndex: 30, borderTop: "1px solid rgba(0,0,0,0.08)" }}
        >
          <div className="flex items-center gap-4 text-[10px] font-mono uppercase tracking-[0.2em] text-zinc-400">
            <span className="w-6 h-px bg-zinc-300" />
            <span>Jyoti Umbrella Industries · Est. 1983</span>
          </div>
          <a
            href="/products"
            className="text-[11px] font-mono uppercase tracking-widest text-black font-bold hover:text-zinc-500 flex items-center gap-2 transition-colors duration-200"
          >
            <span>Browse All Products</span>
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
              <path
                d="M1.5 6H10.5M7 2.5L10.5 6L7 9.5"
                stroke="currentColor"
                strokeWidth="1.3"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </a>
        </div>

      </div>
    </section>
  );
}
