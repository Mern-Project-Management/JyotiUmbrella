"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Star, ShieldCheck, MapPin, Sparkles, Check } from "lucide-react";
import AnimatedTextTitle from "@/components/about/AnimatedTextTitle";

gsap.registerPlugin(ScrollTrigger);

// â”€â”€ 5 Authentic Luxury Customer Testimonials â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
interface Testimonial {
  id: string;
  name: string;
  role: string;
  location: string;
  productPurchased: string;
  initials: string;
  rating: number;
  highlight: string;
  review: string;
  badge: string;
  // Unstructured scattered coordinates on the bottom floor
  unstructured: {
    bottomX: number; // in vw
    bottomY: number; // in vh
    rotate: number; // in deg
  };
}

const TESTIMONIALS: Testimonial[] = [
  {
    id: "REV-001",
    name: "Rajeshbhai Shah",
    role: "Owner, Shah Novelties & Umbrella Mart (Distributor since 2008)",
    location: "Crawford Market, Mumbai",
    productPurchased: "Bulk Wholesale & Dealership Fleet",
    initials: "RS",
    rating: 5,
    highlight: "Zero Return Complaints & Customers Specifically Ask For Jyoti By Name",
    review:
      "We have been dealing in wholesale umbrellas in Crawford Market for over 25 years. With Jyoti, our customer return rate is practically zero. The rib mechanism, shaft strength, and auto-open springs are so reliable that retail shopkeepers and walk-in buyers specifically ask for Jyoti by name every monsoon season.",
    badge: "Verified Dealer â€¢ 16+ Years Partner",
    unstructured: { bottomX: -32, bottomY: 26, rotate: -4 },
  },
  {
    id: "REV-002",
    name: "Sneha Kulkarni",
    role: "Daily Suburban Commuter & Senior Analyst",
    location: "Dadar, Mumbai",
    productPurchased: "EÂ·Series 3-Fold Auto Open",
    initials: "SK",
    rating: 5,
    highlight: "Survived 3 Mumbai Monsoons Without A Single Broken Rib",
    review:
      "Daily train travel through crowded Dadar station in peak July rains will destroy cheap umbrellas in days. My Jyoti E-Series umbrella has survived three intense monsoons without a single bent rib, loose rivet, or inverted canopy in coastal wind tunnels. One-handed push button makes getting in and out of cabs seamless.",
    badge: "Verified End User â€¢ 3 Monsoons Strong",
    unstructured: { bottomX: -16, bottomY: 31, rotate: 3 },
  },
  {
    id: "REV-003",
    name: "Mahendra Patel",
    role: "Proprietor, Gujarat Rainwear & Luggage Hub",
    location: "Ahmedabad, Gujarat",
    productPurchased: "Regional Retail & Distribution Fleet",
    initials: "MP",
    rating: 5,
    highlight: "Fastest-Moving Inventory On Our Retail Racks",
    review:
      "Every year before the monsoon hits Gujarat, Jyoti is our largest advance stock order. From the Kidrella line for school children to their executive windproof range, the build quality and fabric stitching speak for themselves. The dealer margins are fair, packaging is pristine, and delivery is always on schedule.",
    badge: "Authorized Dealer â€¢ 8,500+ Units Sold",
    unstructured: { bottomX: 0, bottomY: 25, rotate: -2 },
  },
  {
    id: "REV-004",
    name: "Meera Nambiar",
    role: "Parent & High School Educator",
    location: "Kochi, Kerala",
    productPurchased: "Kidrella Children's Safety Edition",
    initials: "MN",
    rating: 5,
    highlight: "Pinch-Free Runner & Rounded Safety Tips For My Daughter",
    review:
      "I bought two Kidrella umbrellas for my 7-year-old daughter for the heavy Kerala monsoon school season. The pinch-free sliding runner means she never pinches her fingers opening or closing it, and the rounded rib tips provide complete safety in school crowds. Lightweight, vibrant colors, and completely leak-proof.",
    badge: "Verified Parent â€¢ Child-Safe Design",
    unstructured: { bottomX: 16, bottomY: 32, rotate: 4 },
  },
  {
    id: "REV-005",
    name: "Amitav Sengupta",
    role: "Head of Corporate Procurement, FinTech Horizons",
    location: "Pune, Maharashtra",
    productPurchased: "Custom Corporate Logo Fleet (1,200 Units)",
    initials: "AS",
    rating: 5,
    highlight: "Crisp Screen Printing & Robust Fiberglass Canopy",
    review:
      "We procured 1,200 customized umbrellas for our pan-India employee monsoon kits. The Jyoti corporate team matched our exact Pantone branding with razor-sharp silk-screen printing that hasn't peeled or faded. Our employees constantly compliment the solid hand feel, auto-open kinetic deploy, and storm resistance.",
    badge: "Corporate Client â€¢ 1,200 Units Fleet",
    unstructured: { bottomX: 32, bottomY: 27, rotate: -3 },
  },
];

