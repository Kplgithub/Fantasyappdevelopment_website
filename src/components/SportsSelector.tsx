"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { GiCricketBat, GiHockey } from "react-icons/gi";
import { FaFutbol, FaBasketball, FaBaseballBatBall } from "react-icons/fa6";

export default function SportsSelector() {
  const sports = [
    {
      name: "Cricket",
      icon: GiCricketBat,
      count: "14 Leagues Live",
      href: "/services/fantasy-cricket-app-development",
      colorClasses: {
        iconBg: "bg-blue-50 text-[#1078F8] group-hover:bg-[#1078F8] group-hover:text-white border-blue-100",
        glow: "hover:shadow-[0_20px_45px_-12px_rgba(16,120,248,0.18)] hover:border-[#1078F8]/30",
        badge: "bg-blue-50 text-blue-700 border-blue-100/70",
        pulseBg: "bg-blue-500",
      },
    },
    {
      name: "Football",
      icon: FaFutbol,
      count: "8 Leagues Live",
      href: "/services/fantasy-football-app-development",
      colorClasses: {
        iconBg: "bg-emerald-50 text-emerald-600 group-hover:bg-emerald-600 group-hover:text-white border-emerald-100",
        glow: "hover:shadow-[0_20px_45px_-12px_rgba(16,185,129,0.18)] hover:border-emerald-500/30",
        badge: "bg-emerald-50 text-emerald-700 border-emerald-100/70",
        pulseBg: "bg-emerald-500",
      },
    },
    {
      name: "Basketball",
      icon: FaBasketball,
      count: "5 Leagues Live",
      href: "/services/fantasy-basketball-app-development",
      colorClasses: {
        iconBg: "bg-orange-50 text-orange-600 group-hover:bg-orange-600 group-hover:text-white border-orange-100",
        glow: "hover:shadow-[0_20px_45px_-12px_rgba(249,115,22,0.18)] hover:border-orange-500/30",
        badge: "bg-orange-50 text-orange-700 border-orange-100/70",
        pulseBg: "bg-orange-500",
      },
    },
    {
      name: "Hockey",
      icon: GiHockey,
      count: "3 Leagues Live",
      href: "/services/fantasy-hockey-app-development",
      colorClasses: {
        iconBg: "bg-sky-50 text-sky-600 group-hover:bg-sky-600 group-hover:text-white border-sky-100",
        glow: "hover:shadow-[0_20px_45px_-12px_rgba(14,165,233,0.18)] hover:border-sky-500/30",
        badge: "bg-sky-50 text-sky-700 border-sky-100/70",
        pulseBg: "bg-sky-500",
      },
    },
    {
      name: "Baseball",
      icon: FaBaseballBatBall,
      count: "4 Leagues Live",
      href: "/services/fantasy-baseball-app-development",
      colorClasses: {
        iconBg: "bg-indigo-50 text-indigo-600 group-hover:bg-indigo-600 group-hover:text-white border-indigo-100",
        glow: "hover:shadow-[0_20px_45px_-12px_rgba(99,102,241,0.18)] hover:border-indigo-500/30",
        badge: "bg-indigo-50 text-indigo-700 border-indigo-100/70",
        pulseBg: "bg-indigo-500",
      },
    },
    {
      name: "Kabaddi",
      icon: FaBaseballBatBall,
      count: "6 Leagues Live",
      href: "/services/fantasy-kabaddi-app-development",
      colorClasses: {
        iconBg: "bg-amber-50 text-amber-600 group-hover:bg-amber-600 group-hover:text-white border-amber-100",
        glow: "hover:shadow-[0_20px_45px_-12px_rgba(245,158,11,0.18)] hover:border-amber-500/30",
        badge: "bg-amber-50 text-amber-700 border-amber-100/70",
        pulseBg: "bg-amber-500",
      },
    },
  ];

  const gridVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.08,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring" as const,
        stiffness: 90,
        damping: 16,
      },
    },
  };

  return (
    <section
      id="lobby"
      className="py-20 md:py-28 bg-gradient-to-b from-slate-50 to-slate-100 border-y border-slate-200/50 relative overflow-hidden"
    >
      {/* Background Decorative Ambient Glows */}
      <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-gradient-to-tr from-brand-indigo/10 to-transparent rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[500px] h-[500px] bg-gradient-to-bl from-brand-violet/5 to-transparent rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 md:mb-20 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 border border-indigo-100 text-xs font-bold text-brand-indigo uppercase tracking-wider">
            Multi-Sport Capabilities
          </div>
          <h2 className="font-outfit text-3xl sm:text-4xl md:text-5xl font-black text-slate-900 tracking-tight leading-none">
            Supported Sports Categories
          </h2>
          <p className="text-slate-600 text-base sm:text-lg leading-relaxed max-w-2xl mx-auto font-normal">
            Launch a unified multi-sport fantasy hub. Support global leagues and offer customizable points setups for all major tournaments.
          </p>
        </div>

        {/* 6-Column Grid Layout */}
        <motion.div
          className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-6 md:gap-8 justify-center"
          variants={gridVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {sports.map((sport) => {
            const Icon = sport.icon;
            const colors = sport.colorClasses;

            return (
              <Link href={sport.href} key={sport.name} className="block group h-full">
                <motion.div
                  variants={cardVariants}
                  className={`h-full bg-white border border-slate-200/70 p-6 md:p-8 rounded-[28px] text-center cursor-pointer flex flex-col items-center justify-between gap-6 transition-all duration-300 ${colors.glow} hover:-translate-y-2`}
                >
                  {/* Icon Container with custom hover styling */}
                  <div
                    className={`h-14 w-14 rounded-2xl border flex items-center justify-center transition-all duration-300 ${colors.iconBg}`}
                  >
                    <Icon className="h-6.5 w-6.5 group-hover:scale-110 group-hover:rotate-6 transition-transform duration-300" />
                  </div>

                  {/* Sport Details */}
                  <div className="space-y-3">
                    <h3 className="font-outfit font-extrabold text-slate-800 text-lg md:text-xl group-hover:text-brand-indigo transition-colors duration-200">
                      {sport.name}
                    </h3>

                    {/* Pulse Active Badge */}
                    <div
                      className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full border text-[10px] font-black uppercase tracking-wider ${colors.badge}`}
                    >
                      <span className="relative flex h-1.5 w-1.5 shrink-0">
                        <span
                          className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${colors.pulseBg}`}
                        />
                        <span
                          className={`relative inline-flex rounded-full h-1.5 w-1.5 ${colors.pulseBg}`}
                        />
                      </span>
                      {sport.count}
                    </div>
                  </div>
                </motion.div>
              </Link>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
