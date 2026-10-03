"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import gsap from "gsap";
import AnimatedTextTitle from "@/components/about/AnimatedTextTitle";

// ── Brand Data ─────────────────────────────────────────────────────────────────
// Add / remove brands here — positions are auto-calculated
interface Brand {
  id: number;
  name: string;
  logo: string;
  tagline: string;
  description: string;
  category: string;
}

const BRANDS: Brand[] = [
  {
    id: 1,
    name: "Kidrella",
    logo: "https://eseriesumbrella.com/wp-content/uploads/2025/03/Kidrella-Logo.png",
    tagline: "Where Fun Meets Protection",
    description:
      "Vibrant, playful umbrellas designed specifically for children. Combining safety-first engineering with joyful designs that make rainy days an adventure.",
    category: "Kids · Youth Collection",
  },
  {
    id: 2,
    name: "E·Series",
    logo: "https://eseriesumbrella.com/wp-content/uploads/2025/03/Brands-Eseries.png",
    tagline: "Executive Excellence",
    description:
      "Sophisticated umbrellas for the modern professional. Premium materials and refined aesthetics that complement your business attire perfectly.",
    category: "Executive · Corporate",
  },
  {
    id: 3,
    name: "Vevey",
    logo: "https://eseriesumbrella.com/wp-content/uploads/2025/03/Vevey.png",
    tagline: "Swiss Precision & Elegance",
    description:
      "Inspired by Swiss craftsmanship and alpine clarity. Timeless designs that blend functionality with understated luxury for every occasion.",
    category: "Premium · Lifestyle",
  },
  {
    id: 4,
    name: "Kidrella",
    logo: "https://eseriesumbrella.com/wp-content/uploads/2025/03/Kidrella-Logo.png",
    tagline: "Playful All-Weather Joy",
    description:
      "Engineered with rounded safety tips, lightweight fiberglass frames, and imaginative themes that keep young explorers dry and happy.",
    category: "Kids · Safety Engineering",
  },
  {
    id: 5,
    name: "E·Series",
    logo: "https://eseriesumbrella.com/wp-content/uploads/2025/03/Brands-Eseries.png",
    tagline: "Architectural Precision",
    description:
      "Aerodynamic storm canopies, auto-deploy kinetic springs, and bespoke genuine leather handles crafted for discerning leaders.",
    category: "Executive · Storm Defense",
  },
  {
    id: 6,
    name: "Vevey",
    logo: "https://eseriesumbrella.com/wp-content/uploads/2025/03/Vevey.png",
    tagline: "Minimalist Luxury",
    description:
      "Ultra-dense 210T hydrophobic fabric paired with aerospace aluminum shafts. Subtle sophistication engineered to endure alpine squalls.",
    category: "Premium · Artisan Craft",
  },
];

// ── Orbit Math ─────────────────────────────────────────────────────────────────
// Returns pixel offset from center + depth/scale/opacity metadata.
// Orbit = tilted ellipse. angle=0 → rightmost (front/active), angle=π → leftmost (back).
// As orbitRotation increases, brands rotate counterclockwise (Brand 1 → front).
function computeOrbitState(
  brandIdx: number,
  totalBrands: number,
  orbitRotation: number,
  vw: number
) {
  const baseAngle = (brandIdx / totalBrands) * Math.PI * 2;
  const angle = baseAngle - orbitRotation; // CCW rotation

  const rx = Math.min(vw * 0.28, 360); // horizontal radius suited for 6 cards
  const ry = rx * 0.38;                 // vertical radius — compressed for tilted-ellipse 3D look

  const x = rx * Math.cos(angle);
  const y = ry * Math.sin(angle);

  // Depth along tilt axis: y > 0 is bottom (front/near viewer), y <= 0 is top (back/behind canopy)
  const depth = ry !== 0 ? y / ry : 0; // -1 (topmost, furthest back) to +1 (bottommost, nearest front)
  const t = (depth + 1) / 2; // 0=back, 1=front

  // Clear, visible, high-contrast at EVERY angle and direction (no washing out)
  const scale = 0.94 + 0.12 * t;
  const opacity = 1.0; // 100% visible at every degree

  // zIndex layering relative to PersistentUmbrellaCanvas (z-index: 20):
  // Upper side (y <= 0): BEHIND umbrella canopy (5..15 < 20)
  // Bottom side (y > 0): FRONT of umbrella shaft & handle (25..35 > 20)
  const zIndex = y > 0
    ? Math.round(25 + (y / ry) * 10)  // 25..35 -> in front of 3D umbrella handle
    : Math.round(5 + ((ry + y) / ry) * 10); // 5..15 -> behind 3D umbrella canopy

  return { x, y, scale, opacity, zIndex, depth, t };
}


