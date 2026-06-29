"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { 
  BarChart3, 
  Map, 
  Palette, 
  Code2, 
  Cpu, 
  ShieldCheck, 
  Rocket, 
  HeartHandshake 
} from "lucide-react";

interface ProcessStep {
  title: string;
  description: string;
}

interface DevProcessProps {
  process: ProcessStep[];
  accentGradient: string;
  badgeBg: string;
}

const stepIcons = [
  BarChart3,
  Map,
  Palette,
  Code2,
  Cpu,
  ShieldCheck,
  Rocket,
  HeartHandshake
];

const backgroundParticles = [
  { top: "12%", left: "10%", size: "w-2.5 h-2.5", duration: 8, delay: 0 },
  { top: "28%", left: "85%", size: "w-3.5 h-3.5", duration: 10, delay: 1.5 },
  { top: "45%", left: "5%", size: "w-2 h-2", duration: 7, delay: 0.5 },
  { top: "62%", left: "92%", size: "w-3 h-3", duration: 9, delay: 2 },
  { top: "78%", left: "12%", size: "w-2.5 h-2.5", duration: 8, delay: 1 },
  { top: "90%", left: "80%", size: "w-2 h-2", duration: 6, delay: 2.5 }
];

export default function DevProcess({
  process,
  accentGradient
}: DevProcessProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  
  // Track scroll progress of the entire section to animate the timeline progress
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end end"]
  });

  // Scale the glowing progress line from 0 to 1 as the section is scrolled
  const scaleY = useTransform(scrollYProgress, [0.08, 0.92], [0, 1]);

  const itemVariants = {
    hidden: { opacity: 0, y: 35 },
    show: { 
      opacity: 1, 
      y: 0, 
      transition: { 
        type: "spring" as const, 
        stiffness: 60, 
        damping: 14 
      } 
    }
  };

  return (
    <section 
      ref={containerRef}
      className="py-28 bg-slate-950 border-y border-slate-900 relative overflow-hidden text-slate-100" 
      id="process"
    >
      {/* Subtle Background Grid Pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff02_1px,transparent_1px),linear-gradient(to_bottom,#ffffff02_1px,transparent_1px)] bg-[size:3.5rem_3.5rem] pointer-events-none opacity-50 z-0" />

      {/* Premium Blurred Gradient Orbs */}
      <div className="absolute top-[10%] left-[-10%] w-[500px] h-[500px] bg-indigo-500/10 rounded-full blur-[130px] pointer-events-none z-0" />
      <div className="absolute top-[45%] right-[-10%] w-[450px] h-[450px] bg-purple-500/5 rounded-full blur-[120px] pointer-events-none z-0" />
      <div className="absolute bottom-[5%] left-[-5%] w-[550px] h-[550px] bg-cyan-500/10 rounded-full blur-[140px] pointer-events-none z-0" />

      {/* Floating Animated Particles */}
      {backgroundParticles.map((p, i) => (
        <motion.div
          key={i}
          className={`absolute ${p.left} ${p.top} ${p.size} rounded-full bg-gradient-to-r from-cyan-500/20 to-indigo-500/20 blur-[1px] pointer-events-none z-0`}
          animate={{
            y: [0, -25, 0],
            x: [0, 12, 0],
          }}
          transition={{
            duration: p.duration,
            repeat: Infinity,
            ease: "easeInOut",
            delay: p.delay,
          }}
        />
      ))}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-24 space-y-4">
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 bg-white/5 text-xs font-semibold text-indigo-300 uppercase tracking-wider backdrop-blur-sm shadow-sm select-none">
            Development Roadmap
          </span>
          <h2 className="font-outfit text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white leading-tight">
            Fantasy Sports App{" "}
            <span className={`text-transparent bg-clip-text bg-gradient-to-r ${accentGradient}`}>
              Development Process
            </span>
          </h2>
          <p className="text-slate-400 text-lg leading-relaxed font-normal">
            From architectural design to dynamic launch, we coordinate closely to ensure a flawless execution of your software platform.
          </p>
        </div>

        {/* Alternating Zig-Zag Timeline */}
        <div className="relative max-w-6xl mx-auto space-y-20 md:space-y-28">
          {/* Background Static Central Line */}
          <div className="absolute left-6 md:left-1/2 top-8 bottom-8 w-[2px] bg-slate-900 -translate-x-1/2 pointer-events-none z-0" />

          {/* Glowing Scroll-Linked central Progress Line */}
          <motion.div 
            style={{ scaleY, originY: 0 }}
            className={`absolute left-6 md:left-1/2 top-8 bottom-8 w-[2px] -translate-x-1/2 bg-gradient-to-b ${accentGradient} shadow-[0_0_15px_rgba(99,91,255,0.5)] pointer-events-none z-0`}
          />

          {process.map((step, idx) => {
            const isEven = idx % 2 === 0;
            const Icon = stepIcons[idx % stepIcons.length];
            return (
              <div 
                key={idx}
                className={`flex flex-col md:flex-row relative items-start md:items-center justify-between ${
                  isEven ? "md:flex-row-reverse" : ""
                } group`}
              >
                {/* Central Timeline Dot Node */}
                <div className="absolute left-6 md:left-1/2 h-10 w-10 rounded-full bg-slate-950 border border-slate-900 flex items-center justify-center -translate-x-1/2 z-10 group-hover:border-indigo-500/40 group-hover:shadow-[0_0_15px_rgba(99,91,255,0.25)] transition-all duration-500">
                  <div className={`h-3 w-3 rounded-full bg-slate-800 group-hover:bg-gradient-to-r ${accentGradient} group-hover:scale-125 transition-all duration-500`} />
                </div>

                {/* Glassmorphic Step Card */}
                <motion.div 
                  initial="hidden"
                  whileInView="show"
                  viewport={{ once: true, margin: "-120px" }}
                  variants={itemVariants}
                  className="w-full md:w-[calc(50%-40px)] pl-16 md:pl-0"
                >
                  {/* Outer card gradient border wrapper */}
                  <div className="relative p-[1px] rounded-[32px] bg-gradient-to-tr from-white/10 to-white/0 hover:from-brand-indigo/35 hover:via-brand-violet/25 hover:to-brand-cyan/35 transition-all duration-500 shadow-2xl hover:shadow-[0_20px_50px_-15px_rgba(99,91,255,0.15)] hover:-translate-y-1.5">
                    {/* Inner glass structure */}
                    <div className="bg-slate-950/45 backdrop-blur-xl border border-white/[0.01] rounded-[31px] p-8 md:p-10 flex flex-col justify-between h-full relative overflow-hidden min-h-[220px]">
                      
                      {/* Top Action elements inside Card */}
                      <div className="flex items-center justify-between mb-6">
                        <div className={`h-12 w-12 rounded-2xl bg-white/5 flex items-center justify-center text-slate-300 group-hover:bg-gradient-to-r ${accentGradient} group-hover:text-white transition-all duration-500 border border-white/5 shadow-inner`}>
                          <Icon className="h-5 w-5" />
                        </div>
                        <span className="font-outfit text-[11px] font-bold px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10 text-slate-400 select-none group-hover:border-indigo-500/20 group-hover:text-indigo-300 transition-colors duration-500 uppercase tracking-widest">
                          Stage {idx + 1}
                        </span>
                      </div>

                      {/* Card Content Text */}
                      <div className="space-y-3">
                        <h3 className="font-outfit text-xl font-bold text-white group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-white group-hover:to-slate-300 transition-all duration-300">
                          {step.title}
                        </h3>
                        <p className="text-slate-400 text-sm leading-relaxed font-normal">
                          {step.description}
                        </p>
                      </div>
                      
                      {/* Glowing bottom line accent on hover */}
                      <div className={`h-[1px] w-0 group-hover:w-full bg-gradient-to-r ${accentGradient} absolute bottom-0 left-0 transition-all duration-500`} />
                    </div>
                  </div>
                </motion.div>

                {/* Spacer block to push content to one side on desktop */}
                <div className="hidden md:block w-[calc(50%-40px)]" />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
