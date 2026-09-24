"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Star, ShieldCheck, MapPin, Sparkles, Check } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

// ── 5 Authentic Luxury Customer Testimonials ────────────────────────────────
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
    name: "Aarav Mehta",
    role: "Founder & Creative Director, Studio Apex",
    location: "Mumbai, Maharashtra",
    productPurchased: "Aether Black • Titanium Series",
    initials: "AM",
    rating: 5,
    highlight: "Withstood 80 km/h Mumbai Coastal Squalls",
    review:
      "Living along Marine Drive, coastal squalls destroy ordinary umbrellas in weeks. The Aether Black is in a league of its own — the aerodynamic titanium ribs deflect gale-force gusts effortlessly without inverted buckling. It feels like tailored armor in your hand.",
    badge: "Verified Owner • 120 km/h Tested",
    unstructured: { bottomX: -32, bottomY: 26, rotate: -4 },
  },
  {
    id: "REV-002",
    name: "Priya Shah",
    role: "Senior Landscape Architect",
    location: "Bengaluru, Karnataka",
    productPurchased: "Urban Fold • Daily Mobility",
    initials: "PS",
    rating: 5,
    highlight: "Whisper-Quiet 0.3s Kinetic Deployment",
    review:
      "As an architect, I look for precision engineering and pure minimalism. The Urban Fold slips into my everyday leather tote with zero bulk. The kinetic 0.3s automatic push-button opens with whisper-quiet smoothness, and the matte grip is pure ergonomic luxury.",
    badge: "Verified Owner • Featherweight 210g",
    unstructured: { bottomX: -16, bottomY: 31, rotate: 3 },
  },
  {
    id: "REV-003",
    name: "Dr. Vikramaditya Malhotra",
    role: "Senior Vascular Surgeon & Collector",
    location: "New Delhi, NCR",
    productPurchased: "Executive Shield • Bespoke Heritage",
    initials: "VM",
    rating: 5,
    highlight: "Heirloom Craftsmanship & Solid Chestnut Handle",
    review:
      "The handcrafted solid chestnut crook handle and machined brass ferrules evoke the heritage of classic Savile Row tailoring. It provides commanding presence and broad, dry canopy shelter for long walks in the capital rains. A true heirloom piece.",
    badge: "Verified Owner • Bespoke Handcrafted",
    unstructured: { bottomX: 0, bottomY: 25, rotate: -2 },
  },
  {
    id: "REV-004",
    name: "Ananya Deshmukh",
    role: "Creative Producer & Travel Journalist",
    location: "Pune, Maharashtra",
    productPurchased: "Monsoon Pro • Storm Defense",
    initials: "AD",
    rating: 5,
    highlight: "Tested in Cherrapunji Monsoon Torrent",
    review:
      "I field-tested the Monsoon Pro during the monsoon in Meghalaya. The 210T nano-barrier pongee sheds water like a lotus leaf — one gentle flick and it's dry enough to put inside my bag. The dual-vented canopy never flipped once in torrential downpours.",
    badge: "Verified Owner • Dual-Vent Anti-Inversion",
    unstructured: { bottomX: 16, bottomY: 32, rotate: 4 },
  },
  {
    id: "REV-005",
    name: "Rohan & Neha Singhania",
    role: "Managing Directors, Heritage Luxury Estates",
    location: "Kolkata, West Bengal",
    productPurchased: "Jyoti Corporate Custom Fleet",
    initials: "RS",
    rating: 5,
    highlight: "Unmatched Feedback from International Guests",
    review:
      "We commissioned a bespoke fleet of branded Jyoti umbrellas for our heritage boutique estates. Our international guests constantly praise their substantial balance, exquisite detailing, and unwavering reliability. It represents Indian luxury craft at its finest.",
    badge: "Verified Fleet Client • Bespoke Hospitality",
    unstructured: { bottomX: 32, bottomY: 27, rotate: -3 },
  },
];

