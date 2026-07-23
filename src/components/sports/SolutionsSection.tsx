"use client";

import { motion } from "framer-motion";
import { Check } from "lucide-react";
import LucideIcon from "./LucideIcon";
import { SolutionItem, SolutionsConfig } from "@/types/sports";

interface SolutionsSectionProps {
  accentGradient: string;
  badgeBg: string;
  sportName?: string;
  badgeText?: string;
  title?: string | React.ReactNode;
  description?: string | React.ReactNode;
  solutions?: SolutionItem[];
  config?: SolutionsConfig;
}

const defaultCricketSolutions: SolutionItem[] = [
  {
    title: "Custom Fantasy Cricket App Development",
    desc: "With our custom fantasy cricket app development services, we offer customized solutions for launching secure, scalable, and rich-featuring platforms suited to your business requirements and objectives. Our custom fantasy cricket app development services are developed keeping in mind the needs of businesses that need a unique platform to be built. As one of the reliable fantasy cricket app development companies, we provide custom features, intuitive design, real-time scores integration, secure wallets, and contest management. All our applications are designed with scalability in mind to cater to any future growth or increased user traffic.",
    iconName: "Cpu",
    highlights: ["Custom Features", "Intuitive UX Design", "Real-Time Stats API", "Unlimited Scaling"],
  },
  {
    title: "White Label Fantasy Cricket Software",
    desc: "Get a fast start to your fantasy gaming app through the use of our White Label fantasy cricket software. Some of the features included in this plug-and-play solution include user registration, team creation, managing contests, adding a wallet, getting live scores, and a sophisticated admin panel. The white-label software we provide is fully customizable according to your branding, including your logo, colors, and more. With our solution, you get to save on both development time and money while setting up a good foundation for future business success.",
    iconName: "Layers",
    highlights: ["Plug-and-Play Launch", "Branded Logo & Colors", "Pre-Integrated API", "Cost-Efficient Setup"],
  },
  {
    title: "Dream11 Clone App Development",
    desc: "Our services related to Dream11 clone app development enable businesses to create highly innovative and feature-loaded fantasy cricket apps based on top-of-the-line fantasy sports apps. Our solutions come with all the features such as security, scalability, and customizability along with real-time updates, player stats, private tournaments, referral program, wallet system, and leaderboards. Rather than developing a clone app, we add some extra features to make it a better solution for your business. No matter whether you target regional users or global users, we will offer a modern fantasy sports solution.",
    iconName: "Trophy",
    highlights: ["Market-Proven UI", "Referral Engine", "Private Leagues", "Custom Extra Features"],
  },
  {
    title: "Fantasy Cricket Website Development",
    desc: "Responsive websites are a must in order to access users through desktop and mobile browsing. In our fantasy cricket website development service, we give importance to the factors of speed and efficiency. We provide SEO optimized fantasy cricket websites with features like live score display, contests management, statistics of players, secure payment gateways, and responsiveness. All our websites are optimized to be loaded quickly and navigated easily during the time of cricket games that involve high traffic.",
    iconName: "Globe",
    highlights: ["SEO Optimization", "Fast Page Loading", "Fully Responsive HTML", "Secure Gateways"],
  },
  {
    title: "Fantasy Cricket Mobile App Development",
    desc: "Our fantasy cricket mobile app development solutions provide interesting Android and iOS apps with flawless performance and user-friendly interfaces. Real-time sports APIs, payment gateways, push notifications, wallets, and competition features are integrated into the app to ensure user connectivity during the entire game. Our mobile apps are developed using modern technology and robust architecture that allows them to handle heavy traffic during major cricket events without compromising on speed, security, and stability.",
    iconName: "Smartphone",
    highlights: ["Native iOS & Android", "Real-Time Push Alerts", "Highest Security", "Zero Latency Scores"],
  },
  {
    title: "Cross Platform Fantasy Cricket Apps",
    desc: "Expand your reach with our cross platform fantasy cricket apps built on modern platforms that allow you to develop Android and iOS apps from one single code base. Not only will this approach save you time and money but also ensure consistent experience for all your users irrespective of which platform they use. We develop highly performing apps with real-time scoring, secure payment gateway, contest customization options, and scalable architecture.",
    iconName: "Shuffle",
    highlights: ["Single Shared Codebase", "Fast Multi-Platform Launch", "Lower Development Cost", "Consistent UX/UI"],
  },
];

