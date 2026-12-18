"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export interface TimelineCallout {
  id: string;
  step: string;
  startFrame: number;
  endFrame: number;
  badge: string;
  title: string;
  subtitle: string;
  description: string;
  spec: string;
  metric: string;
  position: "left" | "right" | "center";
}

export const TIMELINE_CALLOUTS: TimelineCallout[] = [
  {
    id: "material-selection",
    step: "01",
    startFrame: 0,
    endFrame: 26,
    badge: "01 // RAW MATERIAL PURITY",
    title: "Material Selection",
    subtitle: "Raw Material Purity & Verification",
    description:
      "Aviation-grade aluminum shafts, high-tensile fiberglass ribs, hydrophobic 300T pongee fabrics, and high-carbon alloy tension springs sourced strictly from certified suppliers.",
    spec: "300T Hydrophobic Pongee & Aviation Alloys",
    metric: "100% Certified Sourcing",
    position: "right",
  },
  {
    id: "frame-assembly",
    step: "02",
    startFrame: 27,
    endFrame: 58,
    badge: "02 // ROBOTIC ARTICULATION",
    title: "Frame Assembly",
    subtitle: "Robotic Precision & Articulation",
    description:
      "Precision engineering of ribs, shafts, and kinetic mechanisms with automated quality checks. Advanced robotics ensure structural integrity and frictionless operation.",
    spec: "8-Rib CNC Engineered Geometry",
    metric: "±0.05mm Tolerance",
    position: "right",
  },
  {
    id: "canopy-production",
    step: "03",
    startFrame: 59,
    endFrame: 84,
    badge: "03 // MOLECULAR BONDING",
    title: "Canopy Production",
    subtitle: "High-Frequency Ultrasonic Sealing",
    description:
      "Cutting and stitching of water-resistant fabrics with reinforced seams. High-frequency ultrasonic welding fuses panels into an impenetrable, leak-proof barrier.",
    spec: "Dual-Stitched Seams & UV Nanocoat",
    metric: "100% Leak-Proof Seal",
    position: "right",
  },
  {
    id: "quality-testing",
    step: "04",
    startFrame: 85,
    endFrame: 116,
    badge: "04 // AERODYNAMIC AUDIT",
    title: "Quality Testing",
    subtitle: "Aerodynamic & Load Stress Audit",
    description:
      "Full dome deployment subject to aerodynamic gale-force wind-tunnel testing, continuous water stream checks, and instantaneous Lotus-effect water beading.",
    spec: "Gale-Force Inversion Resistance",
    metric: "120 km/h Wind Tunnel",
    position: "right",
  },
  {
    id: "final-assembly",
    step: "05",
    startFrame: 117,
    endFrame: 136,
    badge: "05 // ERGONOMIC CALIBRATION",
    title: "Final Assembly",
    subtitle: "Master Craftsman Balance & Ergonomics",
    description:
      "Ergonomic handle attachment, smooth-glide auto-latch lock integration, and balanced counterweight verification by master craftsmen.",
    spec: "Precision Ergonomic Handle & Auto-Latch",
    metric: "32-Point Final Check",
    position: "right",
  },
  {
    id: "packaging-dispatch",
    step: "06",
    startFrame: 137,
    endFrame: 160,
    badge: "06 // GLOBAL DISPATCH READY",
    title: "Packaging & Dispatch",
    subtitle: "Eco-Friendly Protective Casing",
    description:
      "Folded canopy enclosed in a tailored anti-scratch sleeve, sealed in recyclable FSC-certified packaging with serialized QR tracking ready for worldwide dispatch.",
    spec: "FSC Certified Protective Sleeve",
    metric: "Global Dispatch Ready",
    position: "right",
  },
];

const TOTAL_FRAMES = 160;

interface ManufacturingTimelineProps {
  content?: {
    badge?: string;
    title?: string;
    subtitle?: string;
    videoUrl?: string;
    items?: {
      step?: string;
      badge?: string;
      title?: string;
      subtitle?: string;
      description?: string;
      spec?: string;
      metric?: string;
    }[];
  };
}

