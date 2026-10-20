"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { FAQItem } from "@/types/sports";

interface SportFAQsProps {
  faqs: FAQItem[];
  accentGradient: string;
  badgeBg: string;
  bgClass?: string;
}

export default function SportFAQs({
  faqs,
  accentGradient,
  badgeBg,
  bgClass = "bg-white"
}: SportFAQsProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  const openFAQ = (index: number) => {
    setOpenIndex(index);
  };

  const closeFAQ = () => {
    setOpenIndex(null);
  };

  return (
    <section
      className={`py-14 md:py-20 ${bgClass} relative overflow-hidden`}
      id="faqs"
    >
      {/* Subtle Background */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-[10%] left-[-10%] w-[400px] h-[400px] bg-blue-100/20 rounded-full blur-[100px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[400px] h-[400px] bg-blue-100/20 rounded-full blur-[100px]" />
      </div>

      {/* Subtle Dot Pattern */}
      <div
        className="absolute inset-0 opacity-[0.05] pointer-events-none"
        style={{
          backgroundImage: `radial-gradient(circle, #64748b 1px, transparent 1px)`,
          backgroundSize: "28px 28px",
        }}
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* LEFT: Info Panel */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-5 self-start"
          >
            <h2 className="font-outfit text-2xl sm:text-3xl lg:text-[2rem] font-extrabold text-slate-900 tracking-tight leading-[1.15]">
              Frequently Asked{" "}
              <span className="text-blue-600">Questions</span>
            </h2>

            <p className="text-slate-600 mt-4 leading-relaxed text-sm">
              Got questions about integrations, security, or legal setups?
              We&apos;re here to help with clear, honest answers to the most common
              queries.
            </p>

            <p className="text-sm text-slate-500 mt-4">
              Can&apos;t find what you&apos;re looking for?{" "}
              <a
                href="#contact"
                className="text-blue-600 font-semibold hover:text-blue-700 hover:underline transition-colors"
              >
                Contact us →
              </a>
            </p>
          </motion.div>

          {/* RIGHT: FAQ Accordion */}
          <div
            className="lg:col-span-7 space-y-2 self-start"
            onMouseLeave={closeFAQ}
          >
            {faqs.map((faq, index) => {
              const isOpen = openIndex === index;

              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.35, delay: index * 0.04 }}
                  onMouseEnter={() => openFAQ(index)}
                  className={`group relative bg-white border rounded-xl overflow-hidden transition-all duration-300 ${
                    isOpen
                      ? "border-blue-200 shadow-sm shadow-blue-100/50"
                      : "border-slate-200/80 hover:border-blue-200/70"
                  }`}
                >
                  {/* Left accent line */}
                  {isOpen && (
                    <div className="absolute left-0 top-0 bottom-0 w-1 bg-blue-600" />
                  )}

                  <button
                    onClick={() => toggleFAQ(index)}
                    aria-expanded={isOpen}
                    aria-controls={`sport-faq-answer-${index}`}
                    className="w-full px-4 py-3.5 flex items-center justify-between text-left focus:outline-none cursor-pointer gap-3"
                  >
                    <div className="flex items-center gap-3 flex-1 min-w-0">
                      <span
                        className={`flex-shrink-0 h-7 w-7 rounded-md flex items-center justify-center text-[10px] font-bold transition-all duration-300 ${
                          isOpen
                            ? "bg-blue-600 text-white"
                            : "bg-slate-100 text-slate-500 group-hover:bg-blue-50 group-hover:text-blue-600"
                        }`}
                      >
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span
                        className={`font-outfit font-semibold text-sm transition-colors ${
                          isOpen
                            ? "text-slate-900"
                            : "text-slate-700 group-hover:text-slate-900"
                        }`}
                      >
                        {faq.question}
                      </span>
                    </div>

                    <motion.div
                      animate={{ rotate: isOpen ? 180 : 0 }}
                      transition={{
                        type: "spring",
                        stiffness: 200,
                        damping: 20,
                      }}
                      className={`flex-shrink-0 h-6 w-6 rounded-full flex items-center justify-center transition-all duration-300 ${
                        isOpen
                          ? "bg-blue-600 text-white"
                          : "bg-slate-50 text-slate-400 border border-slate-100 group-hover:bg-blue-50 group-hover:text-blue-500 group-hover:border-blue-100"
                      }`}
                    >
                      <ChevronDown className="h-3 w-3" />
                    </motion.div>
                  </button>

                  {/* Answer stays in the HTML (collapsed) so search engines can read it. */}
                  <motion.div
                    id={`sport-faq-answer-${index}`}
                    initial={false}
                    animate={{ height: isOpen ? "auto" : 0, opacity: isOpen ? 1 : 0 }}
                    transition={{ duration: 0.25, ease: "easeInOut" }}
                    className="overflow-hidden"
                    aria-hidden={!isOpen}
                  >
                    <div className="px-4 pb-3.5 pl-[3.25rem]">
                      <div className="border-t border-slate-100 pt-2.5">
                        <p className="text-xs sm:text-[13px] text-slate-600 leading-relaxed">
                          {faq.answer}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}