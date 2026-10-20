"use client";

import { motion } from "framer-motion";
import {
  Trophy,
  Zap,
  Shield,
  Sparkles,
  Check,
  Flame,
  Star,
  Award,
  Layers,
} from "lucide-react";
import { CloneItem, CloneAppConfig } from "@/types/sports";

interface CloneAppSectionProps {
  badgeText?: string;
  title?: string | React.ReactNode;
  description?: string | React.ReactNode;
  clones?: CloneItem[];
  config?: CloneAppConfig;
}

const defaultIcons = [Trophy, Zap, Shield];

const defaultStyles = [
  {
    glowColor:
      "group-hover:shadow-[0_0_30px_rgba(239,68,68,0.25)] group-hover:border-red-500/40",
    accentBorder: "from-red-600 to-orange-500",
    accentBg: "bg-red-500/10 text-red-400 border-red-500/20",
    bulletColor: "bg-red-500/20 text-red-400",
    badgeText: "Most Requested",
  },
  {
    glowColor:
      "group-hover:shadow-[0_0_30px_rgba(37,99,235,0.25)] group-hover:border-blue-500/40",
    accentBorder: "from-blue-600 to-cyan-500",
    accentBg: "bg-blue-500/10 text-blue-400 border-blue-500/20",
    bulletColor: "bg-blue-500/20 text-blue-400",
    badgeText: "Highly Versatile",
  },
  {
    glowColor:
      "group-hover:shadow-[0_0_30px_rgba(245,158,11,0.25)] group-hover:border-amber-500/40",
    accentBorder: "from-amber-500 to-red-500",
    accentBg: "bg-amber-500/10 text-amber-400 border-amber-500/20",
    bulletColor: "bg-amber-500/20 text-amber-400",
    badgeText: "Premium Engagement",
  },
  {
    glowColor:
      "group-hover:shadow-[0_0_30px_rgba(16,185,129,0.25)] group-hover:border-emerald-500/40",
    accentBorder: "from-emerald-600 to-teal-500",
    accentBg: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
    bulletColor: "bg-emerald-500/20 text-emerald-400",
    badgeText: "High Performance",
  },
];

const iconMap: Record<string, React.ElementType> = {
  Trophy,
  Zap,
  Shield,
  Sparkles,
  Flame,
  Star,
  Award,
  Layers,
};

const defaultClones: CloneItem[] = [
  {
    title: "App Like Dream11",
    brand: "Dream11",
    desc: "Want to create a mobile application similar to Dream11? We provide you with a fully customized platform for fantasy cricket that includes live scores, teams, contests, wallets, leaderboards, and architecture. Our solutions are aimed at providing our users with a smooth experience while handling high traffic during major cricket matches.",
    icon: Trophy,
    glowColor:
      "group-hover:shadow-[0_0_30px_rgba(239,68,68,0.25)] group-hover:border-red-500/40",
    accentBorder: "from-red-600 to-orange-500",
    accentBg: "bg-red-500/10 text-red-400 border-red-500/20",
    bulletColor: "bg-red-500/20 text-red-400",
    badgeText: "Most Requested",
    features: [
      "Live Score Feeds",
      "Classic Contest Lobbies",
      "Integrated Wallet & Gateway",
      "Global User Leaderboards",
    ],
  },
  {
    title: "App Like MyTeam11",
    brand: "MyTeam11",
    desc: "Developers at our end provide fantasy cricket application development service that features customized branding, different formats for the contest, player statistics, secure payment gateway options, referral system, and more. Each and every solution provided by us is customized as per your business model.",
    icon: Zap,
    glowColor:
      "group-hover:shadow-[0_0_30px_rgba(37,99,235,0.25)] group-hover:border-blue-500/40",
    accentBorder: "from-blue-600 to-cyan-500",
    accentBg: "bg-blue-500/10 text-blue-400 border-blue-500/20",
    bulletColor: "bg-blue-500/20 text-blue-400",
    badgeText: "Highly Versatile",
    features: [
      "Customized Brand Colors",
      "Multiple Contest Formats",
      "Detailed Player Analytics",
      "Advanced Referral Engines",
    ],
  },
  {
    title: "App Like My11Circle",
    brand: "My11Circle",
    desc: "Develop a top-notch fantasy cricket website based on My11Circle with real-time score updates, easy team selection, private leagues, live notifications, wallet handling, and strong security features. We create scalable fantasy sports solutions that deliver a great gaming experience and enable further development down the road.",
    icon: Shield,
    glowColor:
      "group-hover:shadow-[0_0_30px_rgba(245,158,11,0.25)] group-hover:border-amber-500/40",
    accentBorder: "from-amber-500 to-red-500",
    accentBg: "bg-amber-500/10 text-amber-400 border-amber-500/20",
    bulletColor: "bg-amber-500/20 text-amber-400",
    badgeText: "Premium Engagement",
    features: [
      "Private Lobbies & Leagues",
      "Fast Team Roster Drafting",
      "Instant Push Notifications",
      "Enterprise Grade Security",
    ],
  },
];

