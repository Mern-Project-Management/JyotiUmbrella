"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { Sparkles, ChevronRight, Menu, X } from "lucide-react";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // The video is complete only when the user scrolls past the pinned video container
      const storyEl = document.getElementById("story");
      if (storyEl) {
        const rect = storyEl.getBoundingClientRect();
        // Only show navbar bg when the story section enters the viewport (video complete)
        setScrolled(rect.top <= 70);
      } else {
        setScrolled(window.scrollY > 1600);
      }
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 py-3 ${
        scrolled
          ? "bg-white/95 backdrop-blur-md border-b border-zinc-200/80 shadow-sm text-zinc-900"
          : "bg-transparent border-transparent text-black"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
        {/* Brand Logo - Increased size with zero py */}
        <a
          href="#"
          className="flex items-center py-0 group transition-transform duration-300 hover:opacity-90 active:scale-95"
          aria-label="Jyoti Umbrellas Home"
        >
          <Image
            src="/logo.png"
            alt="Jyoti Umbrellas"
            width={2048}
            height={1116}
            priority
            className="h-[40px] sm:h-[46px] md:h-[54px] lg:h-[60px] w-auto object-contain transition-transform duration-300 group-hover:scale-105"
          />
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8 text-xs font-semibold tracking-wide uppercase text-zinc-800">
          <a
            href="#hero-video"
            className="hover:text-black hover:underline underline-offset-4 decoration-[#ed2690] transition-all"
          >
            Product Anatomy
          </a>
          <a
            href="#story"
            className="hover:text-black hover:underline underline-offset-4 decoration-[#ed2690] transition-all"
          >
            3D Showcase
          </a>
          <a
            href="#specs"
            className="hover:text-black hover:underline underline-offset-4 decoration-[#ed2690] transition-all"
          >
            Engineering Specs
          </a>
          <a
            href="#customizer"
            className="hover:text-[#ed2690] transition-colors"
          >
            Color Studio
          </a>
        </nav>

        {/* CTA Button */}
        <div className="hidden md:flex items-center gap-4">
          <a
            href="#customizer"
            className="group relative inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold uppercase tracking-wider overflow-hidden bg-black hover:bg-zinc-900 text-white border border-black shadow-sm transition-all duration-300 active:scale-95"
          >
            <Sparkles className="w-3.5 h-3.5 text-[#ed2690]" />
            <span>Customize 3D</span>
            <ChevronRight className="w-3.5 h-3.5 text-zinc-400 group-hover:translate-x-0.5 group-hover:text-[#ed2690] transition-all" />
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden p-2 text-black"
          aria-label="Toggle menu"
        >
          {mobileMenuOpen ? (
            <X className="w-6 h-6 text-black" />
          ) : (
            <Menu className="w-6 h-6 text-black" />
          )}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white/95 backdrop-blur-xl border-b border-zinc-200 px-6 py-6 space-y-4 text-center shadow-lg text-zinc-900">
          <a
            href="#hero-video"
            onClick={() => setMobileMenuOpen(false)}
            className="block text-zinc-700 hover:text-black py-2 font-medium"
          >
            Product Anatomy
          </a>
          <a
            href="#story"
            onClick={() => setMobileMenuOpen(false)}
            className="block text-zinc-700 hover:text-black py-2 font-medium"
          >
            3D Showcase
          </a>
          <a
            href="#specs"
            onClick={() => setMobileMenuOpen(false)}
            className="block text-zinc-700 hover:text-black py-2 font-medium"
          >
            Engineering Specs
          </a>
          <a
            href="#customizer"
            onClick={() => setMobileMenuOpen(false)}
            className="block text-[#ed2690] py-2 font-medium"
          >
            Color Studio
          </a>
        </div>
      )}
    </header>
  );
}
