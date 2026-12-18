"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Sparkles, CheckCircle2 } from "lucide-react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

interface CoreMaterial {
  id: string;
  step: string;
  category: string;
  name: string;
  grade: string;
  tagline: string;
  description: string;
  imageSrc: string;
  imageAlt: string;
  overlayMetric: string;
  specs: { label: string; value: string }[];
  keyHighlights: string[];
  certifications: string[];
}

const CORE_MATERIALS: CoreMaterial[] = [
  {
    id: "mat-pongee",
    step: "01",
    category: "CANOPY TEXTILE",
    name: "210T High-Density Micro-Pongee",
    grade: "Grade A+ Filament Yarn",
    tagline: "Zero-absorption interlocking weave calibrated for instant rain shedding",
    description:
      "Woven from high-tenacity polyester microfibers with an interlocking 210-thread-per-inch weave. Treated with nano-scale fluorocarbon-free hydrophobic finish that yields an instant 102° water contact angle.",
    imageSrc: "/images/materials/mat_01_pongee.jpg",
    imageAlt: "Macro close up of 210T high density pongee fabric with hydrophobic water beads",
    overlayMetric: "THREAD COUNT: 210 TPI • AATCC 100",
    specs: [
      { label: "Weave Density", value: "210 TPI Interlocking" },
      { label: "Water Repellency", value: "Spray Rating 100" },
      { label: "Hydrostatic Head", value: "> 1,200 mm H2O" },
      { label: "Tear Resistance", value: "48.5 N Warp / 45.2 N Weft" },
    ],
    keyHighlights: [
      "Instant water shake-off with zero residual absorption",
      "Superior UV lightfastness (Grade 4-5 color rating)",
      "Crease-resistant memory weave retains sharp geometry",
    ],
    certifications: ["OEKO-TEX® Standard 100", "REACH Annex XVII"],
  },
  {
    id: "mat-frp",
    step: "02",
    category: "FLEXIBLE RIBS",
    name: "High-Flex Polymer Fiberglass (FRP)",
    grade: "Aerospace-Class Composite",
    tagline: "Flex-memory rib matrix engineered to survive 120 km/h storm gusts",
    description:
      "Multi-strand pultruded fiberglass composite ribs engineered with high elasticity modulus. In violent storm gusts, ribs flex 180° and snap back immediately into alignment without permanent deformation or joint fracture.",
    imageSrc: "/images/materials/mat_02_frp_ribs.jpg",
    imageAlt: "Flexible multi-strand fiberglass polymer ribs being tested under mechanical load",
    overlayMetric: "FLEX MEMORY: 180° ELASTIC RECOVERY",
    specs: [
      { label: "Elastic Modulus", value: "42 GPa Recovery" },
      { label: "Flex Fatigue", value: "10,000+ Cycles" },
      { label: "Wind Rating", value: "Tested to 120 km/h" },
      { label: "Corrosion Immunity", value: "100% Non-Oxidizing" },
    ],
    keyHighlights: [
      "Virtually unbreakable in hurricane-intensity gale winds",
      "Zero weight penalty compared to traditional heavy steel ribs",
      "Rust-proof performance in saline and coastal humidity",
    ],
    certifications: ["ISO 527 Tensile Standard", "ASTM D790 Flexural"],
  },
  {
    id: "mat-steel",
    step: "03",
    category: "COLUMN SHAFT",
    name: "14mm Electroplated Hardened Steel",
    grade: "Rockwell C45 Seamless Alloy",
    tagline: "Structural central column with triple-stage cathodic e-coating",
    description:
      "Precision-extruded seamless steel shaft undergoing induction heat treatment to achieve Rockwell C45 hardness. Finished with anti-scratch cathodic electrodeposition paint that prevents flaking, rust, and axial torque.",
    imageSrc: "/images/materials/mat_03_steel_shaft.jpg",
    imageAlt: "14mm seamless electroplated hardened steel shaft with laser markings",
    overlayMetric: "CORE HARDNESS: HRC 45.8 • OCTAGONAL",
    specs: [
      { label: "Shaft Diameter", value: "14.0 mm Seamless" },
      { label: "Core Hardness", value: "Rockwell HRC 44 - 46" },
      { label: "Shear Resistance", value: "250 N Lateral Load" },
      { label: "Finish Quality", value: "Triple Cathodic E-Coat" },
    ],
    keyHighlights: [
      "Zero axial twist or wobbling during heavy monsoon gusts",
      "Silky runner glide over 1,500+ deployment cycles",
      "Laser chamfering prevents fabric puncture or friction wear",
    ],
    certifications: ["ISO 6508 Hardness Standard", "RoHS Compliant"],
  },
  {
    id: "mat-walnut",
    step: "04",
    category: "ERGONOMIC GRIP",
    name: "Hand-Turned FSC American Walnut",
    grade: "Kiln-Dried Hardwood & Gunmetal",
    tagline: "Master craftsmanship with contoured natural palm ergonomics",
    description:
      "Individually lathe-turned natural hardwoods conditioned in vacuum kilns to prevent warping or swelling. Sealed with multi-coat breathable satin polyurethane for lifelong moisture defense, paired with laser-branded metal collars.",
    imageSrc: "/images/materials/mat_04_walnut_handle.jpg",
    imageAlt: "Ergonomic hand-turned solid American walnut wood umbrella handle with laser medallion",
    overlayMetric: "FSC® CERTIFIED • VACUUM KILN DRIED",
    specs: [
      { label: "Wood Species", value: "American Walnut & Maple" },
      { label: "Moisture Content", value: "Stabilized 8 - 10% MC" },
      { label: "Finishing Coats", value: "5-Stage Satin Polyurethane" },
      { label: "Hardware Ring", value: "Brushed Gunmetal Trim" },
    ],
    keyHighlights: [
      "Ergonomic contoured profile fitted to natural palm anatomy",
      "Natural grain pattern ensures every handle is distinctly unique",
      "Accepts high-precision laser monogramming and corporate coins",
    ],
    certifications: ["FSC® 100% Forest Certified", "VOC-Free Non-Toxic"],
  },
];

