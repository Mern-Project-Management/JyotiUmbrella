"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { FRAME_BACKGROUNDS } from "@/data/frameBackgrounds";
import HeroRainAndFog from "./HeroRainAndFog";

gsap.registerPlugin(ScrollTrigger);

const TOTAL_FRAMES = 150;

/**
 * Custom Frame Text Callouts:
 * You can add, edit, or remove milestone text that animates in between specific frames.
 * Set startFrame and endFrame to control when each title/description appears.
 */
export interface FrameCallout {
  id: string;
  startFrame: number;
  endFrame: number;
  badge?: string;
  title: string;
  uspTag?: string;
  points: string[];
  specs?: { label: string; value: string }[];
  position?: "left" | "right" | "center";
}

export const CUSTOM_FRAME_TEXTS: FrameCallout[] = [
  {
    id: "heritage-manufacturing",
    startFrame: 0,
    endFrame: 32,
    badge: "🇮🇳 PROUD INDIAN MANUFACTURER",
    title: "Made in India Since 1983",
    uspTag: "ISO 9001:2015 Certified",
    points: [
      "43+ years of experience • Mumbai & Umbergaon plants",
      "High-tech power machinery & skilled craftsmanship",
      "3 Core Pillars: Style, Comfort & Durability",
    ],
    specs: [
      { label: "Experience", value: "43+ Years" },
      { label: "Origin", value: "Made In India" },
      { label: "Catalog", value: "500+ Designs" },
    ],
    position: "left",
  },
  {
    id: "spring-kinetics",
    startFrame: 38,
    endFrame: 75,
    badge: "USP 01 // WINDPROOF FRAME",
    title: "Anti-Inversion Spring Kinetics",
    uspTag: "Gale-Force Storm Resilience",
    points: [
      "Tempered alloy coils absorb heavy storm gusts",
      "High-tensile ribs prevent bending & snapping",
      "Smooth Automatic Open & Close (AOC) deploy",
    ],
    specs: [
      { label: "Rib Core", value: "High-Tensile Steel" },
      { label: "Storm Proof", value: "Anti-Inversion" },
      { label: "Action", value: "Smooth AOC" },
    ],
    position: "left",
  },
  {
    id: "hydrophobic-weave",
    startFrame: 80,
    endFrame: 115,
    badge: "USP 02 // HYDROPHOBIC TEXTILES",
    title: "Instant Water-Deflecting Weave",
    uspTag: "100% Waterproof & UV Sun Shield",
    points: [
      "High-density fabric with nano-barrier coating",
      "Instant water beading — zero dampness or leaks",
      "Integrated UV sun-blocking shield for all seasons",
    ],
    specs: [
      { label: "Surface", value: "Hydrophobic" },
      { label: "Waterproof", value: "100% Tested" },
      { label: "Sun Shield", value: "UV Protected" },
    ],
    position: "left",
  },
  {
    id: "qc-assurance",
    startFrame: 120,
    endFrame: 149,
    badge: "USP 03 // QUALITY ASSURANCE",
    title: "5-Stage QC with Under 1% Rejection",
    uspTag: "Nationwide After-Sales Support",
    points: [
      "Rigorous 5-stage check on every production batch",
      "Direct factory reliability tested for seasons",
      "Multiple service centers across India",
    ],
    specs: [
      { label: "QC Stages", value: "Up to 5x" },
      { label: "Rejection", value: "Under 1%" },
      { label: "Service", value: "Pan-India Hubs" },
    ],
    position: "left",
  },
];

