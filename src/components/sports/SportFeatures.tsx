"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import LucideIcon from "./LucideIcon";
import { Feature } from "@/types/sports";

interface SportFeaturesProps {
  userFeatures: Feature[];
  adminFeatures: Feature[];
  accentGradient: string;
  badgeBg: string;
  sportName: string;
}

export default function SportFeatures({
  userFeatures,
  adminFeatures,
  accentGradient,
  badgeBg,
  sportName
}: SportFeaturesProps) {
  const [activeTab, setActiveTab] = useState<"user" | "admin">("user");

  const activeFeatures = activeTab === "user" ? userFeatures : adminFeatures;

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 15 },
    show: { opacity: 1, y: 0, transition: { type: "spring" as const, stiffness: 100, damping: 15 } },
  };

  return (
    <section className="py-16 md:py-20 bg-white relative overflow-hidden" id="features">
      {/* Background design accents */}
      <div className="absolute top-1/2 left-[-10%] w-[400px] h-[400px] bg-indigo-50/30 rounded-full blur-[100px] pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-10">
          <span className={`inline-flex items-center gap-2 px-4 py-2 rounded-full border text-xs font-semibold ${badgeBg}`}>
            Advanced Modules
          </span>
          <h2 className="font-outfit text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mt-4">
            Everything You Need to Run a{" "}
            <span className={`text-transparent bg-clip-text bg-gradient-to-r ${accentGradient}`}>
              Fantasy {sportName}
            </span>{" "}
            Platform
          </h2>
          <p className="text-slate-600 mt-4 leading-relaxed">
            Delight players with features built for speed and immersion, while keeping full control via a secure enterprise management console.
          </p>
        </div>

        {/* Tab Selector */}
        <div className="flex justify-center mb-10">
          <div className="relative p-1.5 bg-slate-100/80 rounded-2xl flex border border-slate-200/40">
            {/* Active Sliding Background */}
            <motion.div
              layoutId="activeTabBg"
              className="absolute top-1.5 bottom-1.5 bg-white rounded-xl shadow-sm border border-slate-200/20"
              initial={false}
              animate={{
                left: activeTab === "user" ? 6 : 166,
                width: 160,
              }}
              transition={{ type: "spring", stiffness: 350, damping: 30 }}
            />
            
            <button
              onClick={() => setActiveTab("user")}
              className={`relative z-10 w-40 py-3 text-sm font-bold rounded-xl transition-colors duration-200 focus:outline-none cursor-pointer ${
                activeTab === "user" ? "text-slate-900" : "text-slate-500 hover:text-slate-900"
              }`}
            >
              Player Mobile App
            </button>
            <button
              onClick={() => setActiveTab("admin")}
              className={`relative z-10 w-40 py-3 text-sm font-bold rounded-xl transition-colors duration-200 focus:outline-none cursor-pointer ${
                activeTab === "admin" ? "text-slate-900" : "text-slate-500 hover:text-slate-900"
              }`}
            >
              Admin Back-Office
            </button>
          </div>
        </div>

        {/* Features Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            variants={containerVariants}
            initial="hidden"
            animate="show"
            exit="hidden"
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {activeFeatures.map((feature, idx) => (
              <motion.div
                key={feature.title}
                variants={itemVariants}
                className="bg-white border border-slate-100 rounded-3xl p-8 shadow-sm hover:shadow-md hover:border-slate-200/60 transition-all duration-300 group"
              >
                <div className="h-12 w-12 rounded-2xl bg-slate-50 border border-slate-100 flex items-center justify-center text-slate-700 group-hover:scale-110 group-hover:bg-indigo-50/50 group-hover:text-brand-indigo group-hover:border-indigo-100/50 transition-all duration-300">
                  <LucideIcon name={feature.iconName} className="h-5 w-5" />
                </div>
                <h3 className="font-outfit text-lg font-bold text-slate-900 mt-6 group-hover:text-brand-indigo transition-colors">
                  {feature.title}
                </h3>
                <p className="text-slate-600 mt-3 text-sm leading-relaxed">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