export default function ManufacturingTimeline({ content }: ManufacturingTimelineProps = {}) {
  const callouts: TimelineCallout[] =
    content?.items && content.items.length > 0
      ? content.items.map((item, idx) => {
          const fallback = TIMELINE_CALLOUTS[idx % TIMELINE_CALLOUTS.length];
          return {
            ...fallback,
            step: item.step || fallback.step,
            badge: item.badge || fallback.badge,
            title: item.title || fallback.title,
            subtitle: item.subtitle || fallback.subtitle,
            description: item.description || fallback.description,
            spec: item.spec || fallback.spec,
            metric: item.metric || fallback.metric,
          };
        })
      : TIMELINE_CALLOUTS;
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);

  const targetProgressRef = useRef<number>(0);
  const currentProgressRef = useRef<number>(0);
  const rafRef = useRef<number>(0);
  const isSeekingRef = useRef<boolean>(false);
  const pendingTimeRef = useRef<number | null>(null);
  const lastFrameRef = useRef<number>(-1);

  const [activeFrame, setActiveFrame] = useState(0);

  // ── High-Performance Smooth Scrubbing Loop ───────────────────────────────────
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    // Listen to seeked event to process queued seek frames without locking the decoder
    const handleSeeked = () => {
      isSeekingRef.current = false;
      if (pendingTimeRef.current !== null && videoRef.current) {
        const nextTime = pendingTimeRef.current;
        pendingTimeRef.current = null;
        if (Math.abs(videoRef.current.currentTime - nextTime) > 0.015) {
          isSeekingRef.current = true;
          videoRef.current.currentTime = nextTime;
        }
      }
    };

    video.addEventListener("seeked", handleSeeked);

    const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

    const tick = () => {
      const vid = videoRef.current;
      if (!vid) {
        rafRef.current = requestAnimationFrame(tick);
        return;
      }

      const duration = vid.duration;
      if (duration && isFinite(duration)) {
        const diff = targetProgressRef.current - currentProgressRef.current;
        if (Math.abs(diff) > 0.0001) {
          currentProgressRef.current = lerp(
            currentProgressRef.current,
            targetProgressRef.current,
            0.22
          );
        } else {
          currentProgressRef.current = targetProgressRef.current;
        }

        const clamped = Math.max(0, Math.min(1, currentProgressRef.current));
        const newTime = clamped * duration;

        // Apply non-blocking currentTime seek
        if (Math.abs(vid.currentTime - newTime) > 0.015) {
          if (!isSeekingRef.current) {
            isSeekingRef.current = true;
            vid.currentTime = newTime;
          } else {
            pendingTimeRef.current = newTime;
          }
        }

        // Direct DOM update for progress bar to avoid React re-render overhead
        if (progressBarRef.current) {
          progressBarRef.current.style.width = `${clamped * 100}%`;
        }

        // Only update activeFrame state when frame index actually changes
        const frameIdx = Math.min(
          TOTAL_FRAMES - 1,
          Math.max(0, Math.round(clamped * (TOTAL_FRAMES - 1)))
        );
        if (frameIdx !== lastFrameRef.current) {
          lastFrameRef.current = frameIdx;
          setActiveFrame(frameIdx);
        }
      }

      rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafRef.current);
      video.removeEventListener("seeked", handleSeeked);
    };
  }, []);

  // ── GSAP Pin & Scroll Scrubbing with video playback unlock ─────────────────
  useEffect(() => {
    const container = containerRef.current;
    const video = videoRef.current;
    if (!container || !video) return;

    const isMobile = window.innerWidth < 768;
    const trigger = ScrollTrigger.create({
      trigger: container,
      start: "top top",
      end: isMobile ? "+=2000" : "+=2600",
      pin: true,
      pinSpacing: true,
      anticipatePin: 1,
      scrub: 0.1,
      onUpdate: (self) => {
        targetProgressRef.current = self.progress;
      },
    });

    // Unlock video seeking across modern mobile & desktop browsers
    const unlock = () => {
      video.muted = true;
      const playPromise = video.play();
      if (playPromise !== undefined) {
        playPromise
          .then(() => {
            video.pause();
            if (targetProgressRef.current === 0) {
              video.currentTime = 0;
            }
          })
          .catch(() => {});
      } else {
        video.pause();
      }
    };

    if (video.readyState >= 2) {
      unlock();
    } else {
      video.addEventListener("canplay", unlock, { once: true });
      video.addEventListener("loadedmetadata", unlock, { once: true });
    }

    return () => {
      trigger.kill();
      video.removeEventListener("canplay", unlock);
      video.removeEventListener("loadedmetadata", unlock);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      id="precision-timeline-fullscreen"
      style={{
        background:
          "linear-gradient(135deg, #ececee 0%, #f1f2f4 30%, #f8fafc 60%, #f8fafc 100%)",
      }}
      className="relative w-full w-screen max-w-full h-screen min-h-screen overflow-hidden select-none touch-pan-y text-zinc-900 z-30 shadow-[0_-25px_60px_rgba(0,0,0,0.14)]"
    >
      {/* Full video container: upper on mobile, full-height on desktop */}
      <div className="absolute inset-0 flex items-start lg:items-center justify-center lg:justify-start pointer-events-none z-0">
        <video
          ref={videoRef}
          src={content?.videoUrl || "/new_manufacturing.mp4"}
          muted
          playsInline
          preload="auto"
          className="w-full h-[54vh] sm:h-[58vh] lg:h-full object-contain object-center lg:object-left pointer-events-none mt-8 sm:mt-12 lg:mt-0 will-change-transform"
        />
      </div>

      {/* Desktop overlay: subtle right-to-left gradient to guarantee pristine text legibility */}
      <div
        className="hidden lg:block absolute inset-0 pointer-events-none z-10"
        style={{
          background:
            "linear-gradient(to left, #f8fafc 0%, #f8fafc 25%, rgba(248, 250, 252, 0.85) 40%, rgba(248, 250, 252, 0.25) 55%, transparent 70%)",
        }}
        aria-hidden="true"
      />

      {/* Mobile overlay: subtle bottom fade to guarantee contrast for the callout cards */}
      <div
        className="lg:hidden absolute bottom-0 left-0 right-0 h-[48vh] pointer-events-none z-10"
        style={{
          background:
            "linear-gradient(to bottom, transparent 0%, rgba(248, 250, 252, 0.8) 35%, #f8fafc 65%, #f8fafc 100%)",
        }}
        aria-hidden="true"
      />

      {/* 
        Custom Frame Intermediate Text Overlays:
        On Small & Tablet devices (< lg): Anchored below the frames with transparent background
        On Desktop (>= lg): Positioned cleanly on the right half, vertically centered
      */}
      {callouts.map((callout) => {
        const isVisible =
          activeFrame >= callout.startFrame && activeFrame <= callout.endFrame;

        const posClasses =
          callout.position === "left"
            ? "left-[30px] lg:left-[50px] bottom-[25px] sm:bottom-[30px] lg:bottom-auto lg:top-1/2 lg:-translate-y-1/2 text-left items-start"
            : callout.position === "right"
            ? "left-[30px] sm:left-[40px] lg:left-auto lg:right-[50px] bottom-[25px] sm:bottom-[30px] lg:bottom-auto lg:top-1/2 lg:-translate-y-1/2 text-left items-start"
            : "left-1/2 -translate-x-1/2 bottom-[25px] sm:bottom-[30px] lg:bottom-auto lg:top-1/2 lg:-translate-y-1/2 text-center items-center";

        return (
          <div
            key={callout.id}
            className={`absolute z-20 w-[calc(100vw-60px)] max-w-sm sm:max-w-xl lg:max-w-md pointer-events-none transition-all duration-700 ease-out flex flex-col ${posClasses} ${
              isVisible
                ? "opacity-100 translate-y-0 scale-100 blur-none pointer-events-auto"
                : "opacity-0 translate-y-6 lg:translate-y-[-20%] scale-95 blur-xs pointer-events-none"
            }`}
          >
            <div className="bg-transparent backdrop-blur-none p-0 rounded-none border-none shadow-none flex flex-col items-start w-full">
              {/* Stage Pill Badge */}
              {callout.badge && (
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[9px] sm:text-[10px] font-mono tracking-widest uppercase font-semibold mb-2.5 bg-black/90 text-white shadow-sm">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#ed2690] animate-pulse" />
                  {callout.badge}
                </span>
              )}

              {/* Title */}
              <h3 className="text-2xl sm:text-3xl md:text-3xl font-extrabold tracking-tight leading-tight text-zinc-950 mb-1">
                {callout.title}
              </h3>

              {/* Subtitle */}
              <p className="text-xs sm:text-[16px] font-semibold text-[#ed2690] tracking-wide mb-2">
                {callout.subtitle}
              </p>

              {/* Description */}
              <p className="text-xs sm:text-[16px] font-normal leading-relaxed text-zinc-700 mb-3.5">
                {callout.description}
              </p>

              {/* Engineering Spec Chip */}
              <div className="flex flex-wrap items-center gap-x-2 gap-y-1 px-3 py-1.5 rounded-xl bg-transparent border border-zinc-300 text-[11px] sm:text-xs font-mono text-zinc-800">
                <span className="text-zinc-600 font-medium">{callout.spec}</span>
                <span className="text-zinc-400 hidden sm:inline">•</span>
                <span className="text-[#ed2690] font-bold">{callout.metric}</span>
              </div>
            </div>
          </div>
        );
      })}

      {/* Subtle bottom stage progress indicator */}
      <div className="absolute bottom-0 left-0 right-0 z-30 h-[3px] bg-zinc-200/60 pointer-events-none">
        <div
          ref={progressBarRef}
          className="h-full bg-[#ed2690] transition-none w-0"
        />
        {/* Subtle segment step dividers */}
        {callouts.map((callout) => (
          <div
            key={callout.id}
            className="absolute top-0 bottom-0 w-px bg-zinc-400/40"
            style={{
              left: `${(callout.startFrame / TOTAL_FRAMES) * 100}%`,
            }}
          />
        ))}
      </div>
    </div>
  );
}
