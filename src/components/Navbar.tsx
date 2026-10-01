"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { Sparkles, ChevronRight, Menu, X, ChevronDown, Building2, MapPin, Sliders, ArrowRight, Layers } from "lucide-react";
import { PRODUCT_CATEGORIES } from "@/data/productCategoriesData";
import { ALL_PRODUCTS } from "@/data/productsData";
import InquireButton from "@/components/ui/InquireButton";

const MEGA_MENU_COLUMNS = [
  {
    slug: "automatic-umbrellas",
    name: "Automatic Umbrellas",
    badge: "Performance",
    badgeBg: "bg-zinc-900 text-white",
    count: 18,
  },
  {
    slug: "compact-umbrellas",
    name: "Compact Umbrellas",
    badge: "Everyday Carry",
    badgeBg: "bg-[#ed2690] text-white",
    count: 24,
  },
  {
    slug: "folding-umbrellas",
    name: "Folding Umbrellas",
    badge: "Commuter Flex",
    badgeBg: "bg-blue-600 text-white",
    count: 16,
  },
  {
    slug: "golf-umbrellas",
    name: "Golf Umbrellas",
    badge: "Sport & Tour",
    badgeBg: "bg-emerald-700 text-white",
    count: 12,
  },
];



interface NavbarProps {
  forceSolid?: boolean;
}

