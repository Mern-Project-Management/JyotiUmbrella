"use client";

import {
  ShieldCheck,
  Gem,
  Sparkles,
  Settings,
  Leaf,
  Headphones,
} from "lucide-react";

const FEATURES = [
  {
    icon: ShieldCheck,
    title: "Reliable Protection",
    description:
      "Engineered to provide dependable protection against rain, wind and changing weather.",
    tag: "01",
  },
  {
    icon: Gem,
    title: "Premium Materials",
    description:
      "Carefully selected fabrics, frames, handles and components for lasting performance.",
    tag: "02",
  },
  {
    icon: Sparkles,
    title: "Modern Design",
    description:
      "Contemporary silhouettes and refined finishes that complement modern lifestyles.",
    tag: "03",
  },
  {
    icon: Settings,
    title: "Precision Engineering",
    description:
      "Thoughtful construction and quality-focused manufacturing across every component.",
    tag: "04",
  },
  {
    icon: Leaf,
    title: "Responsible Approach",
    description:
      "We continuously explore better materials, processes and packaging for a more responsible future.",
    tag: "05",
  },
  {
    icon: Headphones,
    title: "Customer Support",
    description:
      "Dedicated support to help customers select the right umbrella for their needs.",
    tag: "06",
  },
];

// Left col: 0, 2, 4  |  Right col: 1, 3, 5
const LEFT_CARDS = [FEATURES[0], FEATURES[2], FEATURES[4]];
const RIGHT_CARDS = [FEATURES[1], FEATURES[3], FEATURES[5]];

type Feature = (typeof FEATURES)[number];

// ── Individual Card ────────────────────────────────────────────────────────────
function FeatureCard({ feat, dark = false }: { feat: Feature; dark?: boolean }) {
  const Icon = feat.icon;
  return (
    <div
      className={`relative w-full rounded-2xl p-8 border group flex-shrink-0 ${
        dark
          ? "bg-zinc-950 border-zinc-800 hover:border-zinc-600"
          : "bg-white border-zinc-100 hover:border-zinc-300"
      }`}
      style={{
        boxShadow: dark
          ? "0 8px 32px rgba(0,0,0,0.55), inset 0 1px 0 rgba(255,255,255,0.04)"
          : "0 4px 24px rgba(0,0,0,0.07), 0 1px 3px rgba(0,0,0,0.04)",
        transition: "border-color 0.3s, box-shadow 0.3s",
      }}
    >
      {/* Number tag top-right */}
      <span
        className={`absolute top-5 right-6 text-[12px] font-mono font-bold tracking-widest ${
          dark ? "text-zinc-700" : "text-zinc-200"
        }`}
      >
        {feat.tag}
      </span>

      {/* Icon chip */}
      <div
        className="w-14 h-14 rounded-xl flex items-center justify-center mb-6 group-hover:scale-105 transition-transform duration-300"
        style={{ background: dark ? "rgba(255,255,255,0.06)" : "#0a0a0a" }}
      >
        <Icon className="w-[24px] h-[24px] text-white" />
      </div>

      <h3
        className={`text-[18px] font-bold mb-3 leading-snug tracking-tight ${
          dark ? "text-white" : "text-zinc-950"
        }`}
      >
        {feat.title}
      </h3>
      <p className={`text-[14.5px] leading-relaxed ${
        dark ? "text-zinc-500" : "text-zinc-500"
      }`}>
        {feat.description}
      </p>

      {/* Animated bottom accent */}
      <div
        className={`absolute bottom-0 inset-x-5 h-px scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-500 ${
          dark ? "bg-white/20" : "bg-zinc-900/15"
        }`}
      />
    </div>
  );
}

// ── Marquee Column (uses .marquee-up / .marquee-down from globals.css) ─────────
function MarqueeColumn({
  cards,
  direction,
}: {
  cards: Feature[];
  direction: "up" | "down";
}) {
  // Triple the cards — animation shifts by 33.333% so it loops seamlessly
  const tripled = [...cards, ...cards, ...cards];
  const cls = direction === "up" ? "marquee-up" : "marquee-down";
  const isDark = direction === "up";

  return (
    <div
      className="relative h-full overflow-hidden"
      style={{
        maskImage:
          "linear-gradient(to bottom, transparent 0%, black 14%, black 86%, transparent 100%)",
        WebkitMaskImage:
          "linear-gradient(to bottom, transparent 0%, black 14%, black 86%, transparent 100%)",
      }}
    >
      <div className={`flex flex-col gap-5 ${cls}`}>
        {tripled.map((feat, i) => (
          <FeatureCard key={i} feat={feat} dark={isDark} />
        ))}
      </div>
    </div>
  );
}