interface MaterialSelectionSectionProps {
  content?: {
    badge?: string;
    title?: string;
    items?: {
      step?: string;
      category?: string;
      name?: string;
      grade?: string;
      tagline?: string;
      description?: string;
      imageSrc?: string;
      imageTitle?: string;
      imageAlt?: string;
    }[];
  };
}

export default function MaterialSelectionSection({ content }: MaterialSelectionSectionProps = {}) {
  const materials: CoreMaterial[] =
    content?.items && content.items.length > 0
      ? content.items.map((item, idx) => {
          const fallback = CORE_MATERIALS[idx % CORE_MATERIALS.length];
          return {
            ...fallback,
            step: item.step || fallback.step,
            category: item.category || fallback.category,
            name: item.name || fallback.name,
            grade: item.grade || fallback.grade,
            tagline: item.tagline || fallback.tagline,
            description: item.description || fallback.description,
            imageSrc: item.imageSrc || fallback.imageSrc,
            imageAlt: item.imageAlt || fallback.imageAlt,
          };
        })
      : CORE_MATERIALS;

  const sectionRef = useRef<HTMLElement>(null);
  const cardStageRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);
  const [activeStep, setActiveStep] = useState<number>(0);
  const activeMat = materials[activeStep] || materials[0];

  const scrollToStep = (idx: number) => {
    setActiveStep(idx);
    cardsRef.current[idx]?.scrollIntoView({ behavior: "smooth", block: "center" });
  };

  useEffect(() => {
    const handleScroll = () => {
      const viewportCenter = window.innerHeight / 2;
      let closestIdx = 0;
      let closestDist = Infinity;
      cardsRef.current.forEach((el, idx) => {
        if (!el) return;
        const rect = el.getBoundingClientRect();
        const elCenter = rect.top + rect.height / 2;
        const dist = Math.abs(elCenter - viewportCenter);
        if (dist < closestDist) {
          closestDist = dist;
          closestIdx = idx;
        }
      });
      setActiveStep(closestIdx);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true, capture: true });
    const timer = setInterval(handleScroll, 120);
    return () => {
      window.removeEventListener("scroll", handleScroll, { capture: true });
      clearInterval(timer);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative w-full bg-zinc-50 border-t border-zinc-200/60 text-zinc-900 overflow-x-clip"
    >
      {/* Subtle architectural dot grid texture */}
      <div className="absolute inset-0 bg-[radial-gradient(#e2e8f0_1px,transparent_1px)] [background-size:24px_24px] opacity-70 pointer-events-none" />

      {/* Top Header - Natural flow on all screens */}
      <div className="relative max-w-6xl mx-auto w-full pt-16 sm:pt-24 pb-8 lg:pb-1 px-[30px] lg:px-[50px] z-20">
        <div className="border-b border-zinc-200/80 pb-6 lg:pb-8">
          <div className="inline-flex items-center gap-2 px-3 py-0.5 rounded-full border border-zinc-200 bg-white text-[10px] sm:text-[11px] font-mono tracking-widest uppercase text-zinc-600 mb-2 shadow-2xs">
            <span className="w-1.5 h-1.5 rounded-full bg-[#ed2690] animate-pulse" />
            <span>{content?.badge || "RAW MATERIAL METALLURGY & TEXTILES • SPECIFICATION DECK"}</span>
          </div>

          <h2 className="text-2xl sm:text-3xl font-light tracking-tight text-zinc-950 leading-tight">
            {content?.title ? (
              <span className="font-extrabold text-zinc-900">{content.title}</span>
            ) : (
              <>
                Material Engineering & <span className="font-extrabold text-zinc-900">Selection</span>
              </>
            )}
          </h2>
        </div>
      </div>

      {/* Desktop: Sticky Left Content + Scrollable Right Images */}
      <div className="hidden lg:flex max-w-6xl mx-auto px-[50px] gap-12 items-start relative z-10">
        {/* ───── LEFT: Sticky Content ───── */}
        <div className="w-[48%] sticky top-0 h-screen flex flex-col justify-center pt-24 pb-8 shrink-0">
          <div className="space-y-3 transition-all duration-300">
            <div className="flex items-center gap-2.5">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full border border-[#ed2690]/30 bg-[#ed2690]/10 text-[10px] font-mono font-bold uppercase tracking-widest text-[#ed2690]">
                <Sparkles className="w-3 h-3" />
                 {activeMat.step} • {activeMat.category}
              </span>
              <span className="text-[10px] font-mono uppercase tracking-widest text-zinc-400">
                {activeMat.grade}
              </span>
            </div>

            <div>
              <h3 className="text-lg xl:text-xl font-normal tracking-tight text-zinc-950 leading-snug mb-1">
                {activeMat.name}
              </h3>
              <p className="text-xs text-zinc-500 font-medium leading-relaxed">
                {activeMat.tagline}
              </p>
            </div>

            <p className="text-xs text-zinc-700 leading-relaxed bg-white p-2.5 rounded-xl border border-zinc-200/80 shadow-2xs">
              {activeMat.description}
            </p>

            <div className="grid grid-cols-2 gap-2">
              {activeMat.specs.map((sp, sIdx) => (
                <div
                  key={sIdx}
                  className="p-2.5 rounded-lg bg-white border border-zinc-200/90 space-y-0.5"
                >
                  <div className="text-[9px] font-mono text-zinc-500 uppercase truncate">
                    {sp.label}
                  </div>
                  <div className="text-xs font-bold text-zinc-950">
                    {sp.value}
                  </div>
                </div>
              ))}
            </div>

            {/* Dot navigator */}
            <div className="pt-2 flex items-center justify-between">
              <div className="flex items-center gap-1.5">
                {materials.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => scrollToStep(i)}
                    className="h-1.5 rounded-full transition-all duration-300 cursor-pointer"
                    style={{
                      width: i === activeStep ? 28 : 8,
                      backgroundColor: i === activeStep ? "#ed2690" : "#d4d4d8",
                    }}
                    aria-label={`Go to material ${i + 1}`}
                  />
                ))}
              </div>
              <span className="text-[11px] font-mono font-bold text-zinc-400">
                0{activeStep + 1} / 0{materials.length}
              </span>
            </div>
          </div>
        </div>

        {/* ───── RIGHT: Scrollable Images ───── */}
        <div ref={containerRef} className="flex-1 py-24 space-y-24">
          {materials.map((mat, idx) => (
            <div
              key={mat.id}
              ref={(el) => {
                cardsRef.current[idx] = el;
              }}
              className={`group relative w-full rounded-3xl overflow-hidden border border-zinc-200/90 bg-zinc-100 shadow-xl transition-opacity duration-300 ${
                idx === activeStep ? "opacity-100" : "opacity-60 hover:opacity-90"
              }`}
              style={{ aspectRatio: "4/3" }}
            >
              <Image
                src={mat.imageSrc}
                alt={mat.imageAlt}
                fill
                sizes="(max-width: 1280px) 46vw, 560px"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                priority={idx === 0}
              />
              <div className="absolute top-4 left-4 right-4 flex items-center justify-between pointer-events-none">
                <span className="px-3 py-1 rounded-full bg-zinc-950/85 backdrop-blur-md border border-zinc-700 text-[10px] font-mono uppercase font-bold text-white tracking-wider shadow-sm">
                  PHASE {mat.step} • {mat.category}
                </span>
                <span className="px-3 py-1 rounded-full bg-white/95 backdrop-blur-md border border-zinc-300 text-[10px] font-mono uppercase font-bold text-zinc-900 shadow-sm">
                  {mat.grade}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Mobile: Standard vertical flow */}
      <div
        ref={cardStageRef}
        className="lg:hidden relative w-full flex flex-col items-center justify-center px-[30px] pb-16 z-10"
      >
        <div className="relative max-w-6xl w-full flex flex-col gap-8">
          {materials.map((mat, idx) => (
            <div
              key={mat.id}
              className="relative w-full h-auto rounded-2xl sm:rounded-3xl bg-white border border-zinc-200/90 shadow-xl overflow-hidden p-5 sm:p-6 lg:p-7"
            >
              {/* Inner 2-Column Responsive Layout */}
              <div className="flex flex-col lg:grid lg:grid-cols-12 gap-5 lg:gap-8 h-full w-full">
                {/* Left Column: Photorealistic Image - Exactly Equal Padding Top and Bottom */}
                <div className="lg:col-span-5 xl:col-span-5 h-[220px] sm:h-[280px] lg:h-full w-full shrink-0 lg:shrink flex flex-col">
                  <div className="group relative w-full h-full rounded-2xl overflow-hidden border border-zinc-200/90 bg-zinc-100 shadow-sm flex-1">
                    <Image
                      src={mat.imageSrc}
                      alt={mat.imageAlt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 42vw"
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                      priority={idx === 0}
                    />

                    {/* Clean Top Overlay Badge */}
                    <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between pointer-events-none">
                      <span className="px-2.5 py-1 rounded-full bg-zinc-950/85 backdrop-blur-md border border-zinc-700 text-[9px] sm:text-[10px] font-mono uppercase font-bold text-white tracking-wider shadow-sm">
                        PHASE {mat.step} • {mat.category}
                      </span>

                      <span className="px-2.5 py-1 rounded-full bg-white/95 backdrop-blur-md border border-zinc-300 text-[9px] sm:text-[10px] font-mono uppercase font-bold text-zinc-900 shadow-sm">
                        {mat.grade}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Right Column: Deep-Dive Technical Specifications */}
                <div className="lg:col-span-7 xl:col-span-7 h-full flex flex-col justify-between py-1 min-h-0">
                  <div>
                    <div className="text-[10px] sm:text-[10px] font-mono font-bold text-[#ed2690] uppercase tracking-wider mb-1 flex items-center gap-1.5">
                      <Sparkles className="w-3.5 h-3.5" />
                      <span>0{idx + 1} OF 04 • {mat.category}</span>
                    </div>

                    <h3 className="text-lg sm:text-xl lg:text-2xl font-extrabold text-zinc-950 tracking-tight leading-snug">
                      {mat.name}
                    </h3>

                    <p className="text-[11px] sm:text-xs text-zinc-500 mt-0.5 font-medium leading-relaxed">
                      {mat.tagline}
                    </p>
                  </div>

                  {/* Description */}
                  <p className="text-[11px] sm:text-xs text-zinc-700 leading-relaxed font-normal bg-zinc-50 p-2 sm:p-2.5 rounded-xl border border-zinc-200/80">
                    {mat.description}
                  </p>

                  {/* 4-Parameter Physical Properties Grid */}
                  <div className="grid grid-cols-2 gap-2">
                    {mat.specs.map((sp, sIdx) => (
                      <div
                        key={sIdx}
                        className="p-2 rounded-xl bg-zinc-50/90 border border-zinc-200/90 space-y-0.5"
                      >
                        <div className="text-[9px] sm:text-[10px] font-mono text-zinc-500 uppercase truncate">
                          {sp.label}
                        </div>
                        <div className="text-xs sm:text-sm font-bold text-zinc-950">
                          {sp.value}
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Key Highlights */}
                  <div className="space-y-1">
                    <div className="text-[9px] sm:text-[10px] font-mono uppercase tracking-wider text-zinc-500 font-bold flex items-center gap-1.5">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#ed2690]" />
                      <span>Engineering Highlights:</span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-1">
                      {mat.keyHighlights.slice(0, 2).map((hl, hIdx) => (
                        <div
                          key={hIdx}
                          className="flex items-start gap-1.5 text-[11px] text-zinc-600"
                        >
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 shrink-0 mt-1" />
                          <span className="leading-snug">{hl}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
