"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { Sparkles, Target } from "lucide-react";
import AnimatedTextTitle from "./AnimatedTextTitle";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export default function AboutOverviewSection() {
  const imagesContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = imagesContainerRef.current;
    if (!el) return;

    const imgElements = el.querySelectorAll(".fade-in-image");
    if (!imgElements.length) return;

    const ctx = gsap.context(() => {
      const animateImages = () => {
        gsap.fromTo(
          imgElements,
          {
            opacity: 0,
            y: 35,
            scale: 0.96,
          },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.85,
            ease: "power2.out",
            stagger: 0.18,
            overwrite: "auto",
          }
        );
      };

      ScrollTrigger.create({
        trigger: el,
        start: "top 85%",
        onEnter: animateImages,
        onEnterBack: animateImages,
      });
    }, imagesContainerRef);

    return () => ctx.revert();
  }, []);

  return (
    <>
      {/* SVG Clip Path Definition for Authentic Umbrella Canopy Silhouette */}
      <svg className="absolute w-0 h-0 pointer-events-none" aria-hidden="true">
        <defs>
          <clipPath id="umbrella-shape-clip" clipPathUnits="objectBoundingBox">
            <path d="M 0.50,0.04 C 0.68,0.04 0.86,0.22 0.98,0.86 C 0.87,0.74 0.81,0.74 0.74,0.82 C 0.63,0.70 0.57,0.70 0.50,0.78 C 0.43,0.70 0.37,0.70 0.26,0.82 C 0.19,0.74 0.13,0.74 0.02,0.86 C 0.14,0.22 0.32,0.04 0.50,0.04 Z" />
          </clipPath>
        </defs>
      </svg>

      {/* Company Overview Section (Theme-friendly with Umbrella Silhouette & Custom Branding) */}
      <section className="w-full mb-[30px] lg:mb-[50px]">
        <div className="w-full max-w-[1408px] mx-auto px-6 md:px-12">
          <div className="backdrop-blur-xl rounded-3xl py-2 sm:py-4 relative overflow-hidden">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              
              {/* Left Side: Images & Umbrella Shape & Watermark */}
              <div ref={imagesContainerRef} className="lg:col-span-6 flex flex-col justify-between">
                <div className="grid grid-cols-12 gap-3 sm:gap-4 items-center">
                  
                  {/* Two stacked craft cards on the left */}
                  <div className="col-span-4 flex flex-col gap-3 sm:gap-4">
                    <div className="fade-in-image relative aspect-[4/3] rounded-2xl overflow-hidden shadow-lg shadow-pink-300/40 border border-pink-200/80 group hover:shadow-xl hover:shadow-pink-400/40 transition-all duration-300">
                      <Image
                        src="/images/about/craft-canopy.jpg"
                        alt="Umbrella Canopy Precision Stitching"
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                    </div>
                    <div className="fade-in-image relative aspect-[4/3] rounded-2xl overflow-hidden shadow-lg shadow-pink-300/60 border border-pink-200/80 group hover:shadow-xl hover:shadow-pink-400/40 transition-all duration-300">
                      <Image
                        src="/images/about/craft-handle.jpg"
                        alt="Handcrafted Umbrella Handle Inspection"
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                    </div>
                  </div>

                  {/* Umbrella Cutout Card (Authentic Umbrella Canopy Dome & Handle) */}
                  <div className="fade-in-image col-span-8 flex pb-3 sm:pb-0 flex-col items-center justify-center relative">
                    {/* Ambient background glow */}
                    <div className="absolute inset-0 bg-gradient-to-tr from-[#ed2690]/20 via-pink-100/30 to-transparent rounded-full blur-2xl pointer-events-none" />

                    <div className="relative w-full max-w-[340px] sm:max-w-[380px] aspect-[1/0.95] flex items-center justify-center">
                      {/* Metallic Umbrella Ferrule Top Pin */}
                      <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 w-3 h-5 flex flex-col items-center z-20 pointer-events-none">
                        <div className="w-1 h-2 bg-gradient-to-t from-zinc-700 to-zinc-900 rounded-t-full" />
                        <div className="w-2.5 h-3 bg-gradient-to-b from-[#e12e8b] via-zinc-800 to-zinc-900 rounded-xs shadow-md border-t border-[#886968]/50" />
                      </div>

                      {/* Umbrella Silhouette Masked Image (Fully Covering Canopy) */}
                      <div
                        className="relative w-full h-full overflow-hidden transition-transform duration-500 hover:scale-[1.02]"
                        style={{
                          clipPath: "url(#umbrella-shape-clip)",
                          WebkitClipPath: "url(#umbrella-shape-clip)",
                        }}
                      >
                        <Image
                          src="/images/about/craftsman-portrait.jpg"
                          alt="Jyoti Umbrella Master Craftsman & Production Lead"
                          fill
                          priority
                          className="object-contain   object-center scale-150"
                        />
                      </div>

                      {/* Crisp SVG Umbrella Overlay with Outer Rim & Rib Tips */}
                      <svg
                        viewBox="0 0 100 100"
                        preserveAspectRatio="none"
                        className="absolute inset-0 w-full h-full pointer-events-none z-10"
                      >
                        {/* Outer Umbrella Canopy Rim */}
                        <path
                          d="M 50,4 C 68,4 86,22 98,86 C 87,74 81,74 74,82 C 63,70 57,70 50,78 C 43,70 37,70 26,82 C 19,74 13,74 2,86 C 14,22 32,4 50,4 Z"
                          fill="none"
                          stroke="#e951a2ff"
                          strokeWidth="1.8"
                          strokeLinejoin="round"
                          strokeLinecap="round"
                        />

                        {/* Rib Tips Dots */}
                        <circle cx="2" cy="86" r="1.2" fill="#2b2829ff" />
                        <circle cx="26" cy="82" r="1.2" fill="#2b2829ff" />
                        <circle cx="50" cy="78" r="1.2" fill="#2b2829ff" />
                        <circle cx="74" cy="82" r="1.2" fill="#2b2829ff" />
                        <circle cx="98" cy="86" r="1.2" fill="#2b2829ff" />
                      </svg>

                      {/* Center Shaft & Classic J-Handle in Solid Black */}
                      <div className="absolute top-[76%] left-1/2 -translate-x-1/2 flex flex-col items-center pointer-events-none z-20">
                        <div className="w-1.5 h-12 bg-black shadow-xs" />
                        <svg
                          viewBox="0 0 28 28"
                          className="w-7 h-7 text-black fill-none stroke-current stroke-[3.5] -mt-1"
                        >
                          <path d="M 14,0 L 14,14 C 14,20 10,24 5,24 C 2,24 1,21 1,17" />
                        </svg>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Large Outlined JYOTI UMBRELLA Watermark */}
                <div className="mt-6 sm:mt-8 pb-1 select-none pointer-events-none">
                  <div
                    className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-black uppercase tracking-wider text-transparent select-none whitespace-nowrap opacity-65 leading-none"
                    style={{
                      WebkitTextStroke: "1.5px rgba(237, 38, 144, 0.22)",
                    }}
                  >
                    JYOTI UMBRELLA
                  </div>
                </div>
              </div>

              {/* Right Side: Content, Quote, Feature Bullets & Mission */}
              <div className="lg:col-span-6 flex flex-col">
                {/* Top Badge */}
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-pink-50 border border-pink-100 text-[#ed2690] text-xs font-bold uppercase tracking-wider mb-4 w-fit">
                  <Sparkles className="w-3.5 h-3.5 fill-[#ed2690]" />
                  <span>About Us</span>
                </div>

                {/* Main Title */}
                <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight leading-[1.2] mb-3">
                  <AnimatedTextTitle
                    text="We Are Committed To Delivering"
                    textColor="#18181b"
                    className="text-zinc-900"
                  />{" "}
                  <br className="hidden sm:inline" />
                  <AnimatedTextTitle
                    text="High Quality Weather Defense"
                    textColor="#ed2690"
                    delay={0.4}
                    className="text-[#ed2690]"
                  />
                </h2>

                {/* Lead Description */}
                <p className="text-zinc-600 text-sm sm:text-base leading-relaxed mb-6 font-normal">
                  Driven by purpose and engineering excellence, we craft storm-resilient umbrellas,
                  stay rooted in innovation, and uphold five decades of master craftsmanship that
                  define our journey forward.
                </p>

                {/* Leadership Quote Card */}
                <div className="bg-white/85 backdrop-blur-md rounded-2xl p-4 sm:p-5 border border-[#dfd2c4]/80 shadow-sm mb-6">
                  <div className="flex items-start gap-3.5">
                    <div className="relative w-12 h-12 rounded-full overflow-hidden ring-2 ring-[#ed2690]/30 flex-shrink-0 shadow-xs">
                      <Image
                        src="/images/about/craftsman-portrait.jpg"
                        alt="Mr. Gajendra Choubisa"
                        fill
                        className="object-cover [object-position:50%_15%]"
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <h4 className="text-sm font-bold text-zinc-900 mb-1">
                        Inspiring Growth and Innovation
                      </h4>
                      <p className="text-xs text-zinc-600 leading-relaxed italic mb-2">
                        &ldquo;It&apos;s an honor to stand before you today as we reflect on our journey and envision the path ahead.&rdquo;
                      </p>
                      <div className="text-xs">
                        <span className="font-bold text-zinc-900">Our CEO </span>
                        <span className="font-bold text-[#ed2690]">Mr. Gajendra Choubisa</span>
                        <p className="text-[11px] text-zinc-500 mt-0.5">
                          Let&apos;s continue to dream big, act boldly — Thank you.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* 2-Column Diamond Checklist */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5 mb-6 text-xs sm:text-[13px] text-zinc-700 font-medium">
                  <div className="flex items-center gap-2">
                    <span className="text-[#ed2690] text-sm leading-none flex-shrink-0">✦</span>
                    <span>Build trust through reliability</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-[#ed2690] text-sm leading-none flex-shrink-0">✦</span>
                    <span>Top-quality storm umbrellas</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-[#ed2690] text-sm leading-none flex-shrink-0">✦</span>
                    <span>Use eco-friendly canopy fabrics</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-[#ed2690] text-sm leading-none flex-shrink-0">✦</span>
                    <span>Create storm-resilient spaces</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-[#ed2690] text-sm leading-none flex-shrink-0">✦</span>
                    <span>Ensure customer satisfaction</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-[#ed2690] text-sm leading-none flex-shrink-0">✦</span>
                    <span>Certified wind & deluge defense</span>
                  </div>
                </div>

                {/* Mission & Vision Row */}
                <div className="flex items-center gap-3 pt-4 border-t border-[#dfd2c4]/70">
                  <div className="w-10 h-10 rounded-full bg-pink-50 border border-pink-100 flex items-center justify-center text-[#ed2690] flex-shrink-0 shadow-xs">
                    <Target className="w-5 h-5" />
                  </div>
                  <div>
                    <h5 className="text-xs sm:text-sm font-bold text-zinc-900">
                      Our Mission & Vision
                    </h5>
                    <p className="text-[11px] sm:text-xs text-zinc-500 leading-normal">
                      Delivering exceptional storm defense umbrellas to protect and empower every journey.
                    </p>
                  </div>
                </div>

              </div>

            </div>
          </div>
        </div>
      </section>
    </>
  );
}
