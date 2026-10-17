"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { Sparkles, ChevronRight, Menu, X, ChevronDown, Building2, Sliders, ArrowRight, Layers } from "lucide-react";
import { PRODUCT_CATEGORIES } from "@/data/productCategoriesData";
import { ALL_PRODUCTS } from "@/data/productsData";
import InquireButton from "@/components/ui/InquireButton";
import { useCatalogueModal } from "@/context/CatalogueModalContext";

export interface BrandDropdownData {
  brand: string;
  displayName: string;
  tagline: string;
  badge: string;
  badgeBg: string;
  categories: {
    men: string[];
    women: string[];
    kids: string[];
  };
  isComingSoon?: boolean;
}

const BRAND_PRODUCTS_MENU: BrandDropdownData[] = [
  {
    brand: "eseries",
    displayName: "ESERIES",
    tagline: "Executive Precision Umbrellas",
    badge: "Flagship",
    badgeBg: "bg-zinc-900 text-white",
    categories: {
      men: [
        "2 FOLD",
        "3 FOLD MANUAL",
        "3 FOLD 10 RIBS",
        "3 FOLD OVERSIZE",
        "AOC",
        "FRP LONG",
      ],
      women: [
        "2 FOLD",
        "3 FOLD MANUAL",
        "3 FOLD 10 RIBS",
        "3 FOLD OVERSIZE",
        "AOC",
        "FRP LONG",
      ],
      kids: [
        "LONG",
      ],
    },
  },
  {
    brand: "vevey",
    displayName: "VEVEY",
    tagline: "Swiss Precision & Everyday Elegance",
    badge: "Premium",
    badgeBg: "bg-[#ed2690] text-white",
    categories: {
      men: [
        "2 FOLD",
        "3 FOLD MANUAL",
        "3 FOLD AUTO",
        "3 FOLD OVERSIZE",
        "FRP LONG",
      ],
      women: [
        "2 FOLD",
        "3 FOLD MANUAL",
        "3 FOLD AUTO",
        "3 FOLD OVERSIZE",
      ],
      kids: [
        "LONG",
        "2 FOLD",
        "3 FOLD",
      ],
    },
  },
  {
    brand: "kidrella",
    displayName: "KIDRELLA",
    tagline: "Where Fun Meets Protection",
    badge: "Kids Specialist",
    badgeBg: "bg-amber-500 text-white",
    categories: {
      men: [],
      women: [],
      kids: [
        "SAFETY LONG",
        "2 FOLD COMPACT",
        "3 FOLD AUTO POP",
        "MAGIC COLOR PRINT",
        "REFLECTIVE CANOPY",
      ],
    },
    isComingSoon: true,
  },
];

interface NavbarProps {
  forceSolid?: boolean;
}

