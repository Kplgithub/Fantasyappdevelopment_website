"use client";

import { motion } from "framer-motion";

export default function HowItWorks() {
  const steps = [
    {
      step: "01",
      title: "Choose A Match",
      description: "Select from a wide array of upcoming live fixtures in Cricket, Football, Basketball, and more.",
    },
    {
      step: "02",
      title: "Draft Your Roster",
      description: "Use your skills and player statistics to select players within the 100-credit budget cap.",
    },
    {
      step: "03",
      title: "Join & Win",
      description: "Enter massive public pools or private contests, track live points, and win real rewards.",
    },
  ];

  const gridVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring" as const,
        stiffness: 80,
        damping: 15,
      },
    },
  };

  return (
    <section id="how-it-works" className="py-24 bg-brand-light border-y border-slate-200/50 relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-tr from-brand-violet/5 to-transparent rounded-full blur-[140px] pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <h2 className="font-outfit text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            How The Game Works
          </h2>
          <p className="text-slate-600 text-lg leading-relaxed">
            Simple steps for users to build their skills, compile lineups, and win.
          </p>
        </div>

        <motion.div 
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
          variants={gridVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {steps.map((step, idx) => (
            <motion.div
              key={idx}
              variants={cardVariants}
              className="bg-white border border-slate-200/60 p-8 rounded-2xl relative shadow-sm hover:shadow-[0_15px_30px_-10px_rgba(16,120,248,0.08)] hover:border-brand-indigo/35 hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between min-h-[220px] group cursor-pointer"
            >
              <div className="flex justify-between items-start">
                <span className="font-outfit text-5xl font-black text-slate-200/80 group-hover:text-brand-indigo/15 transition-colors duration-300 leading-none">
                  {step.step}
                </span>
                <div className="h-2 w-2 rounded-full bg-brand-indigo" />
              </div>
              <div className="space-y-2 mt-6">
                <h3 className="font-outfit text-lg font-bold text-slate-950 group-hover:text-brand-indigo transition-colors duration-300">{step.title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed font-normal">{step.description}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
