"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ShieldCheck,
  Gem,
  Sparkles,
  Settings,
  Leaf,
  Headphones,
} from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

// 6 features mapped across video duration (each occupies 1/6 of total duration)
const FEATURES = [
  {
    icon: ShieldCheck,
    title: "Reliable Protection",
    description:
      "Engineered to provide dependable protection against rain, wind and changing weather.",
    segment: 0, // 0/6 → 1/6 of video
    accent: "#60a5fa",
  },
  {
    icon: Gem,
    title: "Premium Materials",
    description:
      "Carefully selected fabrics, frames, handles and components for lasting performance.",
    segment: 1,
    accent: "#a78bfa",
  },
  {
    icon: Sparkles,
    title: "Modern Design",
    description:
      "Contemporary silhouettes and refined finishes that complement modern lifestyles.",
    segment: 2,
    accent: "#f472b6",
  },
  {
    icon: Settings,
    title: "Precision Engineering",
    description:
      "Thoughtful construction and quality-focused manufacturing across every component.",
    segment: 3,
    accent: "#34d399",
  },
  {
    icon: Leaf,
    title: "Responsible Approach",
    description:
      "We continuously explore better materials, processes and packaging for a more responsible future.",
    segment: 4,
    accent: "#4ade80",
  },
  {
    icon: Headphones,
    title: "Customer Support",
    description:
      "Dedicated support to help customers select the right umbrella for their needs.",
    segment: 5,
    accent: "#fb923c",
  },
];

