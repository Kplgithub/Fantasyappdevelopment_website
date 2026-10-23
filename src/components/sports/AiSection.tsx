"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Sparkles, Cpu, Bot, TrendingUp, ShieldAlert, Zap, BarChart3, Target } from "lucide-react";
import { AiSectionConfig } from "@/types/sports";

interface AiSectionProps {
  accentGradient?: string;
  badgeBg?: string;
  config?: AiSectionConfig;
}

const defaultParagraphs = [
  "Artificial intelligence is changing the future of fantasy sports by making platforms more intelligent, tailored, and based on facts. Our AI Fantasy Football App Development services use machine learning and future-predicting analysis to improve user involvement while helping companies offer a challenging game experience. From smart team suggestions to player success predictions, AI lets users make smart choices using current numbers, past results, and game situations.",
  "We include advanced AI tools like AI Team Builder, AI Player Performance Prediction, AI Match Prediction System, custom contest suggestions, AI-sent notifications, fraud detection, chatbot help, and user action analysis. These smart tools not only make the game better but also help platform owners improve involvement, keep users playing, find dishonest actions, and make business choices based on facts. As AI keeps changing the fantasy sports world, our AI fantasy football platforms are made to keep your business ahead of changing market directions."
];

const aiFeaturesList = [
  {
    title: "AI Team Builder",
    desc: "Generates optimal lineups based on player form, pitch conditions, and historical match stats.",
    icon: Cpu,
  },
  {
    title: "Performance Prediction",
    desc: "Forecasts player fantasy points with high accuracy using deep learning algorithms.",
    icon: TrendingUp,
  },
  {
    title: "Match Outcome Predictor",
    desc: "Analyzes win probabilities, head-to-head records, and tactical matchups.",
    icon: Target,
  },
  {
    title: "Smart Contest Suggestions",
    desc: "Recommends custom contests and prize pools tailored to individual player skill levels.",
    icon: Sparkles,
  },
  {
    title: "Real-Time AI Alerts",
    desc: "Sends automated push notifications for injury updates, lineup changes, and strategy tips.",
    icon: Zap,
  },
  {
    title: "Fraud & Anomaly Detection",
    desc: "Identifies multi-accounting, collusive behavior, and bot activity to safeguard gameplay.",
    icon: ShieldAlert,
  },
  {
    title: "AI Chatbot Assistant",
    desc: "Provides 24/7 automated support, answering rules, deposit queries, and match updates.",
    icon: Bot,
  },
  {
    title: "User Action Analytics",
    desc: "Tracks manager behavior to optimize platform retention, monetization, and engagement.",
    icon: BarChart3,
  },
];

export default function AiSection({
  accentGradient = "from-emerald-600 via-teal-500 to-indigo-600",
  badgeBg = "bg-emerald-50 text-emerald-700 border-emerald-100",
  config,
}: AiSectionProps) {
  const badgeText = config?.badgeText ?? "AI Innovation";
  const title = config?.title ?? (
    <>
      AI-Powered{" "}
      <span className={`bg-gradient-to-r ${accentGradient} bg-clip-text text-transparent`}>
        Fantasy Football App
      </span>{" "}
      Development
    </>
  );
  const paragraphs = config?.paragraphs ?? defaultParagraphs;
  const imageSrc = config?.image ?? "/ai-fantasy-football.webp";
  const imageAlt = config?.imageAlt ?? "AI-Powered Fantasy Football App Development";

  const containerVariants = {
    hidden: {},
    show: {
      transition: {
        staggerChildren: 0.08,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    show: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring" as const,
        stiffness: 90,
        damping: 15,
      },
    },
  };

  return (
    <section id="ai-features" className="relative bg-slate-900 py-16 md:py-24 text-white overflow-hidden border-t border-slate-800">
      {/* Background Decorative Mesh Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 -right-40 h-96 w-96 rounded-full bg-emerald-500/10 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-40 -left-40 h-96 w-96 rounded-full bg-teal-500/10 blur-3xl"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header & Image Grid */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12 items-center">
          {/* Left Column: Text Content */}
          <div className="lg:col-span-7 space-y-4">
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-4 py-1.5 text-xs font-semibold text-emerald-400">
              <Sparkles className="h-3.5 w-3.5 text-emerald-400" />
              <span>{badgeText}</span>
            </div>

            <h2 className="font-outfit text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
              {title}
            </h2>

            <div className="space-y-4 pt-2 text-slate-300 text-sm md:text-base leading-relaxed">
              {paragraphs.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </div>
          </div>

          {/* Right Column: Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, x: 20 }}
            whileInView={{ opacity: 1, scale: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 relative"
          >
            <div className="relative mx-auto max-w-md lg:max-w-none rounded-3xl border border-slate-700/60 bg-gradient-to-b from-slate-800/80 to-slate-900/80 p-3 shadow-2xl backdrop-blur-xl">
              <div className="relative overflow-hidden rounded-2xl">
                <Image
                  src={imageSrc}
                  alt={imageAlt}
                  width={600}
                  height={500}
                  className="w-full h-auto object-cover rounded-2xl transition-transform duration-500 hover:scale-105"
                />
              </div>
            </div>
          </motion.div>
        </div>

        {/* Feature Cards Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6"
        >
          {aiFeaturesList.map((item) => {
            const IconComp = item.icon;
            return (
              <motion.article
                key={item.title}
                variants={itemVariants}
                whileHover={{ y: -4 }}
                className="group relative rounded-2xl border border-slate-800 bg-slate-800/50 p-6 backdrop-blur-sm transition-all duration-300 hover:border-emerald-500/50 hover:bg-slate-800/80 hover:shadow-lg hover:shadow-emerald-500/5"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 transition-transform duration-300 group-hover:scale-110">
                  <IconComp className="h-5.5 w-5.5 text-emerald-400" />
                </div>

                <h3 className="mt-4 font-outfit text-lg font-bold text-white group-hover:text-emerald-400 transition-colors duration-200">
                  {item.title}
                </h3>

                <p className="mt-2 text-xs leading-5 text-slate-400">
                  {item.desc}
                </p>
              </motion.article>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
