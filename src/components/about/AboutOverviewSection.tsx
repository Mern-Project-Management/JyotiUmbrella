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

interface AboutOverviewSectionProps {
  content?: {
    badge?: string;
    title?: string;
    description?: string;
    images?: string[];
    bullets?: string[];
  };
}

export default function AboutOverviewSection({ content }: AboutOverviewSectionProps = {}) {
  const mainImg = content?.images?.[0] || "/images/about/craftsman-portrait.jpg";
  const sideImg1 = content?.images?.[1] || "/images/about/craft-canopy.jpg";
  const sideImg2 = content?.images?.[2] || "/images/about/craft-handle.jpg";
  const bulletList =
    content?.bullets && content.bullets.length > 0
      ? content.bullets
      : [
          "Build trust through reliability",
          "Top-quality storm umbrellas",
          "Use eco-friendly canopy fabrics",
          "Create storm-resilient spaces",
          "Ensure customer satisfaction",
          "Certified wind & deluge defense",
        ];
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
      <section className="w-full pt-10 sm:pt-14 pb-10 sm:pb-14">
        <div className="w-full max-w-[1408px] mx-auto  md:px-12">
          <div className="backdrop-blur-xl rounded-3xl px-2 relative overflow-hidden">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              
              {/* Left Side: Images & Umbrella Shape & Watermark */}
              <div ref={imagesContainerRef} className="lg:col-span-6 flex flex-col justify-between">
                <div className="grid grid-cols-12 gap-3 sm:gap-4 items-center">
                  
                  {/* Two stacked craft cards on the left */}
                  <div className="col-span-4 flex flex-col gap-3 sm:gap-4">
                    <div className="fade-in-image relative aspect-[4/3] rounded-2xl overflow-hidden shadow-lg shadow-pink-300/40 border border-pink-200/80 group hover:shadow-xl hover:shadow-pink-400/40 transition-all duration-300">
                      <Image
                        src={sideImg1}
                        alt="Umbrella Canopy Precision Stitching"
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                    </div>
                    <div className="fade-in-image relative aspect-[4/3] rounded-2xl overflow-hidden shadow-lg shadow-pink-300/60 border border-pink-200/80 group hover:shadow-xl hover:shadow-pink-400/40 transition-all duration-300">
                      <Image
                        src={sideImg2}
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
                          src={mainImg}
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
                    JYOTI
                  </div>
                  <div
                    className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-black uppercase tracking-wider text-transparent select-none whitespace-nowrap opacity-65 leading-none"
                    style={{
                      WebkitTextStroke: "1.5px rgba(237, 38, 144, 0.22)",
                    }}
                  >
                    UMBRELLA
                  </div>
                </div>
              </div>

              {/* Right Side: Content, Quote, Feature Bullets & Mission */}
              <div className="lg:col-span-6 flex flex-col">
                {/* Top Badge */}
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-pink-50 border border-pink-100 text-[#ed2690] text-[12px] font-bold uppercase tracking-wider mb-6 sm:mb-8 w-fit">
                  <Sparkles className="w-3.5 h-3.5 fill-[#ed2690]" />
                  <span>{content?.badge || "About Us"}</span>
                </div>

                {/* Main Title */}
                <h2 className="text-2xl sm:text-3xl lg:text-3xl font-medium tracking-tight leading-[1.2] mb-3">
                  <AnimatedTextTitle
                    text={content?.title || "We Are Committed To Delivering High Quality Weather Defense"}
                    textColor="#18181b"
                    className="text-zinc-900"
                  />
                </h2>

                {/* Lead Description */}
                <p className="text-zinc-600 text-sm sm:text-md leading-relaxed mb-6 font-normal">
                  {content?.description ||
                    "Driven by purpose and engineering excellence, we craft storm-resilient umbrellas, stay rooted in innovation, and uphold five decades of master craftsmanship that define our journey forward."}
                </p>

               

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
               

              </div>

            </div>
          </div>
        </div>
      </section>
    </>
  );
}
