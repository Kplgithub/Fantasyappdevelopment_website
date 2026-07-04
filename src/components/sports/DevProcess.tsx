"use client";

import { useRef, useState, useEffect } from "react";
import { motion, useScroll, useTransform, useInView, useMotionValueEvent } from "framer-motion";
import {
  BarChart3,
  Map,
  Palette,
  Code2,
  Cpu,
  ShieldCheck,
  Rocket,
  HeartHandshake,
  ArrowRight,
  Sparkles,
  CheckCircle2,
  Clock,
  TrendingUp,
  Target,
  Zap,
  Award,
  Flag,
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
  BarChart3, Map, Palette, Code2, Cpu, ShieldCheck, Rocket, HeartHandshake,
];

const stepMeta = [
  { duration: "1-2 weeks", deliverables: ["Market analysis", "Competitor research", "User personas"], stat: { value: "100+", label: "Data points analyzed" }, tag: "Discovery", icon: TrendingUp, highlight: "Research-driven", tools: ["Figma", "Notion", "Miro"] },
  { duration: "2-3 weeks", deliverables: ["Product roadmap", "Feature specs", "Tech stack"], stat: { value: "50+", label: "Features mapped" }, tag: "Strategy", icon: Target, highlight: "Blueprint ready", tools: ["Jira", "Confluence", "Lucidchart"] },
  { duration: "2-4 weeks", deliverables: ["Wireframes", "UI mockups", "Design system"], stat: { value: "25+", label: "Screens designed" }, tag: "Creative", icon: Palette, highlight: "Pixel-perfect", tools: ["Figma", "Adobe XD", "Framer"] },
  { duration: "6-10 weeks", deliverables: ["Frontend build", "API integration", "Core features"], stat: { value: "10k+", label: "Lines of code" }, tag: "Build", icon: Code2, highlight: "Modern stack", tools: ["React", "Next.js", "TypeScript"] },
  { duration: "4-6 weeks", deliverables: ["Backend logic", "Database setup", "Real-time engine"], stat: { value: "99.9%", label: "Uptime target" }, tag: "Engineering", icon: Cpu, highlight: "Scalable core", tools: ["Node.js", "PostgreSQL", "Redis"] },
  { duration: "2-3 weeks", deliverables: ["QA testing", "Security audit", "Performance checks"], stat: { value: "500+", label: "Test cases run" }, tag: "Quality", icon: ShieldCheck, highlight: "Battle-tested", tools: ["Jest", "Cypress", "Sentry"] },
  { duration: "1 week", deliverables: ["App store deploy", "Server setup", "Go-live support"], stat: { value: "24/7", label: "Launch support" }, tag: "Deployment", icon: Zap, highlight: "Ready to scale", tools: ["AWS", "Docker", "Vercel"] },
  { duration: "Ongoing", deliverables: ["24/7 monitoring", "Feature updates", "Bug fixes"], stat: { value: "365", label: "Days of support" }, tag: "Growth", icon: Award, highlight: "Always evolving", tools: ["Datadog", "Slack", "Linear"] },
];

function GradientDefs() {
  return (
    <svg width="0" height="0" className="absolute" aria-hidden>
      <defs>
        <linearGradient id="accent-grad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#6366f1" />
          <stop offset="100%" stopColor="#06b6d4" />
        </linearGradient>
        <linearGradient id="accent-grad-strong" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#4f46e5" />
          <stop offset="100%" stopColor="#0891b2" />
        </linearGradient>
      </defs>
    </svg>
  );
}

