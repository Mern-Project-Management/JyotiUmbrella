"use client";

import * as LucideIcons from "lucide-react";
import {
  ShieldCheck,
  Gem,
  Sparkles,
  Settings,
  Leaf,
  Headphones,
} from "lucide-react";
import InquireButton from "@/components/ui/InquireButton";
import AnimatedTextTitle from "@/components/about/AnimatedTextTitle";

const FEATURES = [
  {
    icon: ShieldCheck,
    title: "Reliable Protection",
    description:
      "Engineered to provide dependable protection against heavy rain, squalls, and changing weather conditions.",
    tag: "01",
  },
  {
    icon: Gem,
    title: "Premium Materials",
    description:
      "Carefully selected high-density pongee, fiberglass ribs, and solid wood or ergonomic grips for lasting durability.",
    tag: "02",
  },
  {
    icon: Sparkles,
    title: "Modern Design",
    description:
      "Contemporary silhouettes, clean contours, and refined metallic finishes that complement modern lifestyles.",
    tag: "03",
  },
  {
    icon: Settings,
    title: "Precision Engineering",
    description:
      "Thoughtful construction, wind-tunnel certification, and quality-focused manufacturing across every component.",
    tag: "04",
  },
  {
    icon: Leaf,
    title: "Responsible Approach",
    description:
      "We continuously explore recycled RPET fabrics, cleaner coatings, and eco-conscious packaging for a sustainable future.",
    tag: "05",
  },
  {
    icon: Headphones,
    title: "Customer Support",
    description:
      "Dedicated corporate and retail advisory team to help you select or customize the perfect umbrella models.",
    tag: "06",
  },
];

// Left col: 0, 2, 4  |  Right col: 1, 3, 5
const LEFT_CARDS = [FEATURES[0], FEATURES[2], FEATURES[4]];
const RIGHT_CARDS = [FEATURES[1], FEATURES[3], FEATURES[5]];

type Feature = (typeof FEATURES)[number];

