"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import LucideIcon from "./LucideIcon";
import { Feature } from "@/types/sports";

interface SportFeaturesProps {
  userFeatures: Feature[];
  adminFeatures: Feature[];
  advancedFeatures?: Feature[];
  accentGradient: string;
  badgeBg: string;
  sportName: string;
}

export default function SportFeatures({
  userFeatures,
  adminFeatures,
  advancedFeatures = [],
  accentGradient,
  badgeBg,
  sportName
}: SportFeaturesProps) {
  const [activeTab, setActiveTab] = useState<"user" | "admin" | "advanced">("user");

  const activeFeatures = 
    activeTab === "user" 
      ? userFeatures 
      : activeTab === "admin" 
        ? adminFeatures 
        : advancedFeatures;

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.06,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 15 },
    show: { 
      opacity: 1, 
      y: 0, 
      transition: { 
        type: "spring" as const, 
        stiffness: 110, 
        damping: 14 
      } 
    },
  };

  return (
    <section className="py-16 md:py-20 bg-white relative overflow-hidden" id="features">
      {/* Dynamic Background Accents */}
      <div className="absolute top-[20%] left-[-10%] w-[450px] h-[450px] bg-brand-indigo/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[20%] right-[-10%] w-[450px] h-[450px] bg-brand-cyan/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-4xl mx-auto mb-12">
          <span className={`inline-flex items-center gap-2 px-4 py-2 rounded-full border text-xs font-semibold ${badgeBg}`}>
            Key Capabilities
          </span>
          <h2 className="font-outfit text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mt-4">
            Key Features of{" "}
            <span className={`text-transparent bg-clip-text bg-gradient-to-r ${accentGradient}`}>
              Fantasy {sportName} App
            </span>
          </h2>
          <p className="text-slate-600 mt-4 leading-relaxed text-sm md:text-base max-w-3xl mx-auto">
            A good fantasy cricket platform is one that is built around a combination of engaging user experience, along with administration and technological prowess. Fantasy cricket app development by us encompasses features such as those for users, administrators, and other advanced functions, which make gaming easier, facilitate management of the platform, ensure safety, and provide a smooth user experience on both web and mobile platforms.
          </p>
        </div>

        {/* Responsive Three-Tab Selector */}
        <div className="flex justify-center mb-12">
          <div className="relative p-1.5 bg-slate-100/80 rounded-2xl flex border border-slate-200/40 max-w-full overflow-x-auto no-scrollbar">
            {/* Active Sliding Background */}
            <motion.div
              layoutId="activeTabBg"
              className="absolute top-1.5 bottom-1.5 bg-white rounded-xl shadow-sm border border-slate-200/20"
              initial={false}
              animate={{
                left: activeTab === "user" ? 6 : activeTab === "admin" ? 166 : 326,
                width: 160,
              }}
              transition={{ type: "spring", stiffness: 350, damping: 30 }}
            />
            
            <button
              onClick={() => setActiveTab("user")}
              className={`relative z-10 w-40 shrink-0 py-3.5 text-xs lg:text-sm font-bold rounded-xl transition-colors duration-200 focus:outline-none cursor-pointer ${
                activeTab === "user" ? "text-slate-900 font-extrabold" : "text-slate-500 hover:text-slate-900"
              }`}
            >
              User Panel
            </button>
            
            <button
              onClick={() => setActiveTab("admin")}
              className={`relative z-10 w-40 shrink-0 py-3.5 text-xs lg:text-sm font-bold rounded-xl transition-colors duration-200 focus:outline-none cursor-pointer ${
                activeTab === "admin" ? "text-slate-900 font-extrabold" : "text-slate-500 hover:text-slate-900"
              }`}
            >
              Admin Panel
            </button>

            <button
              onClick={() => setActiveTab("advanced")}
              className={`relative z-10 w-40 shrink-0 py-3.5 text-xs lg:text-sm font-bold rounded-xl transition-colors duration-200 focus:outline-none cursor-pointer ${
                activeTab === "advanced" ? "text-slate-900 font-extrabold" : "text-slate-500 hover:text-slate-900"
              }`}
            >
              Advanced Features
            </button>
          </div>
        </div>

        {/* Features Card Grid */}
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
                className="bg-slate-50/40 border border-slate-200/50 hover:border-slate-300/80 hover:bg-white rounded-3xl p-8 shadow-sm hover:shadow-[0_15px_30px_rgba(16,120,248,0.03)] hover:-translate-y-1.5 transition-all duration-300 group relative overflow-hidden flex flex-col justify-between"
              >
                {/* Micro hover top line glow */}
                <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${accentGradient} opacity-0 group-hover:opacity-100 transition-opacity duration-300`} />
                
                {/* Index marker inside card */}
                <span className="absolute right-6 top-6 text-xs font-bold text-slate-300 select-none group-hover:text-brand-indigo/35 transition-colors">
                  {(idx + 1).toString().padStart(2, "0")}
                </span>

                <div className="space-y-4">
                  {/* Glassmorphic Icon Box */}
                  <div className={`h-12 w-12 rounded-2xl bg-white border border-slate-200/60 flex items-center justify-center text-slate-600 shadow-sm group-hover:bg-gradient-to-br ${accentGradient} group-hover:text-white group-hover:scale-110 group-hover:rotate-3 group-hover:border-transparent transition-all duration-300`}>
                    <LucideIcon name={feature.iconName} className="h-5 w-5" />
                  </div>

                  <h3 className="font-outfit text-lg font-bold text-slate-900 group-hover:text-brand-indigo transition-colors duration-300">
                    {feature.title}
                  </h3>
                  
                  <p className="text-slate-600 text-sm leading-relaxed font-normal">
                    {feature.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
