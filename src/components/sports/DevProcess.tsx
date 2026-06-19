"use client";

import { motion } from "framer-motion";

interface ProcessStep {
  title: string;
  description: string;
}

interface DevProcessProps {
  process: ProcessStep[];
  accentGradient: string;
  badgeBg: string;
}

export default function DevProcess({
  process,
  accentGradient,
  badgeBg
}: DevProcessProps) {
  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.15 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -20 },
    show: { opacity: 1, x: 0, transition: { type: "spring" as const, stiffness: 100, damping: 15 } }
  };

  return (
    <section className="py-24 bg-white relative overflow-hidden" id="process">
      {/* Background gradients */}
      <div className="absolute bottom-[-10%] left-[-10%] w-[500px] h-[500px] bg-gradient-to-tr from-indigo-50/20 to-transparent rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <span className={`inline-flex items-center gap-2 px-4 py-2 rounded-full border text-xs font-semibold ${badgeBg}`}>
            Development Roadmap
          </span>
          <h2 className="font-outfit text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mt-4">
            Our Step-by-Step{" "}
            <span className={`text-transparent bg-clip-text bg-gradient-to-r ${accentGradient}`}>
              Development Process
            </span>
          </h2>
          <p className="text-slate-600 mt-4 leading-relaxed">
            From design to launch, we coordinate closely to ensure a flawless execution and dynamic launch of your fantasy platform.
          </p>
        </div>

        {/* Process Steps Timeline */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          className="relative max-w-4xl mx-auto"
        >
          {/* Vertical connecting line */}
          <div className="absolute left-6 md:left-1/2 top-4 bottom-4 w-0.5 bg-slate-100 -translate-x-1/2 hidden md:block" />
          <div className="absolute left-6 top-4 bottom-4 w-0.5 bg-slate-100 block md:hidden" />

          <div className="space-y-16">
            {process.map((step, idx) => {
              const isEven = idx % 2 === 0;
              return (
                <motion.div 
                  key={idx}
                  variants={itemVariants}
                  className={`flex flex-col md:flex-row relative items-start md:items-center ${
                    isEven ? "md:flex-row-reverse" : ""
                  }`}
                >
                  {/* Timeline Badge (Step Number) */}
                  <div className="absolute left-6 md:left-1/2 h-12 w-12 rounded-full bg-white border-4 border-slate-50 flex items-center justify-center -translate-x-1/2 z-10 shadow-sm">
                    <span className="font-outfit text-sm font-bold text-slate-800">
                      {idx + 1}
                    </span>
                  </div>

                  {/* Spacer / Content alignment for desktop */}
                  <div className="w-full md:w-1/2 pl-16 md:pl-0 md:px-12" />

                  {/* Content Card */}
                  <div className="w-full md:w-1/2 pl-16 md:pl-0 md:px-12">
                    <div className="bg-white border border-slate-100 rounded-3xl p-8 shadow-sm hover:shadow-md transition-all duration-300">
                      <h3 className="font-outfit text-lg font-bold text-slate-900">
                        {step.title}
                      </h3>
                      <p className="text-slate-600 text-sm leading-relaxed mt-3">
                        {step.description}
                      </p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