// â”€â”€ Individual Card (Light Glassmorphic & Theme Friendly) â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
function FeatureCard({ feat }: { feat: Feature }) {
  const Icon = feat.icon;
  return (
    <div
      className="relative w-full rounded-2xl p-6 sm:p-7 border group flex-shrink-0 bg-white/95 hover:bg-white backdrop-blur-xl border-zinc-200/90 hover:border-[#ed2690]/40 transition-all duration-300 overflow-hidden shadow-[0_10px_30px_-5px_rgba(0,0,0,0.05)] hover:shadow-[0_20px_45px_-8px_rgba(237,38,144,0.12)]"
    >
      {/* Specular soft highlight at top */}
      <div className="absolute top-0 inset-x-5 h-[1px] bg-gradient-to-r from-transparent via-[#ed2690]/25 to-transparent pointer-events-none" />

      {/* Number tag top-right */}
      <span className="absolute top-5 right-6 text-[11px] font-mono font-bold tracking-widest text-zinc-400 group-hover:text-[#ed2690] transition-colors">
        {feat.tag}
      </span>

      {/* Single Row: Logo/Icon Chip + Title */}
      <div className="flex items-center gap-3.5 mb-3.5 pr-8">
        <div className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 bg-[#ed2690]/10 border border-[#ed2690]/20 text-[#ed2690] group-hover:bg-[#ed2690] group-hover:text-white group-hover:border-[#ed2690] group-hover:shadow-[0_0_20px_rgba(237,38,144,0.35)] group-hover:scale-105 transition-all duration-300">
          <Icon className="w-[22px] h-[22px] transition-colors" />
        </div>
        <h3 className="text-[17px] sm:text-[18px] font-bold leading-snug tracking-tight text-zinc-900 group-hover:text-[#ed2690] transition-colors">
          {feat.title}
        </h3>
      </div>

      <p className="text-[13.5px] leading-relaxed text-zinc-600 font-normal">
        {feat.description}
      </p>

      {/* Animated bottom accent line */}
      <div className="absolute bottom-0 inset-x-5 h-[2px] scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-500 bg-gradient-to-r from-[#ed2690] via-pink-400 to-[#1a204c]" />
    </div>
  );
}

// â”€â”€ Marquee Column (uses .marquee-up / .marquee-down from globals.css) â”€â”€â”€â”€â”€â”€â”€â”€â”€
function MarqueeColumn({
  cards,
  direction,
}: {
  cards: Feature[];
  direction: "up" | "down";
}) {
  // Triple the cards â€” animation shifts by 33.333% so it loops seamlessly
  const tripled = [...cards, ...cards, ...cards];
  const cls = direction === "up" ? "marquee-up" : "marquee-down";

  return (
    <div
      className="relative h-full overflow-hidden"
      style={{
        maskImage:
          "linear-gradient(to bottom, transparent 0%, black 12%, black 88%, transparent 100%)",
        WebkitMaskImage:
          "linear-gradient(to bottom, transparent 0%, black 12%, black 88%, transparent 100%)",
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

// â”€â”€ Main Section (Light Color & Theme Friendly) â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
interface WhyChooseUsCardItem {
  tag: string;
  iconName: string;
  title: string;
  description: string;
}

interface WhyChooseUs2Props {
  content?: {
    badge?: string;
    title?: string;
    subtitle?: string;
    ctaText?: string;
    ctaLink?: string;
    stats?: { value: string; label: string }[];
    cards?: WhyChooseUsCardItem[];
  };
}

function getLucideIcon(name: string): LucideIcons.LucideIcon {
  const icons = LucideIcons as unknown as Record<string, LucideIcons.LucideIcon>;
  const pascal = name
    .trim()
    .split(/[-_\s]+/)
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join("");
  return icons[name] || icons[pascal] || ShieldCheck;
}

export default function WhyChooseUs2({ content }: WhyChooseUs2Props = {}) {
  const dynamicFeatures =
    content?.cards && content.cards.length > 0
      ? content.cards.map((c, idx) => ({
          icon: getLucideIcon(c.iconName),
          title: c.title,
          description: c.description,
          tag: c.tag || String(idx + 1).padStart(2, "0"),
        }))
      : FEATURES;

  const leftCards = dynamicFeatures.filter((_, i) => i % 2 === 0);
  const rightCards = dynamicFeatures.filter((_, i) => i % 2 === 1);
  const activeLeft = leftCards.length > 0 ? leftCards : FEATURES;
  const activeRight = rightCards.length > 0 ? rightCards : FEATURES;
  return (
    <section
      id="why-choose-us"
      className="relative z-30 w-full overflow-hidden text-zinc-900 py-8 sm:py-12 border-t border-zinc-200/80 border-b border-zinc-200/80 bg-gradient-to-b from-[#f8fafc] via-[#f1f5f9]/70 to-[#f8fafc]"
    >
      {/* â”€â”€ Soft Ambient Theme Lighting & Subtle Gradients â”€â”€ */}
      {/* Center atmospheric warm pearl light pool */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 75% 60% at 50% 45%, rgba(255, 255, 255, 0.95) 0%, rgba(241, 245, 249, 0.5) 60%, transparent 100%)",
        }}
      />

      {/* Subtle brand magenta ambient glow in corner */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 55% 45% at 15% 85%, rgba(237, 38, 144, 0.045) 0%, transparent 60%)",
        }}
      />
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 50% 40% at 85% 15%, rgba(222, 216, 231, 0.3) 0%, transparent 60%)",
        }}
      />

      {/* Subtle architectural grid pattern */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.4]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(0,0,0,0.025) 1px, transparent 1px), linear-gradient(90deg, rgba(0,0,0,0.025) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      {/* Giant Architectural Background Watermark */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none overflow-hidden z-[2]">
        <span
          className="font-black select-none whitespace-nowrap text-zinc-900/[0.025]"
          style={{
            fontSize: "10vw",
            letterSpacing: "0.22em",
          }}
        >
          EXCELLENCE
        </span>
      </div>

      <div className="relative z-10 max-w-[1400px] mx-auto px-6 lg:px-8">
        {/* â”€â”€ 3-column layout â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */}
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_380px_1fr] xl:grid-cols-[1fr_440px_1fr] gap-6 lg:gap-12 items-center">

          {/* LEFT â€” cards scroll bottomâ†’top - Shows cards 0, 2, 4 */}
          <div className="hidden lg:block h-[720px]">
            <MarqueeColumn cards={activeLeft} direction="up" />
          </div>

          {/* CENTRE â€” static hero content */}
          <div className="flex flex-col items-center justify-center text-center py-12 lg:py-0">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-zinc-200/90 bg-white/95 backdrop-blur-md text-[9.5px] font-mono tracking-[0.3em] uppercase text-zinc-600 mb-8 shadow-xs">
              <span className="w-1.5 h-1.5 rounded-full bg-[#ed2690] shadow-[0_0_8px_#ed2690] animate-pulse" />
              {content?.badge || "06 — WHY CHOOSE US"}
            </div>

            {/* Heading — Single row */}
            <h2 className="text-3xl sm:text-4xl font-light tracking-tight text-zinc-950 leading-tight mb-8">
              <strong className="font-black text-black">
                <AnimatedTextTitle text={content?.title || "Why Choose Us."} textColor="#09090b" />
              </strong>
            </h2>

            {/* Thin rule with theme gradient */}
            <div className="w-12 h-[2.5px] bg-gradient-to-r from-[#ed2690] via-pink-400 to-zinc-300 rounded-full mb-7 shadow-[0_0_12px_rgba(237,38,144,0.3)]" />

            {/* Description */}
            <p className="text-[16px] text-zinc-600 leading-[1.8] font-normal max-w-[320px] mb-10">
              {content?.subtitle ||
                "Built for weather. Designed for life. Every Jyoti umbrella combines precision engineering with premium materials for lasting performance."}
            </p>

            {/* CTA */}
            <InquireButton
              href={content?.ctaLink || "/contact-us"}
              text={content?.ctaText || "Explore Collection"}
              variant="pink"
              size="md"
            />
          </div>

          {/* RIGHT â€” cards scroll topâ†’bottom - Shows cards 1, 3, 5 */}
          <div className="hidden lg:block h-[720px]">
            <MarqueeColumn cards={activeRight} direction="down" />
          </div>

          {/* MOBILE â€” flat 2-col grid */}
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
