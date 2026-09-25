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

// ── Individual Card (Rainy Glassmorphism) ────────────────────────────────────
function FeatureCard({ feat }: { feat: Feature; highlighted?: boolean }) {
  const Icon = feat.icon;
  return (
    <div
      className="relative w-full rounded-2xl p-6 sm:p-7 border group flex-shrink-0 bg-[#091a2e]/65 hover:bg-[#0d233d]/80 backdrop-blur-xl border-sky-400/20 hover:border-sky-300/50 transition-all duration-300 overflow-hidden"
      style={{
        boxShadow:
          "0 12px 35px -5px rgba(2, 8, 18, 0.55), inset 0 1px 0 0 rgba(186, 230, 253, 0.16)",
      }}
    >
      {/* Specular rain-glaze highlight at top */}
      <div className="absolute top-0 inset-x-5 h-[1px] bg-gradient-to-r from-transparent via-sky-300/45 to-transparent pointer-events-none" />

      {/* Number tag top-right */}
      <span className="absolute top-5 right-6 text-[12px] font-mono font-bold tracking-widest text-sky-300/60 group-hover:text-sky-200 transition-colors">
        {feat.tag}
      </span>

      {/* Single Row: Logo/Icon Chip + Title */}
      <div className="flex items-center gap-3.5 mb-3.5 pr-8">
        <div className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 bg-gradient-to-br from-sky-400/20 via-blue-500/25 to-sky-700/35 border border-sky-300/35 shadow-[0_0_22px_rgba(56,189,248,0.25)] group-hover:from-[#ed2690] group-hover:to-pink-600 group-hover:border-[#ed2690] group-hover:shadow-[0_0_25px_rgba(237,38,144,0.45)] group-hover:scale-105 transition-all duration-300">
          <Icon className="w-[22px] h-[22px] text-sky-100 group-hover:text-white transition-colors" />
        </div>
        <h3 className="text-[17px] sm:text-[18px] font-bold leading-snug tracking-tight text-white group-hover:text-sky-100 transition-colors">
          {feat.title}
        </h3>
      </div>

      <p className="text-[14px] leading-relaxed text-sky-100/75 font-normal">
        {feat.description}
      </p>

      {/* Animated bottom accent line */}
      <div className="absolute bottom-0 inset-x-5 h-[2px] scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-500 bg-gradient-to-r from-sky-400 via-cyan-300 to-[#ed2690]" />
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
          <FeatureCard key={i} feat={feat} />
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
      className="relative z-30 w-full overflow-hidden text-white py-20 sm:py-28 border-t border-sky-500/25 border-b border-sky-950/50"
      style={{
        background:
          "linear-gradient(180deg, #071322 0%, #0a1f36 25%, #0e2a4a 55%, #081729 100%)",
      }}
    >
      {/* ── Rainy Blue Atmosphere & Lighting ── */}
      {/* Top misty rainy cyan/sapphire light pool */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 85% 60% at 50% 10%, rgba(86, 172, 245, 0.18) 0%, rgba(30, 80, 130, 0.08) 50%, transparent 80%)",
        }}
      />

      {/* Center atmospheric rain storm reflection */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 65% 65% at 50% 55%, rgba(45, 125, 195, 0.10) 0%, transparent 70%)",
        }}
      />

      {/* Subtle Jyoti magenta ambient glow on corner */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 50% 45% at 15% 85%, rgba(237, 38, 144, 0.06) 0%, transparent 60%)",
        }}
      />

      {/* Delicate diagonal rainy streak texture */}
      <div
        className="absolute inset-0 pointer-events-none opacity-20"
        style={{
          backgroundImage:
            "repeating-linear-gradient(115deg, rgba(255, 255, 255, 0.03) 0px, rgba(255, 255, 255, 0.03) 1px, transparent 1px, transparent 32px)",
        }}
      />


      {/* Giant Architectural Background Watermark */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none overflow-hidden z-[2]">
        <span
          className="font-black select-none whitespace-nowrap text-sky-200/[0.02]"
          style={{
            fontSize: "16vw",
            letterSpacing: "0.22em",
          }}
        >
          EXCELLENCE
        </span>
      </div>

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
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-sky-400/35 bg-[#0b2038]/80 backdrop-blur-md text-[9px] font-mono tracking-[0.3em] uppercase text-sky-200 mb-8 shadow-[0_0_20px_rgba(56,189,248,0.2)]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#ed2690] shadow-[0_0_8px_#ed2690] animate-pulse" />
              04 — Why Choose Us
            </div>

            {/* Heading — Single row */}
            <h2 className="text-4xl sm:text-5xl xl:text-[54px] font-light tracking-tight text-white leading-tight mb-8">
              Why{" "}
              <span className="font-black text-transparent bg-clip-text bg-gradient-to-r from-white via-sky-100 to-sky-300">
                Choose Us.
              </span>
            </h2>

            {/* Thin rule with glass glow */}
            <div className="w-12 h-[2px] bg-gradient-to-r from-sky-400 via-[#ed2690] to-blue-500 mb-7 shadow-[0_0_12px_rgba(56,189,248,0.5)]" />

            {/* Description */}
            <p className="text-[13.5px] text-sky-100/80 leading-[1.8] font-normal max-w-[310px] mb-10">
              Built for weather. Designed for life. Every Jyoti umbrella
              combines precision engineering with premium materials for
              lasting performance.
            </p>

            {/* Stat tiles (Rainy Glass Frosted) */}
            <div className="grid grid-cols-2 gap-3.5 w-full max-w-[310px] mb-10">
              {[
                { num: "6+", label: "Advantages" },
                { num: "100%", label: "Quality Tested" },
              ].map((s, i) => (
                <div
                  key={i}
                  className="rounded-2xl border border-sky-400/20 bg-[#091a2e]/65 backdrop-blur-xl p-4 text-center shadow-[0_8px_30px_rgba(2,8,18,0.45),inset_0_1px_0_0_rgba(186,230,253,0.14)] hover:border-sky-300/40 hover:shadow-[0_8px_30px_rgba(56,189,248,0.2)] transition-all"
                >
                  <p className="text-[24px] font-black text-white leading-none tracking-tight">
                    {s.num}
                  </p>
                  <p className="text-[9px] font-mono uppercase tracking-widest text-sky-300/80 mt-1.5 font-semibold">
                    {s.label}
                  </p>
                </div>
              ))}
            </div>

            {/* CTA */}
            <a
              href="/contact-us"
              className="inline-flex items-center gap-2.5 px-8 py-3.5 rounded-full bg-gradient-to-r from-sky-500 via-blue-600 to-sky-600 hover:from-[#ed2690] hover:via-pink-600 hover:to-[#ed2690] text-white text-[11px] font-bold tracking-widest uppercase transition-all duration-300 shadow-[0_6px_25px_rgba(14,165,233,0.38)] hover:shadow-[0_6px_30px_rgba(237,38,144,0.45)] group cursor-pointer active:scale-95 border border-sky-300/30"
            >
              <span>Explore Collection</span>
              <svg
                className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform"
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