// ── Main Section ───────────────────────────────────────────────────────────────
export default function WhyChooseUs2() {
  return (
    <section
      id="why-choose-us-2"
      className="relative w-full overflow-hidden bg-[#050505] py-20 sm:py-28"
    >
      {/* Dot grid background */}
      <div
        className="absolute inset-0 pointer-events-none opacity-30"
        style={{
          backgroundImage:
            "radial-gradient(circle, rgba(255,255,255,0.10) 1px, transparent 1px)",
          backgroundSize: "36px 36px",
        }}
      />

      {/* Centre radial glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 55% 65% at 50% 50%, rgba(255,255,255,0.055) 0%, transparent 70%)",
        }}
      />

      <div className="relative z-10 max-w-[1400px] mx-auto px-6 lg:px-8">
        {/* ── 3-column layout ─────────────────────────────────────────────────── */}
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_380px_1fr] xl:grid-cols-[1fr_440px_1fr] gap-6 lg:gap-12 items-center">

          {/* LEFT — cards scroll bottom→top (dark) - Shows cards 0, 2, 4 */}
          <div className="hidden lg:block h-[720px]">
            <MarqueeColumn cards={LEFT_CARDS} direction="up" />
          </div>

          {/* CENTRE — static hero content */}
          <div className="flex flex-col items-center justify-center text-center py-12 lg:py-0">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-white/10 bg-white/[0.04] text-[9px] font-mono tracking-[0.3em] uppercase text-zinc-500 mb-8">
              <span className="w-1.5 h-1.5 rounded-full bg-white/50 animate-pulse" />
              04 — Why Choose Us
            </div>

            {/* Heading */}
            <h2 className="text-5xl sm:text-6xl xl:text-[68px] font-extralight tracking-tight text-white leading-[1.02] mb-1">
              Why
            </h2>
            <h2 className="text-5xl sm:text-6xl xl:text-[68px] font-black tracking-tight text-white leading-[1.02] mb-8">
              Choose Us.
            </h2>

            {/* Thin rule */}
            <div className="w-10 h-px bg-white/20 mb-7" />

            {/* Description */}
            <p className="text-[13px] text-zinc-400 leading-[1.75] font-light max-w-[290px] mb-10">
              Built for weather. Designed for life. Every Jyoti umbrella
              combines precision engineering with premium materials for
              lasting performance.
            </p>

            {/* Stat tiles */}
            <div className="grid grid-cols-2 gap-3 w-full max-w-[290px] mb-10">
              {[
                { num: "6+", label: "Advantages" },
                { num: "100%", label: "Quality Tested" },
              ].map((s, i) => (
                <div
                  key={i}
                  className="rounded-2xl border border-white/8 p-4 text-center"
                  style={{ background: "rgba(255,255,255,0.03)" }}
                >
                  <p className="text-[22px] font-black text-white leading-none">{s.num}</p>
                  <p className="text-[9px] font-mono uppercase tracking-widest text-zinc-600 mt-1">
                    {s.label}
                  </p>
                </div>
              ))}
            </div>

            {/* CTA */}
            <a
              href="#contact"
              className="inline-flex items-center gap-2.5 px-7 py-3 rounded-full bg-white text-black text-[11px] font-bold tracking-widest uppercase hover:bg-zinc-100 transition-all duration-300 group"
              style={{
                boxShadow:
                  "0 0 0 1px rgba(255,255,255,0.08), 0 8px 28px rgba(255,255,255,0.07)",
              }}
            >
              Explore Collection
              <svg
                className="w-3 h-3 group-hover:translate-x-0.5 transition-transform"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={3}
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
              </svg>
            </a>
          </div>

          {/* RIGHT — cards scroll top→bottom (light) - Shows cards 1, 3, 5 */}
          <div className="hidden lg:block h-[720px]">
            <MarqueeColumn cards={RIGHT_CARDS} direction="down" />
          </div>

          {/* MOBILE — flat 2-col grid */}
          <div className="lg:hidden col-span-full grid grid-cols-1 sm:grid-cols-2 gap-4 mt-6">
            {FEATURES.map((feat, i) => (
              <FeatureCard key={i} feat={feat} dark={i % 2 === 0} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
