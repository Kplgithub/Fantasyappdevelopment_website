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
  title?: string | React.ReactNode;
  description?: string | React.ReactNode;
  advancedTabLabel?: string;
}

type TabKey = "user" | "admin" | "advanced";

export default function SportFeatures({
  userFeatures,
  adminFeatures,
  advancedFeatures = [],
  accentGradient,
  badgeBg,
  sportName,
  title: propTitle,
  description: propDescription,
  advancedTabLabel = "Advanced Features",
}: SportFeaturesProps) {
  const [activeTab, setActiveTab] = useState<TabKey>("user");
  const [hoveredTab, setHoveredTab] = useState<TabKey | null>(null);

  const tabs: { key: TabKey; label: string }[] = [
    { key: "user", label: "User Panel" },
    { key: "admin", label: "Admin Panel" },
    { key: "advanced", label: advancedTabLabel },
  ];

  const displayedTab = hoveredTab ?? activeTab;

  const displayedFeatures =
    displayedTab === "user"
      ? userFeatures
      : displayedTab === "admin"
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
        damping: 14,
      },
    },
  };

  const sectionTitle = propTitle ?? (
    <>
      Key Features of{" "}
      <span
        className={`text-transparent bg-clip-text bg-gradient-to-r ${accentGradient}`}
      >
        Fantasy {sportName} App
      </span>
    </>
  );

  const sectionDescription = propDescription ?? (
    `A good fantasy ${sportName.toLowerCase()} platform is one that is built on a combination of engaging user experience, AI-driven player insights, and administration and technological expertise. Our AI-powered fantasy ${sportName.toLowerCase()} app development services offer user, admin, and other advanced features like AI-based analytics, personalized recommendations, fraud detection, smart automation for easy gaming, platform management, enhanced security, and a smooth user experience across web and mobile platforms.`
  );

  return (
    <section
      className="pt-6 pb-10 md:pt-8 md:pb-12 bg-gradient-to-b from-white via-slate-50/40 to-white relative overflow-hidden border-b border-slate-200"
      id="features"
    >
      {/* Ambient blobs */}
      <div className="absolute top-[15%] left-[-10%] w-[450px] h-[450px] bg-brand-indigo/[0.06] rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[15%] right-[-10%] w-[450px] h-[450px] bg-brand-cyan/[0.05] rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* ── Centered Header ── */}
        <div className="text-center max-w-4xl mx-auto mb-12">
          <span
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-full border text-xs font-semibold ${badgeBg}`}
          >
            Key Capabilities
          </span>

          <h2 className="font-outfit text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight mt-5 leading-[1.15]">
            {sectionTitle}
          </h2>

          <div className="text-slate-600 mt-5 leading-relaxed text-sm md:text-base max-w-3xl mx-auto">
            {sectionDescription}
          </div>
        </div>

        {/* ── Pill Tabs with hover-to-preview ── */}
        <div className="flex justify-center mb-12">
          <div
            className="relative p-1.5 bg-slate-100/80 rounded-2xl flex border border-slate-200/60 max-w-full overflow-x-auto no-scrollbar shadow-sm"
            onMouseLeave={() => setHoveredTab(null)}
          >
            {tabs.map((tab) => {
              const isActive = activeTab === tab.key;
              const isHovered = hoveredTab === tab.key;
              const showPill = isActive || isHovered;

              return (
                <button
                  key={tab.key}
                  onClick={() => setActiveTab(tab.key)}
                  onMouseEnter={() => setHoveredTab(tab.key)}
                  className={`relative z-10 px-6 sm:px-8 py-3 text-xs sm:text-sm font-bold rounded-xl whitespace-nowrap transition-colors duration-200 focus:outline-none cursor-pointer ${
                    showPill
                      ? "text-slate-900"
                      : "text-slate-500 hover:text-slate-900"
                  }`}
                >
                  {showPill && (
                    <motion.div
                      layoutId="activeTabPill"
                      className="absolute inset-0 bg-white rounded-xl shadow-sm border border-slate-200/40"
                      transition={{
                        type: "spring",
                        stiffness: 350,
                        damping: 30,
                      }}
                    />
                  )}
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* ── Feature Cards Grid (reacts to displayedTab) ── */}
        <AnimatePresence mode="wait">
          <motion.div
            key={displayedTab}
            variants={containerVariants}
            initial="hidden"
            animate="show"
            exit="hidden"
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {displayedFeatures.map((feature, idx) => (
              <motion.div
                key={feature.title}
                variants={itemVariants}
                className="relative bg-white border border-slate-200/60 rounded-3xl p-8 shadow-[0_2px_8px_rgba(15,23,42,0.02)] hover:shadow-[0_20px_50px_-20px_rgba(15,23,42,0.15)] hover:border-brand-indigo/30 hover:-translate-y-1.5 transition-all duration-300 group overflow-hidden flex flex-col"
              >
                {/* Top accent line — appears on hover */}
                <div
                  className={`absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r ${accentGradient} opacity-0 group-hover:opacity-100 transition-opacity duration-300`}
                />

                {/* Index number top-right */}
                <span className="absolute right-6 top-6 font-outfit text-xs font-bold text-slate-300 select-none group-hover:text-brand-indigo/50 transition-colors">
                  {(idx + 1).toString().padStart(2, "0")}
                </span>

                {/* Icon */}
                <div className="h-12 w-12 rounded-2xl bg-white border border-slate-200 flex items-center justify-center text-slate-600 shadow-sm mb-6 group-hover:bg-brand-indigo group-hover:text-white group-hover:border-transparent group-hover:scale-110 group-hover:-rotate-3 transition-all duration-300">
                  <LucideIcon name={feature.iconName} className="h-5 w-5" />
                </div>

                {/* Title */}
                <h3 className="font-outfit text-lg font-bold text-slate-900 mb-3 group-hover:text-brand-indigo transition-colors duration-300">
                  {feature.title}
                </h3>

                {/* Description */}
                <p className="text-slate-600 text-sm leading-relaxed">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>

        {/* ── Section Divider — "Continue Exploring" ── */}
        <div className="mt-14 flex items-center gap-4 max-w-2xl mx-auto">
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-200 to-transparent" />
          <div className="flex items-center gap-2 text-xs font-mono text-slate-400 uppercase tracking-[0.2em]">
            <span className="h-1.5 w-1.5 rounded-full bg-brand-indigo/40" />
            Continue Exploring
            <span className="h-1.5 w-1.5 rounded-full bg-brand-indigo/40" />
          </div>
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-200 to-transparent" />
        </div>
      </div>
    </section>
  );
}
