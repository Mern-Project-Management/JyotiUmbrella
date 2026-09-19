"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Sparkles, ChevronRight } from "lucide-react";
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
  description?: string;
  position?: "left" | "right" | "center";
}

export const CUSTOM_FRAME_TEXTS: FrameCallout[] = [
  {
    id: "lineup-feature",
    startFrame: 0,
    endFrame: 25,
    badge: "01 // THE LINEUP",
    title: "Triple Storm Architecture",
    description: "From compact pocket carry to full executive storm canopy coverage.",
    position: "left",
  },
  {
    id: "spring-feature",
    startFrame: 55,
    endFrame: 90,
    badge: "02 // KINETIC CORE",
    title: "Precision Spring Coils",
    description: "High-grade tempered steel absorbs storm gusts and prevents rib inversion.",
    position: "right",
  },
  {
    id: "rain-feature",
    startFrame: 105,
    endFrame: 140,
    badge: "03 // STORM DEFENSE",
    title: "Hydrophobic Rain Deflection",
    description: "210T Teflon™ nano-barrier deflects torrential rainfall with zero moisture absorption.",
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
  const [isSequenceComplete, setIsSequenceComplete] = useState(false);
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
        setIsSequenceComplete(roundedFrame >= 143);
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
        Adapts responsively to mobile (bottom-[50px]) and desktop (left/right float)
      */}
      {CUSTOM_FRAME_TEXTS.map((callout) => {
        const isVisible =
          activeFrame >= callout.startFrame &&
          activeFrame <= callout.endFrame &&
          !isSequenceComplete;

        const posClasses =
          callout.position === "left"
            ? "left-1/2 -translate-x-1/2 bottom-[50px] sm:bottom-auto sm:left-14 md:left-20 sm:top-1/2 sm:-translate-y-1/2 sm:translate-x-0 text-center sm:text-left items-center sm:items-start"
            : callout.position === "right"
            ? "left-1/2 -translate-x-1/2 bottom-[50px] sm:bottom-auto sm:right-14 md:right-20 sm:top-1/2 sm:-translate-y-1/2 sm:translate-x-0 text-center sm:text-right items-center sm:items-end"
            : "left-1/2 -translate-x-1/2 bottom-[50px] sm:bottom-auto sm:top-1/2 sm:-translate-y-1/2 text-center items-center";

        return (
          <div
            key={callout.id}
            className={`absolute z-20 w-[92%] sm:w-auto max-w-sm pointer-events-none transition-all duration-700 ease-out flex flex-col ${posClasses} ${
              isVisible
                ? "opacity-100 translate-y-0 sm:translate-y-0 scale-100 blur-none"
                : "opacity-0 translate-y-4 sm:translate-y-[-35%] scale-95 blur-xs pointer-events-none"
            }`}
          >
            {callout.badge && (
              <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[9px] sm:text-[10px] font-mono tracking-widest uppercase font-semibold mb-2 shadow-sm transition-colors duration-300 ${
                currentBg.isDark
                  ? "bg-white/10 text-white border border-white/20 backdrop-blur-md"
                  : "bg-black/90 text-white"
              }`}>
                <span className="w-1.5 h-1.5 rounded-full bg-[#ed2690] animate-pulse" />
                {callout.badge}
              </span>
            )}
            <h3 className={`text-xl sm:text-3xl md:text-4xl font-extrabold tracking-tight leading-tight transition-colors duration-300 ${
              currentBg.isDark ? "text-white" : "text-zinc-950"
            }`}>
              {callout.title}
            </h3>
            {callout.description && (
              <p className={`mt-1.5 sm:mt-2 text-xs sm:text-sm font-medium leading-relaxed max-w-xs transition-colors duration-300 ${
                currentBg.isDark ? "text-zinc-300" : "text-zinc-600"
              }`}>
                {callout.description}
              </p>
            )}
          </div>
        );
      })}

      {/* 
        Final Completion Heading & Short Description:
        - Small devices: 50px space from the bottom (bottom-[50px])
        - Large screens: Unchanged, centered 10% below center (sm:top-[60%] sm:-translate-y-1/2)
      */}
      <div
        className={`absolute left-1/2 -translate-x-1/2 bottom-[50px] sm:bottom-auto sm:top-[60%] sm:-translate-y-1/2 w-[92%] sm:w-full max-w-2xl px-4 sm:px-6 text-center z-30 transition-all duration-700 ease-out ${
          isSequenceComplete
            ? "opacity-100 translate-y-0 scale-100 pointer-events-auto"
            : "opacity-0 translate-y-4 sm:translate-y-[-35%] scale-95 pointer-events-none"
        }`}
      >
        <div className={`inline-flex items-center gap-2 px-3 sm:px-3.5 py-1 sm:py-1.5 rounded-full text-[10px] sm:text-xs font-mono tracking-widest uppercase mb-3 sm:mb-4 backdrop-blur-sm transition-colors duration-300 ${
          currentBg.isDark
            ? "bg-white/10 border border-white/20 text-[#ed2690]"
            : "bg-black/5 border border-black/10 text-[#ed2690]"
        }`}>
          <Sparkles className="w-3 sm:w-3.5 h-3 sm:h-3.5 text-[#ed2690]" />
          <span>Product Anatomy Complete</span>
        </div>
        <h2 className={`text-2xl sm:text-4xl md:text-5xl font-extrabold tracking-tight mb-2 sm:mb-3 transition-colors duration-300 ${
          currentBg.isDark ? "text-white" : "text-zinc-950"
        }`}>
          Storm-Shield Elite
        </h2>
        <p className={`text-xs sm:text-base max-w-md sm:max-w-lg mx-auto leading-relaxed mb-4 sm:mb-6 font-medium transition-colors duration-300 ${
          currentBg.isDark ? "text-zinc-300" : "text-zinc-600"
        }`}>
          Precision aerodynamic architecture engineered with 210T hydrophobic
          weave and unbreakable flex-carbon joints.
        </p>
        <div className="flex items-center justify-center gap-3 sm:gap-4">
          <a
            href="#customizer"
            className="inline-flex items-center gap-2 px-5 sm:px-6 py-2.5 sm:py-3 rounded-full bg-black hover:bg-zinc-900 text-white text-[11px] sm:text-xs uppercase tracking-wider font-semibold shadow-md transition-all active:scale-95 group"
          >
            <span>Customize in 3D</span>
            <ChevronRight className="w-3.5 sm:w-4 h-3.5 sm:h-4 text-zinc-400 group-hover:translate-x-0.5 group-hover:text-[#ed2690] transition-all" />
          </a>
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
        className="absolute right-3 sm:right-6 md:right-10 lg:right-14 xl:right-5 top-0 bottom-0 z-10 pointer-events-none select-none flex items-center justify-center py-10 sm:py-16 translate-y-6 sm:translate-y-10 md:translate-y-14"
        aria-hidden="true"
      >
        <div className="flex flex-row items-end gap-2 sm:gap-3 md:gap-4 lg:gap-5">
          {/* Secondary Line (Left / Inner): "umbrellas" in lowercase matching logo */}
          <div className="[writing-mode:vertical-rl] flex items-center justify-center">
            <span
              className={`text-xs sm:text-sm md:text-base lg:text-lg xl:text-2xl font-bold tracking-[0.5em] lowercase select-none transition-colors duration-300 ${
                currentBg.isDark ? "text-zinc-400" : "text-zinc-600"
              }`}
            >
              umbrellas
            </span>
          </div>

          {/* Primary Line (Right / Outer): "JYOTI" with infinite sequential #ed429c border-only fill */}
          <div className="[writing-mode:vertical-rl] flex items-center justify-center">
            <div className="relative inline-flex items-center text-6xl sm:text-7xl md:text-8xl lg:text-9xl xl:text-[11.5rem] uppercase font-bold tracking-[0.10em] select-none transition-all duration-300 leading-none">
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
