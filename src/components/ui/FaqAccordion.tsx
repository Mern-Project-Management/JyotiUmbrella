"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

interface FaqItem {
  question: string;
  answer: string;
}

interface FaqAccordionProps {
  productName: string;
  faqs: FaqItem[];
}

export default function FaqAccordion({ productName, faqs }: FaqAccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="bg-white rounded-2xl border border-zinc-200/90 shadow-sm p-5 sm:p-8 mb-8">
      <div className="text-center mb-6">
        <span className="inline-block px-2.5 py-0.5 rounded-full text-[10px] sm:text-[11px] font-bold text-white bg-gradient-to-r from-[#ed2690] to-zinc-900 mb-2 uppercase tracking-wider">
          {productName} FAQs
        </span>
        <h3 className="text-lg sm:text-xl font-bold text-zinc-900">
          Frequently Asked Questions
        </h3>
      </div>

      <div className="space-y-2.5 max-w-3xl mx-auto">
        {faqs.map((faq, idx) => {
          const isOpen = openIndex === idx;
          return (
            <div
              key={idx}
              className={`rounded-xl border transition-all duration-300 overflow-hidden ${
                isOpen
                  ? "bg-[#faf8f6] border-[#ed2690]/60 shadow-sm"
                  : "bg-white border-zinc-200 hover:border-zinc-300"
              }`}
            >
              <button
                type="button"
                onClick={() => setOpenIndex(isOpen ? null : idx)}
                className="w-full text-left p-3 sm:p-4 flex items-center justify-between gap-3 cursor-pointer focus:outline-none"
              >
                <span
                  className={`text-xs sm:text-sm font-bold ${
                    isOpen ? "text-[#ed2690]" : "text-zinc-900"
                  }`}
                >
                  {faq.question}
                </span>
                <span
                  className={`shrink-0 w-6 h-6 rounded-full flex items-center justify-center transition-transform duration-300 ${
                    isOpen ? "bg-[#ed2690] text-white rotate-180" : "bg-zinc-100 text-zinc-600"
                  }`}
                >
                  <ChevronDown className="w-3.5 h-3.5" />
                </span>
              </button>
              {isOpen && (
                <div className="px-3 pb-3 sm:px-4 sm:pb-4 text-[11px] sm:text-xs text-zinc-600 leading-relaxed pt-1.5 border-t border-zinc-100">
                  {faq.answer}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
