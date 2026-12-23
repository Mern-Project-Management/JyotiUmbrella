"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { BrandItem, BrandProduct } from "./types";

interface BrandShowcaseSectionsProps {
  brands: BrandItem[];
  products: BrandProduct[];
  onExploreCollections: (brandSlug: string) => void;
}

const BRAND_BULLETS: Record<string, string[]> = {
  eseries: [
    "Premium umbrella collection with elegant and timeless designs.",
    "Stylish umbrellas for everyday use and special occasions.",
    "Focus on durability, quality materials, and reliable performance.",
    "Designed for comfort, convenience, and long-lasting use.",
    "Combines modern aesthetics with practical functionality.",
  ],
  "arya-by-vevey": [
    "Fashion-focused umbrella collection with contemporary designs.",
    "Combines elegance, creativity, and everyday practicality.",
    "Designed for customers who appreciate style and quality.",
    "Features attractive colours, patterns, and modern designs.",
    "Brings fashion and functionality together.",
  ],
  kidrella: [
    "Specially curated umbrella collection for kids.",
    "Fun, colourful, and playful designs.",
    "Focuses on lightweight construction and easy handling.",
    "Designed to make rainy days more enjoyable.",
    "Combines child-friendly styling with everyday practicality.",
  ],
};

function getBrandBullets(brand: BrandItem): string[] {
  if (brand.highlights && brand.highlights.length > 0) return brand.highlights;
  const key = brand.slug.toLowerCase();
  if (BRAND_BULLETS[key]) return BRAND_BULLETS[key];
  if (key.includes("vevey")) return BRAND_BULLETS["arya-by-vevey"];
  if (key.includes("kidrella")) return BRAND_BULLETS.kidrella;
  if (key.includes("eseries")) return BRAND_BULLETS.eseries;
  return [];
}

function getBrandProducts(products: BrandProduct[], brand: BrandItem) {
  const slug = brand.slug.toLowerCase();
  const title = (brand.title || "").toLowerCase();
  const name = (brand.name || "").toLowerCase();

  return products.filter((p) => {
    const pb = (p.brand || "").toLowerCase();
    if (slug === "eseries" || title === "eseries") {
      return pb === "eseries" || pb === "e·series" || pb === "e-series";
    }
    if (slug === "arya-by-vevey" || slug === "vevey" || name === "vevey") {
      return pb.includes("vevey");
    }
    if (slug === "kidrella" || name === "kidrella") {
      return pb.includes("kidrella");
    }
    return pb === title || pb === name;
  });
}

export default function BrandShowcaseSections({
  brands,
  products,
  onExploreCollections,
}: BrandShowcaseSectionsProps) {
  return (
    <div className="divide-y divide-zinc-800/40">
      {brands.map((brand, idx) => {
        const num = String(idx + 1).padStart(2, "0");
        const displayName = brand.name || brand.title;
        const logoSrc = brand.logo || brand.image;
        const brandProducts = getBrandProducts(products, brand);
        const featuredProduct = brandProducts[0];
        const secondaryProduct = brandProducts[1];

        const theme =
          brand.backgroundTheme ||
          (brand.slug === "kidrella"
            ? "light"
            : brand.slug.includes("vevey")
              ? "charcoal"
              : "dark");

        const isLight = false;
        const isCharcoal = false;

        const sectionBg = "bg-[#18181a] text-white";

        const mutedText = isLight ? "text-zinc-600" : "text-zinc-400";
        const borderCol = isLight ? "border-zinc-200" : "border-white/10";

        const showcaseImg =
          brand.showcaseImage ||
          logoSrc ||
          brand.heroImage ||
          featuredProduct?.primaryImage ||
          featuredProduct?.thumbnail ||
          "/images/brands/eseries.png";

        return (
          <BrandSectionCard
            key={brand.slug}
            brand={brand}
            idx={idx}
            num={num}
            displayName={displayName}
            logoSrc={logoSrc}
            showcaseImg={showcaseImg}
            sectionBg={sectionBg}
            mutedText={mutedText}
            borderCol={borderCol}
            isLight={isLight}
            featuredProduct={featuredProduct}
            secondaryProduct={secondaryProduct}
          />
        );
      })}
    </div>
  );
}

