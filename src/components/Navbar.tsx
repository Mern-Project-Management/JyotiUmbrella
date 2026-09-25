"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { Sparkles, ChevronRight, Menu, X, ChevronDown } from "lucide-react";
import { PRODUCT_CATEGORIES } from "@/data/productCategoriesData";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [moreInfoDropdownOpen, setMoreInfoDropdownOpen] = useState(false);
  const [productsDropdownOpen, setProductsDropdownOpen] = useState(false);
  const [isHomePage, setIsHomePage] = useState(false);

  useEffect(() => {
    // Check if current page is home page
    setIsHomePage(window.location.pathname === '/');
    
    const handleScroll = () => {
      // Keep navbar transparent while inside the fullscreen precision timeline section
      const timelineEl = document.getElementById("precision-timeline-fullscreen");
      if (timelineEl) {
        const rect = timelineEl.getBoundingClientRect();
        if (rect.top <= 70 && rect.bottom >= 70) {
          setScrolled(false);
          return;
        }
      }

      if (isHomePage) {
        // Original behavior for home page
        const whoEl = document.getElementById("who-we-are");
        if (whoEl) {
          const rect = whoEl.getBoundingClientRect();
          setScrolled(rect.top <= 70);
        } else {
          setScrolled(window.scrollY > 800);
        }
      } else {
        // For all other pages: white navbar after 10% scroll
        const scrollPercentage = (window.scrollY / window.innerHeight) * 100;
        setScrolled(scrollPercentage > 10);
      }
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, [isHomePage]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 py-3 ${
        scrolled
          ? "bg-white/95 backdrop-blur-md border-b border-zinc-200/80 shadow-sm text-zinc-900"
          : "bg-transparent border-transparent text-black"
      }`}
    >
      <div className="w-full max-w-[1408px] mx-auto px-6 md:px-12 flex items-center justify-between">
        {/* Brand Logo - Increased size with zero py */}
        <a
          href="/"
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
          <Link
            href="/about-us"
            className="hover:text-black hover:underline underline-offset-4 decoration-[#ed2690] transition-all"
          >
            About Us
          </Link>
          
          {/* Products Dropdown */}
          <div
            className="relative group"
            onMouseEnter={() => setProductsDropdownOpen(true)}
            onMouseLeave={() => setProductsDropdownOpen(false)}
          >
            <Link
              href="/products"
              className="flex items-center gap-1 hover:text-black hover:underline underline-offset-4 decoration-[#ed2690] transition-all"
            >
              Products
              <ChevronDown className="w-3.5 h-3.5 transition-transform duration-200 group-hover:rotate-180" />
            </Link>
            <div
              className={`absolute top-full left-0 mt-2 w-80 bg-white/95 backdrop-blur-xl border border-zinc-200 rounded-2xl shadow-2xl overflow-hidden transition-all duration-300 ease-out origin-top ${
                productsDropdownOpen 
                  ? 'opacity-100 visible scale-100 translate-y-0' 
                  : 'opacity-0 invisible scale-95 -translate-y-2'
              }`}
            >
              <div className="p-2 max-h-[400px] overflow-y-auto scrollbar-thin scrollbar-thumb-zinc-300 scrollbar-track-transparent">
                <Link
                  href="/products"
                  className="block px-4 py-3 hover:bg-zinc-50 rounded-lg transition-all text-sm font-semibold text-zinc-900 hover:text-[#ed2690] border-b border-zinc-100 mb-2"
                >
                  All Categories →
                </Link>
                {PRODUCT_CATEGORIES.map((category) => (
                  <Link
                    key={category.id}
                    href={`/products/${category.slug}`}
                    className="block px-4 py-2.5 hover:bg-zinc-50 rounded-lg transition-all group/item"
                  >
                    <div className="flex items-center gap-3">
                      <div 
                        className="w-2 h-2 rounded-full flex-shrink-0"
                        style={{ backgroundColor: category.theme.color }}
                      />
                      <div className="flex-1 min-w-0">
                        <div className="text-sm font-medium text-zinc-900 group-hover/item:text-[#ed2690] transition-colors truncate">
                          {category.name}
                        </div>
                        <div className="text-xs text-zinc-500 truncate">{category.tag}</div>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </div>

          <Link
            href="/brands"
            className="hover:text-black hover:underline underline-offset-4 decoration-[#ed2690] transition-all"
          >
            Brands
          </Link>

          <Link
            href="/manufacturing"
            className="hover:text-black hover:underline underline-offset-4 decoration-[#ed2690] transition-all"
          >
            Manufacturing
          </Link>
          
          <Link
            href="/blogs"
            className="hover:text-black hover:underline underline-offset-4 decoration-[#ed2690] transition-all"
          >
            Blogs
          </Link>

          <Link
            href="/contact-us"
            className="hover:text-black hover:underline underline-offset-4 decoration-[#ed2690] transition-all"
          >
            Contact Us
          </Link>
          
          {/* More Info Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setMoreInfoDropdownOpen(true)}
            onMouseLeave={() => setMoreInfoDropdownOpen(false)}
          >
            <button className="flex items-center gap-1 hover:text-black hover:underline underline-offset-4 decoration-[#ed2690] transition-all">
              More Info
              <ChevronDown className="w-3.5 h-3.5" />
            </button>
            {moreInfoDropdownOpen && (
              <div className="absolute top-full right-0 mt-2 w-64 bg-white border border-zinc-200 rounded-xl shadow-xl z-50 overflow-hidden">
                <Link
                  href="/corporate-solutions"
                  className="block px-4 py-3 hover:bg-zinc-50 hover:text-[#ed2690] transition-colors border-b border-zinc-100"
                >
                  Corporate Solutions
                </Link>
                <Link
                  href="/india-presence"
                  className="block px-4 py-3 hover:bg-zinc-50 hover:text-[#ed2690] transition-colors border-b border-zinc-100"
                >
                  India Presence
                </Link>
                <Link
                  href="/customize-umbrella"
                  className="block px-4 py-3 hover:bg-zinc-50 hover:text-[#ed2690] transition-colors"
                >
                  Customize Umbrella
                </Link>
              </div>
            )}
          </div>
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
        <div className="md:hidden bg-white/95 backdrop-blur-xl border-b border-zinc-200 px-6 py-6 space-y-3 text-left shadow-lg text-zinc-900">
          <Link
            href="/about-us"
            onClick={() => setMobileMenuOpen(false)}
            className="block text-zinc-700 hover:text-black py-2 font-medium"
          >
            About Us
          </Link>
          
          <Link
            href="/products"
            onClick={() => setMobileMenuOpen(false)}
            className="block text-zinc-700 hover:text-black py-2 font-medium"
          >
            Products
          </Link>

          <Link
            href="/brands"
            onClick={() => setMobileMenuOpen(false)}
            className="block text-zinc-700 hover:text-black py-2 font-medium"
          >
            Brands
          </Link>

          <Link
            href="/manufacturing"
            onClick={() => setMobileMenuOpen(false)}
            className="block text-zinc-700 hover:text-black py-2 font-medium"
          >
            Manufacturing
          </Link>

          <Link
            href="/blogs"
            onClick={() => setMobileMenuOpen(false)}
            className="block text-zinc-700 hover:text-black py-2 font-medium"
          >
            Blogs
          </Link>

          <Link
            href="/contact-us"
            onClick={() => setMobileMenuOpen(false)}
            className="block text-zinc-700 hover:text-black py-2 font-medium"
          >
            Contact Us
          </Link>
          
          <div className="border-t border-zinc-200 pt-2">
            <div className="text-xs uppercase tracking-wider text-zinc-500 font-bold mb-2 px-2">
              More Info
            </div>
            <Link
              href="/corporate-solutions"
              onClick={() => setMobileMenuOpen(false)}
              className="block text-zinc-700 hover:text-[#ed2690] py-2 pl-4 font-medium"
            >
              Corporate Solutions
            </Link>
            <Link
              href="/india-presence"
              onClick={() => setMobileMenuOpen(false)}
              className="block text-zinc-700 hover:text-[#ed2690] py-2 pl-4 font-medium"
            >
              India Presence
            </Link>
            <Link
              href="/customize-umbrella"
              onClick={() => setMobileMenuOpen(false)}
              className="block text-zinc-700 hover:text-[#ed2690] py-2 pl-4 font-medium"
            >
              Customize Umbrella
            </Link>
          </div>

          <a
            href="#cta"
            onClick={() => setMobileMenuOpen(false)}
            className="block text-zinc-900 font-bold py-3 mt-4 bg-zinc-100 rounded-lg text-center"
          >
            Inquire / Catalog
          </a>
        </div>
      )}
    </header>
  );
}
