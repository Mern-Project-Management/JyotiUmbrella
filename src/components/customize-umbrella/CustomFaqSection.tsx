"use client";

import { useState } from "react";
import { ChevronDown, ChevronUp, HelpCircle } from "lucide-react";
import AnimatedTextTitle from "@/components/about/AnimatedTextTitle";

export interface FaqItem {
  q: string;
  a: string;
  category?: string;
}

export const FAQS: FaqItem[] = [
  {
    category: "Ordering & MOQ",
    q: "What is the Minimum Order Quantity (MOQ) for placing an order?",
    a: "Our standard minimum order quantity starts at just 72 pieces per order, accommodating both bulk corporate procurement and specialized regional distribution.",
  },
  {
    category: "Fulfillment & Dispatch",
    q: "What are your standard delivery timelines?",
    a: "Ready-stock inventory is available for immediate dispatch upon order confirmation. For custom branded, printed, or scheduled manufacturing runs, standard delivery takes 7 to 15 business days depending on order specifications.",
  },
  {
    category: "Commercial Terms",
    q: "What are your accepted payment terms?",
    a: "All standard orders are processed on 100% advance payment prior to dispatch, ensuring immediate manufacturing allocation and accelerated order fulfillment.",
  },
  {
    category: "Branding & Customization",
    q: "Is custom branding and customization available?",
    a: "Yes, we offer precision custom logo screen printing across any of our umbrella models. Custom dyed or specific canopy color selections are available as specialized custom orders.",
  },
  {
    category: "Quality & Assurance",
    q: "What is your return and replacement policy?",
    a: "We guarantee complete quality assurance—any piece with a verified manufacturing defect is promptly replaced. In addition, used umbrellas can be serviced and repaired through our service network.",
  },
  {
    category: "Support & Repairs",
    q: "How are customer service queries and product complaints handled?",
    a: "End users and corporate clients can have their umbrellas inspected, serviced, repaired, or replaced directly through any of our authorized service centers nationwide.",
  },
  {
    category: "Retail Partnerships",
    q: "Do you supply promotional branding materials for retail outlets and dealers?",
    a: "Yes, we support our retail partners and distributor outlets with high-quality point-of-sale branding collaterals, including premium banners, posters, and display boards.",
  },
  {
    category: "Materials & Textiles",
    q: "What canopy fabrics are used in manufacturing?",
    a: "We engineer our umbrellas using premium-grade industrial textiles, including high-density polyester, water-repellent pongee, and durable taffeta nylon treated with waterproof and UV-resistant coatings.",
  },
  {
    category: "Engineering & Frames",
    q: "What frame materials and rib constructions are utilized?",
    a: "Our umbrella frames are fabricated using high-strength Cold Rolled Close Annealed (CRCA) steel for rigid structural support, alongside flexible Fiber-Reinforced Plastic (FRP) ribs for superior windproof resilience.",
  },
  {
    category: "Manufacturing Heritage",
    q: "Are Jyoti umbrellas manufactured in India?",
    a: "Yes, proudly 100% Make in India. All our umbrellas, precision framing assemblies, and rib punchings are manufactured completely in-house across our advanced production facilities.",
  },
];

interface CustomFaqSectionProps {
  content?: {
    badge?: string;
    title?: string;
    subtitle?: string;
    items?: { category?: string; q?: string; a?: string }[];
  };
}

export default function CustomFaqSection({ content }: CustomFaqSectionProps = {}) {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const activeFaqs: FaqItem[] =
    content?.items && content.items.length > 0
      ? content.items.map((item, idx) => ({
          category: item.category || FAQS[idx % FAQS.length].category,
          q: item.q || FAQS[idx % FAQS.length].q,
          a: item.a || FAQS[idx % FAQS.length].a,
        }))
      : FAQS;

  return (
    <section className="py-16 sm:py-20 bg-white border-t border-zinc-200">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-1.5 text-xs font-mono font-bold uppercase tracking-wider text-[#ed2690] bg-[#ed2690]/10 mb-3 px-3 py-1 rounded-full">
            <HelpCircle className="w-3.5 h-3.5 text-[#ed2690]" />
            <span>{content?.badge || "Manufacturing & Commercial FAQ"}</span>
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-medium text-zinc-900 mt-2 tracking-tight">
            {content?.title ? (
              <span className="font-bold text-zinc-900">{content.title}</span>
            ) : (
              <>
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
              </>
            )}
          </h2>
          <p className="text-zinc-500 text-xs sm:text-sm mt-3 max-w-2xl mx-auto leading-relaxed">
            {content?.subtitle ||
              "Essential information regarding order quantities, manufacturing specifications, branding capabilities, and after-sales support."}
          </p>
        </div>

        {/* FAQ Accordion List */}
        <div className="space-y-3">
          {activeFaqs.map((faq, idx) => {
            const isOpen = openFaq === idx;
            const indexStr = String(idx + 1).padStart(2, "0");

            return (
              <div
                key={idx}
                className={`rounded-2xl border transition-all duration-200 overflow-hidden ${
                  isOpen
                    ? "border-[#ed2690]/40 bg-white shadow-md shadow-[#ed2690]/5 ring-1 ring-[#ed2690]/10"
                    : "border-zinc-200/90 bg-[#f8f9fa] hover:border-zinc-300 hover:bg-zinc-50/80"
                }`}
              >
                <button
                  type="button"
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                  className="w-full p-4 sm:p-5 text-left flex items-start sm:items-center justify-between gap-4 cursor-pointer transition-colors"
                >
                  <div className="flex items-start sm:items-center gap-3 sm:gap-4 min-w-0">
                    <span
                      className={`text-[11px] sm:text-xs font-mono font-bold px-2 py-0.5 rounded-md transition-colors shrink-0 ${
                        isOpen
                          ? "bg-[#ed2690] text-white"
                          : "bg-zinc-200/80 text-zinc-600"
                      }`}
                    >
                      {indexStr}
                    </span>
                    <div>
                      <span
                        className={`text-xs sm:text-sm font-bold transition-colors block ${
                          isOpen ? "text-[#ed2690]" : "text-zinc-900"
                        }`}
                      >
                        {faq.q}
                      </span>
                    </div>
                  </div>

                  <div className="shrink-0 pt-0.5 sm:pt-0">
                    {isOpen ? (
                      <ChevronUp className="w-4 h-4 sm:w-5 sm:h-5 text-[#ed2690]" />
                    ) : (
                      <ChevronDown className="w-4 h-4 sm:w-5 sm:h-5 text-zinc-400" />
                    )}
                  </div>
                </button>

                {isOpen && (
                  <div className="px-4 sm:px-5 pb-5 pt-1 text-md sm:text-[16px] text-zinc-600 leading-relaxed border-t border-zinc-100 bg-white">
                    <div className="pl-0 sm:pl-10 text-zinc-700 font-normal">
                      {faq.a}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
