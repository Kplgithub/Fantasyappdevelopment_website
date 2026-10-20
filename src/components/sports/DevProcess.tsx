"use client";

import { useRef, useState, useEffect } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useInView,
  useMotionValueEvent,
} from "framer-motion";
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
  Users,
  Building2,
  MessageCircle,
  Coffee,
  Smile,
  Lightbulb,
} from "lucide-react";

interface ProcessStep {
  title: string;
  description: string;
  deliverables?: string[];
  tools?: string[];
  duration?: string;
  tag?: string;
  stat?: { value: string; label: string };
  highlight?: string;
  humanNote?: string;
}

interface DevProcessProps {
  process: ProcessStep[];
  accentGradient: string;
  badgeBg: string;
  sportName?: string;
  title?: React.ReactNode;
  description?: React.ReactNode;
}

const stepIcons = [
  BarChart3,
  Map,
  Palette,
  Code2,
  Cpu,
  ShieldCheck,
  Rocket,
  HeartHandshake,
];

// Default metadata - written like a real person talking
const defaultStepMeta = [
  {
    duration: "1-2 weeks",
    deliverables: ["Market analysis", "Competitor research", "User personas"],
    stat: { value: "100+", label: "Data points" },
    tag: "Discovery",
    highlight: "Research-driven",
    tools: ["Figma", "Notion", "Miro"],
    humanNote:
      "We listen first. Really listen. Then we figure out what actually matters.",
  },
  {
    duration: "2-3 weeks",
    deliverables: ["Product roadmap", "Feature specs", "Tech stack"],
    stat: { value: "50+", label: "Features mapped" },
    tag: "Strategy",
    highlight: "Blueprint ready",
    tools: ["Jira", "Confluence", "Lucidchart"],
    humanNote:
      "No surprises. We map everything out so you know exactly what's coming.",
  },
  {
    duration: "2-4 weeks",
    deliverables: ["Wireframes", "UI mockups", "Design system"],
    stat: { value: "25+", label: "Screens designed" },
    tag: "Creative",
    highlight: "Pixel-perfect",
    tools: ["Figma", "Adobe XD", "Framer"],
    humanNote:
      "Design isn't just about looks—it's about how users feel when they use your app.",
  },
  {
    duration: "6-10 weeks",
    deliverables: [
      "Frontend build",
      "API integration",
      "AI integration",
      "Core features",
      ,
    ],
    stat: { value: "10k+", label: "Lines of code" },
    tag: "Build",
    highlight: "Modern stack",
    tools: ["React", "Next.js", "TypeScript"],
    humanNote:
      "This is where the magic happens. We build fast, test often, and keep you in the loop.",
  },
  {
    duration: "4-6 weeks",
    deliverables: ["Backend logic", "Database setup", "Real-time engine"],
    stat: { value: "99.9%", label: "Uptime target" },
    tag: "Engineering",
    highlight: "Scalable core",
    tools: ["Node.js", "PostgreSQL", "Redis"],
    humanNote:
      "We build the engine that powers your app—reliable, fast, and built to grow.",
  },
  {
    duration: "2-3 weeks",
    deliverables: ["QA testing", "Security audit", "Performance checks"],
    stat: { value: "500+", label: "Test cases run" },
    tag: "Quality",
    highlight: "Battle-tested",
    tools: ["Jest", "Cypress", "Sentry"],
    humanNote:
      "We break things so you don't have to. Every bug caught is a headache saved.",
  },
  {
    duration: "1 week",
    deliverables: ["App store deploy", "Server setup", "Go-live support"],
    stat: { value: "24/7", label: "Launch support" },
    tag: "Deployment",
    highlight: "Ready to scale",
    tools: ["AWS", "Docker", "Vercel"],
    humanNote:
      "Launch day is a big deal. We're there with you, making sure everything goes smoothly.",
  },
  {
    duration: "Ongoing",
    deliverables: ["24/7 monitoring", "Feature updates", "Bug fixes"],
    stat: { value: "365", label: "Days of support" },
    tag: "Growth",
    highlight: "Always evolving",
    tools: ["Datadog", "Slack", "Linear"],
    humanNote:
      "Your app is alive. We keep it healthy, updated, and growing with your users.",
  },
];

