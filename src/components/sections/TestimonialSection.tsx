"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Star } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

export default function TestimonialSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

  const reviews = [
    {
      name: "Aarav Mehta",
      designation: "Business Owner",
      initials: "AM",
      rating: 5,
      review:
        "The build quality and finish are excellent. It feels premium while still being practical for everyday use.",
    },
    {
      name: "Priya Shah",
      designation: "Architect",
      initials: "PS",
      rating: 5,
      review:
        "I really liked the minimal design. The umbrella feels sturdy and looks much more refined than typical everyday umbrellas.",
    },
    {
      name: "Rahul Patel",
      designation: "Corporate Professional",
      initials: "RP",
      rating: 5,
      review:
        "Compact, elegant and reliable. It has become something I keep with me every day during the monsoon.",
    },
  ];

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (cardsRef.current) {
        gsap.from(cardsRef.current.children, {
          scrollTrigger: {
            trigger: cardsRef.current,
            start: "top 85%",
            toggleActions: "play none none none",
            once: true,
          },
          y: 40,
          opacity: 0,
          stagger: 0.12,
          duration: 0.85,
          ease: "power3.out",
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="testimonials"
      className="relative w-full min-h-screen py-24 sm:py-32 bg-[#f8fafc] text-zinc-900 overflow-hidden border-t border-zinc-200/80"
    >
      <div className="relative z-30 max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <div className="text-[11px] font-mono tracking-[0.25em] uppercase text-zinc-500 mb-6 inline-flex items-center gap-3">
            <span className="w-6 h-px bg-[#ed2690]" />
            <span className="font-bold">06 — TESTIMONIALS</span>
            <span className="w-6 h-px bg-[#ed2690]" />
          </div>

          <div className="text-xs font-mono uppercase tracking-widest text-[#ed2690] font-bold mb-3">
            Trusted in Every Season
          </div>

          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-light tracking-tight text-zinc-950 leading-tight">
            What Our <strong className="font-black text-black">Customers Say.</strong>
          </h2>
        </div>

        {/* 3D Umbrella Focus Area Spacer (Center Reduced) */}
        <div className="w-full h-[180px] sm:h-[220px] pointer-events-none flex items-center justify-center relative mb-8">
          <div className="text-center opacity-0 select-none">
            [3D Model Floating Center Layered]
          </div>
        </div>

        {/* Review Cards in Light Theme */}
        <div
          ref={cardsRef}
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          {reviews.map((r, i) => (
            <div
              key={i}
              className="p-8 rounded-2xl bg-white border border-zinc-200/90 hover:border-zinc-400 transition-all duration-300 flex flex-col justify-between hover:shadow-xl shadow-xs"
            >
              <div>
                {/* 5 Stars Rating with Brand Pink */}
                <div className="flex items-center gap-1.5 mb-6">
                  {Array.from({ length: r.rating }).map((_, starIdx) => (
                    <Star
                      key={starIdx}
                      className="w-4 h-4 fill-[#ed2690] text-[#ed2690]"
                    />
                  ))}
                </div>

                <p className="text-sm sm:text-base text-zinc-700 leading-relaxed font-normal mb-8 italic">
                  &ldquo;{r.review}&rdquo;
                </p>
              </div>

              <div className="pt-6 border-t border-zinc-100 flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-zinc-900 flex items-center justify-center text-xs font-mono font-bold text-white tracking-widest shadow-xs">
                  {r.initials}
                </div>
                <div>
                  <h4 className="text-sm font-bold text-zinc-950">{r.name}</h4>
                  <p className="text-xs text-zinc-500 font-mono">
                    {r.designation}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