function BrandSectionCard({
  brand,
  idx,
  num,
  displayName,
  logoSrc,
  showcaseImg,
  sectionBg,
  mutedText,
  borderCol,
  isLight,
  featuredProduct,
  secondaryProduct,
}: {
  brand: BrandItem;
  idx: number;
  num: string;
  displayName: string;
  logoSrc?: string;
  showcaseImg: string;
  sectionBg: string;
  mutedText: string;
  borderCol: string;
  isLight: boolean;
  featuredProduct?: BrandProduct;
  secondaryProduct?: BrandProduct;
}) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const el = ref.current;
    if (!el) return;

    const ctx = gsap.context(() => {
      const items = el.querySelectorAll(".brand-reveal-item");
      gsap.fromTo(
        items,
        { opacity: 0, y: 28 },
        {
          opacity: 1,
          y: 0,
          duration: 0.7,
          stagger: 0.1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: el,
            start: "top 78%",
            end: "bottom 20%",
            toggleActions: "play reverse play reverse",
          },
        }
      );

      const visual = el.querySelector(".brand-visual-card");
      if (visual) {
        gsap.fromTo(
          visual,
          { opacity: 0, y: 32, scale: 0.92 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.85,
            ease: "power3.out",
            scrollTrigger: {
              trigger: el,
              start: "top 78%",
              end: "bottom 20%",
              toggleActions: "play reverse play reverse",
            },
          }
        );
      }

      const imgEl = el.querySelector(".brand-showcase-img");
      if (imgEl) {
        gsap.fromTo(
          imgEl,
          { scale: 0.88 },
          {
            scale: 1.06,
            ease: "none",
            scrollTrigger: {
              trigger: el,
              start: "top 85%",
              end: "bottom 20%",
              scrub: 0.8,
            },
          }
        );
      }
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={ref}
      id={`brand-${brand.slug}`}
      data-brand-section={brand.slug}
      className={`relative overflow-hidden py-24 sm:py-32 ${sectionBg}`}
    >
            {/* Subtle Studio Spotlight */}
            <div
              className={`pointer-events-none absolute inset-0 ${isLight
                  ? "bg-[radial-gradient(circle_at_70%_40%,rgba(237,38,144,0.06),transparent_55%)]"
                  : "bg-[radial-gradient(circle_at_70%_40%,rgba(255,255,255,0.06),transparent_55%)]"
                }`}
            />

            <div className="relative max-w-[1408px] mx-auto px-[30px] lg:px-[50px]">
              <div
                className={`grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center ${idx % 2 === 1 ? "lg:flex-row-reverse" : ""
                  }`}
              >
                {/* Editorial Content */}
                <div
                  className={`lg:col-span-6 space-y-6 ${idx % 2 === 1 ? "lg:order-2" : "lg:order-1"
                    }`}
                >
                  <div className="brand-reveal-item flex items-center gap-4">
                    <span
                      className={`text-xs font-mono tracking-[0.25em] uppercase ${mutedText}`}
                    >
                      Brand {num}
                    </span>
                    <span className={`h-px flex-1 ${isLight ? "bg-zinc-300" : "bg-white/15"}`} />
                  </div>

                  {/* Logo removed */}

                  <div>
                    <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold tracking-tight">
                      {displayName}
                    </h2>
                    {brand.tagline && (
                      <p
                        className={`mt-2 text-sm uppercase tracking-[0.2em] ${isLight ? "text-[#ed2690]" : "text-zinc-300"
                          }`}
                      >
                        {brand.tagline}
                      </p>
                    )}
                  </div>

                  <p className={`brand-reveal-item text-sm sm:text-base leading-relaxed ${mutedText}`}>
                    {brand.shortDescription}
                  </p>

                  {brand.fullDescription && (
                    <p className={`text-sm leading-relaxed ${mutedText}`}>
                      {brand.fullDescription}
                    </p>
                  )}

                  {(() => {
                    const bullets = getBrandBullets(brand);
                    if (bullets.length === 0) return null;
                    return (
                      <ul className={`space-y-2.5 pt-2 border-t ${borderCol}`}>
                        {bullets.map((item, i) => (
                          <li
                            key={i}
                            className="brand-reveal-item flex items-start gap-3 text-sm font-medium"
                          >
                            <span className="w-1.5 h-1.5 rounded-full bg-[#ed2690] mt-2 shrink-0" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    );
                  })()}
                </div>

                {/* Studio Product Visual */}
                <div
                  className={`brand-visual-card lg:col-span-6 max-w-lg w-full mx-auto ${idx % 2 === 1 ? "lg:order-1" : "lg:order-2"
                    }`}
                >
                  <div
                    className={`group relative aspect-[4/3] rounded-3xl overflow-hidden border ${borderCol} bg-white shadow-[0_30px_80px_-20px_rgba(0,0,0,0.25)]`}
                  >
                    {/* Subtle floor reflection */}
                    <div
                      className={`absolute bottom-0 inset-x-0 h-1/3 bg-gradient-to-t ${isLight ? "from-zinc-200/40" : "from-white/[0.04]"
                        } to-transparent pointer-events-none`}
                    />

                    <div className="relative w-full h-full p-8 sm:p-5 flex items-center justify-center">
                      <Image
                        src={showcaseImg}
                        alt={
                          featuredProduct?.name ||
                          brand.altText ||
                          `${displayName} umbrella showcase`
                        }
                        fill
                        sizes="(max-width: 1024px) 100vw, 58vw"
                        className="brand-showcase-img object-contain p-8 sm:p-5 transition-transform duration-700 ease-out group-hover:scale-105 group-hover:-rotate-1"
                      />
                    </div>

                    {/* Optional secondary detail thumbnail */}
                    {secondaryProduct && false && (
                      <div
                        className={`hidden sm:flex items-center gap-3 absolute bottom-5 left-5 right-5 p-3 rounded-2xl backdrop-blur-md border ${isLight
                            ? "bg-white/85 border-zinc-200/80 text-zinc-900"
                            : "bg-zinc-900/80 border-white/10 text-white"
                          }`}
                      >
                        <div className="relative w-12 h-12 rounded-xl overflow-hidden bg-white/10 shrink-0">
                          <Image
                            src={
                              secondaryProduct?.primaryImage ||
                              secondaryProduct?.thumbnail ||
                              showcaseImg
                            }
                            alt={secondaryProduct?.name || ""}
                            fill
                            className="object-contain p-1"
                          />
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="text-[11px] uppercase tracking-wider opacity-60">
                            Featured Model
                          </p>
                          <p className="text-sm font-semibold truncate">
                            {secondaryProduct?.name}
                          </p>
                        </div>
                        <Link
                          href={`/${secondaryProduct?.categorySlug}/${secondaryProduct?.slug}`}
                          className="text-xs font-semibold px-3 py-1.5 rounded-full bg-white/10 hover:bg-white/20 transition-colors shrink-0"
                        >
                          View
                        </Link>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
    </section>
  );
}
