"use client";

import React, { useEffect, useRef, useState, useCallback } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ShieldCheck,
  CheckCircle2,
  Award,
  FlaskConical,
  Wind,
  Droplets,
  RefreshCw,
  Atom,
  ScanLine,
  ChevronDown,
} from "lucide-react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

interface QcStep {
  id: string;
  step: string;
  badge: string;
  era: string;
  title: string;
  subtitle: string;
  objective: string;
  standardNorm: string;
  apparatus: string;
  passRate: string;
  imageSrc: string;
  imageAlt: string;
  imageOverlayMetric: string;
  Icon: React.ElementType;
  accentColor: string;
  tags: string[];
  parameters: { label: string; value: string; target: string }[];
  checkpoints: string[];
}

const QC_STEPS_DATA: QcStep[] = [
  {
    id: "stage-01",
    step: "01",
    badge: "IQC INSPECTION",
    era: "STAGE 01 • ISO 2859-1",
    title: "INCOMING MATERIAL AUDIT",
    subtitle: "Spectrophotometric dye analysis, thread count density & Rockwell core hardness",
    objective:
      "Every batch of incoming pongee textiles, electroplated columns, and fiberglass pultrusions is quarantined and tested before entering the assembly floor.",
    standardNorm: "ISO 2859-1 • AATCC 20A",
    apparatus: "Shimadzu UV-Vis Spectrophotometer & Digital Micrometers",
    passRate: "99.4% Batch Yield",
    imageSrc: "/images/qc/stage_01_iqc.jpg",
    imageAlt: "Technician inspecting fabric density and shaft tolerance in textile laboratory",
    imageOverlayMetric: "DYE VARIANCE ΔE < 0.42",
    Icon: FlaskConical,
    accentColor: "#ed2690",
    tags: ["Pongee Textile Audit", "Shaft Hardness HRC 45", "99.4% Batch Yield"],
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
    era: "STAGE 02 • ASTM D3786",
    title: "GALE-FORCE WIND TUNNEL TEST",
    subtitle: "Aerodynamic wind speeds up to 120 km/h with 180° rib deflection recovery",
    objective:
      "Canopies and rib joint matrices undergo laminar wind flow up to Category 1 hurricane intensity to validate flex-memory recovery without structural fracture.",
    standardNorm: "ASTM D3786 • ISO 13934",
    apparatus: "High-Volume Closed-Loop Aerodynamic Wind Tunnel Chamber",
    passRate: "100% Zero-Fracture Rating",
    imageSrc: "/images/qc/stage_02_wind_tunnel.jpg",
    imageAlt: "Umbrella undergoing high-velocity aerodynamic wind tunnel testing",
    imageOverlayMetric: "WIND VELOCITY 122.4 km/h",
    Icon: Wind,
    accentColor: "#ed2690",
    tags: ["122.4 km/h Tested", "180° Inversion Recovery", "Zero Fracture Rating"],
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
    era: "STAGE 03 • AATCC 127",
    title: "MONSOON DELUGE CHAMBER",
    subtitle: "1,500 mm H₂O hydrostatic pressure simulating torrential tropical monsoons",
    objective:
      "Evaluates canopy water impermeability and seam needle-puncture tightness under torrential pressurized water spray equivalent to 100 mm/hour cloudburst rainfall.",
    standardNorm: "AATCC 127 • ISO 811",
    apparatus: "SDL Atlas Hydrostatic Head Tester & Automated Rain Rig",
    passRate: "99.8% Leak-Free Validation",
    imageSrc: "/images/qc/stage_03_hydrostatic_deluge.jpg",
    imageAlt: "Umbrella undergoing 1500 mm H2O high pressure water deluge testing",
    imageOverlayMetric: "PRESSURE: 1,540 mm H₂O",
    Icon: Droplets,
    accentColor: "#ed2690",
    tags: ["1,540 mm H₂O Pressure", "120 mm/hr Deluge", "Zero Seam Leakage"],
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
    era: "STAGE 04 • DIN 55600",
    title: "DEPLOYMENT FATIGUE TESTING",
    subtitle: "1,500+ uninterrupted auto-open and auto-close endurance cycles",
    objective:
      "Simulates 5+ years of intense daily corporate and commuter deployment to verify spring longevity, trigger responsiveness, and runner latch locking retention.",
    standardNorm: "DIN 55600 • ISO 9001",
    apparatus: "Multi-Station Pneumatic Robotic Cycle Testing Rig",
    passRate: "99.7% Latch Consistency",
    imageSrc: "/images/qc/stage_04_cycle_fatigue.jpg",
    imageAlt: "Robotic mechanical testing arm executing 1500 open close cycles on umbrella",
    imageOverlayMetric: "CYCLES COMPLETED: 1,500",
    Icon: RefreshCw,
    accentColor: "#ed2690",
    tags: ["1,500 Robotic Cycles", "0.32s Deploy Stroke", "97.4% Spring Retention"],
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
    era: "STAGE 05 • ASTM B117",
    title: "SALT-SPRAY CORROSION CHAMBER",
    subtitle: "240 hours continuous 5% NaCl saline fog at 35°C (ASTM B117)",
    objective:
      "Subjecting metallic columns, brass rivets, stainless steel springs, and electroplated collars to accelerated corrosion chambers simulating 10 years of coastal humidity.",
    standardNorm: "ASTM B117 • ISO 9227",
    apparatus: "Q-Lab Q-FOG Cyclic Corrosion Salt Spray Chamber",
    passRate: "99.9% Corrosion-Free",
    imageSrc: "/images/qc/stage_05_salt_spray.jpg",
    imageAlt: "Umbrella metal frame and springs inside salt spray fog chamber",
    imageOverlayMetric: "SALINE FOG: 240 HOURS",
    Icon: Atom,
    accentColor: "#ed2690",
    tags: ["240 Hr Saline Fog", "Grade 10 Oxidation Score", "10-Year Coastal Simulation"],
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
    era: "STAGE 06 • AQL 1.0",
    title: "LASER & ARTISAN FINAL INSPECTION",
    subtitle: "100% individual canopy tension, laser branding alignment & steam finishing",
    objective:
      "Every single production batch undergoes end-of-line human artisan inspection and optical laser verification before packaging into protective presentation boxes.",
    standardNorm: "ISO 2859-1 Level II • AQL 1.0",
    apparatus: "360° Optical Laser Projection Table & Industrial Steamers",
    passRate: "100% Pre-Shipment Clearance",
    imageSrc: "/images/qc/stage_06_laser_inspection.jpg",
    imageAlt: "Technician inspecting umbrella canopy with laser alignment in factory",
    imageOverlayMetric: "AQL 1.0 ZERO DEFECT AUDIT",
    Icon: ScanLine,
    accentColor: "#ed2690",
    tags: ["AQL 1.0 Standard", "±0.2mm Logo Precision", "100% Steam Pressed"],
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

const TOTAL = QC_STEPS_DATA.length;

interface QualityControlProcessSectionProps {
  content?: {
    badge?: string;
    title?: string;
    subtitle?: string;
    items?: {
      step?: string;
      badge?: string;
      era?: string;
      title?: string;
      subtitle?: string;
      description?: string;
      apparatus?: string;
      imageSrc?: string;
      imageAlt?: string;
    }[];
  };
}

export default function QualityControlProcessSection({
  content,
}: QualityControlProcessSectionProps = {}) {
  const steps: QcStep[] =
    content?.items && content.items.length > 0
      ? content.items.map((item, idx) => {
          const fallback = QC_STEPS_DATA[idx % QC_STEPS_DATA.length];
          return {
            ...fallback,
            step: item.step || fallback.step,
            badge: item.badge || fallback.badge,
            era: item.era || fallback.era,
            title: item.title || fallback.title,
            subtitle: item.subtitle || fallback.subtitle,
            objective: item.description || fallback.objective,
            apparatus: item.apparatus || fallback.apparatus,
            imageSrc: item.imageSrc || fallback.imageSrc,
            imageAlt: item.imageAlt || fallback.imageAlt,
          };
        })
      : QC_STEPS_DATA;

  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const scrollZoneRef = useRef<HTMLDivElement>(null);
  const stepRefs = useRef<(HTMLDivElement | null)[]>([]);
  const imageWrapRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const activeItem = steps[activeIndex] || steps[0];

  /* ── Smooth scroll to stage ── */
  const goToStep = useCallback((next: number) => {
    setActiveIndex(next);
    const el = stepRefs.current[next];
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  }, []);

  /* ── IntersectionObserver: update sticky left image as right-side stages scroll ── */
  useEffect(() => {
    const observers: IntersectionObserver[] = [];
    stepRefs.current.forEach((el, idx) => {
      if (!el) return;
      const obs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setActiveIndex(idx);
            }
          });
        },
        { rootMargin: "-40% 0px -40% 0px", threshold: 0 }
      );
      obs.observe(el);
      observers.push(obs);
    });
    return () => observers.forEach((obs) => obs.disconnect());
  }, []);

  /* ── Header entrance ── */
  useEffect(() => {
    const ctx = gsap.context(() => {
      if (headerRef.current) {
        gsap.fromTo(
          headerRef.current,
          { opacity: 0, y: 30 },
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
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  /* ── Keyboard nav ── */
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowDown") goToStep(Math.min(activeIndex + 1, TOTAL - 1));
      if (e.key === "ArrowUp") goToStep(Math.max(activeIndex - 1, 0));
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [activeIndex, goToStep]);

  return (
    <section
      ref={sectionRef}
      className="relative bg-[#fafafa] text-zinc-900 border-t border-zinc-200/80 overflow-x-clip"
    >
      {/* ── Section Header ── */}
      <div
        ref={headerRef}
        className="relative z-10 max-w-7xl mx-auto px-[30px] lg:px-[50px] pt-12 pb-8 text-center"
      >
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-zinc-200 bg-white text-[11px] font-mono tracking-widest uppercase text-zinc-500 mb-4 shadow-xs">
          <span className="w-1.5 h-1.5 rounded-full bg-[#ed2690] animate-pulse" />
          <span>{content?.badge || "SIX-TIER LABORATORY PROTOCOL • ZERO-DEFECT VALIDATION"}</span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-light tracking-tight text-zinc-950 leading-[1.1]">
          {content?.title ? (
            <span className="font-extrabold">{content.title}</span>
          ) : (
            <>
              Quality Control &{" "}
              <span className="font-extrabold">Laboratory Validation</span>
            </>
          )}
        </h2>
        <p className="mt-3 text-[13px] sm:text-sm text-zinc-500 max-w-2xl mx-auto leading-relaxed">
          {content?.subtitle ||
            "Every production batch undergoes an exhaustive six-phase physical laboratory audit. Scroll through each testing stage with calibrated telemetry metrics and certified norms."}
        </p>
      </div>

      {/* ── Sticky Left Image + Scrollable Right Content (desktop) ── */}
      <div
        ref={scrollZoneRef}
        className="hidden lg:flex max-w-7xl mx-auto px-[50px] gap-10 items-start"
      >
        {/* ───── LEFT: Fixed / Sticky Image ───── */}
        <div className="w-[48%] sticky top-0 h-screen flex flex-col justify-center pt-20 pb-10 shrink-0">
            <div
              ref={imageWrapRef}
              className="relative w-full rounded-2xl overflow-hidden bg-zinc-200 shadow-lg border border-zinc-200 translate-y-[5%]"
              style={{ aspectRatio: "4/3" }}
            >
              {steps.map((step, idx) => (
                <Image
                  key={step.id}
                  src={step.imageSrc}
                  alt={step.imageAlt}
                  fill
                  sizes="(max-width: 1280px) 46vw, 560px"
                  className={`object-cover transition-all duration-500 ease-out ${
                    idx === activeIndex
                      ? "opacity-100 scale-100"
                      : "opacity-0 scale-105 pointer-events-none"
                  }`}
                  priority={idx === 0}
                />
              ))}

              {/* Corner brackets (taga-style) */}
              <span className="absolute top-3 left-3 w-5 h-5 border-t-2 border-l-2 border-white/70 rounded-tl-sm pointer-events-none" />
              <span className="absolute top-3 right-3 w-5 h-5 border-t-2 border-r-2 border-white/70 rounded-tr-sm pointer-events-none" />
              <span className="absolute bottom-3 left-3 w-5 h-5 border-b-2 border-l-2 border-white/70 rounded-bl-sm pointer-events-none" />
              <span className="absolute bottom-3 right-3 w-5 h-5 border-b-2 border-r-2 border-white/70 rounded-br-sm pointer-events-none" />
            </div>

            {/* Dot navigator + scroll hint */}
            <div className="mt-5 flex items-center justify-between px-1">
              <div className="flex items-center gap-1.5">
                {steps.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => goToStep(i)}
                    className="relative h-1.5 rounded-full transition-all duration-300 focus:outline-none"
                    style={{
                      width: i === activeIndex ? 28 : 8,
                      backgroundColor:
                        i === activeIndex ? activeItem.accentColor : "#d4d4d8",
                    }}
                    aria-label={`Go to stage ${i + 1}`}
                  />
                ))}
              </div>
           
            </div>
          </div>

          {/* ───── Divider ───── */}
          <div className="w-px bg-zinc-200 self-stretch my-10 shrink-0" />

          {/* ───── RIGHT: Scrollable Content Stages ───── */}
          <div ref={contentRef} className="flex-1 py-24 space-y-28">
            {steps.map((item, idx) => (
              <div
                key={item.id}
                ref={(el) => {
                  stepRefs.current[idx] = el;
                }}
                className={`transition-opacity duration-300 ${
                  idx === activeIndex ? "opacity-100" : "opacity-55 hover:opacity-85"
                }`}
              >
                {/* Era / stage tag row */}
                <div className="flex items-center gap-3 mb-4">
                  <span
                    className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border text-[11px] font-mono font-bold uppercase tracking-widest"
                    style={{
                      color: item.accentColor,
                      backgroundColor: `${item.accentColor}12`,
                      borderColor: `${item.accentColor}30`,
                    }}
                  >
                    {item.era}
                  </span>
                  <span className="text-[11px] font-mono uppercase tracking-widest text-zinc-400">
                    {item.badge}
                  </span>
                </div>

                {/* Big title */}
                <h3 className="text-xl xl:text-2xl font-normal tracking-tight text-zinc-950 leading-[1.15] mb-3">
                  {item.title}
                </h3>

                {/* Description */}
                <p className="text-sm text-zinc-600 leading-relaxed max-w-lg mb-5">
                  {item.objective}
                </p>

                {/* Apparatus line */}
                <p className="text-[11px] font-mono text-zinc-400 uppercase tracking-wider mb-6">
                  <span className="text-zinc-700 font-bold">APPARATUS: </span>
                  {item.apparatus}
                </p>

                {/* Feature tags */}
                <div className="flex flex-wrap gap-2 mb-7">
                  {item.tags.map((tag, ti) => (
                    <span
                      key={ti}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-[11px] font-mono text-zinc-700 bg-white"
                      style={{ borderColor: `${item.accentColor}40` }}
                    >
                      <span
                        className="w-1.5 h-1.5 rounded-full shrink-0"
                        style={{ backgroundColor: item.accentColor }}
                      />
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Checkpoints */}
                <div className="space-y-1.5">
                  {item.checkpoints.map((cp, ci) => (
                    <div key={ci} className="flex items-start gap-2 text-[12px] text-zinc-600">
                      <CheckCircle2
                        className="w-3.5 h-3.5 mt-0.5 shrink-0"
                        style={{ color: item.accentColor }}
                      />
                      <span className="leading-relaxed">{cp}</span>
                    </div>
                  ))}
                </div>

               
              </div>
            ))}
          </div>
      </div>

      {/* ── Mobile: stacked cards ── */}
      <div className="lg:hidden px-5 pb-10 space-y-6">
        {steps.map((item, index) => {
          const StepIcon = item.Icon;
          return (
            <div
              key={item.id}
              className="rounded-2xl bg-white border border-zinc-200 shadow-sm overflow-hidden"
            >
              {/* Image */}
              <div className="relative w-full aspect-[16/9] overflow-hidden">
                <Image
                  src={item.imageSrc}
                  alt={item.imageAlt}
                  fill
                  sizes="100vw"
                  className="object-cover"
                  priority={index < 2}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/60 to-transparent pointer-events-none" />
                {/* corner brackets */}
                <span className="absolute top-3 left-3 w-4 h-4 border-t-2 border-l-2 border-white/70 pointer-events-none" />
                <span className="absolute top-3 right-3 w-4 h-4 border-t-2 border-r-2 border-white/70 pointer-events-none" />
                <span className="absolute bottom-3 left-3 w-4 h-4 border-b-2 border-l-2 border-white/70 pointer-events-none" />
                <span className="absolute bottom-3 right-3 w-4 h-4 border-b-2 border-r-2 border-white/70 pointer-events-none" />
                <div className="absolute bottom-3 left-4 right-4">
                  <div className="flex items-center justify-between px-3 py-2 rounded-xl bg-zinc-950/90 backdrop-blur-md border border-zinc-800">
                    <div className="flex items-center gap-1.5">
                      <span
                        className="w-1.5 h-1.5 rounded-full animate-pulse"
                        style={{ backgroundColor: item.accentColor }}
                      />
                      <span className="text-[10px] font-mono text-white font-semibold uppercase">
                        {item.imageOverlayMetric}
                      </span>
                    </div>
                    <span className="text-[9px] font-mono text-zinc-400">AUDIT ACTIVE</span>
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="p-5 space-y-4">
                <div className="flex items-center gap-2">
                  <span
                    className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border text-[10px] font-mono font-bold uppercase tracking-widest"
                    style={{
                      color: item.accentColor,
                      backgroundColor: `${item.accentColor}10`,
                      borderColor: `${item.accentColor}30`,
                    }}
                  >
                    <StepIcon className="w-3 h-3" />
                    {item.era}
                  </span>
                </div>

                <h3 className="text-xl font-extrabold tracking-tight text-zinc-950 leading-tight">
                  {item.title}
                </h3>
                <p className="text-xs text-zinc-600 leading-relaxed">{item.objective}</p>

                {/* Tags */}
                <div className="flex flex-wrap gap-1.5">
                  {item.tags.map((tag, ti) => (
                    <span
                      key={ti}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full border text-[10px] font-mono text-zinc-700 bg-white"
                      style={{ borderColor: `${item.accentColor}40` }}
                    >
                      <span
                        className="w-1.5 h-1.5 rounded-full"
                        style={{ backgroundColor: item.accentColor }}
                      />
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Params */}
                <div className="grid grid-cols-3 gap-2">
                  {item.parameters.map((param, pi) => (
                    <div
                      key={pi}
                      className="p-2.5 rounded-xl border bg-zinc-50 space-y-0.5"
                      style={{ borderColor: `${item.accentColor}20` }}
                    >
                      <div className="text-[8px] font-mono uppercase text-zinc-400 leading-tight">
                        {param.label}
                      </div>
                      <div
                        className="text-xs font-extrabold"
                        style={{ color: item.accentColor }}
                      >
                        {param.value}
                      </div>
                      <div className="text-[8px] font-mono text-zinc-400">↗ {param.target}</div>
                    </div>
                  ))}
                </div>

                {/* Checkpoints */}
                <div className="space-y-1.5">
                  {item.checkpoints.map((cp, ci) => (
                    <div key={ci} className="flex items-start gap-2 text-[11px] text-zinc-600">
                      <CheckCircle2
                        className="w-3.5 h-3.5 mt-0.5 shrink-0"
                        style={{ color: item.accentColor }}
                      />
                      <span className="leading-snug">{cp}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          );
        })}
      </div>

    
    </section>
  );
}
