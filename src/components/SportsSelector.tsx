"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { GiCricketBat, GiHockey } from "react-icons/gi";
import { FaFutbol, FaBasketball, FaGamepad, FaFootball } from "react-icons/fa6";

export default function SportsSelector() {
  const sports = [
    { name: "Cricket", icon: GiCricketBat, count: "14 Leagues Live", href: "/services/fantasy-cricket-app-development" },
    { name: "Football", icon: FaFutbol, count: "8 Leagues Live", href: "/services/fantasy-football-app-development" },
    { name: "Basketball", icon: FaBasketball, count: "5 Leagues Live", href: "/services/fantasy-basketball-app-development" },
    { name: "Hockey", icon: GiHockey, count: "3 Leagues Live", href: "/services/fantasy-hockey-app-development" },
    { name: "eSports", icon: FaGamepad, count: "12 tournaments", href: "/services/fantasy-esports-app-development" },
    { name: "Rugby", icon: FaFootball, count: "2 Leagues Live", href: "/services/fantasy-rugby-app-development" },
  ];

  const gridVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring" as const,
        stiffness: 80,
        damping: 15,
      },
    },
  };

  return (
    <section id="lobby" className="pt-12 pb-24 md:pt-16 bg-slate-100/80 border-y border-slate-200/50 relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-tr from-brand-indigo/5 to-transparent rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <h2 className="font-outfit text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Supported Sports Categories
          </h2>
          <p className="text-slate-600 text-lg leading-relaxed">
            Launch a unified multi-sport fantasy hub. Support global leagues and offer customizable points setups for all major tournaments.
          </p>
        </div>

        <motion.div
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6"
          variants={gridVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {sports.map((sport) => {
            const Icon = sport.icon;
            return (
              <Link href={sport.href} key={sport.name} className="block">
                <motion.div
                  variants={cardVariants}
                  className="h-full bg-white border border-slate-200/60 p-6 rounded-2xl text-center group cursor-pointer flex flex-col items-center justify-center gap-4 transition-all duration-300 hover:shadow-[0_15px_30px_-10px_rgba(99,102,241,0.08)] hover:border-brand-indigo/35 hover:-translate-y-1"
                >
                  <div className="h-12 w-12 rounded-xl bg-indigo-50 border border-indigo-100 flex items-center justify-center group-hover:bg-brand-indigo group-hover:border-brand-indigo group-hover:text-white text-brand-indigo transition-all duration-300">
                    <Icon className="h-6 w-6 group-hover:scale-110 transition-transform duration-300" />
                  </div>
                  <div>
                    <h3 className="font-outfit font-bold text-slate-800 text-base group-hover:text-brand-indigo transition-colors">
                      {sport.name}
                    </h3>
                    <span className="text-xs text-slate-500 block mt-1 group-hover:text-slate-600">
                      {sport.count}
                    </span>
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
