"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";

interface FAQItem {
  question: string;
  answer: string;
}

interface BlogFAQsProps {
  faqs: FAQItem[];
}

export default function BlogFAQs({ faqs }: BlogFAQsProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  if (!faqs || faqs.length === 0) return null;

  return (
    <div className="w-full max-w-4xl mx-auto space-y-6">
      <h2 className="font-outfit text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
        Frequently Asked Questions (FAQs)
      </h2>

      <div className="space-y-4">
        {faqs.map((faq, index) => {
          const isOpen = openIndex === index;

          return (
            <div
              key={index}
              className={`border rounded-2xl transition-all duration-300 ${
                isOpen
                  ? "bg-slate-50/80 border-indigo-200/60 shadow-sm"
                  : "bg-white border-slate-200/60 hover:border-slate-300"
              }`}
            >
              <button
                type="button"
                onClick={() => setOpenIndex(isOpen ? null : index)}
                aria-expanded={isOpen}
                aria-controls={`blog-faq-answer-${index}`}
                className="w-full flex justify-between items-center px-6 py-5 text-left font-outfit font-bold text-slate-800 hover:text-brand-indigo transition-colors gap-4"
              >
                <h3 className="text-base sm:text-lg leading-snug font-bold">{faq.question}</h3>
                <ChevronDown
                  className={`h-5 w-5 text-slate-400 shrink-0 transition-transform duration-300 ${
                    isOpen ? "rotate-180 text-brand-indigo" : ""
                  }`}
                />
              </button>

              {/* Answer stays in the HTML (collapsed) so search engines can read it. */}
              <motion.div
                id={`blog-faq-answer-${index}`}
                initial={false}
                animate={{ height: isOpen ? "auto" : 0, opacity: isOpen ? 1 : 0 }}
                transition={{ duration: 0.25, ease: "easeInOut" }}
                className="overflow-hidden"
                aria-hidden={!isOpen}
              >
                <div className="px-6 pb-6 pt-1 text-sm text-slate-600 leading-relaxed font-normal border-t border-slate-100/50 mt-1 pt-4">
                  {faq.answer}
                </div>
              </motion.div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
