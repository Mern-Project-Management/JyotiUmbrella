"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import dynamic from "next/dynamic";
import gsap from "gsap";
import AnimatedTextTitle from "@/components/about/AnimatedTextTitle";

const UmbrellaPreview3D = dynamic(
  () => import("@/components/canvas/UmbrellaPreview3D"),
  { ssr: false }
);

// â”€â”€ Brand Data â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
// Add / remove brands here â€” positions are auto-calculated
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
    logo: "/images/brands/kidrella.png",
    tagline: "Where Fun Meets Protection",
    description:
      "Vibrant, playful umbrellas designed specifically for children. Combining safety-first engineering with joyful designs that make rainy days an adventure.",
    category: "Kids Â· Youth Collection",
  },
  {
    id: 2,
    name: "EÂ·Series",
    logo: "/images/brands/eseries.png",
    tagline: "Executive Excellence",
    description:
      "Sophisticated umbrellas for the modern professional. Premium materials and refined aesthetics that complement your business attire perfectly.",
    category: "Executive Â· Corporate",
  },
  {
    id: 3,
    name: "Vevey",
    logo: "/images/brands/vevey.png",
    tagline: "Swiss Precision & Elegance",
    description:
      "Inspired by Swiss craftsmanship and alpine clarity. Timeless designs that blend functionality with understated luxury for every occasion.",
    category: "Premium Â· Lifestyle",
  },
  {
    id: 4,
    name: "Kidrella",
    logo: "/images/brands/kidrella.png",
    tagline: "Playful All-Weather Joy",
    description:
      "Engineered with rounded safety tips, lightweight fiberglass frames, and imaginative themes that keep young explorers dry and happy.",
    category: "Kids Â· Safety Engineering",
  },
  {
    id: 5,
    name: "EÂ·Series",
    logo: "/images/brands/eseries.png",
    tagline: "Architectural Precision",
    description:
      "Aerodynamic storm canopies, auto-deploy kinetic springs, and bespoke genuine leather handles crafted for discerning leaders.",
    category: "Executive Â· Storm Defense",
  },
  {
    id: 6,
    name: "Vevey",
    logo: "/images/brands/vevey.png",
    tagline: "Minimalist Luxury",
    description:
      "Ultra-dense 210T hydrophobic fabric paired with aerospace aluminum shafts. Subtle sophistication engineered to endure alpine squalls.",
    category: "Premium Â· Artisan Craft",
  },
];

// â”€â”€ Orbit Math â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
// Returns pixel offset from center + depth/scale/opacity metadata.
// Orbit = tilted ellipse. angle=0 â†’ rightmost (front/active), angle=Ï€ â†’ leftmost (back).
// As orbitRotation increases, brands rotate counterclockwise (Brand 1 â†’ front).
// â”€â”€ Orbit Math â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
// Returns pixel offset from center + depth/scale/opacity metadata.
// Orbit = tilted ellipse. angle=0 â†’ rightmost (front/active), angle=Ï€ â†’ leftmost (back).
// As orbitRotation increases, brands rotate counterclockwise (Brand 1 â†’ front).
function computeOrbitState(
  brandIdx: number,
  totalBrands: number,
  orbitRotation: number,
  vw: number
) {
  const baseAngle = (brandIdx / totalBrands) * Math.PI * 2;
  const angle = baseAngle - orbitRotation; // CCW rotation

  // rx & ry scaled to guarantee all 6 cards stay completely within viewport bounds
  // Leaves safe clearance on both sides and prevents umbrella handle collision
  const rx = Math.min(vw * 0.22, 310);
  const ry = Math.min(rx * 0.52, 160); // generous vertical clearance for top/bottom cards

  const x = rx * Math.cos(angle);
  const y = ry * Math.sin(angle);

  // Depth along tilt axis: y > 0 is bottom (front/near viewer), y <= 0 is top (back/behind canopy)
  const depth = ry !== 0 ? y / ry : 0; // -1 (topmost, furthest back) to +1 (bottommost, nearest front)
  const t = (depth + 1) / 2; // 0=back, 1=front

  // Front card pops with subtle scale, back cards stay crisp & 100% visible
  const scale = 0.94 + 0.12 * t;
  const opacity = 1.0;

  // zIndex layering relative to PersistentUmbrellaCanvas (z-index: 20):
  // Upper side (y <= 0): BEHIND umbrella canopy (10..18 < 20)
  // Bottom side (y > 0): FRONT of umbrella shaft & handle (25..32 > 20)
  const zIndex = y > 0
    ? Math.round(25 + (y / ry) * 7)
    : Math.round(10 + ((ry + y) / ry) * 8);

  return { x, y, scale, opacity, zIndex, depth, t };
}



