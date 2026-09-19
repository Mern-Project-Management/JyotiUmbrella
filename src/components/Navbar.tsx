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
      const whoEl = document.getElementById("who-we-are");
      if (whoEl) {
        const rect = whoEl.getBoundingClientRect();
        setScrolled(rect.top <= 70);
      } else {
        setScrolled(window.scrollY > 800);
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
      <div className="w-full max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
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
        <nav className="hidden md:flex items-center gap-6 lg:gap-8 text-xs font-semibold tracking-wide uppercase text-zinc-800">
          <a
            href="#who-we-are"
            className="hover:text-black hover:underline underline-offset-4 decoration-[#ed2690] transition-all"
          >
            Who We Are
          </a>
          <a
            href="#product-categories"
            className="hover:text-black hover:underline underline-offset-4 decoration-[#ed2690] transition-all"
          >
            Categories
          </a>
          <a
            href="#our-brands"
            className="hover:text-black hover:underline underline-offset-4 decoration-[#ed2690] transition-all"
          >
            Brands
          </a>
          <a
            href="#why-choose-us"
            className="hover:text-black hover:underline underline-offset-4 decoration-[#ed2690] transition-all"
          >
            Why Us
          </a>
          <a
            href="#feature-products"
            className="hover:text-[#ed2690] transition-colors"
          >
            3D Studio
          </a>
          <a
            href="#blogs"
            className="hover:text-black hover:underline underline-offset-4 decoration-[#ed2690] transition-all"
          >
            Journal
          </a>
        </nav>

        {/* CTA Button */}
        <div className="hidden md:flex items-center gap-4">
          <a
            href="#feature-products"
            className="group relative inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold uppercase tracking-wider overflow-hidden bg-black hover:bg-zinc-900 text-white border border-black shadow-sm transition-all duration-300 active:scale-95 cursor-pointer"
          >
            <Sparkles className="w-3.5 h-3.5 text-[#ed2690]" />
            <span>Explore 3D</span>
            <ChevronRight className="w-3.5 h-3.5 text-zinc-400 group-hover:translate-x-0.5 group-hover:text-[#ed2690] transition-all" />
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden p-2 text-black cursor-pointer"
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
            href="#who-we-are"
            onClick={() => setMobileMenuOpen(false)}
            className="block text-zinc-700 hover:text-black py-2 font-medium"
          >
            Who We Are
          </a>
          <a
            href="#product-categories"
            onClick={() => setMobileMenuOpen(false)}
            className="block text-zinc-700 hover:text-black py-2 font-medium"
          >
            Product Categories
          </a>
          <a
            href="#our-brands"
            onClick={() => setMobileMenuOpen(false)}
            className="block text-zinc-700 hover:text-black py-2 font-medium"
          >
            Our Brands
          </a>
          <a
            href="#why-choose-us"
            onClick={() => setMobileMenuOpen(false)}
            className="block text-zinc-700 hover:text-black py-2 font-medium"
          >
            Why Choose Us
          </a>
          <a
            href="#feature-products"
            onClick={() => setMobileMenuOpen(false)}
            className="block text-[#ed2690] py-2 font-medium"
          >
            3D Feature Products
          </a>
          <a
            href="#blogs"
            onClick={() => setMobileMenuOpen(false)}
            className="block text-zinc-700 hover:text-black py-2 font-medium"
          >
            Storm Journal
          </a>
          <a
            href="#cta"
            onClick={() => setMobileMenuOpen(false)}
            className="block text-zinc-900 font-bold py-2"
          >
            Inquire / Catalog
          </a>
        </div>
      )}
    </header>
  );
}
