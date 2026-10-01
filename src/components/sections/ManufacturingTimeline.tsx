"use client";

import React, { useEffect, useRef, useState, useCallback } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Sparkles } from "lucide-react";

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

export default function ManufacturingTimeline() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imagesRef = useRef<HTMLImageElement[]>([]);
  const currentFrameRef = useRef<number>(0);
  const targetFrameRef = useRef<number>(0);
  const lastActiveFrameRef = useRef<number>(-1);

  const [activeFrame, setActiveFrame] = useState(0);
  const [isInitialReady, setIsInitialReady] = useState(false);

  // Responsive full-screen canvas draw with 80% frame scaling and seamless background matching
  const drawFrame = useCallback((frameIndex: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const clampedIndex = Math.max(0, Math.min(TOTAL_FRAMES - 1, Math.round(frameIndex)));
    let imgToDraw = imagesRef.current[clampedIndex];

    // If frame is still decoding/loading, pick closest loaded frame to avoid flickering or jumping to frame 0
    if (!imgToDraw || !imgToDraw.complete || imgToDraw.naturalWidth === 0) {
      for (let offset = 1; offset < TOTAL_FRAMES; offset++) {
        const prev = clampedIndex - offset;
        if (prev >= 0 && imagesRef.current[prev]?.complete && (imagesRef.current[prev]?.naturalWidth || 0) > 0) {
          imgToDraw = imagesRef.current[prev];
          break;
        }
        const next = clampedIndex + offset;
        if (next < TOTAL_FRAMES && imagesRef.current[next]?.complete && (imagesRef.current[next]?.naturalWidth || 0) > 0) {
          imgToDraw = imagesRef.current[next];
          break;
        }
      }
    }

    const cWidth = canvas.width;
    const cHeight = canvas.height;

    // Studio background gradient matching exact frame lighting and page tone
    const bgGrad = ctx.createLinearGradient(0, 0, cWidth, 0);
    bgGrad.addColorStop(0, "#ececee");
    bgGrad.addColorStop(0.3, "#f1f2f4");
    bgGrad.addColorStop(0.6, "#f8fafc");
    bgGrad.addColorStop(1, "#f8fafc");
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, cWidth, cHeight);

    const isMobile = cWidth < 1024 || cHeight > cWidth;

    if (imgToDraw && imgToDraw.complete && imgToDraw.naturalWidth > 0) {
      const imgWidth = imgToDraw.naturalWidth;
      const imgHeight = imgToDraw.naturalHeight;

      if (isMobile) {
        // Upper side for frames with increased height and prominent visual scale
        const isPortrait = cHeight > cWidth;
        const upperAreaHeight = isPortrait ? Math.floor(cHeight * 0.52) : Math.floor(cHeight * 0.60);

        // Scale to achieve maximum height while keeping the entire umbrella object visible
        const targetHeight = Math.min(upperAreaHeight - 15, 440);
        // The umbrella object span in the 1280 frame is ~760px, so max scale by width allows a much taller frame without clipping
        const maxScaleByWidth = (cWidth - 16) / 760;
        const scale = Math.min(targetHeight / imgHeight, maxScaleByWidth);

        const renderW = imgWidth * scale;
        const renderH = imgHeight * scale;

        // Umbrella focal center in 1280 frame: stages 1-4 centered at ~420px, stage 6 transitions to ~680px
        const p = clampedIndex / (TOTAL_FRAMES - 1);
        const focalX = p < 0.70 ? 420 : 420 + ((p - 0.70) / 0.30) * 260;

        // Position umbrella so focal center aligns with screen center
        let posX = (cWidth / 2) - (focalX * scale);
        // Clamp posX within [cWidth - renderW, 0] so edges blend seamlessly with canvas studio background
        const minPosX = cWidth - renderW;
        const maxPosX = 0;
        posX = Math.max(minPosX, Math.min(maxPosX, posX));

        const posY = Math.max(10, (upperAreaHeight - renderH) / 2 + 16);

        ctx.imageSmoothingEnabled = true;
        ctx.imageSmoothingQuality = "high";
        ctx.drawImage(imgToDraw, 0, 0, imgWidth, imgHeight, posX, posY, renderW, renderH);
      } else {
        // Desktop: Scaled to touch top: 0, bottom: 0, and left: 0 with 15% overlap
        const scale = cHeight / imgHeight;
        const renderW = imgWidth * scale;
        const renderH = cHeight;
        const posX = 0;
        const posY = 0;

        ctx.imageSmoothingEnabled = true;
        ctx.imageSmoothingQuality = "high";
        ctx.drawImage(imgToDraw, 0, 0, imgWidth, imgHeight, posX, posY, renderW, renderH);

        // Overlap color just 15% instead of 50%
        const frameRight = posX + renderW;
        const blendStartX = Math.max(0, posX + renderW * 0.85);
        const blendSolidX = frameRight;

        if (blendSolidX > blendStartX) {
          const rightGrad = ctx.createLinearGradient(blendStartX, 0, blendSolidX, 0);
          rightGrad.addColorStop(0, "rgba(248, 250, 252, 0)");
          rightGrad.addColorStop(0.35, "rgba(248, 250, 252, 0.4)");
          rightGrad.addColorStop(0.75, "rgba(248, 250, 252, 0.85)");
          rightGrad.addColorStop(1, "#f8fafc");
          ctx.fillStyle = rightGrad;
          ctx.fillRect(blendStartX, 0, blendSolidX - blendStartX, cHeight);
        }

        // Ensure 100% solid background from frameRight to the entire right edge
        if (cWidth > frameRight) {
          ctx.fillStyle = "#f8fafc";
          ctx.fillRect(frameRight - 1, 0, cWidth - frameRight + 2, cHeight);
        }
      }
    }
  }, []);

  // Preload frames progressively
  useEffect(() => {
    let isMounted = true;
    const images: HTMLImageElement[] = [];

    for (let i = 0; i < TOTAL_FRAMES; i++) {
      const img = new Image();
      const numStr = (i + 1).toString().padStart(3, "0");
      img.src = `/frames/manufacturing/frame_${numStr}.webp`;

      img.onload = () => {
        if (!isMounted) return;
        if (i === 0) {
          setIsInitialReady(true);
          drawFrame(0);
        }
      };

      images.push(img);
    }

    imagesRef.current = images;

    return () => {
      isMounted = false;
    };
  }, [drawFrame]);

  // Handle Full-Screen Canvas Resizing (DPR high-DPI support)
  useEffect(() => {
    const handleResize = () => {
      const canvas = canvasRef.current;
      const container = containerRef.current;
      if (!canvas) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const width = container ? container.clientWidth : window.innerWidth;
      const height = container ? container.clientHeight : window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      drawFrame(currentFrameRef.current);
    };

    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [drawFrame, isInitialReady]);

  // Render loop with smooth, responsive lerp
  useEffect(() => {
    let animId: number;

    const renderLoop = () => {
      const diff = targetFrameRef.current - currentFrameRef.current;
      if (Math.abs(diff) > 0.01) {
        currentFrameRef.current += diff * 0.45;
      } else {
        currentFrameRef.current = targetFrameRef.current;
      }

      const rounded = Math.round(currentFrameRef.current);
      drawFrame(rounded);

      if (rounded !== lastActiveFrameRef.current) {
        lastActiveFrameRef.current = rounded;
        setActiveFrame(rounded);
      }

      animId = requestAnimationFrame(renderLoop);
    };

    animId = requestAnimationFrame(renderLoop);
    return () => cancelAnimationFrame(animId);
  }, [drawFrame]);

  // GSAP Pin & Scroll Scrubbing: Smoothly manages all 160 frames on scroll
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const isMobile = window.innerWidth < 768;
    const trigger = ScrollTrigger.create({
      trigger: container,
      start: "top top",
      end: isMobile ? "+=2200" : "+=3000",
      pin: true,
      pinSpacing: true,
      anticipatePin: 1,
      scrub: 0.2,
      onUpdate: (self) => {
        const p = self.progress;
        const frameIdx = Math.min(
          TOTAL_FRAMES - 1,
          Math.max(0, Math.round(p * (TOTAL_FRAMES - 1)))
        );
        targetFrameRef.current = frameIdx;
      },
    });

    return () => {
      trigger.kill();
    };
  }, []);

  return (
    <div
      ref={containerRef}
      id="precision-timeline-fullscreen"
      style={{
        background: "linear-gradient(135deg, #ececee 0%, #f1f2f4 30%, #f8fafc 60%, #f8fafc 100%)",
      }}
      className="relative w-full w-screen max-w-full h-screen min-h-screen overflow-hidden select-none touch-pan-y text-zinc-900 z-30 shadow-[0_-25px_60px_rgba(0,0,0,0.14)]"
    >
      {/* 100% Full-Screen Canvas covering entire viewport */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full block pointer-events-none z-0"
      />

      {/* Right-to-left background gradient overlay - only on desktop */}
      <div
        className="hidden lg:block absolute inset-0 pointer-events-none z-10"
        style={{
          background:
            "linear-gradient(to left, #f8fafc 0%, #f8fafc 4%, rgba(248, 250, 252, 0.8) 8%, rgba(248, 250, 252, 0.3) 12%, transparent 15%)",
        }}
        aria-hidden="true"
      />

      {/* Sleek Dynamic Frame Tracker HUD - Positioned below navbar on mobile/tablet to prevent overlap with hamburger menu */}
      {/* <div className="absolute top-[75px] sm:top-[80px] lg:top-[40px] right-[20px] sm:right-[30px] lg:right-[50px] z-20 flex items-center gap-2.5 px-3 py-1.5 rounded-full bg-white/80 backdrop-blur-md border border-zinc-200/90 shadow-xs pointer-events-none text-zinc-700">
        <span className="w-2 h-2 rounded-full bg-[#ed2690] animate-pulse" />
        <span className="text-[10px] sm:text-xs font-mono font-semibold tracking-wider uppercase">
          FRAME {String(activeFrame + 1).padStart(3, "0")} / {TOTAL_FRAMES}
        </span>
      </div> */}

      {/* 
        Custom Frame Intermediate Text Overlays:
        On Small & Tablet devices (< lg): Anchored below the frames with 100% transparent background
        On Desktop (>= lg): Positioned cleanly on the right half, vertically centered
      */}
      {TIMELINE_CALLOUTS.map((callout) => {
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
    </div>
  );
}
