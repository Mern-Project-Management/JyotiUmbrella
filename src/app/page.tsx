"use client";

import { useRef, useState, useEffect } from "react";
import dynamic from "next/dynamic";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Navbar from "@/components/Navbar";
import VideoScrollHero from "@/components/sections/VideoScrollHero";
import ScrollStory from "@/components/sections/ScrollStory";
import ColorCustomizer from "@/components/sections/ColorCustomizer";
import TechSpecs from "@/components/sections/TechSpecs";
import CtaSection from "@/components/sections/CtaSection";
import Footer from "@/components/Footer";

gsap.registerPlugin(ScrollTrigger);

// Dynamically import Three.js canvas with SSR disabled
const UmbrellaCanvas = dynamic(
  () => import("@/components/canvas/UmbrellaCanvas"),
  { ssr: false }
);

export default function Home() {
  const scrollProgressRef = useRef<number>(0);
  const [currentColor, setCurrentColor] = useState<string>("#09090b");
  const [show3DCanvas, setShow3DCanvas] = useState<boolean>(false);

  const handleProgressChange = (progress: number) => {
    scrollProgressRef.current = progress;
  };

  useEffect(() => {
    // Only show 3D canvas when user scrolls down to the 3D story/customizer
    const storyTrigger = ScrollTrigger.create({
      trigger: "#story",
      start: "top 80%",
      end: "bottom top",
      onEnter: () => setShow3DCanvas(true),
      onEnterBack: () => setShow3DCanvas(true),
      onLeaveBack: () => setShow3DCanvas(false),
    });

    return () => {
      storyTrigger.kill();
    };
  }, []);

  return (
    <main className="relative min-h-screen bg-[#f3f3f3] text-zinc-950 selection:bg-[#ed2690] selection:text-white overflow-x-hidden">
      {/* 3D Umbrella Canvas (Smoothly reveals when reaching 3D Anatomy) */}
      <UmbrellaCanvas
        scrollProgressRef={scrollProgressRef}
        currentColor={currentColor}
        showCanvas={show3DCanvas}
      />

      {/* Navigation */}
      <Navbar />

      {/* 1. Hero Section: High-Tech Manufacturing Video Scroll Scrub */}
      <VideoScrollHero />

      {/* 2. Pinned 3D Scroll Journey (400vh scroll-tied 3D anatomy) */}
      <ScrollStory onProgressChange={handleProgressChange} />

      {/* 3. Real-Time 3D Color Studio */}
      <ColorCustomizer
        currentColor={currentColor}
        onSelectColor={setCurrentColor}
      />

      {/* 4. Engineering & Laboratory Specs */}
      <TechSpecs />

      {/* 5. Call to Action */}
      <CtaSection />

      {/* 6. Footer */}
      <Footer />
    </main>
  );
}
