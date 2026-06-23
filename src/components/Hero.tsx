"use client";

import { motion } from "framer-motion";
import { Sparkles, ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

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
    <section className="relative pt-6 pb-10 md:pt-16 md:pb-12 bg-gradient-to-b from-slate-100/90 via-slate-50/60 to-white overflow-hidden border-b border-slate-100">
      {/* Stripe-like subtle background grid layout and mesh gradients */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#0f172a05_1px,transparent_1px),linear-gradient(to_bottom,#0f172a05_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none" />

      <div className="absolute top-[-20%] left-[-10%] w-[600px] h-[600px] bg-gradient-to-tr from-brand-indigo/15 to-transparent rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute top-[10%] right-[-10%] w-[700px] h-[700px] bg-gradient-to-bl from-brand-violet/15 via-brand-cyan/10 to-transparent rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          {/* Left Content */}
          <motion.div
            className="lg:col-span-6 space-y-8 text-center lg:text-left"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            {/* <motion.div
              variants={itemVariants}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-50/80 border border-indigo-100/80 text-xs font-semibold text-brand-indigo"
            >
              <Sparkles className="h-3.5 w-3.5" /> Next-Level Fantasy Sports Platform
            </motion.div> */}

            <motion.h1
              variants={itemVariants}
              className="font-outfit text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.12] text-slate-900"
            >
              Fantasy Sports App Development Company
            </motion.h1>

            <motion.p
              variants={itemVariants}
              className="text-lg text-slate-600 max-w-2xl mx-auto lg:mx-0 leading-relaxed font-normal"
            >
              Create a top-quality fantasy sports app with great features, live sports updates, safe payment options, and a flexible design. At Fantasy App Development, we focus on developing custom fantasy sports platforms for new businesses, sports companies, game developers, and large organizations to join the growing fantasy sports market with ease.
            </motion.p>

            <motion.div
              variants={itemVariants}
              className="flex flex-col sm:flex-row justify-center lg:justify-start gap-4"
            >
              <Link
                href="/contact"
                className="px-8 py-4 rounded-full text-base font-semibold text-white bg-brand-indigo hover:bg-indigo-700 hover:scale-[1.02] shadow-[0_10px_25px_rgba(16,120,248,0.2)] transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer"
              >
                Book a Free Demo <ArrowRight className="h-5 w-5" />
              </Link>
              <Link
                href="/contact"
                className="px-8 py-4 rounded-full text-base font-semibold text-slate-700 border border-slate-200 hover:border-slate-300 hover:bg-slate-50 hover:scale-[1.02] transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer"
              >
                Discuss Your Project
              </Link>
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
            className="hidden lg:flex lg:col-span-6 relative mt-12 lg:mt-0 justify-center"
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ type: "spring", stiffness: 80, damping: 15, delay: 0.4 }}
          >
            <Image
              src="/hero_section_img.png"
              alt="Fantasy Sports Showcase"
              width={600}
              height={600}
              priority
              className="w-full max-w-[550px] h-auto object-contain"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
