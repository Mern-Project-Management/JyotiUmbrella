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
    const cardStage = cardStageRef.current;
    const container = containerRef.current;
    if (!cardStage || !container) return;

    const cards = cardsRef.current.filter(Boolean) as HTMLDivElement[];
    if (cards.length === 0) return;

    const ctx = gsap.context(() => {
      // Initialize: Card 0 is 100% visible and centered; cards 1..n start above view
      gsap.set(cards[0], { yPercent: 0, opacity: 1, scale: 1, zIndex: 10 });

      for (let i = 1; i < cards.length; i++) {
        gsap.set(cards[i], {
          yPercent: -130, // Starts completely above screen
          opacity: 0,
          scale: 0.96,
          zIndex: 10 + i,
        });
      }

      // Master Scroll-Driven Pinning Timeline
      // Pinned ONLY when card stage reaches under the navbar (after user has scrolled past the title)
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: cardStage,
          pin: true,
          pinSpacing: true,
          start: "top 72px", // Pins right beneath navbar after title has scrolled past
          end: `+=${cards.length * 150}%`, // Generous scroll distance for comfortable reading
          scrub: 0.5,
          anticipatePin: 1,
        },
      });

      // 1. DWELL FOR CARD 0: First card remains 100% visible, stationary, and readable
      tl.to({}, {
        duration: 2.8,
        onStart: () => setActiveStep(0),
        onReverseComplete: () => setActiveStep(0),
      });

      // 2. Sequential transitions: Card comes from top, previous card hides, then dwells
      for (let i = 1; i < cards.length; i++) {
        const prevCard = cards[i - 1];
        const currentCard = cards[i];

        // Transition: previous card fades out, current card enters from top
        tl.to(
          prevCard,
          {
            opacity: 0,
            scale: 0.94,
            yPercent: 12,
            duration: 1.2,
            ease: "power2.inOut",
          },
          `step-${i}`
        );

        tl.to(
          currentCard,
          {
            yPercent: 0,
            opacity: 1,
            scale: 1,
            duration: 1.2,
            ease: "power2.out",
            onStart: () => setActiveStep(i),
            onReverseComplete: () => setActiveStep(i - 1),
          },
          `step-${i}`
        );

        // Dwell for current card so it stays fully visible before next transition
        tl.to({}, {
          duration: 2.5,
          onStart: () => setActiveStep(i),
        });
      }
    }, cardStage);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative w-full bg-transparent text-zinc-900 overflow-hidden"
    >
      {/* Subtle architectural dot grid texture */}
      <div className="absolute inset-0 bg-[radial-gradient(#e2e8f0_1px,transparent_1px)] [background-size:24px_24px] opacity-70 pointer-events-none" />

      {/* Top Header - Natural flow so user scrolls through and passes it completely */}
      <div className="relative max-w-6xl mx-auto w-full py-[30px] lg:py-[30px] px-[30px] lg:px-[50px] z-20">
        <div className="border-b border-zinc-200/80 pb-4">
          <div className="inline-flex items-center gap-2 px-3 py-0.5 rounded-full border border-zinc-200 bg-white text-[10px] sm:text-[11px] font-mono tracking-widest uppercase text-zinc-600 mb-2 shadow-2xs">
            <span className="w-1.5 h-1.5 rounded-full bg-[#ed2690] animate-pulse" />
            <span>RAW MATERIAL METALLURGY & TEXTILES</span>
            <span className="text-zinc-300">•</span>
            <span>SPECIFICATION DECK</span>
          </div>

          <h2 className="text-3xl sm:text-4xl font-light tracking-tight text-zinc-950 leading-tight">
            Material Engineering & <span className="font-extrabold text-zinc-900">Selection</span>
          </h2>
        </div>
      </div>

      {/* Pinned Card Showcase Stage - Pins ONLY after title has passed */}
      <div
        ref={cardStageRef}
        className="relative w-full h-[calc(100vh-72px)] min-h-[520px] flex items-center justify-center px-[30px] lg:px-[50px] py-[20px] lg:py-[30px] overflow-hidden z-10"
      >
        <div
          ref={containerRef}
          className="relative max-w-6xl w-full h-[470px] sm:h-[490px] lg:h-[520px] flex items-center justify-center"
        >
          {CORE_MATERIALS.map((mat, idx) => (
            <div
              key={mat.id}
              ref={(el) => {
                cardsRef.current[idx] = el;
              }}
              className="absolute inset-0 w-full h-full rounded-2xl sm:rounded-3xl bg-white border border-zinc-200/90 shadow-xl overflow-hidden p-6 sm:p-7 lg:p-8"
            >
              {/* Inner 2-Column Responsive Layout */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch h-full w-full">
                {/* Left Column: Photorealistic Image - Exactly Equal Padding Top and Bottom */}
                <div className="lg:col-span-5 xl:col-span-5 h-full w-full flex flex-col">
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
                <div className="lg:col-span-7 xl:col-span-7 h-full flex flex-col justify-between py-0.5">
                  <div>
                    <div className="text-[10px] sm:text-[11px] font-mono font-bold text-[#ed2690] uppercase tracking-wider mb-1 flex items-center gap-1.5">
                      <Sparkles className="w-3.5 h-3.5" />
                      <span>0{idx + 1} OF 04 • {mat.category}</span>
                    </div>

                    <h3 className="text-xl sm:text-2xl lg:text-3xl font-extrabold text-zinc-950 tracking-tight leading-snug">
                      {mat.name}
                    </h3>

                    <p className="text-xs sm:text-sm text-zinc-500 mt-0.5 font-medium leading-relaxed">
                      {mat.tagline}
                    </p>
                  </div>

                  {/* Description */}
                  <p className="text-xs sm:text-[13px] text-zinc-700 leading-relaxed font-normal bg-zinc-50 p-2.5 sm:p-3 rounded-xl border border-zinc-200/80">
                    {mat.description}
                  </p>

                  {/* 4-Parameter Physical Properties Grid */}
                  <div className="grid grid-cols-2 gap-2">
                    {mat.specs.map((sp, sIdx) => (
                      <div
                        key={sIdx}
                        className="p-2 sm:p-2.5 rounded-xl bg-zinc-50/90 border border-zinc-200/90 space-y-0.5"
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