export default function Navbar({ forceSolid = false }: NavbarProps = {}) {
  const { openModal: openCatalogueModal } = useCatalogueModal();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileProductsOpen, setMobileProductsOpen] = useState(false);
  const [productsDropdownOpen, setProductsDropdownOpen] = useState(false);
  const [isHomePage, setIsHomePage] = useState(false);

  const productsTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const productsScrollRef = useRef<HTMLDivElement | null>(null);

  // Smooth hover handlers with grace delay
  const handleProductsEnter = () => {
    if (productsTimeoutRef.current) clearTimeout(productsTimeoutRef.current);
    setProductsDropdownOpen(true);
  };

  const handleProductsLeave = () => {
    if (productsTimeoutRef.current) clearTimeout(productsTimeoutRef.current);
    productsTimeoutRef.current = setTimeout(() => {
      setProductsDropdownOpen(false);
    }, 180);
  };

  // Prevent wheel events inside dropdown from scrolling the outer window
  useEffect(() => {
    const el = productsScrollRef.current;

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
    if (el && onWheel1) el.addEventListener("wheel", onWheel1, { passive: false });

    return () => {
      if (el && onWheel1) el.removeEventListener("wheel", onWheel1);
    };
  }, []);

  // Close dropdowns on outside click
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (!target.closest("[data-nav-dropdown]")) {
        setProductsDropdownOpen(false);
      }
    };
    document.addEventListener("click", handleClickOutside);
    return () => {
      document.removeEventListener("click", handleClickOutside);
      if (productsTimeoutRef.current) clearTimeout(productsTimeoutRef.current);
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
        <nav className="relative hidden lg:flex items-center gap-5 xl:gap-7 text-[12px] xl:text-[14px] font-semibold tracking-wide uppercase text-zinc-800">
          <Link
            href="/about-us"
            className="hover:text-black hover:underline underline-offset-4 decoration-[#ed2690] transition-all whitespace-nowrap"
          >
            About Us
          </Link>
          
          {/* Products Dropdown */}
          <div
            className="static"
            data-nav-dropdown="true"
            onMouseEnter={handleProductsEnter}
            onMouseLeave={handleProductsLeave}
          >
            <Link
              id="nav-products-button"
              href="/products"
              onClick={(e) => {
                if (window.innerWidth >= 768) {
                  e.preventDefault();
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

            {/* Mega Menu Dropdown Container spanning between About Us and More Info */}
            <div
              data-lenis-prevent="true"
              className={`absolute top-full left-0 right-0 w-full pt-2.5 z-50 transition-all duration-200 ease-out origin-top ${
                productsDropdownOpen
                  ? "opacity-100 visible scale-100 translate-y-0 pointer-events-auto"
                  : "opacity-0 invisible scale-[0.98] -translate-y-1.5 pointer-events-none"
              }`}
            >
              <div className="normal-case bg-white/98 backdrop-blur-2xl border border-zinc-200/90 rounded-2xl shadow-2xl shadow-zinc-950/15 overflow-hidden text-zinc-900 ring-1 ring-black/5">
                {/* Top Subtle Brand Gradient Stripe */}
                <div className="h-[3px] w-full bg-gradient-to-r from-[#ed2690] via-purple-600 to-blue-600" />

                {/* 3-Brand Grid Layout constrained between About Us and More Info */}
                <div className="grid grid-cols-1 lg:grid-cols-3 divide-y lg:divide-y-0 lg:divide-x divide-zinc-200/70 p-4 lg:p-5 bg-white">
                  {BRAND_PRODUCTS_MENU.map((brand, idx) => (
                    <div
                      key={brand.brand}
                      className={`${
                        idx === 0
                          ? "lg:pr-4"
                          : idx === 1
                          ? "lg:px-4 pt-3 lg:pt-0"
                          : "lg:pl-4 pt-3 lg:pt-0"
                      } flex flex-col justify-between`}
                    >
                      <div>
                        {/* Brand Top Header */}
                        <div className="flex items-center justify-between gap-1.5 pb-2.5 mb-3 border-b border-zinc-100">
                          <span className="text-base font-black tracking-wider text-zinc-950 font-mono">
                            {brand.displayName}
                          </span>

                          {brand.isComingSoon ? (
                            <span className="text-[10px] font-bold text-amber-700 bg-amber-50 border border-amber-200/80 px-2 py-0.5 rounded-full shrink-0">
                              Coming Soon
                            </span>
                          ) : (
                            <Link
                              href={`/products?brand=${brand.brand}`}
                              onClick={() => setProductsDropdownOpen(false)}
                              className="group/brand inline-flex items-center gap-0.5 text-[10.5px] font-bold text-[#ed2690] hover:text-black transition-colors shrink-0"
                            >
                              <span>All {brand.displayName}</span>
                              <span className="transition-transform duration-200 group-hover/brand:translate-x-0.5">
                                →
                              </span>
                            </Link>
                          )}
                        </div>

                        {/* Brand Categories */}
                        {brand.isComingSoon ? (
                          <div className="flex flex-col justify-between h-[calc(100%-44px)]">
                            <div>
                              <div className="flex items-center gap-1.5 mb-2 pb-1 border-b border-zinc-100">
                                <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-amber-600">
                                  KIDS &amp; YOUTH SERIES
                                </span>
                              </div>
                              <ul className="space-y-1.5 mb-3">
                                {brand.categories.kids.map((item) => (
                                  <li key={item}>
                                    <span
                                      className="text-[11px] font-medium text-zinc-600 flex items-center gap-2 py-0.5"
                                      title={item}
                                    >
                                      <span className="w-1.5 h-1.5 rounded-full bg-amber-400 shrink-0" />
                                      <span className="truncate">{item}</span>
                                    </span>
                                  </li>
                                ))}
                              </ul>
                            </div>

                            <div className="p-2.5 rounded-xl bg-amber-50/70 border border-amber-200/70 text-amber-900 mt-2">
                              <p className="text-[10px] text-amber-900/90 leading-relaxed font-normal">
                                Kidrella brand &amp; products launching soon. Dedicated children&apos;s collection with safety tips and fun themes.
                              </p>
                            </div>
                          </div>
                        ) : (
                          <div className="grid grid-cols-2 gap-2.5">
                            {/* Sub-column 1: MEN */}
                            <div>
                              <div className="flex items-center gap-1 mb-1.5 pb-1 border-b border-zinc-100">
                                <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#ed2690]">
                                  MEN
                                </span>
                              </div>
                              <ul className="space-y-1">
                                {brand.categories.men.map((item) => (
                                  <li key={item}>
                                    <Link
                                      href={`/products?brand=${brand.brand}&gender=men&type=${item.toLowerCase().replace(/\s+/g, "-")}`}
                                      onClick={() => setProductsDropdownOpen(false)}
                                      className="text-[10.5px] font-medium text-zinc-600 hover:text-[#ed2690] hover:translate-x-0.5 transition-all block py-0.5 truncate"
                                      title={item}
                                    >
                                      {item}
                                    </Link>
                                  </li>
                                ))}
                              </ul>
                            </div>

                            {/* Sub-column 2: WOMEN & KIDS */}
                            <div className="space-y-2.5">
                              {/* WOMEN */}
                              <div>
                                <div className="flex items-center gap-1 mb-1.5 pb-1 border-b border-zinc-100">
                                  <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#ed2690]">
                                    WOMEN
                                  </span>
                                </div>
                                <ul className="space-y-1">
                                  {brand.categories.women.map((item) => (
                                    <li key={item}>
                                      <Link
                                        href={`/products?brand=${brand.brand}&gender=women&type=${item.toLowerCase().replace(/\s+/g, "-")}`}
                                        onClick={() => setProductsDropdownOpen(false)}
                                        className="text-[10.5px] font-medium text-zinc-600 hover:text-[#ed2690] hover:translate-x-0.5 transition-all block py-0.5 truncate"
                                        title={item}
                                      >
                                        {item}
                                      </Link>
                                    </li>
                                  ))}
                                </ul>
                              </div>

                              {/* KIDS */}
                              {brand.categories.kids.length > 0 && (
                                <div>
                                  <div className="flex items-center gap-1 mb-1.5 pb-1 border-b border-zinc-100">
                                    <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#ed2690]">
                                      KIDS
                                    </span>
                                  </div>
                                  <ul className="space-y-1">
                                    {brand.categories.kids.map((item) => (
                                      <li key={item}>
                                        <Link
                                          href={`/products?brand=${brand.brand}&gender=kids&type=${item.toLowerCase().replace(/\s+/g, "-")}`}
                                          onClick={() => setProductsDropdownOpen(false)}
                                          className="text-[10.5px] font-medium text-zinc-600 hover:text-[#ed2690] hover:translate-x-0.5 transition-all block py-0.5 truncate"
                                          title={item}
                                        >
                                          {item}
                                        </Link>
                                      </li>
                                    ))}
                                  </ul>
                                </div>
                              )}
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Bottom Bar */}
                <div className="px-4 py-2.5 bg-zinc-50 border-t border-zinc-100 flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2 text-zinc-500 min-w-0">
                    <Sparkles className="w-3.5 h-3.5 text-[#ed2690] shrink-0" />
                    <span className="text-[11px] truncate">
                      Precision umbrella manufacturing collections
                    </span>
                  </div>
                  <Link
                    href="/products"
                    onClick={() => setProductsDropdownOpen(false)}
                    className="font-bold text-zinc-900 hover:text-[#ed2690] transition-colors inline-flex items-center gap-1 shrink-0 text-[11px]"
                  >
                    <span>View All</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          </div>

          <Link
            href="/brands"
            className="hover:text-black hover:underline underline-offset-4 decoration-[#ed2690] transition-all whitespace-nowrap"
          >
            Brands
          </Link>

          <Link
            href="/manufacturing"
            className="hover:text-black hover:underline underline-offset-4 decoration-[#ed2690] transition-all whitespace-nowrap"
          >
            Manufacturing
          </Link>

          <Link
            href="/corporate-solutions"
            className="hover:text-black hover:underline underline-offset-4 decoration-[#ed2690] transition-all whitespace-nowrap"
          >
            Corporate Solutions
          </Link>

          <Link
            href="/contact-us"
            className="hover:text-black hover:underline underline-offset-4 decoration-[#ed2690] transition-all whitespace-nowrap"
          >
            Contact Us
          </Link>
        </nav>

        {/* CTA Button - Download Catalogue */}
        <div className="hidden lg:flex items-center gap-4">
          <InquireButton
            onClick={() => openCatalogueModal()}
            text="Catalogue"
            size="md"
            variant="pink"
            className="!pl-4 !pr-2"
          />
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
          
          {/* Mobile Products Accordion */}
          <div className="py-1">
            <div className="flex items-center justify-between py-1.5">
              <Link
                href="/products"
                onClick={() => setMobileMenuOpen(false)}
                className="text-zinc-700 hover:text-black text-sm font-medium"
              >
                Products
              </Link>
              <button
                type="button"
                onClick={() => setMobileProductsOpen(!mobileProductsOpen)}
                className="p-1 text-zinc-500 hover:text-[#ed2690] cursor-pointer"
                aria-label="Toggle products menu"
              >
                <ChevronDown
                  className={`w-4 h-4 transition-transform duration-200 ${
                    mobileProductsOpen ? "rotate-180 text-[#ed2690]" : ""
                  }`}
                />
              </button>
            </div>

            {mobileProductsOpen && (
              <div className="pl-2 pr-1 py-2.5 space-y-4 bg-zinc-50/90 rounded-2xl my-1 border border-zinc-200/70">
                {BRAND_PRODUCTS_MENU.map((brand) => (
                  <div key={brand.brand} className="space-y-2">
                    <div className="flex items-center justify-between pb-1 border-b border-zinc-200/80">
                      <span className="text-xs font-black text-zinc-950 font-mono tracking-wider">
                        {brand.displayName}
                      </span>
                      {brand.isComingSoon && (
                        <span className="text-[9px] font-bold text-amber-700 bg-amber-50 border border-amber-200/80 px-1.5 py-0.5 rounded-full">
                          Coming Soon
                        </span>
                      )}
                    </div>

                    {brand.isComingSoon ? (
                      <div className="pt-1">
                        <span className="font-bold text-amber-600 text-[10px] uppercase font-mono block mb-1">
                          KIDS &amp; YOUTH SERIES (COMING SOON)
                        </span>
                        <div className="grid grid-cols-2 gap-1.5">
                          {brand.categories.kids.map((item) => (
                            <span
                              key={item}
                              className="text-zinc-600 text-[11px] truncate py-0.5 flex items-center gap-1.5"
                            >
                              <span className="w-1 h-1 rounded-full bg-amber-400 flex-shrink-0" />
                              {item}
                            </span>
                          ))}
                        </div>
                      </div>
                    ) : (
                      <div className="grid grid-cols-3 gap-2 text-[11px]">
                        {/* MEN */}
                        <div>
                          <span className="font-bold text-[#ed2690] text-[10px] uppercase font-mono block mb-1">
                            MEN
                          </span>
                          <div className="space-y-1">
                            {brand.categories.men.map((item) => (
                              <Link
                                key={item}
                                href={`/products?brand=${brand.brand}&gender=men&type=${item.toLowerCase().replace(/\s+/g, "-")}`}
                                onClick={() => setMobileMenuOpen(false)}
                                className="block text-zinc-600 hover:text-[#ed2690] text-[11px] truncate py-0.5"
                              >
                                {item}
                              </Link>
                            ))}
                          </div>
                        </div>

                        {/* WOMEN */}
                        <div>
                          <span className="font-bold text-[#ed2690] text-[10px] uppercase font-mono block mb-1">
                            WOMEN
                          </span>
                          <div className="space-y-1">
                            {brand.categories.women.map((item) => (
                              <Link
                                key={item}
                                href={`/products?brand=${brand.brand}&gender=women&type=${item.toLowerCase().replace(/\s+/g, "-")}`}
                                onClick={() => setMobileMenuOpen(false)}
                                className="block text-zinc-600 hover:text-[#ed2690] text-[11px] truncate py-0.5"
                              >
                                {item}
                              </Link>
                            ))}
                          </div>
                        </div>

                        {/* KIDS */}
                        <div>
                          <span className="font-bold text-[#ed2690] text-[10px] uppercase font-mono block mb-1">
                            KIDS
                          </span>
                          <div className="space-y-1">
                            {brand.categories.kids.map((item) => (
                              <Link
                                key={item}
                                href={`/products?brand=${brand.brand}&gender=kids&type=${item.toLowerCase().replace(/\s+/g, "-")}`}
                                onClick={() => setMobileMenuOpen(false)}
                                className="block text-zinc-600 hover:text-[#ed2690] text-[11px] truncate py-0.5"
                              >
                                {item}
                              </Link>
                            ))}
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>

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
            href="/corporate-solutions"
            onClick={() => setMobileMenuOpen(false)}
            className="block text-zinc-700 hover:text-black py-1.5 text-sm font-medium"
          >
            Corporate Solutions
          </Link>

          <Link
            href="/contact-us"
            onClick={() => setMobileMenuOpen(false)}
            className="block text-zinc-700 hover:text-black py-1.5 text-sm font-medium"
          >
            Contact Us
          </Link>

          <div className="pt-3 pb-8">
            <InquireButton
              onClick={() => {
                setMobileMenuOpen(false);
                openCatalogueModal();
              }}
              text="Download Catalogue"
              size="lg"
              className="w-full justify-between text-sm"
              variant="pink"
            />
          </div>
        </div>
      )}
    </header>
  );
}
