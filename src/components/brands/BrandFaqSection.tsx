"use client";

import { useState, useEffect, useRef } from "react";
import { ChevronDown } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { BrandFaqItem } from "@/app/api/brands-page/route";

interface BrandFaqSectionProps {
  heading: string;
  faqs: BrandFaqItem[];
}

export default function BrandFaqSection({ heading, faqs }: BrandFaqSectionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const el = sectionRef.current;
    if (!el) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        el.querySelectorAll(".faq-reveal"),
        { opacity: 0, y: 24 },
        {
          opacity: 1,
          y: 0,
          duration: 0.65,
          stagger: 0.08,
          ease: "power3.out",
          scrollTrigger: {
            trigger: el,
            start: "top 80%",
            end: "bottom 20%",
            toggleActions: "play reverse play reverse",
          },
        }
      );
    }, el);
    return () => ctx.revert();
  }, [faqs]);

  if (!faqs || faqs.length === 0) return null;

  return (
    <section ref={sectionRef} className="py-12 sm:py-16 bg-white text-zinc-900 border-t border-zinc-200/80">
      <div className="max-w-[1408px] mx-auto px-[30px] lg:px-[50px]">
        <div className="max-w-3xl mx-auto">
          <div className="faq-reveal text-center mb-7">
            <span className="inline-block px-3 py-1 rounded-full bg-gradient-to-r from-[#ed2690] to-zinc-900 text-white text-[10px] font-bold uppercase tracking-[0.2em] mb-2.5">
              Brand FAQs
            </span>
            <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold tracking-tight text-zinc-950">
              {heading}
            </h2>
          </div>

          <div className="space-y-2.5">
            {faqs.map((faq, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div
                  key={idx}
                  className={`faq-reveal rounded-2xl border transition-all duration-200 ${
                    isOpen
                      ? "border-[#ed2690]/50 bg-[#fdf2f8]/40 shadow-xs"
                      : "border-zinc-200/90 bg-white hover:border-zinc-300"
                  }`}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    className="w-full px-4 sm:px-5 py-3.5 flex items-center justify-between gap-4 text-left cursor-pointer focus:outline-none"
                  >
                    <span
                      className={`text-xs sm:text-sm font-semibold transition-colors ${
                        isOpen ? "text-[#ed2690]" : "text-zinc-900"
                      }`}
                    >
                      {faq.question}
                    </span>
                    <span
                      className={`shrink-0 w-7 h-7 rounded-full flex items-center justify-center transition-all duration-200 ${
                        isOpen
                          ? "bg-[#ed2690] text-white rotate-180"
                          : "bg-zinc-100 text-zinc-500"
                      }`}
                    >
                      <ChevronDown className="w-4 h-4" />
                    </span>
                  </button>

                  <div
                    className={`grid transition-all duration-300 ease-out ${
                      isOpen
                        ? "grid-rows-[1fr] opacity-100"
                        : "grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="px-4 sm:px-5 pb-4 pt-0.5 text-sm sm:text-[15px]  text-zinc-600 leading-relaxed border-t border-zinc-200/60">
                        {faq.answer}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
