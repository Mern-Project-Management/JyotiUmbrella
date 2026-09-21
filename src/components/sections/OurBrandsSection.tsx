"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import gsap from "gsap";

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

  // depth: cos(angle) → 1=front (angle≈0), -1=back (angle≈π)
  const depth = Math.cos(angle);
  const t = (depth + 1) / 2; // 0=back, 1=front

  const scale = 0.50 + 0.50 * t;
  const opacity = 0.12 + 0.88 * t;
  const zIndex = Math.round(5 + t * 20);

  return { x, y, scale, opacity, zIndex, depth, t };
}

// ── Orbiting Black Umbrella ──────────────────────────────────────────────────────
// Decorative black umbrella SVG that travels along the orbital ellipse,
// distinct from the stationary yellow 3D umbrella from PersistentUmbrellaCanvas.
function OrbitingUmbrella() {
  const umbrellaRef = useRef<SVGGElement>(null);
  const angleRef    = useRef(Math.PI * 0.85); // start slightly behind/above orbit

  useEffect(() => {
    let raf: number;
    const SPEED = 0.004; // same direction as brand logos

    const tick = () => {
      angleRef.current += SPEED;
      const a = angleRef.current;

      const vw = window.innerWidth;
      const vh = window.innerHeight;

      const rx = Math.min(vw * 0.265, 330);
      const ry = rx * 0.36;

      // Centre of orbit is 50% / 50% of the sticky viewport
      const cx = vw * 0.68; // shifted to right side
      const cy = vh * 0.5;

      const x = cx + rx * Math.cos(a);
      const y = cy + ry * Math.sin(a);

      // depth → scale + opacity so it blends with orbit depth
      const depth = Math.cos(a);
      const t     = (depth + 1) / 2;
      const scale = 0.55 + 0.35 * t;
      const opacity = 0.18 + 0.55 * t;
      const zIndex  = Math.round(4 + t * 18); // below brand logos (zIndex 5–25)

      if (umbrellaRef.current) {
        umbrellaRef.current.setAttribute(
          "transform",
          `translate(${x} ${y}) scale(${scale}) rotate(${Math.sin(a) * 8})`
        );
        umbrellaRef.current.style.opacity = String(opacity);
        umbrellaRef.current.style.zIndex  = String(zIndex);
      }

      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <svg
      className="absolute inset-0 w-full h-full pointer-events-none"
      style={{ zIndex: 10 }}
    >
      {/* Umbrella silhouette group — centred on its own origin (0,0);
          position driven entirely by the transform on <g> */}
      <g ref={umbrellaRef} style={{ transformOrigin: "0 0", willChange: "transform, opacity" }}>
        {/* Canopy arc */}
        <path
          d="M-28,0 A28,26 0 0,1 28,0 Z"
          fill="#111111"
          opacity="0.92"
        />
        {/* Canopy ribs */}
        {[-28, -14, 0, 14, 28].map((x, i) => (
          <line
            key={i}
            x1={x} y1={0}
            x2={0}  y2={-22}
            stroke="#333"
            strokeWidth="0.6"
            opacity="0.5"
          />
        ))}
        {/* Handle shaft */}
        <line x1={0} y1={0} x2={0} y2={22} stroke="#111" strokeWidth="1.4" strokeLinecap="round" />
        {/* Handle hook */}
        <path
          d="M0,22 Q4,28 0,32"
          fill="none"
          stroke="#111"
          strokeWidth="1.4"
          strokeLinecap="round"
        />
      </g>
    </svg>
  );
}

// ── Component ───────────────────────────────────────────────────────────────────
export default function OurBrandsSection() {
  const sectionRef      = useRef<HTMLElement>(null);
  const pinRef          = useRef<HTMLDivElement>(null);
  const brandCardRefs   = useRef<(HTMLDivElement | null)[]>([]);
  const activeDotRefs   = useRef<(HTMLDivElement | null)[]>([]);

  const [activeBrand, setActiveBrand] = useState<Brand>(BRANDS[0]);
  const activeBrandIdxRef = useRef(0);
  const orbitRotRef       = useRef(0);

  // ── Orbit updater — called every scroll frame via GSAP, no React re-render ──
  const updateOrbit = useCallback((orbitRotation: number) => {
    orbitRotRef.current = orbitRotation;
    const N  = BRANDS.length;
    const vw = window.innerWidth;

    // Find brand at front (max depth)
    let frontIdx = 0;
    let maxDepth  = -Infinity;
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

    // Update each logo's position - ALL logos visible like solar system
    brandCardRefs.current.forEach((el, i) => {
      if (!el) return;
      const { x, y, zIndex, depth } = computeOrbitState(i, N, orbitRotation, vw);
      
      // All logos same size, all visible - like planets in solar system
      const finalScale = 0.85; // Same size for all logos
      // All logos visible at all times - only slight opacity change for depth
      const finalOpacity = depth > 0 ? 1.0 : 0.7; // Front logos fully visible, back logos slightly faded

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
      className="relative w-full bg-[#040404]"
      style={{ height: "180vh" }}
    >
      {/* ── PINNED VIEWPORT ──────────────────────────────────────────────────── */}
      <div
        ref={pinRef}
        className="sticky top-0 w-full h-screen overflow-hidden"
        style={{ background: "#040404" }}
      >

        {/* ── BACKGROUND LAYER ─────────────────────────────────────────────── */}
        {/* Radial ambient glow — center pull of light */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse 55% 55% at 50% 50%, rgba(255,255,255,0.042) 0%, rgba(0,0,0,0) 68%)",
          }}
        />
        {/* Left edge soft vignette */}
        <div
          className="absolute inset-y-0 left-0 w-48 pointer-events-none"
          style={{ background: "linear-gradient(to right, rgba(0,0,0,0.5), transparent)" }}
        />
        {/* Right edge */}
        <div
          className="absolute inset-y-0 right-0 w-48 pointer-events-none"
          style={{ background: "linear-gradient(to left, rgba(0,0,0,0.5), transparent)" }}
        />
        {/* Subtle grid */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.018) 1px, transparent 1px), " +
              "linear-gradient(90deg, rgba(255,255,255,0.018) 1px, transparent 1px)",
            backgroundSize: "68px 68px",
          }}
        />
        {/* Giant watermark - properly positioned */}
        <div className="absolute inset-0 flex items-center justify-start pointer-events-none overflow-hidden pl-8">
          <span
            className="font-black select-none whitespace-nowrap"
            style={{
              fontSize: "18vw",
              color: "rgba(255,255,255,0.02)",
              letterSpacing: "0.2em",
            }}
          >
            BRANDS
          </span>
        </div>

        {/* ── SVG ORBITAL RING ─────────────────────────────────────────────── */}
        {/* Subtle dashed ellipse traces the brand orbit path centered at 68% */}
        <svg
          className="absolute inset-0 w-full h-full pointer-events-none"
          style={{ zIndex: 3 }}
          viewBox="0 0 200 100"
          preserveAspectRatio="none"
        >
          {/* Main orbit ellipse centered at 68% (136/200) */}
          <ellipse
            cx="136" cy="50"
            rx="54" ry="19"
            fill="none"
            stroke="rgba(255,255,255,0.065)"
            strokeWidth="0.22"
            strokeDasharray="1.2 2.2"
          />
          {/* Inner accent halo */}
          <ellipse
            cx="136" cy="50"
            rx="14" ry="5"
            fill="none"
            stroke="rgba(255,255,255,0.038)"
            strokeWidth="0.1"
          />
          {/* Radial connector accents */}
          <line x1="136" y1="50" x2="190" y2="50" stroke="rgba(255,255,255,0.025)" strokeWidth="0.08" strokeDasharray="0.4 1.5" />
          <line x1="136" y1="50" x2="109" y2="33" stroke="rgba(255,255,255,0.018)" strokeWidth="0.06" strokeDasharray="0.4 1.5" />
          <line x1="136" y1="50" x2="109" y2="67" stroke="rgba(255,255,255,0.018)" strokeWidth="0.06" strokeDasharray="0.4 1.5" />
        </svg>

        {/* ── SECTION HEADER (top) ─────────────────────────────────────────── */}
        <header className="absolute top-0 left-0 right-0 z-40 pt-20 sm:pt-24 lg:pt-28">
          <div className="w-full max-w-7xl mx-auto px-6 md:px-12 flex items-start justify-between">
            {/* Left: label + headline (starting point matches navbar logo) */}
            <div>
              <div className="flex items-center gap-3 mb-2">
                <span
                  className="w-5 h-px"
                  style={{ background: "rgba(255,255,255,0.28)" }}
                />
                <span
                  className="text-[9.5px] font-mono tracking-[0.34em] uppercase font-bold text-zinc-400"
                >
                  03 — House of Brands
                </span>
              </div>
              <h2 className="text-2xl sm:text-3xl lg:text-[2.4rem] font-light text-white leading-tight tracking-tight">
                One umbrella.
                <br />
                <strong className="font-black">Multiple identities.</strong>
              </h2>
              <p
                className="mt-2 text-[11.5px] leading-relaxed max-w-[28ch] hidden lg:block text-zinc-400"
              >
                Discover the brands, collections and ideas that shape our
                world of protection.
              </p>
            </div>
          </div>
        </header>

        {/* ── ORBITING BLACK UMBRELLA (decorative, rotates around orbit ring) ── */}
        <OrbitingUmbrella />

        {/* ── BRAND LOGOS ORBIT (Solar System Style - right side, 6 brands) ── */}
        <div
          id="brand-orbit-center"
          className="absolute pointer-events-none"
          style={{ top: "50%", left: "68%", zIndex: 20 }}
          aria-label="Brand orbit"
        >
          {BRANDS.map((brand, i) => (
            <div
              key={brand.id}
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
                className="flex items-center justify-center p-3 rounded-lg"
                style={{
                  backgroundColor: "rgba(255, 255, 255, 0.95)",
                  boxShadow: "0 8px 24px rgba(0,0,0,0.25)",
                  width: "140px",
                  height: "80px",
                }}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={brand.logo}
                  alt={`${brand.name} logo`}
                  className="w-auto h-auto object-contain"
                  style={{
                    maxWidth: "134px",
                    maxHeight: "72px",
                  }}
                  loading="lazy"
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
              className="h-0.75 rounded-full"
              style={{
                width: i === 0 ? 22 : 5,
                opacity: i === 0 ? 0.88 : 0.2,
                backgroundColor: "white",
                willChange: "width, opacity",
              }}
              role="tab"
              aria-selected={brand === activeBrand}
            />
          ))}
        </div>

        {/* ── "UNDER ONE UMBRELLA" TAGLINE (center-bottom: 25px from bottom) ── */}
        <div
          className="absolute z-30 hidden lg:block"
          style={{ bottom: "25px", left: "50%", transform: "translateX(-50%)" }}
        >
          <p
            className="text-[8px] font-mono uppercase tracking-[0.42em] whitespace-nowrap"
            style={{ color: "rgba(255,255,255,0.14)" }}
          >
            Under one umbrella
          </p>
        </div>

      </div>
    </section>
  );
}
