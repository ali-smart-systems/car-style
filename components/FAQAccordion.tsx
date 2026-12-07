"use client";

import { useState } from "react";
import type { ServiceFAQ } from "@/lib/siteData";

interface FAQAccordionProps {
  items: ServiceFAQ[];
}

export default function FAQAccordion({ items }: FAQAccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="space-y-3.5">
      {items.map((faq, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div
            key={faq.question}
            className={`rounded-2xl border transition-all duration-200 overflow-hidden ${
              isOpen
                ? "bg-[#111829] border-amber-400/40 shadow-lg shadow-amber-500/5"
                : "bg-[#0d121e] border-white/[0.08] hover:border-white/20"
            }`}
          >
            <button
              type="button"
              onClick={() => setOpenIndex(isOpen ? null : idx)}
              aria-expanded={isOpen}
              className="w-full px-5 sm:px-6 py-4 sm:py-5 text-right flex items-center justify-between gap-4 cursor-pointer"
            >
              <span className="text-sm sm:text-base font-extrabold text-white leading-relaxed">
                {faq.question}
              </span>
              <span
                className={`w-8 h-8 shrink-0 rounded-xl flex items-center justify-center border transition-all ${
                  isOpen
                    ? "bg-amber-400 text-slate-950 border-amber-300 rotate-180"
                    : "bg-white/[0.04] text-slate-300 border-white/10"
                }`}
              >
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="m6 9 6 6 6-6" />
                </svg>
              </span>
            </button>

            {isOpen && (
              <div className="px-5 sm:px-6 pb-5 pt-0 text-sm sm:text-[15px] text-slate-300 leading-8 border-t border-white/[0.06]">
                <p className="pt-3.5">{faq.answer}</p>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
