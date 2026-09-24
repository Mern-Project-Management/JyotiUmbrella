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
function FeatureCard({ feat, highlighted = false }: { feat: Feature; highlighted?: boolean }) {
  const Icon = feat.icon;
  return (
    <div
      className="relative w-full rounded-2xl p-6 sm:p-7 border group flex-shrink-0 bg-white border-zinc-200/90 hover:border-zinc-400 transition-all duration-300"
      style={{
        boxShadow: "0 4px 20px rgba(0,0,0,0.04), 0 1px 3px rgba(0,0,0,0.02)",
      }}
    >
      {/* Number tag top-right */}
      <span className="absolute top-5 right-6 text-[12px] font-mono font-bold tracking-widest text-zinc-300 group-hover:text-[#ed2690] transition-colors">
        {feat.tag}
      </span>

      {/* Single Row: Logo/Icon Chip + Title */}
      <div className="flex items-center gap-3.5 mb-3.5 pr-8">
        <div className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 bg-zinc-900 group-hover:bg-[#ed2690] group-hover:scale-105 transition-all duration-300 shadow-xs">
          <Icon className="w-[22px] h-[22px] text-white" />
        </div>
        <h3 className="text-[17px] sm:text-[18px] font-bold leading-snug tracking-tight text-zinc-950">
          {feat.title}
        </h3>
      </div>

      <p className="text-[14px] leading-relaxed text-zinc-600 font-normal">
        {feat.description}
      </p>

      {/* Animated bottom accent */}
      <div className="absolute bottom-0 inset-x-5 h-[2px] scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-500 bg-[#ed2690]" />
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
          <FeatureCard key={i} feat={feat} highlighted={i % 2 === 0} />
        ))}
      </div>
    </div>
  );
}

// ── Main Section ───────────────────────────────────────────────────────────────
export default function WhyChooseUs2() {
  return (
    <section
      id="why-choose-us"
      className="relative z-30 w-full overflow-hidden bg-[#f0e5d9] text-zinc-900 py-20 sm:py-28 border-t border-[#e4d7ca]"
    >
      {/* Dot grid background */}
      <div
        className="absolute inset-0 pointer-events-none opacity-40"
        style={{
          backgroundImage:
            "radial-gradient(circle, rgba(0,0,0,0.07) 1px, transparent 1px)",
          backgroundSize: "36px 36px",
        }}
      />

      {/* Centre radial glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 55% 65% at 50% 50%, rgba(237,38,144,0.04) 0%, transparent 70%)",
        }}
      />

      <div className="relative z-10 max-w-[1400px] mx-auto px-6 lg:px-8">
        {/* ── 3-column layout ─────────────────────────────────────────────────── */}
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_380px_1fr] xl:grid-cols-[1fr_440px_1fr] gap-6 lg:gap-12 items-center">

          {/* LEFT — cards scroll bottom→top - Shows cards 0, 2, 4 */}
          <div className="hidden lg:block h-[720px]">
            <MarqueeColumn cards={LEFT_CARDS} direction="up" />
          </div>

          {/* CENTRE — static hero content */}
          <div className="flex flex-col items-center justify-center text-center py-12 lg:py-0">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-zinc-200 bg-white text-[9px] font-mono tracking-[0.3em] uppercase text-zinc-500 mb-8 shadow-xs">
              <span className="w-1.5 h-1.5 rounded-full bg-[#ed2690] animate-pulse" />
              04 — Why Choose Us
            </div>

            {/* Heading — Single row */}
            <h2 className="text-4xl sm:text-5xl xl:text-[56px] font-light tracking-tight text-zinc-950 leading-tight mb-8">
              Why <span className="font-black text-black">Choose Us.</span>
            </h2>

            {/* Thin rule */}
            <div className="w-10 h-px bg-[#ed2690] mb-7" />

            {/* Description */}
            <p className="text-[13px] text-zinc-600 leading-[1.75] font-normal max-w-[290px] mb-10">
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
                  className="rounded-2xl border border-zinc-200 bg-white p-4 text-center shadow-xs"
                >
                  <p className="text-[22px] font-black text-zinc-950 leading-none">{s.num}</p>
                  <p className="text-[9px] font-mono uppercase tracking-widest text-zinc-500 mt-1">
                    {s.label}
                  </p>
                </div>
              ))}
            </div>

            {/* CTA */}
            <a
              href="/contact-us"
              className="inline-flex items-center gap-2.5 px-7 py-3 rounded-full bg-zinc-900 text-white text-[11px] font-bold tracking-widest uppercase hover:bg-[#ed2690] transition-all duration-300 shadow-md group cursor-pointer"
            >
              <span>Explore Collection</span>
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

          {/* RIGHT — cards scroll top→bottom - Shows cards 1, 3, 5 */}
          <div className="hidden lg:block h-[720px]">
            <MarqueeColumn cards={RIGHT_CARDS} direction="down" />
          </div>

          {/* MOBILE — flat 2-col grid */}
          <div className="lg:hidden col-span-full grid grid-cols-1 sm:grid-cols-2 gap-4 mt-6">
            {FEATURES.map((feat, i) => (
              <FeatureCard key={i} feat={feat} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
