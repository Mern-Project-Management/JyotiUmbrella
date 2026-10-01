"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ShieldCheck,
  CheckCircle2,
  Activity,
  Microscope,
  Award,
  Sparkles,
  Layers,
} from "lucide-react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

interface QcStep {
  id: string;
  step: string;
  badge: string;
  title: string;
  subtitle: string;
  objective: string;
  standardNorm: string;
  apparatus: string;
  passRate: string;
  imageSrc: string;
  imageAlt: string;
  imageOverlayMetric: string;
  parameters: {
    label: string;
    value: string;
    target: string;
  }[];
  checkpoints: string[];
}

const QC_STEPS_DATA: QcStep[] = [
  {
    id: "stage-01",
    step: "01",
    badge: "IQC INSPECTION",
    title: "Incoming Material & Metallurgy Audit (IQC)",
    subtitle: "Spectrophotometric dye analysis, thread count density & Rockwell core hardness",
    objective:
      "Every batch of incoming pongee textiles, electroplated columns, and fiberglass pultrusions is quarantined and tested before entering the assembly floor.",
    standardNorm: "ISO 2859-1 • AATCC 20A",
    apparatus: "Shimadzu UV-Vis Spectrophotometer & Digital Micrometers",
    passRate: "99.4% Batch Yield",
    imageSrc: "/images/qc/stage_01_iqc.jpg",
    imageAlt: "Technician inspecting fabric density and shaft tolerance in textile laboratory",
    imageOverlayMetric: "DYE VARIANCE ΔE < 0.42",
    parameters: [
      { label: "Weave Thread Density", value: "212 TPI", target: "210 TPI" },
      { label: "Core Shaft Hardness", value: "45.8 HRC", target: "HRC 45" },
      { label: "Yarn Tensile Strength", value: "48.2 N", target: "> 45 N" },
    ],
    checkpoints: [
      "100% yarn composition verification via spectrophotometer",
      "Steel shaft wall gauge micro-caliper audit (±0.02mm)",
      "Fiberglass composite flex modulus and resin void check",
    ],
  },
  {
    id: "stage-02",
    step: "02",
    badge: "WIND TUNNEL",
    title: "Gale-Force Wind Tunnel Inversion Testing",
    subtitle: "Aerodynamic wind speeds up to 120 km/h with 180° rib deflection recovery",
    objective:
      "Canopies and rib joint matrices undergo laminar wind flow up to Category 1 hurricane intensity to validate flex-memory recovery without structural fracture.",
    standardNorm: "ASTM D3786 • ISO 13934",
    apparatus: "High-Volume Closed-Loop Aerodynamic Wind Tunnel Chamber",
    passRate: "100% Zero-Fracture Rating",
    imageSrc: "/images/qc/stage_02_wind_tunnel.jpg",
    imageAlt: "Umbrella undergoing high-velocity aerodynamic wind tunnel testing",
    imageOverlayMetric: "WIND VELOCITY 122.4 km/h",
    parameters: [
      { label: "Max Velocity Tested", value: "122.4 km/h", target: "120 km/h" },
      { label: "Inversion Recovery", value: "0.28s", target: "< 0.5s" },
      { label: "Permanent Bend", value: "0.0 mm", target: "0.0 mm" },
    ],
    checkpoints: [
      "Aerodynamic drag and lift measurement at 30°, 60°, and 90° angles",
      "Automatic mechanical inversion recovery with instant geometry restore",
      "Joint articulation stress check under oscillating turbulent gusts",
    ],
  },
  {
    id: "stage-03",
    step: "03",
    badge: "DELUGE CHAMBER",
    title: "Continuous Hydrostatic Monsoon Deluge Test",
    subtitle: "1,500 mm H2O hydrostatic pressure simulating torrential tropical monsoons",
    objective:
      "Evaluates canopy water impermeability and seam needle-puncture tightness under torrential pressurized water spray equivalent to 100 mm/hour cloudburst rainfall.",
    standardNorm: "AATCC 127 • ISO 811",
    apparatus: "SDL Atlas Hydrostatic Head Tester & Automated Rain Rig",
    passRate: "99.8% Leak-Free Validation",
    imageSrc: "/images/qc/stage_03_hydrostatic_deluge.jpg",
    imageAlt: "Umbrella undergoing 1500 mm H2O high pressure water deluge testing",
    imageOverlayMetric: "PRESSURE: 1,540 mm H2O",
    parameters: [
      { label: "Hydrostatic Column", value: "1,540 mm", target: "> 1,200 mm" },
      { label: "Deluge Intensity", value: "120 mm/hr", target: "100 mm/hr" },
      { label: "Seam Micro-Seepage", value: "0 Drops", target: "0 Drops" },
    ],
    checkpoints: [
      "Zero water penetration across triangular canopy seam stitching",
      "Nano-coating water beading inspection before and after friction",
      "Instant water shedding upon 3 single manual canopy shakes",
    ],
  },
  {
    id: "stage-04",
    step: "04",
    badge: "FATIGUE CYCLES",
    title: "Automated Deployment Fatigue Testing",
    subtitle: "1,500+ uninterrupted auto-open and auto-close endurance cycles",
    objective:
      "Simulates 5+ years of intense daily corporate and commuter deployment to verify spring longevity, trigger responsiveness, and runner latch locking retention.",
    standardNorm: "DIN 55600 • ISO 9001",
    apparatus: "Multi-Station Pneumatic Robotic Cycle Testing Rig",
    passRate: "99.7% Latch Consistency",
    imageSrc: "/images/qc/stage_04_cycle_fatigue.jpg",
    imageAlt: "Robotic mechanical testing arm executing 1500 open close cycles on umbrella",
    imageOverlayMetric: "CYCLES COMPLETED: 1,500",
    parameters: [
      { label: "Cycles Executed", value: "1,500 / 1,500", target: "1,500 Cycles" },
      { label: "Deployment Stroke", value: "0.32s", target: "< 0.4s" },
      { label: "Spring Retention", value: "97.4%", target: "> 95%" },
    ],
    checkpoints: [
      "Zero spring metal fatigue, micro-cracking, or permanent elongation",
      "Smooth runner glide along electroplated column without friction burrs",
      "Handle push-button tactile switch feedback retention (>300g force)",
    ],
  },
  {
    id: "stage-05",
    step: "05",
    badge: "CORROSION CHAMBER",
    title: "Accelerated Salt-Spray Corrosion Chamber",
    subtitle: "240 hours continuous 5% NaCl saline fog at 35°C (ASTM B117)",
    objective:
      "Subjecting metallic columns, brass rivets, stainless steel springs, and electroplated collars to accelerated corrosion chambers simulating 10 years of coastal humidity.",
    standardNorm: "ASTM B117 • ISO 9227",
    apparatus: "Q-Lab Q-FOG Cyclic Corrosion Salt Spray Chamber",
    passRate: "99.9% Corrosion-Free",
    imageSrc: "/images/qc/stage_05_salt_spray.jpg",
    imageAlt: "Umbrella metal frame and springs inside salt spray fog chamber",
    imageOverlayMetric: "SALINE FOG: 240 HOURS",
    parameters: [
      { label: "Saline Fog Duration", value: "240 Hours", target: "240 Hours" },
      { label: "Operating Temp", value: "35.1°C", target: "35 ± 2°C" },
      { label: "Oxidation Score", value: "Grade 10", target: "Grade 10" },
    ],
    checkpoints: [
      "Zero rust leaching onto surrounding canopy panels or stitching thread",
      "Brass pivot rivets and stainless steel springs remain frictionless",
      "Cathodic e-coating column finish maintains 100% adhesion",
    ],
  },
  {
    id: "stage-06",
    step: "06",
    badge: "FINAL AQL 1.0",
    title: "Final Pre-Shipment Laser & Artisan Inspection",
    subtitle: "100% individual canopy tension, laser branding alignment & steam finishing",
    objective:
      "Every single production batch undergoes end-of-line human artisan inspection and optical laser verification before packaging into protective presentation boxes.",
    standardNorm: "ISO 2859-1 Level II • AQL 1.0",
    apparatus: "360° Optical Laser Projection Table & Industrial Steamers",
    passRate: "100% Pre-Shipment Clearance",
    imageSrc: "/images/qc/stage_06_laser_inspection.jpg",
    imageAlt: "Technician inspecting umbrella canopy with laser alignment in factory",
    imageOverlayMetric: "AQL 1.0 ZERO DEFECT AUDIT",
    parameters: [
      { label: "Inspection Standard", value: "AQL 1.0", target: "AQL 1.0" },
      { label: "Logo Alignment", value: "±0.2 mm", target: "±0.5 mm" },
      { label: "Steam Pressing", value: "100% Taut", target: "Wrinkle-Free" },
    ],
    checkpoints: [
      "Individual unit deployment and audible safety runner locking check",
      "High-precision laser alignment verification of corporate insignia printing",
      "Wrinkle-free steam iron press of all triangular canopy panels",
    ],
  },
];

