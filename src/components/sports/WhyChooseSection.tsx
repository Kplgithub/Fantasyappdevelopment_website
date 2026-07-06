"use client";

import { motion } from "framer-motion";
import { Rocket, ShieldCheck, Lock, Activity, ArrowUpRight } from "lucide-react";
import LucideIcon from "./LucideIcon";

interface WhyChooseSectionProps {
  accentGradient: string;
  badgeBg: string;
}

export default function WhyChooseSection({
  accentGradient,
  badgeBg,
}: WhyChooseSectionProps) {
  const metrics = [
    {
      value: "50+",
      label: "Apps Launched",
      desc: "Delivering high-performance gaming platforms worldwide.",
      icon: Rocket,
      glow: "shadow-indigo-500/10",
    },
    {
      value: "99.9%",
      label: "Feed Uptime",
      desc: "Instant live data synchronization with zero latency.",
      icon: Activity,
      glow: "shadow-emerald-500/10",
    },
    {
      value: "100%",
      label: "Secure Wallets",
      desc: "Multi-layered encryption for risk-free transactions.",
      icon: Lock,
      glow: "shadow-cyan-500/10",
    },
    {
      value: "24/7",
      label: "Tech Support",
      desc: "Ongoing maintenance, server monitoring, and updates.",
      icon: ShieldCheck,
      glow: "shadow-blue-500/10",
    },
  ];

  const pillars = [
    {
      title: "Tailored Roadmap for Success",
      desc: "Choosing the right Fantasy Cricket App Development Company is one of the most important decisions for the success of your fantasy sports business. At Fantasy App Development, we combine industry expertise, modern technologies, and a user-focused approach to build high-performance fantasy cricket platforms that deliver exceptional gaming experiences. From startups to established enterprises, we provide end-to-end Fantasy Cricket App Development Services tailored to your unique business goals.",
    },
    {
      title: "Secure & Scalable Infrastructure",
      desc: "As an experienced Fantasy Cricket App Developer, we develop secure, scalable, and feature-rich applications with real-time cricket data integration, advanced contest management, intuitive user interfaces, and reliable payment solutions. Our team follows industry best practices to ensure every platform performs smoothly during high-traffic tournaments while maintaining data security and platform stability.",
    },
    {
      title: "Long-Term Support & Winnings",
      desc: "Whether you need Custom Fantasy Cricket App Development, White Label Fantasy Cricket Software, or a Dream11 Clone App Development solution, we focus on delivering quality, transparency, and long-term support. With our expertise in Fantasy Cricket Software Development, we help businesses launch competitive platforms that attract users, increase engagement, and create sustainable revenue opportunities.",
    },
  ];

  const containerVariants = {
    hidden: {},
    show: {
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, transition: { type: "spring" as const, stiffness: 100, damping: 14 } },
  };

  return (
    <section className="py-16 md:py-24 bg-slate-950 border-t border-slate-900 relative overflow-hidden text-slate-100" id="why-choose-us">
      {/* Background visual neon orbs */}
      <div className="absolute top-[20%] left-[-10%] w-[500px] h-[500px] bg-indigo-500/5 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-[20%] right-[-5%] w-[450px] h-[450px] bg-brand-cyan/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Split Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Asymmetric Stats Matrix */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-100px" }}
            className="lg:col-span-5 grid grid-cols-2 gap-4 lg:gap-6 order-2 lg:order-1"
          >
            {metrics.map((metric, idx) => {
              const IconComp = metric.icon;
              return (
                <motion.div
                  key={idx}
                  variants={itemVariants}
                  whileHover={{ y: -5, scale: 1.02 }}
                  className={`p-6 rounded-3xl bg-slate-900/60 border border-slate-800 hover:border-slate-700/80 shadow-2xl ${metric.glow} transition-all duration-300 relative group overflow-hidden`}
                >
                  <div className="absolute top-0 left-0 w-1 h-full bg-gradient-to-b from-indigo-500 to-cyan-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  
                  <div className="flex flex-col gap-4">
                    <div className="h-10 w-10 rounded-xl bg-slate-800/80 flex items-center justify-center text-indigo-400 group-hover:bg-gradient-to-br group-hover:from-indigo-500 group-hover:to-cyan-500 group-hover:text-white transition-all duration-300">
                      <IconComp className="h-5 w-5" />
                    </div>
                    <div className="space-y-1">
                      <h4 className="font-outfit text-3xl font-black text-white tracking-tight">
                        {metric.value}
                      </h4>
                      <p className="text-xs font-bold uppercase tracking-wider text-slate-300">
                        {metric.label}
                      </p>
                    </div>
                    <p className="text-[11px] leading-relaxed text-slate-500">
                      {metric.desc}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>

          {/* Right Column: Copy & Value Pillars */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 space-y-8 order-1 lg:order-2"
          >
            <div className="space-y-4">
              <span className={`inline-flex items-center gap-2 px-4 py-2 rounded-full border border-indigo-500/20 text-xs font-semibold text-indigo-300 bg-indigo-500/5`}>
                Core Competence
              </span>
              <h2 className="font-outfit text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight leading-[1.15]">
                Why Choose{" "}
                <span className={`text-transparent bg-clip-text bg-gradient-to-r ${accentGradient}`}>
                  Fantasy App Development
                </span>
                ?
              </h2>
            </div>

            {/* List of value pillars */}
            <div className="space-y-6">
              {pillars.map((pillar, pIdx) => (
                <div key={pIdx} className="flex gap-4 p-5 rounded-2xl bg-slate-900/40 border border-slate-900/60 hover:border-slate-800 transition-all duration-300">
                  <div className="flex-shrink-0 flex items-center justify-center h-7 w-7 rounded-full bg-indigo-500/10 text-[11px] font-bold text-indigo-400 select-none border border-indigo-500/20">
                    {(pIdx + 1).toString().padStart(2, "0")}
                  </div>
                  <div className="space-y-2">
                    <h3 className="font-outfit text-md font-bold text-white group-hover:text-indigo-400 transition-colors">
                      {pillar.title}
                    </h3>
                    <p className="text-xs md:text-sm text-slate-400 leading-relaxed font-normal">
                      {pillar.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

        </div>

      </div>
    </section>
  );
}
