"use client";

import { motion } from "framer-motion";
import { Rocket, ShieldCheck, Lock, Activity } from "lucide-react";
import LucideIcon from "./LucideIcon";
import { WhyChooseConfig } from "@/types/sports";

interface WhyChooseSectionProps {
  accentGradient?: string;
  badgeBg?: string;
  sportName?: string;
  badgeText?: string;
  title?: string | React.ReactNode;
  description?: string | React.ReactNode;
  paragraphs?: string[];
  pillars?: { title: string; desc: string }[];
  metrics?: { value: string; label: string; desc: string; iconName?: string }[];
  config?: WhyChooseConfig;
}

const defaultMetrics = [
  {
    value: "50+",
    label: "Apps Launched",
    desc: "Trusted to build and launch fantasy sports platforms for multiple markets.",
    icon: Rocket,
  },
  {
    value: "99.9%",
    label: "System Uptime",
    desc: "Stable live-data integrations designed for smooth, real-time gameplay.",
    icon: Activity,
  },
  {
    value: "100%",
    label: "Secure Wallets",
    desc: "Protected wallet and payment systems with industry-standard security practices.",
    icon: Lock,
  },
  {
    value: "24/7",
    label: "Tech Support",
    desc: "Continuous monitoring, maintenance, and support after launch.",
    icon: ShieldCheck,
  },
];

export default function WhyChooseSection({
  accentGradient = "from-slate-900 to-blue-700",
  badgeBg = "bg-slate-100",
  sportName,
  badgeText: propBadgeText,
  title: propTitle,
  description: propDescription,
  paragraphs: propParagraphs,
  pillars: propPillars,
  metrics: propMetrics,
  config,
}: WhyChooseSectionProps) {
  const badgeText = config?.badgeText ?? propBadgeText ?? "Why Choose Us";

  const title = config?.title ?? propTitle ?? (
    <>
      Why Choose{" "}
      <span
        className={`bg-gradient-to-r ${accentGradient} bg-clip-text text-transparent`}
      >
        Fantasy App Development
      </span>
      ?
    </>
  );

  const description = config?.description ?? propDescription;

  const defaultPillars = [
    {
      title: "Tailored Product Strategy",
      desc: `We align product planning, core features, and delivery milestones with your business goals. Whether you are launching a new fantasy ${sportName ? sportName.toLowerCase() : "sports"} platform or scaling an existing one, our team helps you move forward with a clear and practical roadmap.`,
    },
    {
      title: "Secure and Scalable Development",
      desc: `Our platforms are built with reliable architecture, live ${sportName ? sportName.toLowerCase() : "sports"} data integrations, contest management modules, intuitive user flows, and secure payment systems. This ensures consistent performance, even during high traffic periods.`,
    },
    {
      title: "Long-Term Growth Support",
      desc: `From custom fantasy ${sportName ? sportName.toLowerCase() : "sports"} app development to white-label solutions, we focus on transparent delivery and long-term value. Our support helps businesses improve user retention, maintain platform performance, and create sustainable revenue opportunities.`,
    },
  ];

  const paragraphsList = config?.paragraphs ?? propParagraphs;
  const pillarsList = config?.pillars ?? propPillars ?? defaultPillars;

  const metricsList = config?.metrics ?? propMetrics;

  const containerVariants = {
    hidden: {},
    show: {
      transition: {
        staggerChildren: 0.12,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 24 },
    show: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring" as const,
        stiffness: 90,
        damping: 16,
      },
    },
  };

  return (
    <section
      id="why-choose-us"
      className="relative border-t border-slate-200 bg-white py-16 text-slate-900 md:py-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-slate-50 to-transparent"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Column: Metrics */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-80px" }}
            className="order-2 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-5 lg:order-1 lg:gap-6"
          >
            {metricsList && metricsList.length > 0
              ? metricsList.map((metric) => (
                  <motion.article
                    key={metric.label}
                    variants={itemVariants}
                    whileHover={{ y: -4 }}
                    className="rounded-2xl border border-slate-200 bg-slate-50 p-6 shadow-sm transition-all duration-300 hover:border-slate-300 hover:shadow-md"
                  >
                    <div className="flex flex-col gap-4">
                      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-700">
                        {metric.iconName ? (
                          <LucideIcon name={metric.iconName} className="h-5 w-5" />
                        ) : (
                          <Rocket className="h-5 w-5" />
                        )}
                      </div>

                      <div className="space-y-1">
                        <h4 className="font-outfit text-3xl font-bold tracking-tight text-slate-900">
                          {metric.value}
                        </h4>
                        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-600">
                          {metric.label}
                        </p>
                      </div>

                      <p className="text-sm leading-6 text-slate-600">
                        {metric.desc}
                      </p>
                    </div>
                  </motion.article>
                ))
              : defaultMetrics.map((metric) => {
                  const IconComp = metric.icon;

                  return (
                    <motion.article
                      key={metric.label}
                      variants={itemVariants}
                      whileHover={{ y: -4 }}
                      className="rounded-2xl border border-slate-200 bg-slate-50 p-6 shadow-sm transition-all duration-300 hover:border-slate-300 hover:shadow-md"
                    >
                      <div className="flex flex-col gap-4">
                        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-700">
                          <IconComp className="h-5 w-5" />
                        </div>

                        <div className="space-y-1">
                          <h4 className="font-outfit text-3xl font-bold tracking-tight text-slate-900">
                            {metric.value}
                          </h4>
                          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-600">
                            {metric.label}
                          </p>
                        </div>

                        <p className="text-sm leading-6 text-slate-600">
                          {metric.desc}
                        </p>
                      </div>
                    </motion.article>
                  );
                })}
          </motion.div>

          {/* Right Column: Content */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5 }}
            className="order-1 space-y-8 lg:col-span-7 lg:order-2"
          >
            <div className="space-y-4">
              <span
                className={`inline-flex items-center rounded-full border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-700 ${badgeBg}`}
              >
                {badgeText}
              </span>

              <h2 className="font-outfit text-3xl font-bold leading-tight tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
                {title}
              </h2>

              {description ? (
                <div className="max-w-3xl text-sm leading-7 text-slate-600 md:text-base">
                  {description}
                </div>
              ) : null}
            </div>

            {/* Paragraphs or Value Pillars */}
            {paragraphsList && paragraphsList.length > 0 ? (
              <div className="space-y-4">
                {paragraphsList.map((paragraph, index) => (
                  <article
                    key={index}
                    className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-all duration-300 hover:border-slate-300 hover:shadow-md"
                  >
                    <div className="flex gap-4">
                      <div className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full border border-slate-200 bg-slate-100 text-xs font-semibold text-slate-700">
                        {(index + 1).toString().padStart(2, "0")}
                      </div>

                      <p className="text-sm leading-7 text-slate-600">
                        {paragraph}
                      </p>
                    </div>
                  </article>
                ))}
              </div>
            ) : (
              <div className="space-y-4">
                {pillarsList.map((pillar, index) => (
                  <article
                    key={pillar.title}
                    className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-all duration-300 hover:border-slate-300 hover:shadow-md"
                  >
                    <div className="flex gap-4">
                      <div className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full border border-slate-200 bg-slate-100 text-xs font-semibold text-slate-700">
                        {(index + 1).toString().padStart(2, "0")}
                      </div>

                      <div className="space-y-2">
                        <h3 className="font-outfit text-base font-semibold text-slate-900">
                          {pillar.title}
                        </h3>
                        <p className="text-sm leading-7 text-slate-600">
                          {pillar.desc}
                        </p>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

