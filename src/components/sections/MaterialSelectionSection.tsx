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

export default function MaterialSelectionSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const cardStageRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);
  const [activeStep, setActiveStep] = useState<number>(0);

  useEffect(() => {
    const section = sectionRef.current;
    const cardStage = cardStageRef.current;
    const container = containerRef.current;
    if (!section || !cardStage || !container) return;

    const cards = cardsRef.current.filter(Boolean) as HTMLDivElement[];
    if (cards.length === 0) return;

    const ctx = gsap.context(() => {
      // Elegant fade-up animation for each card as it enters the viewport
      cards.forEach((card, index) => {
        gsap.fromTo(
          card,
          { opacity: 0, y: 80, scale: 0.96 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 1.2,
            ease: "power3.out",
            scrollTrigger: {
              trigger: card,
              start: "top 85%",
              toggleActions: "play none none reverse",
            },
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative w-full bg-zinc-50 border-t border-zinc-200/60 text-zinc-900 overflow-hidden"
    >
      {/* Subtle architectural dot grid texture */}
      <div className="absolute inset-0 bg-[radial-gradient(#e2e8f0_1px,transparent_1px)] [background-size:24px_24px] opacity-70 pointer-events-none" />

      {/* Top Header - Natural flow on all screens */}
      <div className="relative max-w-6xl mx-auto w-full pt-16 sm:pt-24 pb-8 lg:pb-12 px-[30px] lg:px-[50px] z-20">
        <div className="border-b border-zinc-200/80 pb-6 lg:pb-8">
          <div className="inline-flex items-center gap-2 px-3 py-0.5 rounded-full border border-zinc-200 bg-white text-[10px] sm:text-[11px] font-mono tracking-widest uppercase text-zinc-600 mb-2 shadow-2xs">
            <span className="w-1.5 h-1.5 rounded-full bg-[#ed2690] animate-pulse" />
            <span>RAW MATERIAL METALLURGY & TEXTILES</span>
            <span className="text-zinc-300">•</span>
            <span>SPECIFICATION DECK</span>
          </div>

          <h2 className="text-2xl sm:text-3xl font-light tracking-tight text-zinc-950 leading-tight">
            Material Engineering & <span className="font-extrabold text-zinc-900">Selection</span>
          </h2>
        </div>
      </div>

      {/* Card Showcase Stage - Standard vertical flow */}
      <div
        ref={cardStageRef}
        className="relative w-full flex flex-col items-center justify-center px-[30px] lg:px-[50px] pb-16 lg:pb-24 z-10"
      >
        <div
          ref={containerRef}
          className="relative max-w-6xl w-full flex flex-col gap-8 lg:gap-12"
        >
          {CORE_MATERIALS.map((mat, idx) => (
            <div
              key={mat.id}
              ref={(el) => {
                cardsRef.current[idx] = el;
              }}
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