// ── Component ───────────────────────────────────────────────────────────────────
export default function OurBrandsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);
  const brandCardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const activeDotRefs = useRef<(HTMLDivElement | null)[]>([]);

  const [activeBrand, setActiveBrand] = useState<Brand>(BRANDS[0]);
  const activeBrandIdxRef = useRef(0);
  const orbitRotRef = useRef(0);

  // ── Orbit updater — called every scroll frame via GSAP, no React re-render ──
  const updateOrbit = useCallback((orbitRotation: number) => {
    orbitRotRef.current = orbitRotation;
    const N = BRANDS.length;
    const vw = window.innerWidth;

    // Find brand at front (max depth)
    let frontIdx = 0;
    let maxDepth = -Infinity;
    for (let i = 0; i < N; i++) {
      const { depth } = computeOrbitState(i, N, orbitRotation, vw);
      if (depth > maxDepth) { maxDepth = depth; frontIdx = i; }
    }

    // Update React state only when active brand changes (at most N times total)
    if (frontIdx !== activeBrandIdxRef.current) {
      activeBrandIdxRef.current = frontIdx;
      setActiveBrand(BRANDS[frontIdx]);


      // Animate progress dots
      activeDotRefs.current.forEach((dot, di) => {
        if (!dot) return;
        gsap.to(dot, {
          width: di === frontIdx ? 22 : 5,
          opacity: di === frontIdx ? 0.88 : 0.2,
          duration: 0.4,
          ease: "power2.out",
        });
      });
    }

    // Update each logo's position - ALL logos 100% visible and clear in all directions/degrees
    brandCardRefs.current.forEach((el, i) => {
      if (!el) return;
      const { x, y, zIndex, depth } = computeOrbitState(i, N, orbitRotation, vw);

      // Clear, large, crisp scale at every angle with subtle front-facing pop
      const finalScale = depth > 0.4 ? 1.06 : 0.96;
      const finalOpacity = 1.0; // 100% visible and clear at every degree

      gsap.set(el, {
        x,
        y,
        scale: finalScale,
        opacity: finalOpacity,
        zIndex,
      });
    });
  }, []);

  // ── Scroll Animation for Umbrella Entry ───────────────────────────────────────
  useEffect(() => {
    // No need for local Three.js setup - using PersistentUmbrellaCanvas
    // Just initialize the orbit
    updateOrbit(0);
  }, [updateOrbit]);

  // ── Continuous Solar System Rotation (No Hold) ────────────────────────────────
  useEffect(() => {
    let animationId: number;
    let currentRotation = 0;

    const ROTATION_SPEED = 0.006; // Increased rotation speed (doubled from 0.003)

    const animate = () => {
      // Continuous rotation without any holds
      currentRotation += ROTATION_SPEED;

      updateOrbit(currentRotation);
      animationId = requestAnimationFrame(animate);
    };

    animationId = requestAnimationFrame(animate);

    return () => {
      if (animationId) cancelAnimationFrame(animationId);
    };
  }, [updateOrbit]);

  const N = BRANDS.length;

  return (
    <section
      ref={sectionRef}
      id="our-brands"
      className="relative w-full bg-[#f8fafc] text-zinc-900 border-t border-zinc-200/80 z-30 lg:z-auto lg:h-[130vh]"
    >
      {/* ── MOBILE SLIDER VIEWPORT (Hidden on desktop) ────────────────────────── */}
      <div className="block lg:hidden w-full relative z-30 bg-[#f8fafc] pt-20 pb-24 overflow-hidden">
        <div className="px-6 mb-10">
          <div className="flex items-center gap-3 mb-3">
            <span className="w-5 h-px bg-[#ed2690]" />
            <span className="text-[10px] font-mono tracking-[0.3em] uppercase font-bold text-zinc-500">
              03 — House of Brands
            </span>
          </div>
          <h2 className="text-3xl font-light tracking-tight text-zinc-950 leading-tight">
            One umbrella.<br />
            <strong className="font-black text-black">Multiple identities.</strong>
          </h2>
        </div>

        <style dangerouslySetInnerHTML={{ __html: `
          @keyframes slide-left {
            0% { transform: translateX(0); }
            100% { transform: translateX(-100%); }
          }
          @keyframes slide-right {
            0% { transform: translateX(-100%); }
            100% { transform: translateX(0); }
          }
          .animate-slide-left {
            animation: slide-left 25s linear infinite;
          }
          .animate-slide-right {
            animation: slide-right 25s linear infinite;
          }
        `}} />

        <div className="flex flex-col gap-6">
          {/* Row 1: Slide Left */}
          <div className="flex overflow-hidden w-full group">
            {[1, 2].map((group) => (
              <div key={`row1-${group}`} className="flex animate-slide-left shrink-0 gap-4 pr-4">
                {BRANDS.map((brand, i) => (
                  <div key={`${brand.id}-${i}`} className="shrink-0 w-[142px] h-[72px] flex items-center justify-center p-1.5 rounded-xl bg-white border border-zinc-200/90 shadow-[0_8px_24px_rgba(0,0,0,0.05)]">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={brand.logo} alt={brand.name} className="w-full h-full object-contain scale-125" style={{ maxWidth: "136px", maxHeight: "66px" }} loading="lazy" />
                  </div>
                ))}
              </div>
            ))}
          </div>

          {/* Row 2: Slide Right */}
          <div className="flex overflow-hidden w-full group">
            {[1, 2].map((group) => (
              <div key={`row2-${group}`} className="flex animate-slide-right shrink-0 gap-4 pr-4">
                {[...BRANDS].reverse().map((brand, i) => (
                  <div key={`${brand.id}-${i}`} className="shrink-0 w-[142px] h-[72px] flex items-center justify-center p-1.5 rounded-xl bg-white border border-zinc-200/90 shadow-[0_8px_24px_rgba(0,0,0,0.05)]">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={brand.logo} alt={brand.name} className="w-full h-full object-contain scale-125" style={{ maxWidth: "136px", maxHeight: "66px" }} loading="lazy" />
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── DESKTOP PINNED VIEWPORT ──────────────────────────────────────────────────── */}
      <div
        ref={pinRef}
        className="hidden lg:block sticky top-0 w-full h-screen overflow-hidden bg-[#f8fafc]"
      >

        {/* ── BACKGROUND LAYER ─────────────────────────────────────────────── */}
        {/* Radial ambient glow — center pull of light */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse 55% 55% at 50% 50%, rgba(237,38,144,0.035) 0%, rgba(248,250,252,0) 70%)",
          }}
        />
        {/* Left edge soft vignette */}
        <div
          className="absolute inset-y-0 left-0 w-48 pointer-events-none"
          style={{ background: "linear-gradient(to right, rgba(248,250,252,0.8), transparent)" }}
        />
        {/* Right edge */}
        <div
          className="absolute inset-y-0 right-0 w-48 pointer-events-none"
          style={{ background: "linear-gradient(to left, rgba(248,250,252,0.8), transparent)" }}
        />
        {/* Subtle grid */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage:
              "linear-gradient(rgba(0,0,0,0.03) 1px, transparent 1px), " +
              "linear-gradient(90deg, rgba(0,0,0,0.03) 1px, transparent 1px)",
            backgroundSize: "68px 68px",
          }}
        />
        {/* Giant watermark - properly positioned */}
        <div className="absolute inset-0 flex items-center justify-start pointer-events-none overflow-hidden pl-8">
          <span
            className="font-black select-none whitespace-nowrap"
            style={{
              fontSize: "18vw",
              color: "rgba(0,0,0,0.03)",
              letterSpacing: "0.2em",
            }}
          >
            BRANDS
          </span>
        </div>

        {/* ── SVG ORBITAL RING ─────────────────────────────────────────────── */}
        {/* Subtle dashed ellipse traces the brand orbit path centered at 65% x, 58% y */}
        <svg
          className="absolute inset-0 w-full h-full pointer-events-none"
          style={{ zIndex: 3 }}
          viewBox="0 0 200 100"
          preserveAspectRatio="none"
        >
          {/* Main orbit ellipse centered at 65% (130/200), 58% (58/100) */}
          <ellipse
            cx="140" cy="65"
            rx="54" ry="19"
            fill="none"
            stroke="rgba(0,0,0,0.09)"
            strokeWidth="0.22"
            strokeDasharray="1.2 2.2"
          />
          {/* Inner accent halo */}
          <ellipse
            cx="130" cy="65"
            rx="14" ry="5"
            fill="none"
            stroke="rgba(237,38,144,0.15)"
            strokeWidth="0.12"
          />
          {/* Radial connector accents */}
          <line x1="130" y1="58" x2="184" y2="58" stroke="rgba(0,0,0,0.04)" strokeWidth="0.08" strokeDasharray="0.4 1.5" />
          <line x1="130" y1="58" x2="103" y2="41" stroke="rgba(0,0,0,0.03)" strokeWidth="0.06" strokeDasharray="0.4 1.5" />
          <line x1="130" y1="58" x2="103" y2="75" stroke="rgba(0,0,0,0.03)" strokeWidth="0.06" strokeDasharray="0.4 1.5" />
        </svg>

        {/* ── SECTION HEADER (top) ─────────────────────────────────────────── */}
        <header className="absolute top-0 left-0 right-0 z-40 py-10 sm:py-16 lg:py-16">
          <div className="w-full max-w-7xl mx-auto px-6 md:px-12 flex items-start justify-between">
            {/* Left: label + headline */}
            <div>
              <div className="flex items-center gap-3 mb-2">
                <span
                  className="w-5 h-px bg-[#ed2690]"
                />
                <span
                  className="text-[9.5px] font-mono tracking-[0.34em] uppercase font-bold text-zinc-500"
                >
                  03 — House of Brands
                </span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-light tracking-tight text-zinc-950 leading-tight mb-8">
                <AnimatedTextTitle text="One umbrella." textColor="#18181b" />
                <br />
                <strong className="font-black text-black">
                  <AnimatedTextTitle text="Multiple identities." textColor="#09090b" delay={0.35} />
                </strong>
              </h2>
              <p
                className="mt-2 text-[16px] leading-relaxed max-w-[34ch] hidden lg:block text-zinc-500 font-normal"
              >
                Discover the brands, collections and ideas that shape our
                world of weather protection.
              </p>
            </div>
          </div>
        </header>

        {/* ── BRAND LOGOS ORBIT (Solar System Style - shifted down to 58%) ── */}
        <div
          id="brand-orbit-center"
          className="absolute mb-20 pointer-events-none"
          style={{ top: "65%", left: "65%" }}
          aria-label="Brand orbit"
        >

          {BRANDS.map((brand, i) => (
            <div
              key={brand.id}
              ref={(el) => {
                brandCardRefs.current[i] = el;
              }}
              className="absolute pb-5"
              style={{
                willChange: "transform, opacity",
                transform: "translate(-50%, -50%)"
              }}
            >
              <div
                className="flex items-center justify-center p-1 sm:p-1.5 rounded-xl border border-zinc-200/90 hover:border-[#ed2690]/60 transition-all duration-300 overflow-hidden"
                style={{
                  backgroundColor: "#ffffff",
                  boxShadow: "0 8px 24px rgba(0,0,0,0.07)",
                  width: "142px",
                  height: "72px",
                }}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={brand.logo}
                  alt={`${brand.name} logo`}
                  className="w-full h-full object-contain select-none scale-125"
                  style={{
                    maxWidth: "136px",
                    maxHeight: "66px",
                  }}
                  loading="eager"
                />
              </div>
            </div>
          ))}
        </div>

        {/* ── PROGRESS DOTS (bottom-right: 25px from bottom) ───────────────── */}
        <div
          className="absolute z-40 flex items-center gap-1.5"
          style={{ bottom: "25px", right: "25px" }}
          role="tablist"
          aria-label="Brand progress"
        >
          {BRANDS.map((brand, i) => (
            <div
              key={brand.id}
              ref={(el) => { activeDotRefs.current[i] = el; }}
              className="h-1 rounded-full transition-all duration-300"
              style={{
                width: i === 0 ? 22 : 6,
                opacity: i === 0 ? 1 : 0.4,
                backgroundColor: i === 0 ? "#ed2690" : "#cbd5e1",
                willChange: "width, opacity",
              }}
              role="tab"
              aria-selected={brand === activeBrand}
            />
          ))}
        </div>

      </div>
    </section>
  );
}
