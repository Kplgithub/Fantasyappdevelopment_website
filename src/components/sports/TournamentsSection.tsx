"use client";

import { motion } from "framer-motion";
import { Globe, Award, Shield, Star, CheckCircle } from "lucide-react";

export interface TournamentGroupConfig {
  category: string;
  items: { name: string; popular: boolean }[];
}

interface TournamentsSectionProps {
  accentGradient: string;
  badgeBg: string;
  sportName?: string;
  description?: string;
  groups?: TournamentGroupConfig[];
}

const groupStyles = [
  { icon: Globe, color: "from-blue-600 to-indigo-600", bgLight: "bg-blue-50/60 border-blue-100" },
  { icon: Star, color: "from-brand-indigo to-brand-cyan", bgLight: "bg-indigo-50/60 border-indigo-100" },
  { icon: Award, color: "from-teal-600 to-emerald-500", bgLight: "bg-teal-50/60 border-teal-100" },
  { icon: Shield, color: "from-amber-500 to-orange-600", bgLight: "bg-amber-50/60 border-amber-100" },
];

export default function TournamentsSection({
  accentGradient,
  badgeBg,
  sportName = "Cricket",
  description,
  groups,
}: TournamentsSectionProps) {
  const defaultCricketGroups = [
    {
      category: "International Championships",
      icon: Globe,
      color: "from-blue-600 to-indigo-600",
      bgLight: "bg-blue-50/60 border-blue-100",
      items: [
        { name: "ICC Cricket World Cup", popular: true },
        { name: "ICC T20 World Cup", popular: true },
        { name: "ICC Champions Trophy", popular: false },
        { name: "Asia Cup", popular: false },
      ],
    },
    {
      category: "T20 Franchise Leagues",
      icon: Star,
      color: "from-brand-indigo to-brand-cyan",
      bgLight: "bg-indigo-50/60 border-indigo-100",
      items: [
        { name: "Indian Premier League (IPL)", popular: true },
        { name: "Big Bash League (BBL)", popular: true },
        { name: "Pakistan Super League (PSL)", popular: false },
        { name: "Caribbean Premier League (CPL)", popular: false },
        { name: "SA20", popular: false },
        { name: "International League T20 (ILT20)", popular: false },
        { name: "Lanka Premier League (LPL)", popular: false },
        { name: "Major League Cricket (MLC)", popular: false },
        { name: "The Hundred", popular: false },
      ],
    },
    {
      category: "Domestic First-Class",
      icon: Award,
      color: "from-teal-600 to-emerald-500",
      bgLight: "bg-teal-50/60 border-teal-100",
      items: [
        { name: "Ranji Trophy", popular: true },
      ],
    },
  ];

  const tournamentGroups = groups
    ? groups.map((g, i) => ({ ...groupStyles[i % groupStyles.length], ...g }))
    : defaultCricketGroups;

  const sectionDescription =
    description ??
    "The best fantasy cricket apps developed by us cater to popular domestic and international cricket leagues, allowing users to form teams and compete in these contests at any time of the year. Our platform provides information on live matches, performance stats, and scoring systems for all cricket leagues.";

  const containerVariants = {
    hidden: {},
    show: {
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const laneVariants = {
    hidden: { opacity: 0, x: -20 },
    show: { opacity: 1, x: 0, transition: { type: "spring" as const, stiffness: 80, damping: 15 } },
  };

  const tagVariants = {
    hidden: { opacity: 0, scale: 0.9 },
    show: { opacity: 1, scale: 1, transition: { type: "spring" as const, stiffness: 120, damping: 12 } },
  };

  return (
    <section className="py-16 md:py-20 bg-slate-50/30 relative overflow-hidden border-b border-slate-100" id="tournaments">
      {/* Subtle vector decorations */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-indigo-50/10 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* Section Header */}
        <div className="text-center max-w-4xl mx-auto mb-16 space-y-4">
          <span className={`inline-flex items-center gap-2 px-4 py-2 rounded-full border text-xs font-semibold ${badgeBg}`}>
            Coverage Suite
          </span>
          <h2 className="font-outfit text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight">
            {sportName} Tournaments We{" "}
            <span className={`text-transparent bg-clip-text bg-gradient-to-r ${accentGradient}`}>
              Support
            </span>
          </h2>
          <p className="text-slate-600 mt-4 leading-relaxed text-sm md:text-base max-w-2xl mx-auto">
            {sectionDescription}
          </p>
        </div>

        {/* Dynamic Category Lanes - Non-Card tag list design */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          className="space-y-12 max-w-5xl mx-auto"
        >
          {tournamentGroups.map((group, groupIdx) => {
            const GroupIcon = group.icon;
            return (
              <motion.div
                key={groupIdx}
                variants={laneVariants}
                className="space-y-5"
              >
                {/* Lane Header */}
                <div className="flex items-center gap-3 border-b border-slate-200/60 pb-3">
                  <div className={`h-8 w-8 rounded-lg bg-gradient-to-br ${group.color} flex items-center justify-center text-white shadow-sm`}>
                    <GroupIcon className="h-4 w-4" />
                  </div>
                  <h3 className="font-outfit text-md lg:text-lg font-bold text-slate-900 tracking-tight">
                    {group.category}
                  </h3>
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-auto">
                    {group.items.length} supported
                  </span>
                </div>

                {/* Tags Flex List */}
                <div className="flex flex-wrap gap-3.5">
                  {group.items.map((item, itemIdx) => (
                    <motion.div
                      key={itemIdx}
                      variants={tagVariants}
                      whileHover={{ scale: 1.04, y: -2 }}
                      className={`inline-flex items-center gap-3 px-5 py-3 rounded-2xl bg-white border border-slate-200/60 shadow-sm hover:border-indigo-400/40 hover:shadow-md hover:bg-white transition-all duration-300 cursor-default group relative overflow-hidden`}
                    >
                      {/* Interactive glow border matching brand gradients */}
                      <div className={`absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r ${group.color} opacity-0 group-hover:opacity-100 transition-opacity duration-300`} />

                      <div className={`h-5 w-5 rounded-full ${group.bgLight} flex items-center justify-center text-indigo-600`}>
                        <CheckCircle className="h-3 w-3 group-hover:scale-110 transition-transform" />
                      </div>
                      <span className="text-sm font-bold text-slate-800 group-hover:text-brand-indigo transition-colors">
                        {item.name}
                      </span>

                      {item.popular && (
                        <span className={`text-[9px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-gradient-to-r ${group.color} text-white shadow-sm shadow-indigo-500/20`}>
                          Popular
                        </span>
                      )}
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </motion.div>

      </div>
    </section>
  );
}