export default function Navbar({ forceSolid = false }: NavbarProps = {}) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [moreInfoDropdownOpen, setMoreInfoDropdownOpen] = useState(false);
  const [productsDropdownOpen, setProductsDropdownOpen] = useState(false);
  const [isHomePage, setIsHomePage] = useState(false);

  const productsTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const moreInfoTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const productsScrollRef = useRef<HTMLDivElement | null>(null);
  const moreInfoScrollRef = useRef<HTMLDivElement | null>(null);

  // Smooth hover handlers with grace delay
  const handleProductsEnter = () => {
    if (productsTimeoutRef.current) clearTimeout(productsTimeoutRef.current);
    if (moreInfoTimeoutRef.current) clearTimeout(moreInfoTimeoutRef.current);
    setMoreInfoDropdownOpen(false);
    setProductsDropdownOpen(true);
  };

  const handleProductsLeave = () => {
    if (productsTimeoutRef.current) clearTimeout(productsTimeoutRef.current);
    productsTimeoutRef.current = setTimeout(() => {
      setProductsDropdownOpen(false);
    }, 180);
  };

  const handleMoreInfoEnter = () => {
    if (moreInfoTimeoutRef.current) clearTimeout(moreInfoTimeoutRef.current);
    if (productsTimeoutRef.current) clearTimeout(productsTimeoutRef.current);
    setProductsDropdownOpen(false);
    setMoreInfoDropdownOpen(true);
  };

  const handleMoreInfoLeave = () => {
    if (moreInfoTimeoutRef.current) clearTimeout(moreInfoTimeoutRef.current);
    moreInfoTimeoutRef.current = setTimeout(() => {
      setMoreInfoDropdownOpen(false);
    }, 180);
  };

  // Prevent wheel events inside dropdown from scrolling the outer window
  useEffect(() => {
    const el = productsScrollRef.current;
    const el2 = moreInfoScrollRef.current;

    const createWheelHandler = (targetEl: HTMLDivElement) => (e: WheelEvent) => {
      e.stopPropagation();
      const { deltaY } = e;
      const isAtTop = targetEl.scrollTop <= 0 && deltaY < 0;
      const isAtBottom = targetEl.scrollTop + targetEl.clientHeight >= targetEl.scrollHeight - 1 && deltaY > 0;
      if (isAtTop || isAtBottom) {
        e.preventDefault();
      }
    };

    const onWheel1 = el ? createWheelHandler(el) : null;
    const onWheel2 = el2 ? createWheelHandler(el2) : null;

    if (el && onWheel1) el.addEventListener("wheel", onWheel1, { passive: false });
    if (el2 && onWheel2) el2.addEventListener("wheel", onWheel2, { passive: false });

    return () => {
      if (el && onWheel1) el.removeEventListener("wheel", onWheel1);
      if (el2 && onWheel2) el2.removeEventListener("wheel", onWheel2);
    };
  }, []);

  // Close dropdowns on outside click
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (!target.closest("[data-nav-dropdown]")) {
        setProductsDropdownOpen(false);
        setMoreInfoDropdownOpen(false);
      }
    };
    document.addEventListener("click", handleClickOutside);
    return () => {
      document.removeEventListener("click", handleClickOutside);
      if (productsTimeoutRef.current) clearTimeout(productsTimeoutRef.current);
      if (moreInfoTimeoutRef.current) clearTimeout(moreInfoTimeoutRef.current);
    };
  }, []);

  useEffect(() => {
    // Check current page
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
        // For all other pages (including About Us): white navbar after 10% scroll
        const scrollPercentage = (window.scrollY / window.innerHeight) * 100;
        setScrolled(scrollPercentage > 10);
      }
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, [isHomePage]);

  const isSolid = forceSolid || scrolled;

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 py-3 ${
        isSolid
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
        <nav className="hidden lg:flex items-center gap-6 xl:gap-8 text-[12px] xl:text-[14px] font-semibold tracking-wide uppercase text-zinc-800">
          <Link
            href="/about-us"
            className="hover:text-black hover:underline underline-offset-4 decoration-[#ed2690] transition-all"
          >
            About Us
          </Link>
          
          {/* Products Dropdown */}
          <div
            className="relative"
            data-nav-dropdown="true"
            onMouseEnter={handleProductsEnter}
            onMouseLeave={handleProductsLeave}
          >
            <Link
              id="nav-products-button"
              href="/products"
              onClick={(e) => {
                if (window.innerWidth >= 768) {
                  setProductsDropdownOpen((prev) => !prev);
                }
              }}
              className={`flex items-center gap-1.5 py-1 transition-colors hover:text-black hover:underline underline-offset-4 decoration-[#ed2690] cursor-pointer ${
                productsDropdownOpen ? "text-[#ed2690]" : ""
              }`}
            >
              <span>Products</span>
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-300 ${
                  productsDropdownOpen ? "rotate-180 text-[#ed2690]" : "text-zinc-500"
                }`}
              />
            </Link>

            {/* Mega Menu Dropdown Container with seamless hit bridge */}
            <div
              data-lenis-prevent="true"
              className={`absolute top-full left-1/2 -translate-x-[26%] sm:-translate-x-[28%] lg:-translate-x-[30%] xl:-translate-x-[32%] pt-2.5 w-[920px] lg:w-[1000px] xl:w-[1060px] max-w-[calc(100vw-32px)] z-50 transition-all duration-200 ease-out origin-top ${
                productsDropdownOpen
                  ? "opacity-100 visible scale-100 translate-y-0 pointer-events-auto"
                  : "opacity-0 invisible scale-[0.98] -translate-y-1.5 pointer-events-none"
              }`}
            >
              <div className="normal-case bg-white/98 backdrop-blur-2xl border border-zinc-200/90 rounded-2xl shadow-2xl shadow-zinc-950/15 overflow-hidden text-zinc-900 ring-1 ring-black/5">
                {/* Top Subtle Brand Gradient Stripe */}
                <div className="h-[3px] w-full bg-gradient-to-r from-[#ed2690] via-purple-600 to-blue-600" />

                {/* 4-Column Layout */}
                <div className="grid grid-cols-4 divide-x divide-zinc-100 p-6 lg:p-7 bg-white">
                  {MEGA_MENU_COLUMNS.map((col) => {
                    const colProducts = ALL_PRODUCTS.filter(
                      (p) => p.category === col.slug
                    ).slice(0, 5);

                    return (
                      <div
                        key={col.slug}
                        className="px-4 lg:px-5 first:pl-0 last:pr-0 flex flex-col justify-between"
                      >
                        <div>
                          {/* Top Row: Category Pill Badge (Left) + View All (Right) */}
                          <div className="flex items-center justify-between gap-1.5 mb-3">
                            <span
                              className={`px-2.5 py-0.5 rounded text-[11px] font-bold tracking-wide uppercase shadow-xs ${col.badgeBg}`}
                            >
                              {col.badge}
                            </span>
                            <Link
                              href={`/${col.slug}`}
                              onClick={() => setProductsDropdownOpen(false)}
                              className="group/va inline-flex items-center gap-1 text-[12px] font-bold text-[#ed2690] hover:text-black transition-colors"
                            >
                              <span>View All</span>
                              <span className="transition-transform duration-200 group-hover/va:translate-x-0.5">
                                →
                              </span>
                            </Link>
                          </div>

                          {/* Category Heading */}
                          <Link
                            href={`/${col.slug}`}
                            onClick={() => setProductsDropdownOpen(false)}
                            className="block text-[16px] font-bold text-zinc-950 hover:text-[#ed2690] transition-colors leading-tight mb-3 truncate"
                            title={col.name}
                          >
                            {col.name}
                          </Link>

                          {/* Horizontal Divider Line */}
                          <div className="h-px w-full bg-zinc-200/80 mb-3" />

                          {/* Product List */}
                          <div className="space-y-1">
                            {/* All [Category] ([Count]) */}
                            <Link
                              href={`/${col.slug}`}
                              onClick={() => setProductsDropdownOpen(false)}
                              className="block text-[13px] font-bold text-zinc-900 hover:text-[#ed2690] transition-colors py-1 truncate"
                              title={`All ${col.name} (${col.count})`}
                            >
                              All {col.name} ({col.count})
                            </Link>

                            {/* First 5 Products under this Category */}
                            {colProducts.map((product) => (
                              <Link
                                key={product.id}
                                href={`/${col.slug}/${product.slug}`}
                                onClick={() => setProductsDropdownOpen(false)}
                                className="block text-[12.5px] text-zinc-600 hover:text-[#ed2690] hover:translate-x-1 transition-all py-1 truncate leading-relaxed font-normal"
                                title={product.name}
                              >
                                {product.name}
                              </Link>
                            ))}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Theme-Friendly Bottom Ribbon */}
                <div className="bg-zinc-50/95 border-t border-zinc-100 px-6 lg:px-7 py-3 flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2.5 text-[12px] text-zinc-500">
                    <span className="font-bold text-zinc-700 uppercase tracking-wider text-[10px]">
                      Other Series:
                    </span>
                    <Link
                      href="/windproof-umbrellas"
                      onClick={() => setProductsDropdownOpen(false)}
                      className="hover:text-[#ed2690] transition-colors font-medium text-zinc-600"
                    >
                      Windproof
                    </Link>
                    <span className="text-zinc-300">•</span>
                    <Link
                      href="/travel-umbrellas"
                      onClick={() => setProductsDropdownOpen(false)}
                      className="hover:text-[#ed2690] transition-colors font-medium text-zinc-600"
                    >
                      Travel Series
                    </Link>
                    <span className="text-zinc-300">•</span>
                    <Link
                      href="/premium-umbrellas"
                      onClick={() => setProductsDropdownOpen(false)}
                      className="hover:text-[#ed2690] transition-colors font-medium text-zinc-600"
                    >
                      Bespoke Heritage
                    </Link>
                    <span className="text-zinc-300">•</span>
                    <Link
                      href="/transparent-umbrellas"
                      onClick={() => setProductsDropdownOpen(false)}
                      className="hover:text-[#ed2690] transition-colors font-medium text-zinc-600"
                    >
                      Transparent Chic
                    </Link>
                  </div>
                  <Link
                    href="/products"
                    onClick={() => setProductsDropdownOpen(false)}
                    className="group inline-flex items-center gap-1.5 text-[12.5px] font-bold text-[#ed2690] hover:text-black transition-colors"
                  >
                    <span>View All 8 Categories & Specs</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                  </Link>
                </div>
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
            data-nav-dropdown="true"
            onMouseEnter={handleMoreInfoEnter}
            onMouseLeave={handleMoreInfoLeave}
          >
            <button
              onClick={() => setMoreInfoDropdownOpen((prev) => !prev)}
              className={`flex items-center gap-1.5 py-1 transition-colors hover:text-black hover:underline underline-offset-4 decoration-[#ed2690] cursor-pointer ${
                moreInfoDropdownOpen ? "text-[#ed2690]" : ""
              }`}
            >
              <span>More Info</span>
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-300 ${
                  moreInfoDropdownOpen ? "rotate-180 text-[#ed2690]" : "text-zinc-500"
                }`}
              />
            </button>

            {/* Dropdown Container with seamless hit bridge */}
            <div
              data-lenis-prevent="true"
              className={`absolute top-full right-0 pt-2 w-80 z-50 transition-all duration-200 ease-out origin-top-right ${
                moreInfoDropdownOpen
                  ? "opacity-100 visible scale-100 translate-y-0 pointer-events-auto"
                  : "opacity-0 invisible scale-[0.97] -translate-y-1.5 pointer-events-none"
              }`}
            >
              <div
                ref={moreInfoScrollRef}
                data-lenis-prevent="true"
                className="normal-case bg-white/95 backdrop-blur-2xl border border-zinc-200/90 rounded-2xl shadow-2xl shadow-zinc-900/10 overflow-hidden text-zinc-900 p-2 overscroll-contain"
              >
                <div className="px-3 pt-2 pb-1.5 text-[10px] font-bold uppercase tracking-wider text-zinc-600 flex items-center justify-between">
                  <span>Corporate & Services</span>
                  <span className="w-1.5 h-1.5 rounded-full bg-[#ed2690]" />
                </div>

                <div className="space-y-1">
                  <Link
                    href="/corporate-solutions"
                    onClick={() => setMoreInfoDropdownOpen(false)}
                    className="flex items-center gap-3 p-2.5 rounded-xl hover:bg-zinc-100/70 transition-all duration-200 group/link"
                  >
                    <div className="w-9 h-9 rounded-xl bg-pink-50 border border-pink-100 flex items-center justify-center flex-shrink-0 text-[#ed2690] group-hover/link:scale-105 transition-transform">
                      <Building2 className="w-4 h-4" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between">
                        <span className="text-[13px] font-semibold text-zinc-900 group-hover/link:text-[#ed2690] transition-colors">
                          Corporate Solutions
                        </span>
                        <span className="text-[9px] uppercase font-bold tracking-wider px-1.5 py-0.5 rounded bg-pink-50 text-[#ed2690]">
                          B2B
                        </span>
                      </div>
                      <p className="text-[11px] text-zinc-500 group-hover/link:text-zinc-600 transition-colors truncate mt-0.5 font-normal">
                        Custom branding & bulk enterprise gifting
                      </p>
                    </div>
                  </Link>

                  <Link
                    href="/india-presence"
                    onClick={() => setMoreInfoDropdownOpen(false)}
                    className="flex items-center gap-3 p-2.5 rounded-xl hover:bg-zinc-100/70 transition-all duration-200 group/link"
                  >
                    <div className="w-9 h-9 rounded-xl bg-amber-50 border border-amber-100 flex items-center justify-center flex-shrink-0 text-amber-600 group-hover/link:scale-105 transition-transform">
                      <MapPin className="w-4 h-4" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between">
                        <span className="text-[13px] font-semibold text-zinc-900 group-hover/link:text-[#ed2690] transition-colors">
                          India Presence
                        </span>
                        <span className="text-[9px] uppercase font-bold tracking-wider px-1.5 py-0.5 rounded bg-amber-50 text-amber-700">
                          28+ States
                        </span>
                      </div>
                      <p className="text-[11px] text-zinc-500 group-hover/link:text-zinc-600 transition-colors truncate mt-0.5 font-normal">
                        Nationwide retail and logistics network
                      </p>
                    </div>
                  </Link>

                  <Link
                    href="/customize-umbrella"
                    onClick={() => setMoreInfoDropdownOpen(false)}
                    className="flex items-center gap-3 p-2.5 rounded-xl hover:bg-zinc-100/70 transition-all duration-200 group/link"
                  >
                    <div className="w-9 h-9 rounded-xl bg-blue-50 border border-blue-100 flex items-center justify-center flex-shrink-0 text-blue-600 group-hover/link:scale-105 transition-transform">
                      <Sliders className="w-4 h-4" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between">
                        <span className="text-[13px] font-semibold text-zinc-900 group-hover/link:text-[#ed2690] transition-colors">
                          Customize Umbrella
                        </span>
                        <span className="text-[9px] uppercase font-bold tracking-wider px-1.5 py-0.5 rounded bg-blue-50 text-blue-700">
                          Custom
                        </span>
                      </div>
                      <p className="text-[11px] text-zinc-500 group-hover/link:text-zinc-600 transition-colors truncate mt-0.5 font-normal">
                        Tailored frames, fabrics, handles & prints
                      </p>
                    </div>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </nav>

        {/* CTA Button - Inquire Now in brand theme layout */}
        <div className="hidden lg:flex items-center gap-4">
          <InquireButton href="/contact-us" text="Inquire Now" size="md" variant="pink" />
        </div>

        {/* Mobile Header Quick Actions */}
        <div className="flex lg:hidden items-center gap-2">
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 text-black cursor-pointer"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? (
              <X className="w-6 h-6 text-black" />
            ) : (
              <Menu className="w-6 h-6 text-black" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div
          data-lenis-prevent="true"
          className="lg:hidden bg-white/95 backdrop-blur-xl px-5 py-4 space-y-1 text-left shadow-lg text-zinc-900 h-[calc(100dvh-60px)] overflow-y-auto overscroll-contain"
        >
          <Link
            href="/about-us"
            onClick={() => setMobileMenuOpen(false)}
            className="block text-zinc-700 hover:text-black py-1.5 text-sm font-medium"
          >
            About Us
          </Link>
          
          <Link
            href="/products"
            onClick={() => setMobileMenuOpen(false)}
            className="block text-zinc-700 hover:text-black py-1.5 text-sm font-medium"
          >
            Products
          </Link>

          <Link
            href="/brands"
            onClick={() => setMobileMenuOpen(false)}
            className="block text-zinc-700 hover:text-black py-1.5 text-sm font-medium"
          >
            Brands
          </Link>

          <Link
            href="/manufacturing"
            onClick={() => setMobileMenuOpen(false)}
            className="block text-zinc-700 hover:text-black py-1.5 text-sm font-medium"
          >
            Manufacturing
          </Link>

          <Link
            href="/blogs"
            onClick={() => setMobileMenuOpen(false)}
            className="block text-zinc-700 hover:text-black py-1.5 text-sm font-medium"
          >
            Blogs
          </Link>

          <Link
            href="/contact-us"
            onClick={() => setMobileMenuOpen(false)}
            className="block text-zinc-700 hover:text-black py-1.5 text-sm font-medium"
          >
            Contact Us
          </Link>
          
          <div className="border-t border-zinc-200 pt-2 mt-2">
            <div className="text-[10px] uppercase tracking-wider text-zinc-500 font-bold mb-1 px-2">
              More Info
            </div>
            <Link
              href="/corporate-solutions"
              onClick={() => setMobileMenuOpen(false)}
              className="block text-zinc-700 hover:text-[#ed2690] py-1.5 text-sm pl-4 font-medium"
            >
              Corporate Solutions
            </Link>
            <Link
              href="/india-presence"
              onClick={() => setMobileMenuOpen(false)}
              className="block text-zinc-700 hover:text-[#ed2690] py-1.5 text-sm pl-4 font-medium"
            >
              India Presence
            </Link>
            <Link
              href="/customize-umbrella"
              onClick={() => setMobileMenuOpen(false)}
              className="block text-zinc-700 hover:text-[#ed2690] py-1.5 text-sm pl-4 font-medium"
            >
              Customize Umbrella
            </Link>
          </div>

          <div className="pt-3 pb-8">
            <InquireButton
              href="/contact-us"
              text="Inquire Now"
              size="lg"
              className="w-full justify-between text-sm"
              variant="pink"
              onClick={() => setMobileMenuOpen(false)}
            />
          </div>
        </div>
      )}
    </header>
  );
}
