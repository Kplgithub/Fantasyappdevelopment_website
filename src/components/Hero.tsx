"use client";

import { motion } from "framer-motion";
import { Sparkles, ArrowRight } from "lucide-react";
import Image from "next/image";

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
    <section className="relative pt-12 pb-24 md:py-36 bg-gradient-to-b from-slate-100/90 via-slate-50/60 to-white overflow-hidden border-b border-slate-100">
      {/* Stripe-like subtle background grid layout and mesh gradients */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#0f172a05_1px,transparent_1px),linear-gradient(to_bottom,#0f172a05_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none" />
      
      <div className="absolute top-[-20%] left-[-10%] w-[600px] h-[600px] bg-gradient-to-tr from-brand-indigo/15 to-transparent rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute top-[10%] right-[-10%] w-[700px] h-[700px] bg-gradient-to-bl from-brand-violet/15 via-brand-cyan/10 to-transparent rounded-full blur-[150px] pointer-events-none" />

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
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-50/80 border border-indigo-100/80 text-xs font-semibold text-brand-indigo"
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
              className="grid grid-cols-3 gap-8 pt-8 border-t border-slate-200/80 max-w-md mx-auto lg:mx-0"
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

          {/* Right Premium Sports Image */}
          <motion.div 
            className="lg:col-span-5 relative mt-12 lg:mt-0 flex justify-center"
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ type: "spring", stiffness: 80, damping: 15, delay: 0.4 }}
          >
            {/* Background design elements */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[110%] h-[110%] bg-gradient-to-tr from-brand-indigo/10 to-brand-violet/5 rounded-[40px] rotate-3 pointer-events-none blur-sm" />
            
            {/* Image Container Card */}
            <div className="relative w-full max-w-[480px] aspect-square bg-white rounded-3xl p-3 border border-slate-200/60 shadow-[0_20px_50px_rgba(0,0,0,0.08)] overflow-hidden">
              <div className="relative w-full h-full rounded-2xl overflow-hidden">
                <Image 
                  src="/hero-sports.png" 
                  alt="Fantasy Sports Showcase" 
                  width={500}
                  height={500}
                  priority
                  className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/10 via-transparent to-transparent pointer-events-none" />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