export default function QualityControlProcessSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const rowRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    // Use GSAP context for automatic cleanup and leak prevention
    const ctx = gsap.context(() => {
      // 1. Header reveal animation (re-triggers each time on scroll)
      if (headerRef.current) {
        gsap.fromTo(
          headerRef.current,
          { opacity: 0, y: 35 },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            ease: "power2.out",
            scrollTrigger: {
              trigger: headerRef.current,
              start: "top 85%",
              toggleActions: "play none none reverse",
            },
          }
        );
      }

      // 2. Whole Card Zoom-In Scroll Animation (Triggers each time after 20% scroll into view)
      rowRefs.current.forEach((row) => {
        if (!row) return;

        gsap.fromTo(
          row,
          {
            opacity: 0,
            scale: 0.92,
            y: 30,
          },
          {
            opacity: 1,
            scale: 1,
            y: 0,
            duration: 0.55,
            ease: "power2.out",
            scrollTrigger: {
              trigger: row,
              start: "top 80%", // Triggers after 20% scroll into view
              toggleActions: "play none none reverse",
            },
          }
        );
      });
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative py-20 sm:py-28 px-[30px] lg:px-[50px] bg-transparent text-zinc-900 border-t border-zinc-200/90 overflow-hidden"
    >
      {/* Subtle architectural dot grid pattern for off-white theme */}
      <div className="absolute inset-0 bg-[radial-gradient(#e2e8f0_1px,transparent_1px)] [background-size:24px_24px] opacity-70 pointer-events-none" />

      <div className="relative max-w-7xl  mx-auto">
        {/* Section Header */}
        <div ref={headerRef} className="text-center max-w-3xl mx-auto mb-[30px] lg:mb-[50px]">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-zinc-200 bg-white/90 backdrop-blur-md text-[11px] font-mono tracking-widest uppercase text-zinc-600 mb-3.5 shadow-xs">
            <span className="w-1.5 h-1.5 rounded-full bg-[#ed2690] animate-pulse" />
            <span>SIX-TIER LABORATORY PROTOCOL</span>
            <span className="text-zinc-300">•</span>
            <span>ZERO-DEFECT VALIDATION</span>
          </div>

          <h2 className="text-2xl sm:text-3xl md:text-3xl font-light tracking-tight text-zinc-950 leading-[1.12]">
            Quality Control & <br className="hidden sm:inline" />
            <span className="font-extrabold text-zinc-900">Laboratory Validation</span>
          </h2>

          <p className="mt-3.5 text-[13px] sm:text-sm text-zinc-600 leading-relaxed font-normal">
            Every production batch undergoes an exhaustive six-phase physical laboratory audit.
            Explore each testing stage below with calibrated telemetry metrics and certified standard norms.
          </p>
        </div>

        {/* Process-Wise Alternating Rows with GSAP Scroll Animations */}
        <div className="space-y-[30px] lg:space-y-[40px]">
          {QC_STEPS_DATA.map((item, index) => {
            // Even index (0, 2, 4) -> Image Left, Description Right
            // Odd index (1, 3, 5) -> Description Left, Image Right
            const isImageLeft = index % 2 === 0;

            return (
              <div
                key={item.id}
                ref={(el) => {
                  rowRefs.current[index] = el;
                }}
                className="relative grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center p-5 sm:p-7 rounded-3xl bg-white border border-zinc-200/90 shadow-sm hover:shadow-md transition-shadow duration-300"
              >
                {/* Visual Image Block */}
                <div
                  className={`lg:col-span-5 ${
                    isImageLeft ? "lg:order-1 qc-left-col" : "lg:order-2 qc-right-col"
                  } w-full`}
                >
                  <div className="group relative rounded-2xl overflow-hidden border border-zinc-200 bg-zinc-100 shadow-sm">
                    {/* Compact 4:3 Image Container */}
                    <div className="relative aspect-[4/3] w-full overflow-hidden">
                      <Image
                        src={item.imageSrc}
                        alt={item.imageAlt}
                        fill
                        sizes="(max-width: 1024px) 100vw, 42vw"
                        className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                        priority={index < 2}
                      />

                      {/* Top Overlay Badges */}
                      <div className="absolute top-3 left-3 right-3 flex items-center justify-between pointer-events-none">
                        <span className="px-2.5 py-0.5 rounded-full bg-zinc-950/85 backdrop-blur-md border border-zinc-700 text-[10px] font-mono uppercase font-bold text-white tracking-wider shadow-xs">
                          PHASE {item.step} • {item.badge}
                        </span>

                        <span className="px-2.5 py-0.5 rounded-full bg-emerald-950/85 backdrop-blur-md border border-emerald-700 text-[10px] font-mono uppercase font-bold text-emerald-400 tracking-wider shadow-xs">
                          {item.passRate}
                        </span>
                      </div>

                      {/* Bottom Real-Time Telemetry Bar Overlay */}
                      <div className="absolute bottom-3 left-3 right-3 pointer-events-none">
                        <div className="px-3 py-1.5 rounded-xl bg-zinc-950/90 backdrop-blur-md border border-zinc-800 shadow-md flex items-center justify-between">
                          <div className="flex items-center gap-1.5">
                            <span className="w-1.5 h-1.5 rounded-full bg-[#ed2690] animate-pulse" />
                            <span className="text-[10px] font-mono text-zinc-200 font-semibold tracking-wider uppercase">
                              {item.imageOverlayMetric}
                            </span>
                          </div>
                          <span className="text-[9px] font-mono text-zinc-400 uppercase">
                            AUDIT ACTIVE
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Compact Description & Technical Data Block */}
                <div
                  className={`lg:col-span-7 ${
                    isImageLeft ? "lg:order-2 qc-right-col" : "lg:order-1 qc-left-col"
                  } space-y-4`}
                >
                  {/* Step Header */}
                  <div>
                    <div className="flex items-center gap-2 text-[11px] font-mono font-bold text-[#ed2690] uppercase tracking-wider mb-1">
                      <Microscope className="w-3.5 h-3.5" />
                      <span>
                        PHASE {item.step} • {item.standardNorm}
                      </span>
                    </div>

                    <h3 className="text-lg sm:text-xl font-extrabold text-zinc-950 tracking-tight leading-snug">
                      {item.title}
                    </h3>

                    <p className="text-[11px] sm:text-xs text-zinc-500 mt-1 font-normal leading-relaxed">
                      {item.subtitle}
                    </p>
                  </div>

                  {/* Objective & Apparatus */}
                  <div className="p-3.5 rounded-xl bg-zinc-50 border border-zinc-200/80 space-y-1.5">
                    <p className="text-[11px] sm:text-xs text-zinc-700 leading-relaxed font-normal">
                      {item.objective}
                    </p>
                    <div className="text-[10px] font-mono text-zinc-500 border-t border-zinc-200 pt-1.5 flex items-center gap-1.5">
                      <span className="font-bold uppercase text-zinc-700">APPARATUS:</span>
                      <span className="text-zinc-600 truncate">{item.apparatus}</span>
                    </div>
                  </div>

                  {/* Compact 3-Parameter Laboratory Metrics Grid */}
                  <div className="grid grid-cols-3 gap-2.5">
                    {item.parameters.map((param, pIdx) => (
                      <div
                        key={pIdx}
                        className="p-2.5 rounded-xl bg-zinc-50/90 border border-zinc-200/90 space-y-0.5"
                      >
                        <div className="text-[9px] font-mono text-zinc-500 uppercase truncate">
                          {param.label}
                        </div>
                        <div className="text-xs sm:text-sm font-extrabold text-zinc-950">
                          {param.value}
                        </div>
                        <div className="text-[9px] font-mono text-zinc-400 truncate">
                          Target: {param.target}
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Checkpoints Checklist */}
                  <div className="space-y-1.5 pt-0.5">
                    <div className="text-[10px] font-mono uppercase tracking-wider text-zinc-500 font-bold flex items-center gap-1.5">
                      <ShieldCheck className="w-3 h-3 text-[#ed2690]" />
                      <span>Audit Verification Checkpoints:</span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                      {item.checkpoints.map((cp, cIdx) => (
                        <div
                          key={cIdx}
                          className="flex items-start gap-1.5 text-[11px] text-zinc-600"
                        >
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                          <span className="leading-snug">{cp}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom Quality Certification Summary Banner */}
        <div className="mt-[30px] lg:mt-[50px] p-6 sm:p-8 rounded-3xl bg-white border border-zinc-200/90 shadow-sm flex flex-col md:flex-row items-center justify-between gap-5">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-2xl bg-[#ed2690]/10 text-[#ed2690] flex items-center justify-center shrink-0 border border-[#ed2690]/20 shadow-xs">
              <Award className="w-5 h-5 sm:w-6 sm:h-6" />
            </div>
            <div>
              <h4 className="text-sm sm:text-base font-bold text-zinc-950">
                ISO 9001:2015 & ASTM Certified Manufacturing Standards
              </h4>
              <p className="text-[11px] sm:text-xs text-zinc-600 mt-0.5 max-w-2xl leading-relaxed">
                Every Jyoti umbrella leaving our facility carries documented batch traceability,
                aerodynamic wind tunnel certification, and zero-leakage monsoon guarantees.
              </p>
            </div>
          </div>

          <div className="shrink-0 flex items-center gap-2.5">
            <span className="px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-lg bg-zinc-100 border border-zinc-200 text-[11px] font-mono text-zinc-700 font-semibold">
              AQL 1.0 STANDARD
            </span>
            <span className="px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-lg bg-emerald-50 border border-emerald-200 text-[11px] font-mono text-emerald-700 font-bold">
              100% INSPECTED
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
