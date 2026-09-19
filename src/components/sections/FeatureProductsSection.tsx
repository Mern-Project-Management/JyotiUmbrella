"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight, Check } from "lucide-react";

export default function FeatureProductsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  const products = [
    {
      id: "UMB-001",
      name: "Aether Black",
      slug: "aether-black",
      category: "Luxury Umbrellas",
      shortDescription: "A sophisticated all-black umbrella designed with a premium minimalist aesthetic.",
      badge: "Signature",
      image: "https://images.unsplash.com/photo-1542729453-31c2a7f9e5f7?q=80&w=800&auto=format&fit=crop",
      features: [
        "Wind-resistant frame",
        "Premium canopy",
        "Ergonomic handle",
        "Automatic opening",
      ],
      link: "/products/aether-black",
    },
    {
      id: "UMB-002",
      name: "Monsoon Pro",
      slug: "monsoon-pro",
      category: "Classic Umbrellas",
      shortDescription: "A dependable everyday umbrella engineered for heavy monsoon conditions.",
      badge: "Popular",
      image: "https://images.unsplash.com/photo-1515694346937-94d85e41e6f0?q=80&w=800&auto=format&fit=crop",
      features: [
        "Large canopy",
        "Strong ribs",
        "Water-repellent fabric",
        "Comfort grip",
      ],
      link: "/products/monsoon-pro",
    },
    {
      id: "UMB-003",
      name: "Urban Fold",
      slug: "urban-fold",
      category: "Travel Umbrellas",
      shortDescription: "A compact umbrella designed to fit effortlessly into everyday bags.",
      badge: "Compact",
      image: "https://images.unsplash.com/photo-1519692933481-e162a57d6721?q=80&w=800&auto=format&fit=crop",
      features: [
        "Compact construction",
        "Lightweight",
        "Quick open",
        "Travel friendly",
      ],
      link: "/products/urban-fold",
    },
    {
      id: "UMB-004",
      name: "Executive Shield",
      slug: "executive-shield",
      category: "Luxury Umbrellas",
      shortDescription: "A refined full-size umbrella created for professional and premium environments.",
      badge: "Premium",
      image: "https://images.unsplash.com/photo-1521133573892-e44906baee46?q=80&w=800&auto=format&fit=crop",
      features: [
        "Premium finish",
        "Extended canopy",
        "Reinforced shaft",
        "Luxury handle",
      ],
      link: "/products/executive-shield",
    },
  ];

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (gridRef.current) {
        gsap.from(gridRef.current.children, {
          scrollTrigger: {
            trigger: gridRef.current,
            start: "top 85%",
            toggleActions: "play none none none",
            once: true,
          },
          y: 40,
          opacity: 0,
          stagger: 0.1,
          duration: 0.8,
          ease: "power3.out",
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="feature-products"
      className="relative w-full min-h-screen py-24 sm:py-32 bg-[#080808] text-white overflow-hidden border-t border-zinc-900"
    >
      <div className="relative z-30 max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        {/* Section Header */}
        <div className="max-w-3xl mb-16">
          <div className="text-[11px] font-mono tracking-[0.25em] uppercase text-zinc-500 mb-6 flex items-center gap-3">
            <span className="w-6 h-px bg-zinc-700" />
            <span>05 — FEATURED PRODUCTS</span>
          </div>

          <div className="text-xs font-mono uppercase tracking-widest text-zinc-400 font-bold mb-3">
            Made to Stand Out
          </div>

          <h2 className="text-4xl sm:text-6xl lg:text-7xl font-light tracking-tight text-white leading-[1.04] mb-6">
            Featured <strong className="font-bold">Products.</strong>
          </h2>

          <p className="text-base sm:text-lg text-zinc-400 font-normal leading-relaxed">
            Explore a selection of our signature umbrellas combining functionality, durability and distinctive design.
          </p>
        </div>

        {/* 4 Column Product Grid with Images in Dark Theme */}
        <div
          ref={gridRef}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {products.map((prod) => (
            <div
              key={prod.id}
              className="group relative rounded-2xl bg-zinc-900/50 border border-zinc-800/80 overflow-hidden hover:border-zinc-500 transition-all duration-300 flex flex-col justify-between hover:shadow-2xl"
            >
              {/* Image Container with Zoom */}
              <div className="relative aspect-[4/5] w-full overflow-hidden bg-zinc-800">
                <Image
                  src={prod.image}
                  alt={prod.name}
                  fill
                  className="object-cover object-center group-hover:scale-105 transition-transform duration-700"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

                {/* Badge Tag */}
                <div className="absolute top-4 left-4">
                  <span className="px-3 py-1 rounded-full text-[10px] font-mono uppercase tracking-widest bg-black/90 backdrop-blur-md text-white border border-zinc-700 font-bold">
                    {prod.badge}
                  </span>
                </div>

                {/* ID Tag */}
                <div className="absolute top-4 right-4">
                  <span className="text-[11px] font-mono text-zinc-300 drop-shadow">
                    {prod.id}
                  </span>
                </div>

                {/* Quick info on image bottom */}
                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <div className="text-[10px] font-mono uppercase tracking-widest text-zinc-400">
                    {prod.category}
                  </div>
                  <h3 className="text-xl font-bold tracking-tight text-white drop-shadow-md">
                    {prod.name}
                  </h3>
                </div>
              </div>

              {/* Product Details */}
              <div className="p-6 flex flex-col justify-between flex-grow">
                <div>
                  <p className="text-xs text-zinc-400 leading-relaxed font-normal mb-6 min-h-[48px]">
                    {prod.shortDescription}
                  </p>

                  {/* Feature Bullets */}
                  <ul className="space-y-2 mb-6 border-t border-zinc-800 pt-4">
                    {prod.features.map((feat, fIdx) => (
                      <li key={fIdx} className="flex items-center gap-2 text-xs text-zinc-300">
                        <Check className="w-3.5 h-3.5 text-white flex-shrink-0" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <a
                  href={prod.link}
                  className="inline-flex items-center justify-between w-full py-3 px-4 rounded-xl bg-white text-black text-xs font-mono uppercase tracking-wider font-bold hover:bg-zinc-200 transition-colors"
                >
                  <span>Explore Specs</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
