"use client";

import { motion } from "framer-motion";

export default function HowItWorks() {
  const steps = [
    {
      step: "01",
      title: "Choose A Match",
      description:
        "Select from a wide array of upcoming live fixtures in Cricket, Football, and more.",
    },
    {
      step: "02",
      title: "Draft Your Roster",
      description:
        "Use your skills and player statistics to select players within the 100-credit budget cap.",
    },
    {
      step: "03",
      title: "Join & Win",
      description:
        "Enter massive public pools, private contests, track live points, and win real rewards.",
    },
  ];

  const gridVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.14,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 24 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.55,
        ease: [0.22, 1, 0.36, 1] as const,
      },
    },
  };

  return (
    <section
      id="how-it-works"
      className="relative overflow-hidden border-y border-slate-200/50 bg-brand-light pt-12 pb-24"
    >
      {/* Background glow */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-1/2 h-[620px] w-[620px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-tr from-brand-violet/5 to-transparent blur-[140px]" />
        <div className="absolute right-0 top-0 h-[280px] w-[280px] rounded-full bg-brand-indigo/5 blur-[120px]" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mx-auto mb-16 max-w-3xl text-center">
          <div className="mb-4 inline-flex items-center rounded-full border border-brand-indigo/15 bg-white px-4 py-1.5 text-sm font-semibold text-brand-indigo shadow-sm">
            How It Works
          </div>

          <h2 className="font-outfit text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            Build your team in{" "}
            <span className="text-brand-indigo">three simple steps</span>
          </h2>

          <p className="mt-4 text-lg leading-relaxed text-slate-600">
            A quick and seamless process for users to create lineups, join
            contests, and compete with confidence.
          </p>
        </div>

        <div className="relative">
          {/* Connector line on desktop */}
          <div className="absolute left-[16.5%] right-[16.5%] top-10 hidden h-px bg-gradient-to-r from-transparent via-brand-indigo/20 to-transparent md:block" />

          <motion.div
            className="grid grid-cols-1 gap-8 md:grid-cols-3"
            variants={gridVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
          >
            {steps.map((step, idx) => (
              <motion.div
                key={idx}
                variants={cardVariants}
                whileHover={{ y: -6 }}
                className="group relative"
              >
                {/* soft hover glow */}
                <div className="absolute inset-0 rounded-3xl bg-brand-violet/5 opacity-0 blur-2xl transition-all duration-300 group-hover:opacity-100" />

                <div className="relative flex min-h-[260px] flex-col rounded-3xl border border-slate-200/60 bg-white p-8 shadow-sm transition-all duration-300 group-hover:-translate-y-1 group-hover:border-brand-indigo/35 group-hover:shadow-[0_18px_40px_-16px_rgba(16,120,248,0.12)]">
                  {/* top accent */}
                  <div className="absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-brand-indigo/30 to-transparent" />

                  <div className="flex items-start justify-between">
                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-brand-indigo/10 bg-brand-light text-brand-indigo shadow-sm">
                      <span className="font-outfit text-xl font-extrabold">
                        {step.step}
                      </span>
                    </div>

                    <div className="mt-1 h-2.5 w-2.5 rounded-full bg-brand-indigo shadow-[0_0_0_6px_rgba(16,120,248,0.08)]" />
                  </div>

                  <div className="mt-8">
                    <h3 className="font-outfit text-xl font-bold text-slate-950 transition-colors duration-300 group-hover:text-brand-indigo">
                      {step.title}
                    </h3>

                    <p className="mt-3 text-sm leading-7 text-slate-600 sm:text-[15px]">
                      {step.description}
                    </p>
                  </div>

                  <div className="mt-auto pt-8">
                    <div className="h-px w-full bg-slate-100" />
                    <div className="mt-4 flex items-center justify-between">
                      <span className="text-sm font-medium text-slate-500">
                        Step {step.step}
                      </span>

                      <div className="flex items-center gap-2 text-sm font-semibold text-brand-indigo">
                        <span className="transition-transform duration-300 group-hover:translate-x-0.5">
                          Continue
                        </span>
                        <svg
                          viewBox="0 0 20 20"
                          fill="none"
                          className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5"
                        >
                          <path
                            d="M4.167 10h11.666M10.833 4.167 15.833 10l-5 5.833"
                            stroke="currentColor"
                            strokeWidth="1.8"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