export default function VideoScrollHero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imagesRef = useRef<HTMLImageElement[]>([]);
  const currentFrameRef = useRef<number>(0);
  const targetFrameRef = useRef<number>(0);
  const lastActiveFrameRef = useRef<number>(-1);

  // 3D Drag interaction refs
  const isDraggingRef = useRef<boolean>(false);
  const lastPointerXRef = useRef<number>(0);
  const dragVelocityRef = useRef<number>(0);

  const [activeFrame, setActiveFrame] = useState(0);
  const [isInitialReady, setIsInitialReady] = useState(false);
  const [isUserDragging, setIsUserDragging] = useState(false);

  // Responsive canvas draw with ~10% screen padding for breathing room
  const drawFrame = useCallback(
    (frameIndex: number, offsetX = 0, offsetY = 0) => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      const img = imagesRef.current[frameIndex];
      if (!img || !img.complete || img.naturalWidth === 0) return;

      const cWidth = canvas.width;
      const cHeight = canvas.height;
      const imgWidth = img.naturalWidth;
      const imgHeight = img.naturalHeight;

      // Small device detection: screen is portrait or narrow viewport
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const isSmallDevice = cHeight > cWidth || cWidth < 768 * dpr;

      // Full screen width for each frame
      const baseScale = cWidth / imgWidth;
      const renderW = cWidth;
      const renderH = imgHeight * baseScale;

      // Center horizontally across full screen width
      const centerShiftX = (cWidth - renderW) / 2 + offsetX;

      // Center vertically within the viewport
      const centerShiftY = (cHeight - renderH) / 2 + offsetY;

      // Background gradient:
      // Seamlessly match each frame's sampled top and bottom edge colors
      const frameBg = FRAME_BACKGROUNDS[frameIndex] || FRAME_BACKGROUNDS[0];
      const bgGrad = ctx.createLinearGradient(0, 0, 0, cHeight);
      bgGrad.addColorStop(0, frameBg.top);
      bgGrad.addColorStop(1, frameBg.bot || frameBg.bottom || frameBg.color);
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, cWidth, cHeight);

      ctx.drawImage(
        img,
        0,
        0,
        imgWidth,
        imgHeight,
        centerShiftX,
        centerShiftY,
        renderW,
        renderH
      );
    },
    []
  );

  // Preload frames progressively (.jpg format)
  useEffect(() => {
    const images: HTMLImageElement[] = [];

    // Preload frame 1 immediately
    const firstImg = new Image();
    firstImg.src = `/frames/frame_001.jpg`;
    firstImg.onload = () => {
      setIsInitialReady(true);
      drawFrame(0, 0, 0);
    };
    images.push(firstImg);

    // Preload all remaining frames
    for (let i = 2; i <= TOTAL_FRAMES; i++) {
      const img = new Image();
      const numStr = i.toString().padStart(3, "0");
      img.src = `/frames/frame_${numStr}.jpg`;
      images.push(img);
    }
    imagesRef.current = images;
  }, [drawFrame]);

  // Handle Canvas Resizing
  useEffect(() => {
    const handleResize = () => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      drawFrame(Math.round(currentFrameRef.current), 0, 0);
    };

    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [drawFrame, isInitialReady]);

  // Render Loop: Smooth scrub lerp and drag inertia (zero auto-sway / steady frame)
  useEffect(() => {
    let animId: number;

    const renderLoop = () => {
      // Handle drag inertia when user releases mouse
      if (!isDraggingRef.current && Math.abs(dragVelocityRef.current) > 0.02) {
        targetFrameRef.current = Math.max(
          0,
          Math.min(
            TOTAL_FRAMES - 1,
            targetFrameRef.current + dragVelocityRef.current
          )
        );
        dragVelocityRef.current *= 0.91; // Smooth momentum decay
      }

      // Smooth frame progress lerp
      const diff = targetFrameRef.current - currentFrameRef.current;
      if (Math.abs(diff) > 0.05) {
        currentFrameRef.current += diff * 0.32;
      } else {
        currentFrameRef.current = targetFrameRef.current;
      }

      const roundedFrame = Math.round(currentFrameRef.current);
      // Zero auto movement: draw precisely in place
      drawFrame(roundedFrame, 0, 0);

      // Notify React state on frame change for custom text triggers
      if (roundedFrame !== lastActiveFrameRef.current) {
        lastActiveFrameRef.current = roundedFrame;
        setActiveFrame(roundedFrame);
      }

      animId = requestAnimationFrame(renderLoop);
    };

    animId = requestAnimationFrame(renderLoop);
    return () => {
      cancelAnimationFrame(animId);
    };
  }, [drawFrame]);

  // GSAP Pin & Scroll Scrubbing with Responsive Distance
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const isMobile = window.innerWidth < 768;
    const trigger = ScrollTrigger.create({
      trigger: container,
      start: "top top",
      end: isMobile ? "+=1800" : "+=2500",
      pin: true,
      pinSpacing: true,
      anticipatePin: 1,
      scrub: 0.4,
      onUpdate: (self) => {
        if (!isDraggingRef.current) {
          const p = self.progress;
          const frameIdx = Math.min(
            Math.round(p * (TOTAL_FRAMES - 1)),
            TOTAL_FRAMES - 1
          );
          targetFrameRef.current = frameIdx;
        }
      },
    });

    return () => {
      trigger.kill();
    };
  }, []);

  // Pointer Drag Handlers (Mouse Drag on desktop, allowing native touch scroll on mobile)
  const handlePointerDown = (e: React.PointerEvent) => {
    // On touch screens, let natural vertical swipe scroll the page
    if (e.pointerType === "touch") return;
    isDraggingRef.current = true;
    lastPointerXRef.current = e.clientX;
    dragVelocityRef.current = 0;
    setIsUserDragging(true);
    (e.target as HTMLElement).setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!isDraggingRef.current) return;
    const deltaX = e.clientX - lastPointerXRef.current;
    lastPointerXRef.current = e.clientX;

    const frameStep = -deltaX * 0.38;
    dragVelocityRef.current = frameStep;

    targetFrameRef.current = Math.max(
      0,
      Math.min(TOTAL_FRAMES - 1, targetFrameRef.current + frameStep)
    );
  };

  const handlePointerUp = (e: React.PointerEvent) => {
    isDraggingRef.current = false;
    setIsUserDragging(false);
    try {
      (e.target as HTMLElement).releasePointerCapture(e.pointerId);
    } catch {
      // ignore
    }
  };

  const currentBg = FRAME_BACKGROUNDS[activeFrame] || FRAME_BACKGROUNDS[0];

  return (
    <div
      ref={containerRef}
      id="hero-video"
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      style={{
        background: `linear-gradient(180deg, ${currentBg.top} 0%, ${currentBg.bot || currentBg.bottom || currentBg.border} 100%)`,
      }}
      className={`relative w-full h-screen h-[100vh] min-h-[100vh] overflow-hidden select-none touch-pan-y transition-colors duration-300 z-40 ${
        isUserDragging ? "cursor-grabbing" : "cursor-grab"
      }`}
    >
      {/* 100% Canvas with safe padding */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full block pointer-events-none"
      />

      {/* 
        Wave Pattern Decorators (Image 3 style guilloche curves):
        1. Mid-Left side extending to bottom (subtle, light opacity)
        2. Right-side bottom corner (darker, pronounced accent)
      */}
      <div
        className="absolute left-0 top-[20%] sm:top-[25%] bottom-0 w-[55vw] max-w-[620px] pointer-events-none select-none z-[3] transition-opacity duration-700"
        style={{
          backgroundImage: "url('/images/wave-pattern.png')",
          backgroundRepeat: "no-repeat",
          backgroundSize: "cover",
          backgroundPosition: "left bottom",
          opacity: currentBg.isDark ? 0.12 : 0.22,
          maskImage: "radial-gradient(ellipse 90% 75% at 0% 60%, black 20%, transparent 80%)",
          WebkitMaskImage: "radial-gradient(ellipse 90% 75% at 0% 60%, black 20%, transparent 80%)",
        }}
        aria-hidden="true"
      />

      <div
        className="absolute right-0 bottom-0 w-[55vw] max-w-[680px] h-[60vh] max-h-[580px] pointer-events-none select-none z-[3] transition-opacity duration-700"
        style={{
          backgroundImage: "url('/images/wave-pattern.png')",
          backgroundRepeat: "no-repeat",
          backgroundSize: "cover",
          backgroundPosition: "right bottom",
          opacity: currentBg.isDark ? 0.30 : 0.50,
          maskImage: "radial-gradient(ellipse 85% 75% at 100% 100%, black 30%, transparent 85%)",
          WebkitMaskImage: "radial-gradient(ellipse 85% 75% at 100% 100%, black 30%, transparent 85%)",
        }}
        aria-hidden="true"
      />

      {/* Atmospheric Fog Mist and Cinematic Slow Rain (contained strictly inside hero) */}
      <HeroRainAndFog isDark={currentBg.isDark} />

      {/* 
        Custom Frame Intermediate Text Overlays:
        Displays authentic manufacturing milestones & USPs across scrub frames
      */}
      {CUSTOM_FRAME_TEXTS.map((callout) => {
        const isVisible =
          activeFrame >= callout.startFrame &&
          activeFrame <= callout.endFrame;

        const posClasses =
          callout.position === "left"
            ? "left-1/2 -translate-x-1/2 bottom-[45px] sm:bottom-auto sm:left-12 md:left-16 lg:left-20 sm:top-1/2 sm:-translate-y-1/2 sm:translate-x-0 text-center sm:text-left items-center sm:items-start"
            : callout.position === "right"
            ? "left-1/2 -translate-x-1/2 bottom-[45px] sm:bottom-auto sm:right-28 md:right-36 lg:right-44 sm:top-1/2 sm:-translate-y-1/2 sm:translate-x-0 text-center sm:text-right items-center sm:items-end"
            : "left-1/2 -translate-x-1/2 bottom-[45px] sm:bottom-auto sm:top-1/2 sm:-translate-y-1/2 text-center items-center";

        return (
          <div
            key={callout.id}
            className={`absolute z-20 w-[92%] sm:w-auto max-w-sm sm:max-w-md pointer-events-none transition-all duration-700 ease-out flex flex-col p-4 sm:p-0 rounded-2xl ${
              currentBg.isDark
                ? "bg-black/35 sm:bg-transparent backdrop-blur-md sm:backdrop-blur-none border border-white/10 sm:border-transparent"
                : "bg-white/60 sm:bg-transparent backdrop-blur-md sm:backdrop-blur-none border border-black/5 sm:border-transparent"
            } ${posClasses} ${
              isVisible
                ? "opacity-100 translate-y-0 sm:translate-y-0 scale-100 blur-none pointer-events-auto"
                : "opacity-0 translate-y-4 sm:translate-y-[-25%] scale-95 blur-xs pointer-events-none"
            }`}
          >
            {/* Badge & USP Tag */}
            <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2 mb-2">
              {callout.badge && (
                <span
                  className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[9px] sm:text-[10px] font-mono tracking-widest uppercase font-semibold shadow-sm transition-colors duration-300 ${
                    currentBg.isDark
                      ? "bg-white/10 text-white border border-white/20 backdrop-blur-md"
                      : "bg-black/90 text-white"
                  }`}
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-[#ed2690] animate-pulse" />
                  {callout.badge}
                </span>
              )}
              {callout.uspTag && (
                <span
                  className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[9px] sm:text-[10px] font-semibold tracking-wide border transition-colors duration-300 ${
                    currentBg.isDark
                      ? "bg-[#ed2690]/20 text-[#ff7ebd] border-[#ed2690]/35"
                      : "bg-[#ed2690]/10 text-[#d41879] border-[#ed2690]/25"
                  }`}
                >
                  <span className="text-[10px]">★</span>
                  {callout.uspTag}
                </span>
              )}
            </div>

            <h3
              className={`text-xl sm:text-2xl md:text-3xl lg:text-[30px] font-extrabold tracking-tight leading-tight transition-colors duration-300 ${
                currentBg.isDark ? "text-white" : "text-zinc-950"
              }`}
            >
              {callout.title}
            </h3>

            {/* Short punchy bullet points */}
            {callout.points && (
              <ul className="mt-2.5 space-y-1.5 text-left">
                {callout.points.map((point, idx) => (
                  <li
                    key={idx}
                    className={`flex items-start gap-2 text-xs sm:text-[13px] font-medium leading-snug transition-colors duration-300 ${
                      currentBg.isDark ? "text-zinc-200" : "text-zinc-700"
                    }`}
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-[#ed2690] mt-1.5 shrink-0" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            )}

            {/* Spec highlights */}
            {callout.specs && (
              <div
                className={`flex items-center justify-center sm:justify-start gap-4 sm:gap-6 mt-3.5 pt-3 border-t transition-colors duration-300 ${
                  currentBg.isDark ? "border-white/15" : "border-black/10"
                }`}
              >
                {callout.specs.map((spec, i) => (
                  <div key={i} className="flex flex-col text-center sm:text-left">
                    <span
                      className={`text-[11px] sm:text-xs font-mono font-bold transition-colors duration-300 ${
                        currentBg.isDark ? "text-white" : "text-zinc-900"
                      }`}
                    >
                      {spec.value}
                    </span>
                    <span
                      className={`text-[8px] sm:text-[9px] uppercase tracking-wider font-semibold transition-colors duration-300 ${
                        currentBg.isDark ? "text-zinc-400" : "text-zinc-500"
                      }`}
                    >
                      {spec.label}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        );
      })}

      {/* Persistent Bottom Manufacturing Credibility Bar */}
      <div className="absolute bottom-6 left-6 sm:left-12 md:left-16 lg:left-20 z-20 pointer-events-none hidden md:flex items-center gap-2.5 text-[10px] font-mono tracking-wider transition-all duration-300">
        <div
          className={`flex items-center gap-2 px-3 py-1.5 rounded-full backdrop-blur-md border shadow-sm ${
            currentBg.isDark
              ? "bg-black/30 border-white/10 text-zinc-200"
              : "bg-white/70 border-black/10 text-zinc-800"
          }`}
        >
          <span>🇮🇳</span>
          <span className="font-bold">PROUD INDIAN MANUFACTURER</span>
          <span className="text-zinc-400">• EST. 1983</span>
        </div>

        <div
          className={`flex items-center gap-2 px-3 py-1.5 rounded-full backdrop-blur-md border shadow-sm ${
            currentBg.isDark
              ? "bg-black/30 border-white/10 text-zinc-300"
              : "bg-white/70 border-black/10 text-zinc-800"
          }`}
        >
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
          <span>ISO 9001:2015</span>
        </div>

        <div
          className={`flex items-center gap-2 px-3 py-1.5 rounded-full backdrop-blur-md border shadow-sm ${
            currentBg.isDark
              ? "bg-black/30 border-white/10 text-zinc-300"
              : "bg-white/70 border-black/10 text-zinc-800"
          }`}
        >
          <span className="text-[#ed2690] font-bold">5-STAGE QC</span>
          <span>&lt; 1% REJECTION</span>
        </div>

        <div
          className={`hidden xl:flex items-center gap-2 px-3 py-1.5 rounded-full backdrop-blur-md border shadow-sm ${
            currentBg.isDark
              ? "bg-black/30 border-white/10 text-zinc-300"
              : "bg-white/70 border-black/10 text-zinc-800"
          }`}
        >
          <span>MUMBAI &amp; UMBERGAON PLANTS</span>
        </div>
      </div>


      {/* 
        Right-Side Fixed Editorial Typography:
        Brand lockup inspired by the official logo (Image 2):
        - Multi-line vertical layout ("that way vertically write instead of single line")
        - Line 1: Large prominent "Jyoti" with registered "®" mark in Title Case
        - Line 2: Small lowercase "umbrellas" running parallel, perfectly matching logo hierarchy
        - Stationary / fixed (zero movement), gracefully covering the vertical hero height
      */}
      <div
        className="absolute right-3 sm:right-6 md:right-10 lg:right-14 xl:right-8 top-1/2 -translate-y-1/2 h-[70vh] max-h-[70vh] z-10 pointer-events-none select-none flex items-center justify-center"
        aria-hidden="true"
      >
        <div className="flex flex-row items-center justify-center gap-2 sm:gap-3 md:gap-4 lg:gap-5 h-full">
          {/* Secondary Line (Left / Inner): "umbrellas" in lowercase matching logo */}
          <div className="[writing-mode:vertical-rl] flex items-end justify-end relative -bottom-20">
            <span
              className={`text-[9px] sm:text-[10px] md:text-xs font-bold tracking-[0.45em] lowercase select-none transition-colors duration-300 ${
                currentBg.isDark ? "text-zinc-400" : "text-zinc-600"
              }`}
            >
              umbrellas
            </span>
          </div>

          {/* Primary Line (Right / Outer): "JYOTI" managed within 70vh with +20% font size */}
          <div className="[writing-mode:vertical-rl] flex items-center justify-center">
            <div className="relative inline-flex items-center text-[clamp(3.5rem,15vh,10rem)] uppercase font-bold tracking-[0.08em] select-none transition-all duration-300 leading-none">
              {["J", "Y", "O", "T", "I"].map((letter, idx) => (
                <span key={idx} className="relative inline-block">
                  {/* Base Hollow Outline Letter (Always visible behind) */}
                  <span
                    className={`select-none transition-all duration-300 ${
                      currentBg.isDark
                        ? "outline-marquee-text-dark"
                        : "outline-marquee-text"
                    }`}
                  >
                    {letter}
                  </span>

                  {/* 
                    Infinite Sequential Border Fill (#ed429c in border ONLY, no text fill):
                    Fills border sequentially: J -> Y -> O -> T -> I indefinitely!
                  */}
                  <span
                    className={`absolute inset-0 select-none pointer-events-none outline-border-fill anim-border-fill-${idx}`}
                    aria-hidden="true"
                  >
                    {letter}
                  </span>
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