// ===== Enhanced Side Preview =====
function SidePreview({
  idx,
  meta,
  isInView,
  accentGradient,
}: {
  idx: number;
  meta: typeof stepMeta[number];
  isInView: boolean;
  accentGradient: string;
}) {
  const StatIcon = meta.icon;
  const progressPercent = ((idx + 1) / 8) * 100;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
      transition={{ duration: 0.7, delay: 0.4 }}
      className="hidden md:flex w-[calc(50%-48px)] items-center justify-center px-6 lg:px-8"
    >
      <div className="relative w-full max-w-md">
        {/* HUGE Watermark number */}
        <div
          className="absolute inset-0 flex items-center justify-center pointer-events-none select-none"
          aria-hidden
        >
          <span
            className={`font-outfit text-[260px] lg:text-[280px] font-black leading-none bg-gradient-to-br ${accentGradient} bg-clip-text text-transparent opacity-[0.08]`}
          >
            {String(idx + 1).padStart(2, "0")}
          </span>
        </div>

        {/* Frosted glass container */}
        <div className="relative z-10 p-6 rounded-3xl bg-white/60 backdrop-blur-xl border border-white/80 shadow-[0_8px_30px_-8px_rgba(99,102,241,0.15)]">
          <div className="space-y-5">
            {/* Tag pill — stronger */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.6, duration: 0.5 }}
              className="flex justify-center"
            >
              <span className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gradient-to-r ${accentGradient} text-white text-[11px] font-black uppercase tracking-[0.18em] shadow-lg shadow-indigo-500/30`}>
                <span className="h-1.5 w-1.5 rounded-full bg-white animate-pulse" />
                {meta.tag}
              </span>
            </motion.div>

            {/* BIGGER Stat Circle */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.7, duration: 0.5 }}
              className="flex flex-col items-center gap-3"
            >
              <div className="relative">
                {/* Glow behind ring */}
                <div className={`absolute inset-4 rounded-full bg-gradient-to-br ${accentGradient} opacity-20 blur-2xl`} />

                {/* Rotating dashed outer ring */}
                <motion.svg
                  className="absolute inset-0"
                  width="170" height="170" viewBox="0 0 170 170"
                  animate={{ rotate: 360 }}
                  transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
                >
                  <circle
                    cx="85" cy="85" r="80"
                    fill="none"
                    stroke="url(#accent-grad)"
                    strokeWidth="1.5"
                    strokeDasharray="5 7"
                    opacity="0.5"
                  />
                </motion.svg>

                {/* Counter-rotating inner ring */}
                <motion.svg
                  className="absolute inset-0"
                  width="170" height="170" viewBox="0 0 170 170"
                  animate={{ rotate: -360 }}
                  transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
                >
                  <circle
                    cx="85" cy="85" r="72"
                    fill="none"
                    stroke="url(#accent-grad)"
                    strokeWidth="1"
                    strokeDasharray="2 8"
                    opacity="0.3"
                  />
                </motion.svg>

                {/* Progress ring */}
                <svg width="170" height="170" viewBox="0 0 170 170" className="-rotate-90 relative">
                  <circle
                    cx="85" cy="85" r="66"
                    fill="none"
                    stroke="rgb(226 232 240)"
                    strokeWidth="6"
                  />
                  <motion.circle
                    cx="85" cy="85" r="66"
                    fill="none"
                    stroke="url(#accent-grad-strong)"
                    strokeWidth="6"
                    strokeLinecap="round"
                    strokeDasharray={2 * Math.PI * 66}
                    initial={{ strokeDashoffset: 2 * Math.PI * 66 }}
                    animate={
                      isInView
                        ? { strokeDashoffset: 2 * Math.PI * 66 * (1 - progressPercent / 100) }
                        : {}
                    }
                    transition={{ duration: 1.5, delay: 0.8, ease: "easeOut" }}
                    style={{
                      filter: "drop-shadow(0 2px 6px rgba(99,102,241,0.4))",
                    }}
                  />
                </svg>

                {/* Center content */}
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <div className={`p-2 rounded-xl bg-gradient-to-br ${accentGradient} mb-2 shadow-lg shadow-indigo-500/30`}>
                    <StatIcon className="h-5 w-5 text-white" strokeWidth={2.5} />
                  </div>
                  <span className={`font-outfit text-[32px] font-black bg-gradient-to-br ${accentGradient} bg-clip-text text-transparent leading-none tracking-tight`}>
                    {meta.stat.value}
                  </span>
                </div>
              </div>

              <p className="text-[12px] text-slate-700 uppercase tracking-wider font-bold text-center">
                {meta.stat.label}
              </p>
            </motion.div>

            {/* Highlight badge — enhanced */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.9, duration: 0.5 }}
              className="flex justify-center"
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white border-2 border-indigo-100 shadow-md">
                <div className={`p-1 rounded-md bg-gradient-to-br ${accentGradient}`}>
                  <Sparkles className="h-3 w-3 text-white" strokeWidth={2.5} />
                </div>
                <span className="text-[12px] font-bold text-slate-800">
                  {meta.highlight}
                </span>
              </div>
            </motion.div>

            {/* Tools/tech pills — enhanced */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 1, duration: 0.5 }}
              className="flex flex-wrap justify-center gap-2"
            >
              {meta.tools.map((tool, i) => (
                <span
                  key={i}
                  className="inline-flex items-center px-3 py-1.5 rounded-lg bg-white border border-slate-200 text-slate-700 text-[11px] font-bold shadow-sm hover:border-indigo-300 hover:text-indigo-600 transition-colors duration-300"
                >
                  {tool}
                </span>
              ))}
            </motion.div>

            {/* Progress bar — enhanced */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              transition={{ delay: 1.1, duration: 0.5 }}
              className="pt-2"
            >
              <div className="flex items-center justify-between text-[10px] font-black text-slate-600 uppercase tracking-widest mb-2">
                <span>Progress</span>
                <span className={`text-transparent bg-clip-text bg-gradient-to-r ${accentGradient} text-[12px]`}>
                  {idx + 1} / 8
                </span>
              </div>
              <div className="h-2 w-full bg-slate-200 rounded-full overflow-hidden shadow-inner">
                <motion.div
                  initial={{ width: 0 }}
                  animate={isInView ? { width: `${progressPercent}%` } : {}}
                  transition={{ duration: 1, delay: 1.2, ease: "easeOut" }}
                  className={`h-full bg-gradient-to-r ${accentGradient} rounded-full relative overflow-hidden`}
                >
                  {/* Shine effect */}
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-r from-transparent via-white/50 to-transparent"
                    animate={{ x: ["-100%", "200%"] }}
                    transition={{ duration: 2, repeat: Infinity, ease: "easeInOut", repeatDelay: 1 }}
                  />
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

function StepCard({
  step,
  idx,
  isEven,
  accentGradient,
  onInView,
}: {
  step: ProcessStep;
  idx: number;
  isEven: boolean;
  accentGradient: string;
  onInView: (idx: number) => void;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(cardRef, { once: true, margin: "-80px" });
  const isCentered = useInView(cardRef, { margin: "-40% 0px -40% 0px" });
  const Icon = stepIcons[idx % stepIcons.length];
  const meta = stepMeta[idx % stepMeta.length];

  useEffect(() => {
    if (isCentered) onInView(idx);
  }, [isCentered, idx, onInView]);

  return (
    <div
      ref={cardRef}
      className={`flex flex-col md:flex-row relative items-start md:items-center justify-between ${
        isEven ? "md:flex-row-reverse" : ""
      } group`}
    >
      {/* Connector line — thicker */}
      <div
        className={`hidden md:block absolute top-1/2 h-[2px] w-[calc(50%-72px)] ${
          isEven ? "right-1/2 mr-[36px]" : "left-1/2 ml-[36px]"
        } -translate-y-1/2 z-0`}
      >
        <motion.div
          initial={{ scaleX: 0 }}
          animate={isInView ? { scaleX: 1 } : { scaleX: 0 }}
          transition={{ duration: 0.6, delay: 0.3, ease: "easeOut" }}
          className={`w-full h-full bg-gradient-to-r ${accentGradient} opacity-60`}
          style={{ originX: isEven ? 1 : 0 }}
        />
      </div>

      {/* LARGER Timeline Node */}
      <motion.div
        initial={{ scale: 0 }}
        animate={isInView ? { scale: 1 } : { scale: 0 }}
        transition={{ type: "spring", stiffness: 200, damping: 15, delay: 0.1 }}
        className="absolute left-6 md:left-1/2 z-10 -translate-x-1/2"
      >
        <div className="relative h-14 w-14 rounded-full flex items-center justify-center">
          {/* Double pulsing rings */}
          <motion.div
            animate={{ scale: [1, 1.8, 1], opacity: [0.4, 0, 0.4] }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            className={`absolute inset-0 rounded-full bg-gradient-to-r ${accentGradient} opacity-30`}
          />
          <motion.div
            animate={{ scale: [1, 1.5, 1], opacity: [0.5, 0, 0.5] }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
            className={`absolute inset-0 rounded-full bg-gradient-to-r ${accentGradient} opacity-40`}
          />
          <div className={`absolute inset-0 rounded-full bg-gradient-to-br ${accentGradient} p-[3px] shadow-xl shadow-indigo-500/40`}>
            <div className="w-full h-full rounded-full bg-white flex items-center justify-center">
              <span className={`font-outfit text-sm font-black bg-gradient-to-r ${accentGradient} bg-clip-text text-transparent`}>
                {String(idx + 1).padStart(2, "0")}
              </span>
            </div>
          </div>
        </div>
      </motion.div>

      {/* ENHANCED Step Card */}
      <motion.div
        initial={{ opacity: 0, x: isEven ? 40 : -40, y: 20, scale: 0.95 }}
        animate={
          isInView
            ? { opacity: 1, x: 0, y: 0, scale: 1 }
            : { opacity: 0, x: isEven ? 40 : -40, y: 20, scale: 0.95 }
        }
        transition={{ type: "spring", stiffness: 70, damping: 16, delay: 0.2 }}
        className="w-full md:w-[calc(50%-48px)] pl-16 md:pl-0"
      >
        <div className="relative p-[2px] rounded-2xl transition-all duration-500 group-hover:-translate-y-2 bg-gradient-to-br from-indigo-200 via-slate-100 to-cyan-200 group-hover:from-indigo-400 group-hover:via-purple-300 group-hover:to-cyan-400 shadow-lg shadow-indigo-500/10 group-hover:shadow-2xl group-hover:shadow-indigo-500/20">
          {/* Enhanced hover glow */}
          <div className="absolute -inset-2 rounded-2xl opacity-0 group-hover:opacity-100 bg-gradient-to-br from-indigo-500/20 via-purple-500/10 to-cyan-500/20 blur-2xl transition-opacity duration-500 pointer-events-none" />

          <div className="relative bg-white rounded-2xl p-7 overflow-hidden">
            {/* THICKER top gradient bar */}
            <div className={`absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r ${accentGradient}`} />

            {/* Enhanced background pattern */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_100%_0%,rgba(99,102,241,0.05),transparent_60%)] pointer-events-none" />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_0%_100%,rgba(6,182,212,0.04),transparent_60%)] pointer-events-none" />

            {/* Header */}
            <div className="flex items-start gap-4 mb-5 relative z-10">
              <div className={`shrink-0 h-14 w-14 rounded-2xl bg-gradient-to-br ${accentGradient} flex items-center justify-center text-white shadow-lg shadow-indigo-500/30 group-hover:scale-110 group-hover:rotate-6 transition-transform duration-500 relative overflow-hidden`}>
                {/* Icon shine */}
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent"
                  animate={{ x: ["-100%", "200%"] }}
                  transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", repeatDelay: 2 }}
                />
                <Icon className="h-6 w-6 relative z-10" strokeWidth={2.5} />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-2 flex-wrap">
                  <span className={`font-outfit text-[10px] font-black px-2.5 py-1 rounded-md bg-gradient-to-r ${accentGradient} text-white uppercase tracking-wider shadow-sm`}>
                    Phase {idx + 1}
                  </span>
                  <span className="inline-flex items-center gap-1 text-[10px] font-bold text-slate-600 uppercase tracking-wider px-2 py-1 rounded-md bg-slate-100 border border-slate-200">
                    <Clock className="h-3 w-3" />
                    {meta.duration}
                  </span>
                </div>
                <h3 className="font-outfit text-xl md:text-2xl font-black text-slate-900 leading-tight tracking-tight">
                  {step.title}
                </h3>
              </div>
            </div>

            <p className="text-slate-700 text-[15px] leading-relaxed mb-5 relative z-10 font-medium">
              {step.description}
            </p>

            {/* Enhanced Deliverables */}
            <div className="relative z-10 pt-4 border-t-2 border-slate-100">
              <div className="flex items-center gap-2 mb-3">
                <div className={`h-1 w-6 rounded-full bg-gradient-to-r ${accentGradient}`} />
                <p className="text-[11px] font-black text-slate-700 uppercase tracking-widest">
                  Key Deliverables
                </p>
              </div>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-3 gap-y-2">
                {meta.deliverables.map((d, i) => (
                  <li key={i} className="flex items-center gap-2 text-[13px] text-slate-800 font-semibold">
                    <div className={`shrink-0 h-5 w-5 rounded-md bg-gradient-to-br ${accentGradient} flex items-center justify-center shadow-sm shadow-indigo-500/20`}>
                      <CheckCircle2 className="h-3 w-3 text-white" strokeWidth={3} />
                    </div>
                    <span className="truncate">{d}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Enhanced bottom hover line */}
            <div className={`absolute bottom-0 left-0 h-[3px] w-0 group-hover:w-full bg-gradient-to-r ${accentGradient} transition-all duration-700 ease-out`} />

            {/* Corner accent */}
            <div className={`absolute top-4 right-4 w-16 h-16 bg-gradient-to-bl ${accentGradient} opacity-[0.06] group-hover:opacity-[0.12] rounded-full blur-2xl transition-opacity duration-500`} />
          </div>
        </div>
      </motion.div>

      <SidePreview idx={idx} meta={meta} isInView={isInView} accentGradient={accentGradient} />
    </div>
  );
}

export default function DevProcess({
  process,
  accentGradient,
}: DevProcessProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const headerInView = useInView(headerRef, { once: true, margin: "-50px" });
  const [activeStep, setActiveStep] = useState(0);
  const [showFloatingBadge, setShowFloatingBadge] = useState(false);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end end"],
  });

  const scaleY = useTransform(scrollYProgress, [0.05, 0.95], [0, 1]);
  const glowOpacity = useTransform(scrollYProgress, [0, 0.5, 1], [0.3, 0.7, 0.3]);

  useMotionValueEvent(scrollYProgress, "change", (v) => {
    setShowFloatingBadge(v > 0.08 && v < 0.95);
  });

  return (
    <section
      ref={containerRef}
      className="relative py-24 md:py-32 bg-gradient-to-b from-slate-50 via-white to-slate-50 text-slate-900 overflow-hidden"
      id="process"
    >
      <GradientDefs />

      {/* Top & Bottom fades */}
      <div className="absolute top-0 left-0 right-0 h-32 bg-gradient-to-b from-white to-transparent pointer-events-none z-0" />
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-white to-transparent pointer-events-none z-0" />

      {/* Decorative dividers — enhanced */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-80 h-[3px] bg-gradient-to-r from-transparent via-indigo-300 to-transparent" />
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-80 h-[3px] bg-gradient-to-r from-transparent via-cyan-300 to-transparent" />

      {/* Grid pattern — more visible */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(15,23,42,0.04)_1px,transparent_1px),linear-gradient(to_bottom,rgba(15,23,42,0.04)_1px,transparent_1px)] bg-[size:4rem_4rem] pointer-events-none z-0 [mask-image:radial-gradient(ellipse_at_center,black_40%,transparent_100%)]" />

      {/* Stronger orbs */}
      <motion.div
        animate={{ x: [0, 30, 0], y: [0, -20, 0] }}
        transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-[5%] left-[-8%] w-[600px] h-[600px] bg-indigo-300/40 rounded-full blur-[130px] pointer-events-none z-0"
      />
      <motion.div
        animate={{ x: [0, -25, 0], y: [0, 30, 0] }}
        transition={{ duration: 25, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-[45%] right-[-10%] w-[550px] h-[550px] bg-cyan-300/40 rounded-full blur-[130px] pointer-events-none z-0"
      />
      <motion.div
        animate={{ x: [0, 20, 0], y: [0, -15, 0] }}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-[0%] left-[20%] w-[600px] h-[600px] bg-purple-300/30 rounded-full blur-[140px] pointer-events-none z-0"
      />

      {/* Particles — more visible */}
      {[
        { top: "8%", left: "15%", size: 3, dur: 9, del: 0 },
        { top: "22%", left: "82%", size: 4, dur: 11, del: 1 },
        { top: "38%", left: "8%", size: 2.5, dur: 8, del: 2 },
        { top: "55%", left: "90%", size: 3.5, dur: 10, del: 0.5 },
        { top: "72%", left: "18%", size: 2, dur: 7, del: 1.5 },
        { top: "85%", left: "75%", size: 3, dur: 9, del: 2.5 },
        { top: "45%", left: "50%", size: 2, dur: 12, del: 3 },
        { top: "15%", left: "60%", size: 2.5, dur: 8, del: 1.8 },
      ].map((p, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full pointer-events-none z-0"
          style={{
            top: p.top,
            left: p.left,
            width: `${p.size * 4}px`,
            height: `${p.size * 4}px`,
            background: "radial-gradient(circle, rgba(99,102,241,0.4), rgba(6,182,212,0.3))",
          }}
          animate={{ y: [0, -30, 0], x: [0, 15, 0], opacity: [0.3, 0.7, 0.3] }}
          transition={{ duration: p.dur, repeat: Infinity, ease: "easeInOut", delay: p.del }}
        />
      ))}

      {/* ===== ENHANCED FLOATING BADGE ===== */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{
          opacity: showFloatingBadge ? 1 : 0,
          y: showFloatingBadge ? 0 : -20,
        }}
        transition={{ duration: 0.4, ease: "easeOut" }}
        className="hidden md:flex fixed top-24 left-1/2 -translate-x-1/2 z-40 pointer-events-none"
      >
        <div className="relative">
          {/* Glow behind */}
          <div className={`absolute inset-0 bg-gradient-to-r ${accentGradient} blur-xl opacity-30 rounded-full`} />
          <div className="relative inline-flex items-center gap-3 px-5 py-3 rounded-full bg-white/95 backdrop-blur-xl border-2 border-indigo-100 shadow-2xl shadow-indigo-500/20">
            <div className="flex items-center gap-2.5">
              <div className="relative">
                <span className={`h-2.5 w-2.5 rounded-full bg-gradient-to-r ${accentGradient} block`} />
                <span className={`absolute inset-0 h-2.5 w-2.5 rounded-full bg-gradient-to-r ${accentGradient} animate-ping opacity-75`} />
              </div>
              <span className="text-[11px] font-black text-slate-600 uppercase tracking-widest">
                Phase
              </span>
              <span className={`font-outfit text-base font-black bg-gradient-to-r ${accentGradient} bg-clip-text text-transparent`}>
                {String(activeStep + 1).padStart(2, "0")}
              </span>
              <span className="text-[11px] font-bold text-slate-500">of 08</span>
            </div>
            <div className="h-5 w-[2px] bg-gradient-to-b from-transparent via-slate-300 to-transparent" />
            <span className="text-[12px] font-bold text-slate-800 max-w-[160px] truncate">
              {process[activeStep]?.title}
            </span>
          </div>
        </div>
      </motion.div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* ===== ENHANCED HEADER ===== */}
        <div ref={headerRef} className="text-center max-w-4xl mx-auto mb-20 md:mb-24 space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={headerInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="flex justify-center"
          >
            <div className="relative">
              {/* Glow behind badge */}
              <div className={`absolute inset-0 bg-gradient-to-r ${accentGradient} blur-xl opacity-30 rounded-full`} />
              <span className={`relative inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white border-2 border-indigo-100 text-[12px] font-black text-transparent bg-clip-text bg-gradient-to-r ${accentGradient} uppercase tracking-[0.2em] shadow-lg`}>
                <span className="text-indigo-600">
                  <Sparkles className="h-4 w-4" strokeWidth={2.5} />
                </span>
                <span className={`bg-gradient-to-r ${accentGradient} bg-clip-text text-transparent`}>
                  Development Roadmap
                </span>
              </span>
            </div>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={headerInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="font-outfit text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-slate-900 leading-[1.1]"
          >
            Fantasy Sports App{" "}
            <span className="relative inline-block">
              <span className={`text-transparent bg-clip-text bg-gradient-to-r ${accentGradient}`}>
                Development Process
              </span>
              {/* Underline decoration */}
              <motion.svg
                className="absolute -bottom-2 left-0 w-full"
                viewBox="0 0 300 12"
                fill="none"
                initial={{ pathLength: 0 }}
                animate={headerInView ? { pathLength: 1 } : {}}
                transition={{ duration: 1.2, delay: 0.8, ease: "easeInOut" }}
              >
                <motion.path
                  d="M2 8 Q75 2, 150 6 T298 4"
                  stroke="url(#accent-grad)"
                  strokeWidth="3"
                  strokeLinecap="round"
                  fill="none"
                />
              </motion.svg>
            </span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={headerInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="text-slate-700 text-lg md:text-xl leading-relaxed max-w-2xl mx-auto font-medium"
          >
            From architectural design to dynamic launch, we coordinate closely
            to ensure a flawless execution of your software platform.
          </motion.p>

          {/* Stats row */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={headerInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.45 }}
            className="flex flex-wrap justify-center gap-3 md:gap-4 pt-2"
          >
            {[
              { icon: Flag, label: "8 Phases" },
              { icon: Clock, label: "16-30 Weeks" },
              { icon: Award, label: "Lifetime Support" },
            ].map((item, i) => {
              const IconComp = item.icon;
              return (
                <div key={i} className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white border-2 border-slate-100 shadow-sm">
                  <div className={`p-1 rounded-md bg-gradient-to-br ${accentGradient}`}>
                    <IconComp className="h-3 w-3 text-white" strokeWidth={2.5} />
                  </div>
                  <span className="text-[12px] font-bold text-slate-800">{item.label}</span>
                </div>
              );
            })}
          </motion.div>
        </div>

        {/* Timeline */}
        <div className="relative max-w-6xl mx-auto space-y-10 md:space-y-14">
          {/* Static line — thicker */}
          <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-[3px] bg-gradient-to-b from-slate-200 via-slate-200/60 to-slate-200 -translate-x-1/2 pointer-events-none z-0 rounded-full" />

          {/* Progress line — thicker & brighter */}
          <motion.div
            style={{ scaleY, originY: 0 }}
            className={`absolute left-6 md:left-1/2 top-0 bottom-0 w-[3px] -translate-x-1/2 bg-gradient-to-b ${accentGradient} pointer-events-none z-[1] rounded-full`}
          />
          <motion.div
            style={{ scaleY, originY: 0, opacity: glowOpacity }}
            className={`absolute left-6 md:left-1/2 top-0 bottom-0 w-[12px] -translate-x-1/2 bg-gradient-to-b ${accentGradient} blur-xl pointer-events-none z-0`}
          />

          {/* Start marker — larger */}
          <motion.div
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            transition={{ type: "spring", stiffness: 200, damping: 15 }}
            className="absolute left-6 md:left-1/2 -top-3 -translate-x-1/2 z-10"
          >
            <div className={`h-7 w-7 rounded-full bg-gradient-to-r ${accentGradient} shadow-xl shadow-indigo-500/40 flex items-center justify-center ring-4 ring-white`}>
              <Flag className="h-3 w-3 text-white" strokeWidth={3} />
            </div>
          </motion.div>

          {process.map((step, idx) => (
            <StepCard
              key={idx}
              step={step}
              idx={idx}
              isEven={idx % 2 === 0}
              accentGradient={accentGradient}
              onInView={setActiveStep}
            />
          ))}

          {/* End marker — larger */}
          <motion.div
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            transition={{ type: "spring", stiffness: 200, damping: 15 }}
            className="absolute left-6 md:left-1/2 -bottom-4 -translate-x-1/2 z-10"
          >
            <div className={`h-10 w-10 rounded-full bg-gradient-to-r ${accentGradient} shadow-2xl shadow-indigo-500/50 flex items-center justify-center ring-4 ring-white`}>
              <Rocket className="h-4 w-4 text-white" strokeWidth={2.5} />
            </div>
          </motion.div>
        </div>

        {/* ===== ENHANCED Bottom CTA ===== */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.7 }}
          className="text-center mt-24 md:mt-28"
        >
          <div className="inline-flex flex-col items-center gap-6 p-8 md:p-10 rounded-3xl bg-white border-2 border-indigo-100 shadow-2xl shadow-indigo-500/10 relative overflow-hidden max-w-2xl mx-auto">
            {/* Background decoration */}
            <div className={`absolute -top-20 -right-20 w-40 h-40 bg-gradient-to-br ${accentGradient} rounded-full blur-3xl opacity-20`} />
            <div className={`absolute -bottom-20 -left-20 w-40 h-40 bg-gradient-to-tr ${accentGradient} rounded-full blur-3xl opacity-20`} />

            <div className="relative z-10 space-y-4">
              <div className="flex justify-center">
                <div className={`p-3 rounded-2xl bg-gradient-to-br ${accentGradient} shadow-xl shadow-indigo-500/30`}>
                  <Rocket className="h-6 w-6 text-white" strokeWidth={2.5} />
                </div>
              </div>
              <div>
                <p className="text-slate-500 text-xs font-black mb-2 uppercase tracking-widest">
                  Ready to launch?
                </p>
                <h3 className="font-outfit text-2xl md:text-3xl font-black text-slate-900 mb-2">
                  Build Something Extraordinary
                </h3>
                <p className="text-slate-600 text-sm max-w-md">
                  Let's turn your fantasy sports vision into a market-ready platform.
                </p>
              </div>
              <div className="relative z-10 pt-2">
                <a
                  href="#contact"
                  className={`group/btn inline-flex items-center gap-3 px-8 py-4 rounded-xl bg-gradient-to-r ${accentGradient} text-white font-outfit font-black text-sm shadow-xl shadow-indigo-500/40 hover:shadow-2xl hover:shadow-indigo-500/50 hover:-translate-y-1 transition-all duration-300 uppercase tracking-wider`}
                >
                  Start Your Project
                  <ArrowRight className="h-4 w-4 group-hover/btn:translate-x-1 transition-transform duration-300" strokeWidth={2.5} />
                </a>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}