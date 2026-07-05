"use client";

import { motion } from "framer-motion";

interface TechCategory {
  category: string;
  items: string[];
}

interface TechStackProps {
  techStack: TechCategory[];
  accentGradient: string;
  badgeBg: string;
}

export default function TechStack({
  techStack,
  accentGradient,
  badgeBg
}: TechStackProps) {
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
    <section className="py-16 md:py-20 bg-white relative overflow-hidden" id="techstack">
      {/* Background soft glow decoration */}
      <div className="absolute top-[10%] left-[-5%] w-[450px] h-[450px] bg-gradient-to-tr from-sky-50/20 to-indigo-50/20 rounded-full blur-[130px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-10">
          <span className={`inline-flex items-center gap-2 px-4 py-2 rounded-full border text-xs font-semibold ${badgeBg}`}>
            Technology
          </span>
          <h2 className="font-outfit text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mt-4">
            Robust & Scalable{" "}
            <span className={`text-transparent bg-clip-text bg-gradient-to-r ${accentGradient}`}>
              Technology Stack
            </span>
          </h2>
          <p className="text-slate-600 mt-4 leading-relaxed">
            We build with modern frameworks and highly responsive live databases designed to scale effortlessly to millions of active matches.
          </p>
        </div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
        >
          {techStack.map((tech) => (
            <motion.div
              key={tech.category}
              variants={itemVariants}
              className="bg-white border border-slate-100 rounded-3xl p-8 shadow-sm hover:shadow-md hover:border-slate-200/50 transition-all duration-300 relative group overflow-hidden"
            >
              <h3 className="font-outfit text-lg font-bold text-slate-900 border-b border-slate-100 pb-4 group-hover:text-brand-indigo transition-colors">
                {tech.category}
              </h3>
              <ul className="mt-6 space-y-3">
                {tech.items.map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-sm text-slate-600">
                    <span className={`h-1.5 w-1.5 rounded-full bg-gradient-to-r ${accentGradient}`} />
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
