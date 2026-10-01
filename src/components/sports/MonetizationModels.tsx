"use client";

import { motion } from "framer-motion";
import LucideIcon from "./LucideIcon";
import { Feature } from "@/types/sports";

interface MonetizationModelsProps {
  monetization: Feature[];
  accentGradient: string;
  badgeBg: string;
  title?: React.ReactNode;
  description?: React.ReactNode;
  badgeText?: string;
}

export default function MonetizationModels({
  monetization,
  accentGradient,
  badgeBg,
  title,
  description,
  badgeText = "Monetization Strategies",
}: MonetizationModelsProps) {
  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 15 },
    show: { opacity: 1, y: 0, transition: { type: "spring" as const, stiffness: 100, damping: 15 } }
  };

  return (
    <section className="py-16 md:py-20 bg-slate-50/50 border-y border-slate-100 relative overflow-hidden" id="monetization">
      {/* Decorative accents */}
      <div className="absolute top-1/2 right-[-5%] w-[350px] h-[350px] bg-indigo-50/40 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-10">
          <span className={`inline-flex items-center gap-2 px-4 py-2 rounded-full border text-xs font-semibold ${badgeBg}`}>
            {badgeText}
          </span>
          <h2 className="font-outfit text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mt-4">
            {title ?? (
              <>
                Maximize Revenue from Your{" "}
                <span className={`text-transparent bg-clip-text bg-gradient-to-r ${accentGradient}`}>
                  Fantasy Platform
                </span>
              </>
            )}
          </h2>
          <p className="text-slate-600 mt-4 leading-relaxed">
            {description ?? "Implement proven B2B monetization techniques to recover your app development costs and generate consistent profit margins."}
          </p>
        </div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8"
        >
          {monetization.map((model) => (
            <motion.div
              key={model.title}
              variants={itemVariants}
              className="bg-white border border-slate-100 rounded-3xl p-8 shadow-sm hover:shadow-md transition-all duration-300 relative group overflow-hidden"
            >
              {/* Highlight bar */}
              <div className={`absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r ${accentGradient} opacity-0 group-hover:opacity-100 transition-opacity duration-300`} />
              
              <div className="h-12 w-12 rounded-2xl bg-slate-50 border border-slate-100 flex items-center justify-center text-slate-700 group-hover:bg-indigo-50/50 group-hover:text-brand-indigo group-hover:border-indigo-100/50 transition-all duration-300">
                <LucideIcon name={model.iconName} className="h-5 w-5" />
              </div>

              <h3 className="font-outfit text-lg font-bold text-slate-900 mt-6 group-hover:text-brand-indigo transition-colors">
                {model.title}
              </h3>
              <p className="text-slate-600 mt-3 text-sm leading-relaxed">
                {model.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
