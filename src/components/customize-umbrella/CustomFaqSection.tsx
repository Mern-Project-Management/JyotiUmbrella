"use client";

import { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";
import AnimatedTextTitle from "@/components/about/AnimatedTextTitle";

export const FAQS = [
  {
    q: "What is the Minimum Order Quantity (MOQ) for custom umbrellas?",
    a: "Our standard MOQ starts at 500 units for single-color silk-screen canopy branding on our in-stock frames. For fully bespoke custom frame tooling, specialized handle molding, or full-canopy dye-sublimation, the MOQ is 1,000 to 2,000 units.",
  },
  {
    q: "Can you match our exact corporate Pantone color code?",
    a: "Yes, absolutely. We utilize computerized spectrophotometer ink-mixing to ensure 100% Pantone Formula Guide (PMS) matching. We also test color vibrancy and opacity under standardized D65 lighting to eliminate chromatic drift.",
  },
  {
    q: "How does the sample prototype approval process work?",
    a: "Upon receiving your vector artwork (AI, EPS, or high-res PDF), our industrial design department delivers a digital 3D proof within 24 hours. Once the digital mockup is signed off, we fabricate a physical golden sample and courier it to you in 5 to 7 business days.",
  },
  {
    q: "What are your standard bulk production and delivery lead times?",
    a: "Standard bulk production takes 14 to 20 business days after golden sample approval. We offer express fast-track scheduling for time-sensitive corporate conferences or product launches with rush surcharges.",
  },
  {
    q: "What custom packaging options do you offer?",
    a: "We manufacture customized matching fabric sleeves with woven brand tags, matte black magnetic gift presentation boxes with silver/gold foil stamping, cylindrical cardboard craft tubes, and barcode-ready retail hangtags.",
  },
  {
    q: "Do you supply nationwide across India and support international exports?",
    a: "Yes. We maintain central dispatch hubs in Mumbai and pan-India logistics networks delivering to any Tier 1, 2, or 3 industrial city with full transit insurance. We also fulfill export containers (FOB/CIF) to the Middle East, Europe, and North America.",
  },
];

export default function CustomFaqSection() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <section className="py-16 bg-white border-t border-zinc-200">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <span className="inline-block text-xs font-mono font-bold uppercase tracking-wider text-[#ed2690] bg-[#ed2690]/10 mb-3 px-3 py-1 rounded-full">
            Custom Manufacturing FAQ
          </span>
          <h2 className="text-2xl sm:text-3xl lg:text-3xl font-medium text-zinc-900 mt-2 tracking-tight">
            <AnimatedTextTitle
              text="Frequently Asked"
              textColor="#18181b"
              className="text-zinc-900"
            />{" "}
            <AnimatedTextTitle
              text="Questions"
              textColor="#ed2690"
              delay={0.35}
              className="text-[#ed2690] font-bold"
            />
          </h2>
          <p className="text-zinc-500 text-[11px] sm:text-xs mt-4 leading-relaxed">
            Everything you need to know about our custom umbrella manufacturing process.
          </p>
        </div>

        <div className="space-y-3">
          {FAQS.map((faq, idx) => (
            <div
              key={idx}
              className="rounded-2xl border border-zinc-200/90 overflow-hidden transition-all bg-[#f8f9fa]"
            >
              <button
                type="button"
                onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                className="w-full p-4 sm:p-5 text-left font-bold text-zinc-900 text-xs sm:text-sm flex items-center justify-between gap-4 hover:text-[#ed2690] transition-colors cursor-pointer"
              >
                <span>{faq.q}</span>
                {openFaq === idx ? (
                  <ChevronUp className="w-5 h-5 text-[#ed2690] flex-shrink-0" />
                ) : (
                  <ChevronDown className="w-5 h-5 text-zinc-400 flex-shrink-0" />
                )}
              </button>
              {openFaq === idx && (
                <div className="px-4 sm:px-5 pb-5 text-[11px] sm:text-xs text-zinc-600 leading-relaxed border-t border-zinc-200/60 pt-3 bg-white">
                  {faq.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
