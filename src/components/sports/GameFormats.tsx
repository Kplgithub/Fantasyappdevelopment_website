"use client";

import { motion } from "framer-motion";
import { GameFormat } from "@/types/sports";

interface GameFormatsProps {
  formats: GameFormat[];
  accentGradient: string;
  badgeBg: string;
}

export default function GameFormats({
  formats,
  accentGradient,
  badgeBg
}: GameFormatsProps) {
  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 15 },
    show: { opacity: 1, y: 0, transition: { type: "spring" as const, stiffness: 100, damping: 15 } }
  };

  return (
    <section className="py-16 md:py-20 bg-slate-50/50 border-y border-slate-100 relative overflow-hidden" id="formats">
      {/* Mesh glow decoration */}
      <div className="absolute top-[-10%] right-[-10%] w-[300px] h-[300px] bg-sky-50/50 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-10">
          <span className={`inline-flex items-center gap-2 px-4 py-2 rounded-full border text-xs font-semibold ${badgeBg}`}>
            Multiple Formats
          </span>
          <h2 className="font-outfit text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mt-4">
            Engage Users with Diverse{" "}
            <span className={`text-transparent bg-clip-text bg-gradient-to-r ${accentGradient}`}>
              Gameplay Modes
            </span>
          </h2>
          <p className="text-slate-600 mt-4 leading-relaxed">
            Support standard rules or launch unique match challenges. Our system is fully customizable to handle any league structure or scoring format.
          </p>
        </div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 gap-8"
        >
          {formats.map((format, idx) => (
            <motion.div
              key={format.title}
              variants={itemVariants}
              className="bg-white border border-slate-200/60 rounded-3xl p-8 shadow-sm hover:shadow-md transition-all duration-300 relative group overflow-hidden"
            >
              {/* Card top gradient indicator on hover */}
              <div className={`absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r ${accentGradient} opacity-0 group-hover:opacity-100 transition-opacity duration-300`} />

              <div className="flex justify-between items-start">
                <h3 className="font-outfit text-xl font-bold text-slate-900 group-hover:text-brand-indigo transition-colors">
                  {format.title}
                </h3>
                {format.badge && (
                  <span className="text-[10px] font-bold text-brand-indigo uppercase tracking-wider bg-indigo-50 border border-indigo-100/50 px-2.5 py-1 rounded-full">
                    {format.badge}
                  </span>
                )}
              </div>
              <p className="text-slate-600 mt-4 text-sm leading-relaxed">
                {format.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