export default function SolutionsSection({
  accentGradient,
  badgeBg,
  sportName,
  badgeText: propBadgeText,
  title: propTitle,
  description: propDescription,
  solutions: propSolutions,
  config,
}: SolutionsSectionProps) {
  const badgeText = config?.badgeText ?? propBadgeText ?? "Solutions Suite";

  const title = config?.title ?? propTitle ?? (
    <>
      Our{" "}
      <span className={`text-transparent bg-clip-text bg-gradient-to-r ${accentGradient}`}>
        Fantasy {sportName ?? "Cricket"} App
      </span>{" "}
      Development Solutions
    </>
  );

  const description = config?.description ?? propDescription ?? (
    `Our custom fantasy ${(sportName ?? "Cricket").toLowerCase()} app development services are geared towards businesses that require a unique platform built on their ideas and concepts.`
  );

  const solutionsList = config?.items ?? propSolutions ?? defaultCricketSolutions;

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { type: "spring" as const, stiffness: 100, damping: 14 } },
  };

  return (
    <section className="py-16 md:py-20 bg-gradient-to-b from-slate-50/60 via-indigo-50/20 to-white relative overflow-hidden border-b border-slate-100" id="solutions">
      {/* Background radial lighting */}
      <div className="absolute top-[30%] left-[-10%] w-[500px] h-[500px] bg-brand-indigo/5 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-[10%] right-[-5%] w-[450px] h-[450px] bg-brand-cyan/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-4xl mx-auto mb-16 space-y-4">
          <span className={`inline-flex items-center gap-2 px-4 py-2 rounded-full border text-xs font-semibold ${badgeBg}`}>
            {badgeText}
          </span>
          <h2 className="font-outfit text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight">
            {title}
          </h2>
          <div className="text-slate-600 mt-4 leading-relaxed text-sm md:text-base max-w-2xl mx-auto">
            {description}
          </div>
        </div>

        {/* 6-Column Grid Layout */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {solutionsList.map((sol, idx) => (
            <motion.div
              key={idx}
              variants={itemVariants}
              className="bg-white/80 backdrop-blur border border-slate-200/50 hover:border-slate-300 hover:shadow-[0_20px_40px_rgba(16,120,248,0.04)] rounded-[28px] p-8 transition-all duration-300 group hover:-translate-y-1.5 relative overflow-hidden flex flex-col justify-between"
            >
              {/* Highlight top hover bar */}
              <div className={`absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r ${accentGradient} opacity-0 group-hover:opacity-100 transition-opacity duration-300`} />
              
              <div className="space-y-6">
                {/* Icon Container with border */}
                <div className={`h-12 w-12 rounded-2xl bg-slate-50 border border-slate-200/60 flex items-center justify-center text-slate-700 group-hover:bg-gradient-to-br group-hover:${accentGradient} group-hover:text-white group-hover:scale-110 group-hover:border-transparent transition-all duration-300`}>
                  <LucideIcon name={sol.iconName} className="h-5 w-5" />
                </div>

                {/* Title */}
                <h3 className="font-outfit text-lg font-bold text-slate-900 group-hover:text-brand-indigo transition-colors duration-300 leading-snug">
                  {sol.title}
                </h3>

                {/* Description */}
                <p className="text-slate-600 text-xs md:text-sm leading-relaxed font-normal">
                  {sol.desc}
                </p>
              </div>

              {/* Bullet highlights list */}
              <div className="pt-6 mt-6 border-t border-slate-100 space-y-2">
                <ul className="grid grid-cols-2 gap-x-2 gap-y-1.5">
                  {sol.highlights.map((h, hIdx) => (
                    <li key={hIdx} className="flex items-center gap-1.5 text-[11px] font-bold text-slate-700">
                      <div className="h-3.5 w-3.5 rounded-full bg-indigo-50 flex items-center justify-center text-indigo-600">
                        <Check className="h-2.5 w-2.5" strokeWidth={3} />
                      </div>
                      <span className="truncate">{h}</span>
                    </li>
                  ))}
                </ul>
              </div>

            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}