export default function WhyChooseUsSection() {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const targetProgressRef = useRef<number>(0);
  const currentProgressRef = useRef<number>(0);
  const rafRef = useRef<number>(0);
  const [progress, setProgress] = useState(0);

  // ── Smooth RAF lerp loop: drives video.currentTime ───────────────────────────
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

    const tick = () => {
      const duration = video.duration;
      if (duration && isFinite(duration)) {
        const diff = targetProgressRef.current - currentProgressRef.current;
        if (Math.abs(diff) > 0.0003) {
          currentProgressRef.current = lerp(currentProgressRef.current, targetProgressRef.current, 0.12);
        } else {
          currentProgressRef.current = targetProgressRef.current;
        }
        const newTime = currentProgressRef.current * duration;
        // Only update if meaningfully different (avoids redundant seeks)
        if (Math.abs(video.currentTime - newTime) > 0.01) {
          video.currentTime = newTime;
        }
        setProgress(currentProgressRef.current);
      }
      rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafRef.current);
  }, []);

  // ── Unlock video for seeking, then set up GSAP pin + scrub ──────────────────
  useEffect(() => {
    const wrapper = wrapperRef.current;
    const video = videoRef.current;
    if (!wrapper || !video) return;

    const isMobile = window.innerWidth < 768;
    let trigger: ReturnType<typeof ScrollTrigger.create> | undefined;

    const setupTrigger = () => {
      trigger = ScrollTrigger.create({
        trigger: wrapper,
        start: "top top",
        end: isMobile ? "+=2400" : "+=3600",
        pin: true,
        pinSpacing: true,
        anticipatePin: 1,
        scrub: 1,
        onUpdate: (self) => {
          targetProgressRef.current = self.progress;
        },
      });
    };

    // ── KEY FIX: play→pause unlocks seeking in all browsers ──────────────────
    const unlock = () => {
      video.muted = true;
      // play() returns a Promise; catch to suppress DOMException on some browsers
      const playPromise = video.play();
      if (playPromise !== undefined) {
        playPromise
          .then(() => {
            video.pause();
            video.currentTime = 0;
            setupTrigger();
          })
          .catch(() => {
            // play() rejected (e.g. strict autoplay policy) — still set up trigger
            setupTrigger();
          });
      } else {
        video.pause();
        video.currentTime = 0;
        setupTrigger();
      }
    };

    if (video.readyState >= 3) {
      // HAVE_FUTURE_DATA or better — safe to seek immediately
      unlock();
    } else {
      video.addEventListener("canplay", unlock, { once: true });
    }

    return () => {
      trigger?.kill();
      video.removeEventListener("canplay", unlock);
    };
  }, []);


  // ── Derive active feature from progress ─────────────────────────────────────
  const activeFeatureIndex = Math.min(
    Math.floor(progress * FEATURES.length),
    FEATURES.length - 1
  );

  // Progress within the current feature segment (0–1)
  const segmentProgress =
    (progress * FEATURES.length) - activeFeatureIndex;

  return (
    <>
      {/* ── Top dark intro spacer ──────────────────────────────────────────────── */}
      <div className="w-full bg-[#050505] py-20 sm:py-28 flex flex-col items-center justify-center border-t border-zinc-800/60">
        <div className="text-[10px] font-mono tracking-[0.3em] uppercase text-zinc-500 mb-5 flex items-center gap-3">
          <span className="w-8 h-px bg-zinc-700" />
          <span>04 — Why Choose Us</span>
          <span className="w-8 h-px bg-zinc-700" />
        </div>
        <h2 className="text-4xl sm:text-6xl lg:text-7xl font-light tracking-tight text-white leading-[1.04] text-center mb-4">
          Built for Weather.{" "}
          <strong className="font-bold bg-gradient-to-r from-white via-zinc-300 to-zinc-500 bg-clip-text text-transparent">
            Designed for Life.
          </strong>
        </h2>
        <p className="text-sm sm:text-base text-zinc-500 font-light max-w-lg text-center leading-relaxed mt-2 px-6">
          Scroll to explore every reason Jyoti Umbrellas stand apart from the rest.
        </p>
        {/* Scroll cue */}
        <div className="mt-10 flex flex-col items-center gap-2 animate-bounce">
          <span className="text-[10px] font-mono tracking-widest uppercase text-zinc-600">
            Scroll
          </span>
          <div className="w-px h-8 bg-gradient-to-b from-zinc-500 to-transparent" />
        </div>
      </div>

      {/* ── Pinned scroll video wrapper ────────────────────────────────────────── */}
      <div
        ref={wrapperRef}
        id="why-choose-us"
        className="relative w-full h-screen overflow-hidden"
        style={{ background: "#000" }}
      >
        {/* Full-screen video — paused, scrubbed via currentTime */}
        <video
          ref={videoRef}
          src="/Why_Choose_Us.mp4"
          className="absolute inset-0 w-full h-full object-cover pointer-events-none"
          style={{ zIndex: 1 }}
          muted
          playsInline
          preload="auto"
        />

        {/* Dark vignette for legibility */}
        <div
          className="absolute inset-0 pointer-events-none z-10"
          style={{
            background:
              "radial-gradient(ellipse 90% 80% at 50% 50%, transparent 30%, rgba(0,0,0,0.55) 100%), linear-gradient(to bottom, rgba(0,0,0,0.4) 0%, transparent 20%, transparent 72%, rgba(0,0,0,0.65) 100%)",
          }}
        />

        {/* ── Section label top-left ───────────────────────────────────────────── */}
        <div className="absolute top-8 left-8 z-30 flex items-center gap-3">
          <span className="w-6 h-px bg-white/30" />
          <span className="text-[10px] font-mono tracking-[0.25em] uppercase text-white/40">
            Why Choose Us
          </span>
        </div>

        {/* ── Progress bar bottom ──────────────────────────────────────────────── */}
        <div className="absolute bottom-0 left-0 right-0 z-30 h-[2px] bg-white/10">
          <div
            className="h-full bg-white/60 transition-none"
            style={{ width: `${progress * 100}%` }}
          />
          {/* Segment dividers */}
          {FEATURES.map((_, i) => (
            <div
              key={i}
              className="absolute top-0 h-full w-px bg-white/20"
              style={{ left: `${((i + 1) / FEATURES.length) * 100}%` }}
            />
          ))}
        </div>

        {/* ── Step dots — right side ───────────────────────────────────────────── */}
        <div className="absolute right-8 top-1/2 -translate-y-1/2 z-30 flex flex-col gap-4">
          {FEATURES.map((feat, i) => {
            const isActive = i === activeFeatureIndex;
            const isPast = i < activeFeatureIndex;
            return (
              <div key={i} className="flex items-center gap-2 justify-end">
                <span
                  className={`hidden sm:block text-[9px] font-mono tracking-widest uppercase transition-all duration-500 ${
                    isActive ? "opacity-100" : "opacity-0"
                  }`}
                  style={{ color: isActive ? feat.accent : undefined }}
                >
                  {feat.title}
                </span>
                <div
                  className="rounded-full transition-all duration-500 shrink-0"
                  style={{
                    width: isActive ? 10 : 6,
                    height: isActive ? 10 : 6,
                    background: isActive
                      ? feat.accent
                      : isPast
                      ? "rgba(255,255,255,0.45)"
                      : "rgba(255,255,255,0.12)",
                    boxShadow: isActive ? `0 0 12px ${feat.accent}` : "none",
                  }}
                />
              </div>
            );
          })}
        </div>

        {/* ── Feature card overlays (alternate left / right) ──────────────────── */}
        {FEATURES.map((feat, i) => {
          const isActive = i === activeFeatureIndex;
          const Icon = feat.icon;
          const isLeft = i % 2 === 0;

          return (
            <div
              key={i}
              className="absolute z-20 pointer-events-none"
              style={{
                bottom: "clamp(60px, 10vh, 120px)",
                left: isLeft ? "clamp(24px, 5vw, 80px)" : undefined,
                right: !isLeft ? "clamp(80px, 8vw, 140px)" : undefined,
                maxWidth: "min(400px, 88vw)",
                transition:
                  "opacity 0.5s cubic-bezier(0.4,0,0.2,1), transform 0.5s cubic-bezier(0.4,0,0.2,1)",
                opacity: isActive ? 1 : 0,
                transform: isActive ? "translateY(0px)" : "translateY(18px)",
              }}
            >
              <div
                className="rounded-2xl p-6 sm:p-7 backdrop-blur-2xl border"
                style={{
                  background: "rgba(8,8,8,0.78)",
                  borderColor: isActive ? `${feat.accent}50` : "rgba(255,255,255,0.07)",
                  boxShadow: isActive
                    ? `0 0 48px ${feat.accent}1a, 0 24px 72px rgba(0,0,0,0.55)`
                    : "none",
                }}
              >
                {/* Icon + index label */}
                <div className="flex items-center gap-3 mb-4">
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                    style={{
                      background: `${feat.accent}1a`,
                      border: `1px solid ${feat.accent}40`,
                    }}
                  >
                    <Icon className="w-5 h-5" style={{ color: feat.accent }} />
                  </div>
                  <span
                    className="text-[10px] font-mono tracking-[0.2em] uppercase font-semibold"
                    style={{ color: feat.accent }}
                  >
                    0{i + 1} / 06
                  </span>
                </div>

                <h3 className="text-xl sm:text-2xl font-bold text-white mb-2 tracking-tight leading-tight">
                  {feat.title}
                </h3>
                <p className="text-sm text-zinc-400 leading-relaxed font-normal">
                  {feat.description}
                </p>

                {/* Mini progress bar for this feature segment */}
                <div className="mt-5 h-[2px] bg-white/10 rounded-full overflow-hidden">
                  <div
                    className="h-full rounded-full transition-none"
                    style={{
                      width: isActive ? `${segmentProgress * 100}%` : "0%",
                      background: `linear-gradient(90deg, ${feat.accent}88, ${feat.accent})`,
                    }}
                  />
                </div>
              </div>
            </div>
          );
        })}

        {/* ── Scroll hint (visible only at start) ─────────────────────────────── */}
        <div
          className="absolute inset-x-0 bottom-10 z-20 flex flex-col items-center gap-1 pointer-events-none transition-all duration-700"
          style={{ opacity: progress < 0.03 ? 1 : 0 }}
        >
          <span className="text-[10px] font-mono tracking-widest uppercase text-white/40">
            Scroll to explore
          </span>
          <svg
            className="w-4 h-4 text-white/30 animate-bounce"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={1.5}
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
          </svg>
        </div>
      </div>

      {/* ── Bottom dark outro spacer ───────────────────────────────────────────── */}
      <div className="w-full bg-[#050505] py-20 sm:py-28 border-b border-zinc-800/60">
        <div className="max-w-5xl mx-auto px-6 w-full">
          <p className="text-[10px] font-mono tracking-[0.3em] uppercase text-zinc-600 mb-10 text-center flex items-center justify-center gap-3">
            <span className="w-8 h-px bg-zinc-700" />
            Everything in one umbrella
            <span className="w-8 h-px bg-zinc-700" />
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 sm:gap-6">
            {FEATURES.map((feat, i) => {
              const Icon = feat.icon;
              return (
                <div
                  key={i}
                  className="group rounded-2xl p-5 border border-zinc-800 bg-zinc-900/60 hover:border-zinc-600 transition-all duration-300"
                >
                  <div
                    className="w-9 h-9 rounded-xl flex items-center justify-center mb-4"
                    style={{
                      background: `${feat.accent}18`,
                      border: `1px solid ${feat.accent}33`,
                    }}
                  >
                    <Icon className="w-4 h-4" style={{ color: feat.accent }} />
                  </div>
                  <h4 className="text-sm font-bold text-white mb-1 group-hover:text-zinc-100 transition-colors">
                    {feat.title}
                  </h4>
                  <p className="text-[11px] text-zinc-500 leading-relaxed font-normal">
                    {feat.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </>
  );
}

