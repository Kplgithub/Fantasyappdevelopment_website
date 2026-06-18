"use client";

import { motion } from "framer-motion";
import { Sparkles, ArrowRight, Trophy } from "lucide-react";

export default function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 15 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring" as const,
        stiffness: 100,
        damping: 15,
      },
    },
  };

  return (
    <section className="relative pt-12 pb-24 md:py-36 bg-white overflow-hidden">
      {/* Stripe-like subtle background mesh gradients */}
      <div className="absolute top-[-20%] left-[-10%] w-[500px] h-[500px] bg-gradient-to-tr from-brand-indigo/10 to-transparent rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute top-[10%] right-[-10%] w-[600px] h-[600px] bg-gradient-to-bl from-brand-violet/10 via-brand-cyan/5 to-transparent rounded-full blur-[130px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          {/* Left Content */}
          <motion.div 
            className="lg:col-span-7 space-y-8 text-center lg:text-left"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            <motion.div 
              variants={itemVariants}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-50 border border-indigo-100 text-xs font-semibold text-brand-indigo"
            >
              <Sparkles className="h-3.5 w-3.5" /> Next-Level Fantasy Sports Platform
            </motion.div>
            
            <motion.h1 
              variants={itemVariants}
              className="font-outfit text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.12] text-slate-900"
            >
              Be the Leader in{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-indigo via-brand-violet to-brand-cyan">
                Fantasy Sports
              </span>{" "}
              Business
            </motion.h1>
            
            <motion.p 
              variants={itemVariants}
              className="text-lg text-slate-600 max-w-2xl mx-auto lg:mx-0 leading-relaxed font-normal"
            >
              Unlock higher user engagement, enterprise-grade security, and seamless monetization with our state-of-the-art white-label fantasy sports dashboard.
            </motion.p>
            
            <motion.div 
              variants={itemVariants}
              className="flex flex-col sm:flex-row justify-center lg:justify-start gap-4"
            >
              <a
                href="#contact"
                className="px-8 py-4 rounded-full text-base font-semibold text-white bg-brand-indigo hover:bg-indigo-700 hover:scale-[1.02] shadow-[0_10px_25px_rgba(99,91,255,0.2)] transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer"
              >
                Book a Free Demo <ArrowRight className="h-5 w-5" />
              </a>
              <a
                href="#contact"
                className="px-8 py-4 rounded-full text-base font-semibold text-slate-700 border border-slate-200 hover:border-slate-300 hover:bg-slate-50 hover:scale-[1.02] transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer"
              >
                Discuss Your Project
              </a>
            </motion.div>

            {/* Stats Counters */}
            <motion.div 
              variants={itemVariants}
              className="grid grid-cols-3 gap-8 pt-8 border-t border-slate-100 max-w-md mx-auto lg:mx-0"
            >
              <div>
                <div className="font-outfit text-3xl font-extrabold text-slate-900">20+</div>
                <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider mt-1.5">Apps Launched</div>
              </div>
              <div>
                <div className="font-outfit text-3xl font-extrabold text-slate-900">100+</div>
                <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider mt-1.5">Successful Projects</div>
              </div>
              <div>
                <div className="font-outfit text-3xl font-extrabold text-slate-900">30+</div>
                <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider mt-1.5">Core Experts</div>
              </div>
            </motion.div>
          </motion.div>

          {/* Right Dashboard Mockup */}
          <motion.div 
            className="lg:col-span-5 relative mt-12 lg:mt-0 flex justify-center"
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ type: "spring", stiffness: 80, damping: 15, delay: 0.4 }}
          >
            {/* Background design elements */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[110%] h-[110%] bg-gradient-to-tr from-brand-indigo/5 to-brand-violet/5 rounded-[40px] rotate-3 pointer-events-none" />
            
            {/* Roster Mockup Card */}
            <div className="relative w-full max-w-sm bg-white rounded-3xl p-6 border border-slate-200/80 shadow-[0_25px_60px_-15px_rgba(0,0,0,0.06)] overflow-hidden">
              {/* Simulated Mobile Notch */}
              <div className="absolute top-0 left-1/2 -translate-x-1/2 h-6 w-32 bg-slate-900 rounded-b-2xl z-10 flex items-center justify-center gap-2">
                <div className="h-1.5 w-1.5 rounded-full bg-slate-700" />
                <div className="h-1 w-8 rounded bg-slate-700" />
              </div>

              {/* Dashboard Header */}
              <div className="flex justify-between items-center mt-4 mb-6 pt-2">
                <div>
                  <span className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider block">Live Points Balance</span>
                  <h3 className="font-outfit text-xl font-bold text-slate-900 mt-0.5">24,850 pts</h3>
                </div>
                <div className="h-10 w-10 rounded-full bg-indigo-50 border border-indigo-100 flex items-center justify-center">
                  <Trophy className="h-5 w-5 text-brand-indigo" />
                </div>
              </div>

              {/* Live Match Card Mock */}
              <div className="bg-slate-50 rounded-2xl p-4 border border-slate-100 mb-6 relative overflow-hidden">
                <div className="absolute top-2.5 right-2.5 inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-rose-500/10 text-rose-600 text-[10px] font-bold">
                  <span className="h-1.5 w-1.5 rounded-full bg-rose-500 animate-pulse" /> LIVE
                </div>
                <span className="text-[9px] font-bold text-brand-indigo uppercase tracking-wider">Champions League</span>
                
                <div className="flex justify-between items-center mt-3">
                  <div className="text-center">
                    <div className="h-10 w-10 rounded-full bg-white border border-slate-200 flex items-center justify-center mx-auto text-slate-700 font-bold text-xs shadow-sm">RIV</div>
                    <span className="text-xs font-semibold block mt-1 text-slate-800">Rivals FC</span>
                  </div>
                  <div className="text-slate-400 text-[10px] font-extrabold uppercase">VS</div>
                  <div className="text-center">
                    <div className="h-10 w-10 rounded-full bg-white border border-slate-200 flex items-center justify-center mx-auto text-slate-700 font-bold text-xs shadow-sm">UNI</div>
                    <span className="text-xs font-semibold block mt-1 text-slate-800">United SC</span>
                  </div>
                </div>

                <div className="mt-4 pt-3 border-t border-slate-100 flex justify-between items-center text-[10px] text-slate-500">
                  <span>Joined: 15.4k players</span>
                  <span className="text-brand-indigo font-bold">Prize: $5,000</span>
                </div>
              </div>

              {/* Fantasy Team Roster Mock */}
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">Your Top Scorers</h4>
              <div className="space-y-3">
                <div className="flex justify-between items-center p-3 rounded-xl bg-white border border-slate-100 hover:border-brand-indigo/30 shadow-sm transition-all duration-200">
                  <div className="flex items-center gap-3">
                    <div className="h-8 w-8 rounded-full bg-indigo-50 border border-indigo-100 flex items-center justify-center font-bold text-xs text-brand-indigo">KDB</div>
                    <div>
                      <span className="text-xs font-bold text-slate-800 block">K. De Bruyne (C)</span>
                      <span className="text-[10px] text-slate-500">Midfielder - RIV</span>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="text-xs font-bold text-slate-800 block">128.5 pts</span>
                    <span className="text-[9px] text-emerald-600 font-semibold">x2.0 Captain</span>
                  </div>
                </div>

                <div className="flex justify-between items-center p-3 rounded-xl bg-white border border-slate-100 hover:border-brand-indigo/30 shadow-sm transition-all duration-200">
                  <div className="flex items-center gap-3">
                    <div className="h-8 w-8 rounded-full bg-violet-50 border border-violet-100 flex items-center justify-center font-bold text-xs text-brand-violet">SAL</div>
                    <div>
                      <span className="text-xs font-bold text-slate-800 block">M. Salah</span>
                      <span className="text-[10px] text-slate-500">Forward - UNI</span>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="text-xs font-bold text-slate-800 block">96.0 pts</span>
                    <span className="text-[9px] text-emerald-600 font-semibold">Active</span>
                  </div>
                </div>
              </div>

              {/* Action button mock */}
              <button className="w-full mt-6 py-3 rounded-xl bg-brand-indigo hover:bg-indigo-700 text-white font-bold text-sm shadow-[0_4px_15px_rgba(99,91,255,0.15)] transition-all">
                Edit Selected Roster
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