function SidePreview({
  idx,
  meta,
  isInView,
  totalSteps,
}: {
  idx: number;
  meta: (typeof defaultStepMeta)[number];
  isInView: boolean;
  accentGradient: string;
  totalSteps: number;
}) {
  // const StatIcon = meta.icon || TrendingUp;
  // const progressPercent = ((idx + 1) / totalSteps) * 100;
  const StatIcon = TrendingUp; // was: meta.icon || TrendingUp;
  const progressPercent = ((idx + 1) / totalSteps) * 100;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
      transition={{ duration: 0.7, delay: 0.4 }}
      className="hidden md:flex w-[calc(50%-48px)] items-center justify-center px-6 lg:px-8"
    >
      <div className="relative w-full max-w-sm">
        <div className="relative z-10 p-5 rounded-3xl bg-white/10 backdrop-blur-sm border border-white/10 shadow-lg">
          <div className="space-y-4">
            {/* Tag pill */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.6, duration: 0.5 }}
              className="flex justify-center"
            >
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/20 text-white text-[10px] font-bold uppercase tracking-[0.15em] backdrop-blur-sm">
                <span className="h-1 w-1 rounded-full bg-white animate-pulse" />
                {meta.tag}
              </span>
            </motion.div>

            {/* Stat Circle */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.7, duration: 0.5 }}
              className="flex flex-col items-center gap-2"
            >
              <div className="relative">
                <svg
                  width="100"
                  height="100"
                  viewBox="0 0 100 100"
                  className="-rotate-90"
                >
                  <circle
                    cx="50"
                    cy="50"
                    r="40"
                    fill="none"
                    stroke="rgba(255,255,255,0.2)"
                    strokeWidth="4"
                  />
                  <motion.circle
                    cx="50"
                    cy="50"
                    r="40"
                    fill="none"
                    stroke="#ffffff"
                    strokeWidth="4"
                    strokeLinecap="round"
                    strokeDasharray={2 * Math.PI * 40}
                    initial={{ strokeDashoffset: 2 * Math.PI * 40 }}
                    animate={
                      isInView
                        ? {
                            strokeDashoffset:
                              2 * Math.PI * 40 * (1 - progressPercent / 100),
                          }
                        : {}
                    }
                    transition={{ duration: 1.5, delay: 0.8, ease: "easeOut" }}
                  />
                </svg>

                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <div className="p-1 rounded-lg bg-white/20 mb-0.5">
                    <StatIcon
                      className="h-3 w-3 text-white"
                      strokeWidth={2.5}
                    />
                  </div>
                  <span className="font-outfit text-xl font-black text-white leading-none tracking-tight">
                    {meta.stat.value}
                  </span>
                </div>
              </div>

              <p className="text-[9px] text-white/60 uppercase tracking-wider font-bold text-center">
                {meta.stat.label}
              </p>
            </motion.div>

            {/* Human note */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.85, duration: 0.5 }}
              className="flex justify-center"
            >
              <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/10 backdrop-blur-sm border border-white/10 max-w-[200px]">
                <MessageCircle
                  className="h-3 w-3 text-white/70"
                  strokeWidth={2}
                />
                <span className="text-[10px] font-medium text-white/80 italic leading-tight">
                  &ldquo;{meta.humanNote}&rdquo;
                </span>
              </div>
            </motion.div>

            {/* Tools/tech pills */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 1, duration: 0.5 }}
              className="flex flex-wrap justify-center gap-1.5"
            >
              {meta.tools.map((tool, i) => (
                <span
                  key={i}
                  className="inline-flex items-center px-2 py-0.5 rounded bg-white/10 backdrop-blur-sm text-white/70 text-[9px] font-medium border border-white/10"
                >
                  {tool}
                </span>
              ))}
            </motion.div>

            {/* Progress bar */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              transition={{ delay: 1.1, duration: 0.5 }}
              className="pt-1"
            >
              <div className="flex items-center justify-between text-[8px] font-bold text-white/40 uppercase tracking-widest mb-1">
                <span>Progress</span>
                <span className="text-white/60 text-[10px]">
                  {idx + 1} / {totalSteps}
                </span>
              </div>
              <div className="h-1.5 w-full bg-white/10 rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={isInView ? { width: `${progressPercent}%` } : {}}
                  transition={{ duration: 1, delay: 1.2, ease: "easeOut" }}
                  className="h-full bg-white rounded-full"
                />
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
  onInView,
  totalSteps,
}: {
  step: ProcessStep;
  idx: number;
  isEven: boolean;
  accentGradient: string;
  onInView: (idx: number) => void;
  totalSteps: number;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(cardRef, { once: true, margin: "-80px" });
  const isCentered = useInView(cardRef, { margin: "-40% 0px -40% 0px" });
  const Icon = stepIcons[idx % stepIcons.length];

  const defaultMeta = defaultStepMeta[idx % defaultStepMeta.length];
  const meta = {
    ...defaultMeta,
    ...step,
    deliverables: step.deliverables || defaultMeta.deliverables,
    tools: step.tools || defaultMeta.tools,
    duration: step.duration || defaultMeta.duration,
    tag: step.tag || defaultMeta.tag,
    stat: step.stat || defaultMeta.stat,
    highlight: step.highlight || defaultMeta.highlight,
    humanNote: step.humanNote || defaultMeta.humanNote,
  };

  useEffect(() => {
    if (isCentered) onInView(idx);
  }, [isCentered, idx, onInView]);

  const colors = [
    {
      border: "border-white/10",
      bg: "bg-white/5",
      text: "text-white",
      iconBg: "bg-white/10",
    },
    {
      border: "border-white/10",
      bg: "bg-white/5",
      text: "text-white",
      iconBg: "bg-white/10",
    },
    {
      border: "border-white/10",
      bg: "bg-white/5",
      text: "text-white",
      iconBg: "bg-white/10",
    },
    {
      border: "border-white/10",
      bg: "bg-white/5",
      text: "text-white",
      iconBg: "bg-white/10",
    },
    {
      border: "border-white/10",
      bg: "bg-white/5",
      text: "text-white",
      iconBg: "bg-white/10",
    },
    {
      border: "border-white/10",
      bg: "bg-white/5",
      text: "text-white",
      iconBg: "bg-white/10",
    },
    {
      border: "border-white/10",
      bg: "bg-white/5",
      text: "text-white",
      iconBg: "bg-white/10",
    },
    {
      border: "border-white/10",
      bg: "bg-white/5",
      text: "text-white",
      iconBg: "bg-white/10",
    },
  ];

  const color = colors[idx % colors.length];

  return (
    <div
      ref={cardRef}
      className={`flex flex-col md:flex-row relative items-start md:items-center justify-between ${
        isEven ? "md:flex-row-reverse" : ""
      } group`}
    >
      {/* Connector line */}
      <div
        className={`hidden md:block absolute top-1/2 h-[2px] w-[calc(50%-56px)] ${
          isEven ? "right-1/2 mr-[28px]" : "left-1/2 ml-[28px]"
        } -translate-y-1/2 z-0`}
      >
        <motion.div
          initial={{ scaleX: 0 }}
          animate={isInView ? { scaleX: 1 } : { scaleX: 0 }}
          transition={{ duration: 0.6, delay: 0.3, ease: "easeOut" }}
          className="w-full h-full bg-white/20"
          style={{ originX: isEven ? 1 : 0 }}
        />
      </div>

      {/* Timeline Node */}
      <motion.div
        initial={{ scale: 0 }}
        animate={isInView ? { scale: 1 } : { scale: 0 }}
        transition={{ type: "spring", stiffness: 200, damping: 15, delay: 0.1 }}
        className="absolute left-6 md:left-1/2 z-10 -translate-x-1/2"
      >
        <div className="relative h-9 w-9 rounded-full flex items-center justify-center">
          <div className="absolute inset-0 rounded-full bg-white/20" />
          <div className="absolute inset-0 rounded-full bg-slate-900 border-2 border-white/30 flex items-center justify-center">
            <span className="font-outfit text-[10px] font-bold text-white">
              {String(idx + 1).padStart(2, "0")}
            </span>
          </div>
        </div>
      </motion.div>

      {/* Step Card */}
      <motion.div
        initial={{ opacity: 0, x: isEven ? 30 : -30, y: 15 }}
        animate={
          isInView
            ? { opacity: 1, x: 0, y: 0 }
            : { opacity: 0, x: isEven ? 30 : -30, y: 15 }
        }
        transition={{ type: "spring", stiffness: 80, damping: 18, delay: 0.2 }}
        className="w-full md:w-[calc(50%-36px)] pl-16 md:pl-0"
      >
        <div className="relative bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10 p-5 shadow-lg hover:shadow-xl transition-shadow duration-300">
          {/* Header */}
          <div className="flex items-start gap-3.5 mb-3">
            <div
              className={`shrink-0 h-10 w-10 rounded-xl ${color.iconBg} flex items-center justify-center ${color.text}`}
            >
              <Icon className="h-4.5 w-4.5" strokeWidth={2.5} />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-1.5 mb-0.5 flex-wrap">
                <span
                  className={`text-[8px] font-bold px-2 py-0.5 rounded ${color.bg} ${color.text} uppercase tracking-wider border border-white/10`}
                >
                  Phase {idx + 1}
                </span>
                <span className="inline-flex items-center gap-0.5 text-[8px] font-bold text-white/60 uppercase tracking-wider px-1.5 py-0.5 rounded bg-white/5 border border-white/10">
                  <Clock className="h-2.5 w-2.5" />
                  {meta.duration}
                </span>
              </div>
              <h3 className="font-outfit text-lg font-bold text-white leading-tight tracking-tight">
                {step.title}
              </h3>
            </div>
          </div>

          <p className="text-white/70 text-sm leading-relaxed mb-3">
            {step.description}
          </p>

          {/* Human touch */}
          <div className="relative z-10 mb-3 p-3 rounded-xl bg-white/5 border border-white/10">
            <div className="flex items-start gap-2.5">
              <div className="shrink-0 mt-0.5">
                <div className="h-6 w-6 rounded-full bg-white/10 flex items-center justify-center">
                  <Smile
                    className="h-3.5 w-3.5 text-white/70"
                    strokeWidth={2}
                  />
                </div>
              </div>
              <p className="text-[12px] text-white/80 leading-relaxed font-medium">
                {meta.humanNote}
              </p>
            </div>
          </div>

          {/* Deliverables */}
          <div className="relative z-10 pt-2 border-t border-white/10">
            <div className="flex items-center gap-1.5 mb-2">
              <div className="h-0.5 w-4 rounded-full bg-white/30" />
              <p className="text-[9px] font-bold text-white/50 uppercase tracking-widest">
                What you get
              </p>
            </div>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-2 gap-y-1.5">
              {meta.deliverables.map((d, i) => (
                <motion.li
                  key={i}
                  className="flex items-center gap-1.5 text-xs text-white/70 font-medium"
                  initial={{ opacity: 0, x: -10 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 0.3 + i * 0.05 }}
                >
                  <div
                    className={`shrink-0 h-4 w-4 rounded ${color.bg} flex items-center justify-center border border-white/20`}
                  >
                    <CheckCircle2
                      className={`h-2.5 w-2.5 ${color.text}`}
                      strokeWidth={3}
                    />
                  </div>
                  <span>{d}</span>
                </motion.li>
              ))}
            </ul>
          </div>

          {/* Tools */}
          <div className="relative z-10 pt-2 mt-1 flex flex-wrap gap-1">
            {meta.tools.slice(0, 3).map((tool, i) => (
              <span
                key={i}
                className="text-[9px] font-medium text-white/50 bg-white/5 px-2 py-0.5 rounded border border-white/10"
              >
                {tool}
              </span>
            ))}
            {meta.tools.length > 3 && (
              <span className="text-[9px] font-medium text-white/30">
                +{meta.tools.length - 3}
              </span>
            )}
          </div>
        </div>
      </motion.div>

      <SidePreview
        idx={idx}
        meta={meta}
        isInView={isInView}
        accentGradient="from-indigo-500 to-cyan-500"
        totalSteps={totalSteps}
      />
    </div>
  );
}