interface TestimonialSectionProps {
  content?: {
    badge?: string;
    title?: string;
    subtitle?: string;
    items?: Partial<Testimonial>[];
  };
}

export default function TestimonialSection({ content }: TestimonialSectionProps = {}) {
  const activeItems: Testimonial[] =
    content?.items && content.items.length > 0
      ? content.items.map((item, idx) => {
          const fallback = TESTIMONIALS[idx % TESTIMONIALS.length];
          return {
            ...fallback,
            ...item,
            id: item.id || fallback.id,
            initials:
              item.initials ||
              (item.name
                ? item.name
                    .split(" ")
                    .map((n) => n[0])
                    .join("")
                    .slice(0, 2)
                    .toUpperCase()
                : fallback.initials),
            unstructured: item.unstructured || fallback.unstructured,
          };
        })
      : TESTIMONIALS;
  const sectionRef = useRef<HTMLElement>(null);
  const pinViewportRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const headerRef = useRef<HTMLElement>(null);

  // Active story index (0 to 4)
  const [activeStoryIdx, setActiveStoryIdx] = useState<number>(0);
  const activeStoryIdxRef = useRef<number>(0);
  activeStoryIdxRef.current = activeStoryIdx;

  useEffect(() => {
    const section = sectionRef.current;
    const pinViewport = pinViewportRef.current;
    const cards = cardRefs.current.filter(Boolean) as HTMLDivElement[];
    if (!section || !pinViewport || cards.length !== activeItems.length) return;

    const isMobile = window.innerWidth < 1024;

    const ctx = gsap.context(() => {
      // â”€â”€ 1. Initial Setup: All cards placed on the bottom floor, 100% visible & crisp â”€â”€
      cards.forEach((card, i) => {
        const u = activeItems[i].unstructured;
        const xPos = isMobile ? `${u.bottomX * 0.7}vw` : `${u.bottomX}vw`;
        const yPos = isMobile ? `${u.bottomY * 0.85}vh` : `${u.bottomY}vh`;
        const compactWidth = isMobile ? 290 : 330;

        // Card sits solidly and visibly at the bottom
        gsap.set(card, {
          x: xPos,
          y: yPos,
          width: compactWidth,
          rotation: u.rotate,
          scale: 1.0,
          opacity: 1, // Completely visible, never hidden
          zIndex: 10 + i,
          transformOrigin: "center center",
        });

        // The expandable review body inside is initially collapsed
        const bodyEl = card.querySelector(".review-expandable");
        if (bodyEl) {
          gsap.set(bodyEl, {
            maxHeight: 0,
            opacity: 0,
            marginTop: 0,
            overflow: "hidden",
          });
        }
      });

      // â”€â”€ 2. Entrance Animation: Replays smoothly every time user enters the section â”€â”€
      const playEntrance = () => {
        gsap.fromTo(
          cards,
          {
            y: "-110vh",
            opacity: 0,
            rotation: (i) => activeItems[i].unstructured.rotate + (i % 2 === 0 ? -10 : 10),
          },
          {
            y: (i) => {
              const u = activeItems[i].unstructured;
              return isMobile ? `${u.bottomY * 0.85}vh` : `${u.bottomY}vh`;
            },
            opacity: 1,
            rotation: (i) => activeItems[i].unstructured.rotate,
            duration: 1.25,
            stagger: 0.08,
            ease: "power3.out",
            overwrite: "auto",
          }
        );
      };

      ScrollTrigger.create({
        trigger: section,
        start: "top 25%", // Triggers smoothly when section approaches 80% view
        onEnter: playEntrance,
        onEnterBack: playEntrance,
        onLeaveBack: () => {
          // Reset cards to above screen so entering again triggers the fresh throw
          gsap.set(cards, { y: "-110vh", opacity: 0 });
        },
      });

      // â”€â”€ 3. Pinned Scroll Scrub Timeline: One by one rises to center, expands, then sweeps left â”€â”€
      // Total 5 cards. Total timeline duration: 5.0 units (1.0 unit per card).
      const scrubTl = gsap.timeline({
        scrollTrigger: {
          id: "activeItems-pin",
          trigger: section,
          start: "top top",
          end: "+=420%",
          pin: pinViewport,
          pinSpacing: true,
          scrub: 0.75, // Silky smooth scrub
          onUpdate: (self) => {
            const p = self.progress; // 0.0 to 1.0
            const currentIdx = Math.min(
              activeItems.length - 1,
              Math.floor(p * activeItems.length)
            );
            if (currentIdx !== activeStoryIdxRef.current) {
              setActiveStoryIdx(currentIdx);
            }
          },
        },
      });

      // Phase 0: Fade and slide the header up out of the way so cards have full height
      if (headerRef.current) {
        scrubTl.to(
          headerRef.current,
          {
            y: isMobile ? -100 : -150,
            opacity: 0,
            duration: 0.5,
            ease: "power2.out",
          },
          0
        );
      }

      activeItems.forEach((_, i) => {
        const card = cards[i];
        const cardStartTime = i * 1.0;
        const expandedWidth = isMobile ? "92vw" : "600px";
        const bodyEl = card.querySelector(".review-expandable");

        // Phase A: Card i leaves the bottom floor, moves into the CENTER (shifted upper to decrease white space)
        scrubTl.to(
          card,
          {
            x: 0,
            y: isMobile ? "-2vh" : "-3vh", // Shifted upper side to decrease empty white space
            width: expandedWidth,
            rotation: 0,
            scale: isMobile ? 1.0 : 1.02,
            opacity: 1,
            zIndex: 50, // Elevated over all cards on the floor
            duration: 0.35,
            ease: "power2.out",
          },
          cardStartTime
        );

        // Phase A2: Expand review body smoothly as it arrives in center
        if (bodyEl) {
          scrubTl.to(
            bodyEl,
            {
              maxHeight: 380,
              opacity: 1,
              marginTop: 16,
              duration: 0.28,
              ease: "power2.out",
            },
            cardStartTime + 0.08
          );
        }

        // Phase B: Dwell interval in center (user comfortably reads review in center)
        scrubTl.to(card, { duration: 0.35 }, cardStartTime + 0.35);

        // Phase C: Card i sweeps smoothly out to the LEFT SIDE
        scrubTl.to(
          card,
          {
            x: isMobile ? "-115vw" : "-125vw",
            rotation: -14,
            scale: 0.88,
            opacity: 0,
            zIndex: 5,
            duration: 0.3,
            ease: "power2.in",
          },
          cardStartTime + 0.7
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <div className="bg-[#f8fafc] border-y border-zinc-100">
      <section
        ref={sectionRef}
        id="activeItems"
        className="relative w-full"
        style={{ height: "460vh" }}
      >
      {/* â”€â”€ PINNED 100VH FULL-SCREEN 3D activeItems STAGE â”€â”€ */}
      <div
        ref={pinViewportRef}
        className="relative w-full h-screen min-h-screen overflow-hidden flex flex-col items-center justify-center select-none bg-[#f8fafc] text-zinc-900 transition-colors duration-300"
      >
        {/* Ambient Subtle Radial Lighting */}
        <div
          className="absolute inset-0 pointer-events-none z-0"
          style={{
            background:
              "radial-gradient(ellipse 65% 55% at 50% 50%, rgba(237,38,144,0.06) 0%, rgba(248,250,252,0.6) 60%, rgba(241,245,249,1) 100%)",
          }}
        />

        {/* â”€â”€ TOP HEADER (Centered Tagline, Headline, & Subtitle) â”€â”€ */}
        <header ref={headerRef} className="absolute top-0 left-0 right-0 z-40 w-full max-w-5xl mx-auto px-6 pt-20 sm:pt-28 pb-12 text-center pointer-events-none">
          <div className="text-[10px] sm:text-[11px] font-mono tracking-[0.3em] uppercase text-zinc-600 font-bold mb-4 inline-flex items-center justify-center gap-3">
            <span className="w-6 h-px bg-[#ed2690]" />
            <span>06 â€” VERIFIED EXPERIENCES</span>
            <span className="w-6 h-px bg-[#ed2690]" />
          </div>

          <h2 className="text-3xl sm:text-4xl font-light tracking-tight text-zinc-950 leading-tight mb-4">
            <AnimatedTextTitle text="Trusted by Dealers." textColor="#18181b" />{" "}
            <strong className="font-black text-black">
              <AnimatedTextTitle text="Proven by End Users." textColor="#09090b" delay={0.35} />
            </strong>
          </h2>
          <p className="mt-1 text-xs sm:text-sm font-mono text-zinc-600 uppercase tracking-widest font-semibold">
            Real Stories from Retail Dealers, Daily Commuters & Corporate Clients
          </p>
        </header>

        {/* Faint Architectural Background Watermark */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none z-0 overflow-hidden px-4">
          <span className="text-[10vw] font-black text-zinc-900/[0.035] tracking-[0.08em] sm:tracking-[0.12em] uppercase whitespace-nowrap select-none text-center">
            activeItems
          </span>
        </div>

        {/* â”€â”€ MAIN 3D CARDS FLOATING ARENA â”€â”€ */}
        <div
          ref={stageRef}
          className="relative flex-1 w-full h-full flex items-center justify-center overflow-hidden"
        >

          {/* 5 TESTIMONIAL BLOCKS (Solid white, razor-sharp typography, zero blur) */}
          {activeItems.map((t, i) => {
            const isActive = i === activeStoryIdx;
            return (
              <div
                key={t.id}
                ref={(el) => {
                  cardRefs.current[i] = el;
                }}
                className={`absolute p-4 sm:p-5 rounded-2xl bg-white border transition-shadow duration-300 will-change-transform select-none ${isActive ? "mt-[10vh]" : ""} ${
                  isActive
                    ? "border-[#ed2690]/50 shadow-[0_25px_60px_-15px_rgba(237,38,144,0.18),0_0_0_1px_rgba(237,38,144,0.3)] ring-1 ring-[#ed2690]/40"
                    : "border-zinc-200 shadow-[0_10px_25px_-5px_rgba(0,0,0,0.06),0_0_0_1px_rgba(0,0,0,0.02)] hover:border-zinc-300"
                }`}
                style={{
                  WebkitFontSmoothing: "antialiased",
                  MozOsxFontSmoothing: "grayscale",
                  textRendering: "optimizeLegibility",
                }}
              >
                {/* â”€â”€ 1. ALWAYS-VISIBLE PROFILE HEADER (Crisp, High-Contrast & Razor-Sharp) â”€â”€ */}
                <div className="flex items-center gap-3.5">
                  {/* Avatar Circle with Initials */}
                  <div className="w-11 h-11 rounded-full bg-zinc-950 text-white flex items-center justify-center font-mono font-bold text-xs tracking-wider shrink-0 shadow-sm border border-zinc-300">
                    {t.initials}
                  </div>

                  {/* Name, Designation & Location - Clean, Dark, Clear */}
                  <div className="flex flex-col text-left min-w-0 leading-tight">
                    {/* Name + Verified Pink Dot */}
                    <div className="flex items-center gap-1.5 flex-wrap">
                      <span className="text-[13px] sm:text-[14px] font-extrabold text-zinc-950 tracking-tight">
                        {t.name}
                      </span>
                      <span className="w-2 h-2 rounded-full bg-[#ed2690] inline-block shrink-0" />
                      <span className="text-[10px] font-mono tracking-wider text-[#ed2690] font-bold uppercase">
                        VERIFIED
                      </span>
                    </div>

                    {/* Designation - Dark & Clear (zinc-800 font-semibold) */}
                    <p className="text-[11px] sm:text-xs text-zinc-800 font-semibold truncate mt-0.5">
                      {t.role}
                    </p>

                    {/* Location - Clear (zinc-600 font-medium) */}
                    <div className="flex items-center gap-1 text-[11px] text-zinc-600 font-medium mt-0.5">
                      <MapPin className="w-3.5 h-3.5 text-zinc-600 shrink-0" />
                      <span className="truncate">{t.location}</span>
                    </div>
                  </div>
                </div>

                {/* â”€â”€ 2. EXPANDABLE REVIEW CONTENT (Smoothly expands when arriving in center) â”€â”€ */}
                <div className="review-expandable overflow-hidden">
                  {/* Top Bar: Stars Rating & Verified Badge */}
                  <div className="flex items-center justify-between gap-2 pt-3.5 border-t border-zinc-100">
                    <div className="flex items-center gap-1">
                      {Array.from({ length: t.rating }).map((_, starIdx) => (
                        <Star
                          key={starIdx}
                          className="w-4 h-4 fill-[#ed2690] text-[#ed2690] drop-shadow-xs"
                        />
                      ))}
                      <span className="ml-1 text-[11px] font-mono font-bold text-zinc-900">
                        {(t.rating || 5).toFixed(1)}
                      </span>
                    </div>
                  </div>

                  {/* Highlight Headline */}
                  <div className="text-[11px] sm:text-xs font-mono font-bold text-[#ed2690] uppercase tracking-wider mt-3">
                    &ldquo;{t.highlight}&rdquo;
                  </div>

                  {/* Full Review Text */}
                  <p className="text-xs sm:text-[13px] text-zinc-800 leading-relaxed font-normal mt-2 italic">
                    &ldquo;{t.review}&rdquo;
                  </p>

                  {/* Purchased Model Tag */}
                  <div className="mt-4 pt-3 border-t border-zinc-100 flex items-center justify-between">
                    <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-zinc-100 border border-zinc-300 text-zinc-800 text-[10px] font-mono font-semibold">
                      <Check className="w-3 h-3 text-[#ed2690]" />
                      <span>{t.productPurchased}</span>
                    </div>
                    <span className="text-[10px] font-mono text-zinc-500 uppercase font-semibold">
                      100% Verified Review
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
    </div>
  );
}