export default function TestimonialSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const pinViewportRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

  // Active story index (0 to 4)
  const [activeStoryIdx, setActiveStoryIdx] = useState<number>(0);
  const activeStoryIdxRef = useRef<number>(0);
  activeStoryIdxRef.current = activeStoryIdx;

  useEffect(() => {
    const section = sectionRef.current;
    const pinViewport = pinViewportRef.current;
    const cards = cardRefs.current.filter(Boolean) as HTMLDivElement[];
    if (!section || !pinViewport || cards.length !== TESTIMONIALS.length) return;

    const isMobile = window.innerWidth < 1024;

    const ctx = gsap.context(() => {
      // ── 1. Initial Setup: All cards placed on the bottom floor, 100% visible & crisp ──
      cards.forEach((card, i) => {
        const u = TESTIMONIALS[i].unstructured;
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

      // ── 2. Entrance Animation: Replays smoothly every time user enters the section ──
      const playEntrance = () => {
        gsap.fromTo(
          cards,
          {
            y: "-110vh",
            opacity: 0,
            rotation: (i) => TESTIMONIALS[i].unstructured.rotate + (i % 2 === 0 ? -10 : 10),
          },
          {
            y: (i) => {
              const u = TESTIMONIALS[i].unstructured;
              return isMobile ? `${u.bottomY * 0.85}vh` : `${u.bottomY}vh`;
            },
            opacity: 1,
            rotation: (i) => TESTIMONIALS[i].unstructured.rotate,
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

      // ── 3. Pinned Scroll Scrub Timeline: One by one rises to center, expands, then sweeps left ──
      // Total 5 cards. Total timeline duration: 5.0 units (1.0 unit per card).
      const scrubTl = gsap.timeline({
        scrollTrigger: {
          id: "testimonials-pin",
          trigger: section,
          start: "top top",
          end: "+=420%",
          pin: pinViewport,
          pinSpacing: true,
          scrub: 0.75, // Silky smooth scrub
          onUpdate: (self) => {
            const p = self.progress; // 0.0 to 1.0
            const currentIdx = Math.min(
              TESTIMONIALS.length - 1,
              Math.floor(p * TESTIMONIALS.length)
            );
            if (currentIdx !== activeStoryIdxRef.current) {
              setActiveStoryIdx(currentIdx);
            }
          },
        },
      });

      TESTIMONIALS.forEach((_, i) => {
        const card = cards[i];
        const cardStartTime = i * 1.0;
        const expandedWidth = isMobile ? "92vw" : "600px";
        const bodyEl = card.querySelector(".review-expandable");

        // Phase A: Card i leaves the bottom floor, moves into the CENTER (lowered to +7vh so it never overlaps the section heading)
        scrubTl.to(
          card,
          {
            x: 0,
            y: isMobile ? "8vh" : "7vh", // Positioned lower so it leaves clean clearance below the heading!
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
    <section
      ref={sectionRef}
      id="testimonials"
      className="relative w-full"
      style={{ height: "460vh" }}
    >
      {/* ── PINNED 100VH FULL-SCREEN 3D TESTIMONIALS STAGE ── */}
      <div
        ref={pinViewportRef}
        className="relative w-full h-screen min-h-screen overflow-hidden flex flex-col justify-between select-none bg-[#f8fafc] text-zinc-900 transition-colors duration-300"
      >
        {/* Ambient Subtle Radial Lighting */}
        <div
          className="absolute inset-0 pointer-events-none z-0"
          style={{
            background:
              "radial-gradient(ellipse 65% 55% at 50% 50%, rgba(237,38,144,0.06) 0%, rgba(248,250,252,0.6) 60%, rgba(241,245,249,1) 100%)",
          }}
        />

        {/* Faint Architectural Background Watermark */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none z-0 overflow-hidden">
          <span className="text-[15vw] font-black text-zinc-900/[0.03] tracking-[0.2em] uppercase whitespace-nowrap">
            TESTIMONIALS
          </span>
        </div>

        {/* ── TOP HEADER (Delassus Style with Story Counter) ── */}
        <header className="relative z-40 w-full max-w-7xl mx-auto px-6 sm:px-10 pt-20 sm:pt-24 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="w-6 h-px bg-[#ed2690]" />
            <span className="text-[10px] sm:text-[11px] font-mono tracking-[0.3em] uppercase text-zinc-600 font-bold">
              06 — VERIFIED EXPERIENCES
            </span>
          </div>

          {/* Active Story Counter Pill & Dynamic Dots */}
          <div className="flex items-center gap-3 sm:gap-4">
            <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-full bg-white border border-zinc-200 shadow-xs text-zinc-600 font-mono text-xs">
              <Sparkles className="w-3.5 h-3.5 text-[#ed2690] animate-pulse" />
              <span>Scroll to reveal full reviews</span>
            </div>

            <div className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white border border-zinc-300/80 text-zinc-900 font-mono text-xs font-bold shadow-xs">
              <span className="text-[#ed2690]">0{activeStoryIdx + 1}</span>
              <span className="text-zinc-400">/ 05</span>
            </div>
          </div>
        </header>

        {/* ── MAIN 3D CARDS FLOATING ARENA ── */}
        <div
          ref={stageRef}
          className="relative flex-1 w-full h-full flex items-center justify-center overflow-hidden"
        >
          {/* Centered Headline & Context (Positioned high at top with clean clearance) */}
          <div className="absolute top-1 sm:top-2 left-0 right-0 text-center pointer-events-none z-10 px-4">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-light tracking-tight text-zinc-950">
              Tested by Nature.{" "}
              <strong className="font-black text-black">Loved by Explorers.</strong>
            </h2>
            <p className="mt-1.5 text-xs sm:text-sm font-mono text-zinc-600 uppercase tracking-widest font-semibold">
              Real Stories of Storm Defense & Tailored Luxury
            </p>
          </div>

          {/* 5 TESTIMONIAL BLOCKS (Solid white, razor-sharp typography, zero blur) */}
          {TESTIMONIALS.map((t, i) => {
            const isActive = i === activeStoryIdx;
            return (
              <div
                key={t.id}
                ref={(el) => {
                  cardRefs.current[i] = el;
                }}
                className={`absolute p-4 sm:p-5 rounded-2xl bg-white border transition-shadow duration-300 will-change-transform select-none ${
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
                {/* ── 1. ALWAYS-VISIBLE PROFILE HEADER (Crisp, High-Contrast & Razor-Sharp) ── */}
                <div className="flex items-center gap-3.5">
                  {/* Avatar Circle with Initials */}
                  <div className="w-11 h-11 rounded-full bg-zinc-950 text-white flex items-center justify-center font-mono font-bold text-xs tracking-wider shrink-0 shadow-sm border border-zinc-300">
                    {t.initials}
                  </div>

                  {/* Name, Designation & Location - Clean, Dark, Clear */}
                  <div className="flex flex-col text-left min-w-0 leading-tight">
                    {/* Name + Verified Pink Dot */}
                    <div className="flex items-center gap-1.5 flex-wrap">
                      <span className="text-[15px] sm:text-base font-extrabold text-zinc-950 tracking-tight">
                        {t.name}
                      </span>
                      <span className="w-2 h-2 rounded-full bg-[#ed2690] inline-block shrink-0" />
                      <span className="text-[10px] font-mono tracking-wider text-[#ed2690] font-bold uppercase">
                        VERIFIED
                      </span>
                    </div>

                    {/* Designation - Dark & Clear (zinc-800 font-semibold) */}
                    <p className="text-xs sm:text-[13px] text-zinc-800 font-semibold truncate mt-0.5">
                      {t.role}
                    </p>

                    {/* Location - Clear (zinc-600 font-medium) */}
                    <div className="flex items-center gap-1 text-xs text-zinc-600 font-medium mt-0.5">
                      <MapPin className="w-3.5 h-3.5 text-zinc-600 shrink-0" />
                      <span className="truncate">{t.location}</span>
                    </div>
                  </div>
                </div>

                {/* ── 2. EXPANDABLE REVIEW CONTENT (Smoothly expands when arriving in center) ── */}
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
                      <span className="ml-1 text-xs font-mono font-bold text-zinc-900">
                        5.0
                      </span>
                    </div>

                    <div className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-50 border border-emerald-300 text-emerald-900 text-[10px] font-mono tracking-wider uppercase font-bold">
                      <ShieldCheck className="w-3.5 h-3.5 text-emerald-700" />
                      <span>{t.badge}</span>
                    </div>
                  </div>

                  {/* Highlight Headline */}
                  <div className="text-xs sm:text-sm font-mono font-bold text-[#ed2690] uppercase tracking-wider mt-3">
                    &ldquo;{t.highlight}&rdquo;
                  </div>

                  {/* Full Review Text */}
                  <p className="text-sm sm:text-base text-zinc-800 leading-relaxed font-normal mt-2 italic">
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
  );
}