export default function DevProcess({
  process,
  sportName = "Sports",
  title,
  description,
}: DevProcessProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const headerInView = useInView(headerRef, { once: true, margin: "-50px" });
  const [activeStep, setActiveStep] = useState(0);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end end"],
  });

  const scaleY = useTransform(scrollYProgress, [0.05, 0.95], [0, 1]);

  const humanTags = [
    { icon: Users, label: "Real people" },
    { icon: Coffee, label: "No BS" },
    { icon: Lightbulb, label: "We actually care" },
  ];

  return (
    <section
      ref={containerRef}
      className="py-16 md:py-20 bg-slate-900 border-y border-white/5 relative overflow-hidden"
      id="process"
    >
      {/* Subtle background pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:4rem_4rem] pointer-events-none z-0" />

      {/* Subtle glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-96 bg-white/5 rounded-full blur-[100px] pointer-events-none z-0" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* ===== HEADER ===== */}
        <div
          ref={headerRef}
          className="text-center max-w-4xl mx-auto mb-16 md:mb-20 space-y-5"
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={headerInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="flex justify-center"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 backdrop-blur-sm">
              <HeartHandshake
                className="h-3.5 w-3.5 text-white/70"
                strokeWidth={2.5}
              />
              <span className="text-[10px] font-bold text-white/60 uppercase tracking-widest">
                How we work
              </span>
            </div>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={headerInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="font-outfit text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white leading-[1.1]"
          >
            {title ? (
              title
            ) : (
              <>
                Fantasy {sportName} App{" "}
                <span className="text-[#FF6B35]">
                  Development Process
                </span>
              </>
            )}
          </motion.h2>
          

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={headerInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="text-white/50 text-base md:text-lg leading-relaxed max-w-2xl mx-auto"
          >
            {description ? (
              description
            ) : (
              `Our AI-based fantasy ${sportName ? sportName.toLowerCase() : "sports"} app development process covers planning, UI/UX design, development, deployment, and ongoing support for seamless performance.`
            )}
          </motion.p>

          {/* Human tags */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={headerInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.45 }}
            className="flex flex-wrap justify-center gap-2 pt-2"
          >
            {humanTags.map((item, i) => {
              const IconComp = item.icon;
              return (
                <div
                  key={i}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-white/50 text-[11px] font-medium"
                >
                  <IconComp className="h-3 w-3 text-white/40" strokeWidth={2} />
                  <span>{item.label}</span>
                </div>
              );
            })}
          </motion.div>
        </div>

        {/* Timeline */}
        <div className="relative max-w-6xl mx-auto space-y-6 md:space-y-8">
          {/* Static line */}
          <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-[2px] bg-white/10 -translate-x-1/2 pointer-events-none z-0 rounded-full" />

          {/* Progress line */}
          <motion.div
            style={{ scaleY, originY: 0 }}
            className="absolute left-6 md:left-1/2 top-0 bottom-0 w-[2px] -translate-x-1/2 bg-white/40 pointer-events-none z-[1] rounded-full"
          />

          {/* Start marker */}
          <motion.div
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            transition={{ type: "spring", stiffness: 200, damping: 15 }}
            className="absolute left-6 md:left-1/2 -top-2 -translate-x-1/2 z-10"
          >
            <div className="h-6 w-6 rounded-full bg-white shadow-md shadow-white/20 flex items-center justify-center ring-2 ring-white/20">
              <HeartHandshake
                className="h-3 w-3 text-slate-900"
                strokeWidth={3}
              />
            </div>
          </motion.div>

          {process.map((step, idx) => (
            <StepCard
              key={idx}
              step={step}
              idx={idx}
              isEven={idx % 2 === 0}
              accentGradient="from-indigo-500 to-cyan-500"
              onInView={setActiveStep}
              totalSteps={process.length}
            />
          ))}

          {/* End marker */}
          <motion.div
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            transition={{ type: "spring", stiffness: 200, damping: 15 }}
            className="absolute left-6 md:left-1/2 -bottom-3 -translate-x-1/2 z-10"
          >
            <div className="h-8 w-8 rounded-full bg-white shadow-md shadow-white/20 flex items-center justify-center ring-2 ring-white/20">
              <Rocket
                className="h-3.5 w-3.5 text-slate-900"
                strokeWidth={2.5}
              />
            </div>
          </motion.div>
        </div>

        {/* ===== Bottom CTA ===== */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.7 }}
          className="text-center mt-20 md:mt-24"
        >
          <div className="inline-flex flex-col items-center gap-5 p-8 md:p-10 rounded-3xl bg-white/5 backdrop-blur-sm border border-white/10 shadow-lg max-w-2xl mx-auto">
            <div className="flex flex-col items-center gap-4">
              <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 border border-white/10">
                <Coffee className="h-4 w-4 text-white/70" strokeWidth={2} />
                <span className="text-[10px] font-bold text-white/60 uppercase tracking-widest">
                  Let&apos;s talk
                </span>
              </div>
              <div>
                <h3 className="font-outfit text-2xl md:text-3xl font-bold text-white mb-2">
                  Got an idea? Let&apos;s chat.
                </h3>
                <p className="text-white/50 text-sm max-w-md">
                  No pressure. Just a real conversation about your project.
                </p>
              </div>
              <a
                href="#contact"
                className="inline-flex items-center gap-2.5 px-8 py-3.5 rounded-xl bg-[#FF6B35] text-white font-bold text-sm hover:bg-[#e55a2b] shadow-md hover:shadow-lg transition-all duration-300"
              >
                Start a conversation
                <ArrowRight className="h-4 w-4" strokeWidth={2.5} />
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