interface OurBrandsSectionProps {
  content?: {
    badge?: string;
    title?: string;
    subtitle?: string;
    modelPath?: string;
    modelColor?: string;
    brands?: Brand[];
  };
}

export default function OurBrandsSection({ content }: OurBrandsSectionProps = {}) {
  const rawBrands =
    content?.brands && content.brands.length > 0 ? content.brands : BRANDS;
  const brandsList =
    rawBrands.length > 0 && rawBrands.length < 6
      ? Array.from({ length: 6 }, (_, i) => ({
          ...rawBrands[i % rawBrands.length],
          id: i + 1,
        }))
      : rawBrands;

  const centerUmbrellaRef = useRef<HTMLDivElement | null>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);
  const brandCardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const activeDotRefs = useRef<(HTMLDivElement | null)[]>([]);

  const [activeBrand, setActiveBrand] = useState<Brand>(brandsList[0]);
  const activeBrandIdxRef = useRef(0);
  const orbitRotRef = useRef(0);

  // â”€â”€ Orbit updater â€” called every scroll frame via GSAP, no React re-render â”€â”€
  const updateOrbit = useCallback((orbitRotation: number) => {
    orbitRotRef.current = orbitRotation;
    const N = brandsList.length;
    const vw = window.innerWidth;

    // Find brand at front (max depth)
    let frontIdx = 0;
    let maxDepth = -Infinity;
    for (let i = 0; i < N; i++) {
      const { depth } = computeOrbitState(i, N, orbitRotation, vw);
      if (depth > maxDepth) { maxDepth = depth; frontIdx = i; }
    }

    // Update React state only when active brand changes
    if (frontIdx !== activeBrandIdxRef.current) {
      activeBrandIdxRef.current = frontIdx;
      setActiveBrand(brandsList[frontIdx]);

      // Animate progress dots
      activeDotRefs.current.forEach((dot, di) => {
        if (!dot) return;
        gsap.to(dot, {
          width: di === frontIdx ? 24 : 6,
          opacity: di === frontIdx ? 1 : 0.25,
          duration: 0.35,
          ease: "power2.out",
        });
      });
    }

    // Update each logo's position - ALL logos 100% visible and clear in all directions/degrees
    brandCardRefs.current.forEach((el, i) => {
      if (!el) return;
      const { x, y, zIndex, depth, scale } = computeOrbitState(i, N, orbitRotation, vw);

      gsap.set(el, {
        x,
        y,
        scale,
        opacity: 1.0,
        zIndex,
      });
    });
  }, []);

  // â”€â”€ Scroll Animation for Umbrella Entry â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  useEffect(() => {
    // No need for local Three.js setup - using PersistentUmbrellaCanvas
    // Just initialize the orbit
    updateOrbit(0);
  }, [updateOrbit]);

  // â”€â”€ Continuous Solar System Rotation (No Hold) â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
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

  const N = brandsList.length;

  return (
    <section
      ref={sectionRef}
      id="our-brandsList"
      className="relative w-full bg-[#f8fafc] text-zinc-900 border-t border-zinc-200/80 z-30 lg:z-auto lg:h-screen"
    >
      {/* â”€â”€ MOBILE SLIDER VIEWPORT (Hidden on desktop) â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */}
      <div className="block lg:hidden w-full relative z-30 bg-[#f8fafc] pt-20 pb-24 overflow-hidden">
        <div className="px-6 mb-10">
          <div className="flex items-center gap-3 mb-3">
            <span className="w-5 h-px bg-[#ed2690]" />
            <span className="text-[10px] font-mono tracking-[0.3em] uppercase font-bold text-zinc-500">
              03 — HOUSE OF BRANDS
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
                {brandsList.map((brand, i) => (
                  <div key={`${brand.id}-${i}`} className="shrink-0 w-[150px] h-[68px] flex items-center justify-center px-2 py-1 rounded-2xl bg-white border border-zinc-200/90 shadow-[0_8px_24px_rgba(0,0,0,0.06)] overflow-hidden">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={brand.logo} alt={brand.name} className="w-full h-full object-contain scale-110 select-none" loading="lazy" />
                  </div>
                ))}
              </div>
            ))}
          </div>

          {/* Row 2: Slide Right */}
          <div className="flex overflow-hidden w-full group">
            {[1, 2].map((group) => (
              <div key={`row2-${group}`} className="flex animate-slide-right shrink-0 gap-4 pr-4">
                {[...brandsList].reverse().map((brand, i) => (
                  <div key={`${brand.id}-${i}`} className="shrink-0 w-[150px] h-[68px] flex items-center justify-center px-2 py-1 rounded-2xl bg-white border border-zinc-200/90 shadow-[0_8px_24px_rgba(0,0,0,0.06)] overflow-hidden">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={brand.logo} alt={brand.name} className="w-full h-full object-contain scale-110 select-none" loading="lazy" />
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* â”€â”€ DESKTOP VIEWPORT â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */}
      <div
        ref={pinRef}
        className="hidden lg:block relative w-full h-screen py-24 overflow-hidden bg-[#f8fafc]"
      >

        {/* â”€â”€ BACKGROUND LAYER â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */}
        {/* Radial ambient glow */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse 65% 65% at 62% 57%, rgba(237,38,144,0.04) 0%, rgba(248,250,252,0) 75%)",
          }}
        />
        {/* Left edge soft vignette */}
        <div
          className="absolute inset-y-0 left-0 w-48 pointer-events-none z-10"
          style={{ background: "linear-gradient(to right, rgba(248,250,252,0.85), transparent)" }}
        />
        {/* Right edge */}
        <div
          className="absolute inset-y-0 right-0 w-48 pointer-events-none z-10"
          style={{ background: "linear-gradient(to left, rgba(248,250,252,0.85), transparent)" }}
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
        {/* Giant watermark */}
        <div className="absolute inset-0 flex items-center justify-start pointer-events-none overflow-hidden pl-8">
          <span
            className="font-black select-none whitespace-nowrap"
            style={{
              fontSize: "18vw",
              color: "rgba(0,0,0,0.025)",
              letterSpacing: "0.2em",
            }}
          >
            brandsList
          </span>
        </div>

        {/* â”€â”€ SVG ORBITAL RING â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */}
        {/* Precision elliptical orbit centered at (62%, 57%) */}
        <svg
          className="absolute inset-0 w-full h-full pointer-events-none"
          style={{ zIndex: 3 }}
          viewBox="0 0 200 100"
          preserveAspectRatio="none"
        >
          {/* Main orbit path centered at 62% (124/200), 57% (57/100) */}
          <ellipse
            cx="124" cy="57"
            rx="46" ry="24"
            fill="none"
            stroke="rgba(0,0,0,0.09)"
            strokeWidth="0.2"
            strokeDasharray="1.2 2"
          />
          {/* Inner accent halo */}
          <ellipse
            cx="124" cy="57"
            rx="12" ry="5.5"
            fill="none"
            stroke="rgba(237,38,144,0.18)"
            strokeWidth="0.12"
          />
          {/* Radial guideline accents */}
          <line x1="124" y1="57" x2="170" y2="57" stroke="rgba(0,0,0,0.04)" strokeWidth="0.08" strokeDasharray="0.5 1.5" />
          <line x1="124" y1="57" x2="98" y2="39" stroke="rgba(0,0,0,0.03)" strokeWidth="0.06" strokeDasharray="0.5 1.5" />
          <line x1="124" y1="57" x2="98" y2="75" stroke="rgba(0,0,0,0.03)" strokeWidth="0.06" strokeDasharray="0.5 1.5" />
        </svg>

        {/* â”€â”€ SECTION HEADER & DYNAMIC BRAND SPOTLIGHT (Left Side) â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */}
        <header className="absolute inset-y-0 left-0 z-40 w-full max-w-xl flex flex-col justify-between py-14 sm:py-20 px-8 md:px-14 pointer-events-none">
          {/* Top: Section Title */}
          <div>
            <div className="flex items-center gap-3 mb-2.5">
              <span className="w-5 h-px bg-[#ed2690]" />
              <span className="text-[10px] font-mono tracking-[0.34em] uppercase font-bold text-zinc-500">
                03 — HOUSE OF BRANDS
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-light tracking-tight text-zinc-950 leading-[1.12]">
              <AnimatedTextTitle text="One umbrella." textColor="#18181b" />
              <br />
              <strong className="font-black text-black">
                <AnimatedTextTitle text="Multiple identities." textColor="#09090b" delay={0.3} />
              </strong>
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed max-w-[36ch] text-zinc-500 font-normal">
              From executive precision to youth safety and Swiss-inspired luxury, discover the specialized collections engineered under the Jyoti umbrella.
            </p>
          </div>
          

        </header>

        {/* â”€â”€ BRAND LOGOS ORBIT (Solar System Style - Centered at 62% X, 57% Y) â”€â”€ */}
        <div
          id="brand-orbit-center"
          className="absolute pointer-events-none"
          style={{ top: "57%", left: "62%" }}
          aria-label="Brand orbit"
        >
          {/* Center 3D Umbrella */}
          <div
            ref={centerUmbrellaRef}
            className="absolute left-0 top-0 -translate-x-1/2 -translate-y-[65%] w-[560px] h-[560px] z-10 pointer-events-none"
          >
            <UmbrellaPreview3D
              modelPath={content?.modelPath || "/models/aether-umbrella.glb"}
              color={content?.modelColor || "#18181b"}
            />
          </div>
          {brandsList.map((brand, i) => {
            const isCurrentActive = brand.id === activeBrand.id;
            return (
              <div
                key={`${brand.id}-${i}`}
                ref={(el) => {
                  brandCardRefs.current[i] = el;
                }}
                className="absolute"
                style={{
                  willChange: "transform, opacity",
                  transform: "translate(-50%, -50%)"
                }}
              >
                <div
                  className={`flex items-center justify-center px-2 py-1 rounded-2xl border transition-all duration-300 overflow-hidden bg-white ${
                    isCurrentActive
                      ? "border-[#ed2690] shadow-[0_12px_28px_rgba(237,38,144,0.18)] ring-1 ring-[#ed2690]/40"
                      : "border-zinc-200/90 shadow-[0_8px_24px_rgba(0,0,0,0.06)] hover:border-zinc-400"
                  }`}
                  style={{
                    width: "156px",
                    height: "68px",
                  }}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={brand.logo}
                    alt={`${brand.name} logo`}
                    className="w-full h-full object-contain select-none scale-105"
                    style={{
                      maxWidth: "100%",
                      maxHeight: "100%",
                    }}
                    loading="eager"
                  />
                </div>
              </div>
            );
          })}
        </div>

        {/* â”€â”€ PROGRESS DOTS (bottom-right: 25px from bottom) â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */}
        <div
          className="absolute z-40 flex items-center gap-1.5"
          style={{ bottom: "25px", right: "25px" }}
          role="tablist"
          aria-label="Brand progress"
        >
          {brandsList.map((brand, i) => (
            <div
              key={`${brand.id}-${i}`}
              ref={(el) => { activeDotRefs.current[i] = el; }}
              className="h-1 rounded-full transition-all duration-300"
              style={{
                width: i === 0 ? 24 : 6,
                opacity: i === 0 ? 1 : 0.25,
                backgroundColor: i === 0 ? "#ed2690" : "#cbd5e1",
                willChange: "width, opacity",
              }}
              role="tab"
              aria-selected={brand.id === activeBrand.id}
            />
          ))}
        </div>

      </div>
    </section>
  );
}