export default function CloneAppSection({
  badgeText: propBadgeText,
  title: propTitle,
  description: propDescription,
  clones: propClones,
  config,
}: CloneAppSectionProps = {}) {
  const badgeText =
    config?.badgeText ?? propBadgeText ?? "Platform Blueprint Model";

  const title = config?.title ?? propTitle ?? (
    <>
      Convert Your Fantasy Sports App Idea into a{" "}
      <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-indigo via-brand-violet to-brand-cyan">
        High-Growth Business
      </span>
    </>
  );

  const description = config?.description ?? propDescription ?? (
    "There is an increasing need for fantasy cricket sites since many cricket fans engage in skill-oriented competitions at both national and international levels. Our services can help you create a fantasy sports site that will be very profitable if you decide to venture into this field. We develop custom-made fantasy cricket apps as well as white-label solutions that have advanced features such as real-time scoring, contest management, wallet integration, and a great user experience. We will help you build the platform based on the existing popular fantasy apps or even help you create something entirely new."
  );

  const rawClones = config?.clones ?? propClones ?? defaultClones;

  const clones = rawClones.map((item, idx) => {
    const defaultStyle = defaultStyles[idx % defaultStyles.length];
    let IconComponent = item.icon;
    if (!IconComponent && item.iconName && iconMap[item.iconName]) {
      IconComponent = iconMap[item.iconName];
    }
    if (!IconComponent) {
      IconComponent = defaultIcons[idx % defaultIcons.length];
    }

    return {
      ...item,
      icon: IconComponent,
      glowColor: item.glowColor || defaultStyle.glowColor,
      accentBorder: item.accentBorder || defaultStyle.accentBorder,
      accentBg: item.accentBg || defaultStyle.accentBg,
      bulletColor: item.bulletColor || defaultStyle.bulletColor,
      badgeText: item.badgeText || defaultStyle.badgeText,
    };
  });

  return (
    <section
      className="py-16 md:py-20 bg-slate-950 text-white relative overflow-hidden border-y border-slate-900"
      id="clones"
    >
      {/* Background grids and abstract meshes */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff01_1px,transparent_1px),linear-gradient(to_bottom,#ffffff01_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_80%,transparent_100%)] pointer-events-none" />

      {/* Glowing dark-theme spheres */}
      <div className="absolute top-[20%] left-[-10%] w-[500px] h-[500px] bg-brand-indigo/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-[20%] right-[-10%] w-[500px] h-[500px] bg-brand-violet/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-center mb-12 md:mb-16">
          <div className="lg:col-span-6 space-y-4">
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 bg-white/5 text-xs font-semibold text-indigo-300 uppercase tracking-wider backdrop-blur">
              <Sparkles className="h-3 w-3 text-indigo-400" />
              {badgeText}
            </span>
            <h2 className="font-outfit text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-[1.12]">
              {title}
            </h2>
          </div>
          <div className="lg:col-span-6">
            <div className="text-slate-400 text-sm md:text-[15px] leading-relaxed font-normal">
              {description}
            </div>
          </div>
        </div>

        {/* Clone Cards Grid */}
        <div
          className={`grid grid-cols-1 ${
            clones.length === 4
              ? "md:grid-cols-2 xl:grid-cols-4"
              : clones.length === 2
              ? "md:grid-cols-2"
              : "md:grid-cols-2 lg:grid-cols-3"
          } gap-8`}
        >
          {clones.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.5, delay: idx * 0.15 }}
                className={`flex flex-col justify-between p-8 rounded-3xl bg-white/[0.02] border border-white/5 backdrop-blur-xl relative transition-all duration-500 group overflow-hidden ${item.glowColor}`}
              >
                {/* Custom Gradient Highlight bar on hover */}
                <div
                  className={`absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r ${item.accentBorder} opacity-30 group-hover:opacity-100 transition-opacity duration-500`}
                />

                {/* Glow aura inside card */}
                <div
                  className={`absolute -top-24 -left-24 w-48 h-48 rounded-full bg-gradient-to-br ${item.accentBorder} opacity-[0.02] group-hover:opacity-[0.08] blur-2xl transition-opacity duration-500 pointer-events-none`}
                />

                <div className="space-y-6 relative z-10">
                  {/* Top Badge and Icon */}
                  <div className="flex justify-between items-center">
                    <div
                      className={`h-12 w-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-slate-300 group-hover:bg-gradient-to-tr ${item.accentBorder} group-hover:text-white transition-all duration-500 shadow-inner`}
                    >
                      <Icon className="h-5 w-5" />
                    </div>
                    <span
                      className={`text-[10px] font-bold uppercase tracking-wider px-3 py-1.5 rounded-lg border ${item.accentBg}`}
                    >
                      {item.badgeText}
                    </span>
                  </div>

                  {/* Title & Brand */}
                  <div>
                    <h3 className="font-outfit text-xl font-bold text-white group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-white group-hover:to-slate-300 transition-all duration-300">
                      {item.title}
                    </h3>
                    <p className="text-xs text-slate-500 mt-1 uppercase tracking-widest">
                      Powered by {item.brand} Architecture
                    </p>
                  </div>

                  {/* Description */}
                  <p className="text-slate-400 text-xs md:text-sm leading-relaxed font-normal">
                    {item.desc}
                  </p>
                </div>

                {/* Features List */}
                <div className="relative z-10 pt-6 mt-6 border-t border-white/5 space-y-3">
                  <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">
                    Benchmark features included
                  </p>
                  <ul className="grid grid-cols-1 gap-2">
                    {item.features.map((feature, fIdx) => (
                      <li
                        key={fIdx}
                        className="flex items-center gap-2.5 text-xs text-slate-300 font-medium"
                      >
                        <div
                          className={`h-4 w-4 rounded-md flex items-center justify-center ${item.bulletColor}`}
                        >
                          <Check className="h-3 w-3" />
                        </div>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

