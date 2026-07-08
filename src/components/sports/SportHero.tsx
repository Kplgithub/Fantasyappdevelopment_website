"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

interface Stat {
  label: string;
  value: string;
}

interface SportHeroProps {
  title: string;
  subtitle: string;
  heroDescription: string;
  heroImage: string;
  accentGradient: string;
  accentGlow: string;
  badgeBg: string;
  primaryBtnBg: string;
  stats: Stat[];
}

export default function SportHero({
  title,
  subtitle,
  heroDescription,
  heroImage,
  accentGradient,
  accentGlow,
  badgeBg,
  primaryBtnBg,
  stats
}: SportHeroProps) {
  // Helper to split title into highlighted part and normal text part
  const getParsedTitle = (fullTitle: string) => {
    const appDevSuffix = " App Development";
    const devSuffix = " Development";

    if (fullTitle.endsWith(appDevSuffix)) {
      const main = fullTitle.substring(0, fullTitle.length - appDevSuffix.length);
      return { highlight: main, normal: appDevSuffix };
    }

    if (fullTitle.endsWith(devSuffix)) {
      const main = fullTitle.substring(0, fullTitle.length - devSuffix.length);
      return { highlight: main, normal: devSuffix };
    }

    // Fallback: Split in half or highlight everything
    const words = fullTitle.split(" ");
    if (words.length > 2) {
      const mid = Math.ceil(words.length / 2);
      const highlight = words.slice(0, mid).join(" ");
      const normal = " " + words.slice(mid).join(" ");
      return { highlight, normal };
    }

    return { highlight: fullTitle, normal: "" };
  };

  const parsedTitle = getParsedTitle(title);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 15 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring" as const,
        stiffness: 100,
        damping: 15,
      },
    },
  };

  return (
    <section className="relative pt-12 pb-16 md:pt-16 md:pb-24 bg-gradient-to-b from-slate-100/90 via-slate-50/60 to-white overflow-hidden border-b border-slate-100">
      {/* Stripe-like subtle background grid layout and mesh gradients */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#0f172a05_1px,transparent_1px),linear-gradient(to_bottom,#0f172a05_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none" />

      {/* Glowing background circles configured dynamically */}
      <div className={`absolute top-[-20%] left-[-10%] w-[600px] h-[600px] bg-gradient-to-tr ${accentGlow} rounded-full blur-[140px] pointer-events-none`} />
      <div className={`absolute top-[10%] right-[-10%] w-[700px] h-[700px] bg-gradient-to-bl ${accentGlow} rounded-full blur-[150px] pointer-events-none`} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          {/* Left Content */}
          <motion.div
            className="lg:col-span-7 space-y-8 text-center lg:text-left"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            <motion.div
              variants={itemVariants}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-full border text-xs font-semibold ${badgeBg}`}
            >
              {subtitle}
            </motion.div>

            <motion.h1
              variants={itemVariants}
              className="font-outfit text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.12] text-slate-900"
            >
              <span className={`text-transparent bg-clip-text bg-gradient-to-r ${accentGradient}`}>
                {parsedTitle.highlight}
              </span>
              {parsedTitle.normal}
            </motion.h1>

            <motion.p
              variants={itemVariants}
              className="text-lg text-slate-600 max-w-2xl mx-auto lg:mx-0 leading-relaxed font-normal"
            >
              {heroDescription}
            </motion.p>

            <motion.div
              variants={itemVariants}
              className="flex flex-col sm:flex-row justify-center lg:justify-start gap-4"
            >
              <Link
                href="/contact"
                className={`px-8 py-4 rounded-full text-base font-semibold text-white transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer hover:scale-[1.02] ${primaryBtnBg}`}
              >
                Book a Free Demo <ArrowRight className="h-5 w-5" />
              </Link>
              <a
                href="https://api.whatsapp.com/send?phone=919571999427"
                target="_blank"
                rel="noopener noreferrer"
                className="px-8 py-4 rounded-full text-base font-semibold text-slate-700 border border-slate-200 hover:border-slate-300 hover:bg-slate-50 hover:scale-[1.02] transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer group"
              >
                <svg className="h-5 w-5 fill-emerald-600 group-hover:scale-110 transition-transform duration-300" viewBox="0 0 24 24">
                  <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.717-1.456L0 24zm6.59-4.846c1.6.95 3.498 1.452 5.42 1.453 5.485 0 9.948-4.467 9.952-9.953.002-2.657-1.03-5.155-2.905-7.03C17.24 1.747 14.74 .713 12.083.713c-5.489 0-9.952 4.467-9.956 9.953-.001 1.996.52 3.949 1.512 5.671l-.991 3.616 3.702-.97L6.647 19.15zM17.433 14.33c-.29-.146-1.722-.85-1.988-.948-.266-.097-.46-.146-.653.146-.193.29-.748.948-.917 1.14-.169.193-.339.219-.63.073-.29-.147-1.222-.45-2.328-1.437-.86-.767-1.442-1.716-1.61-2.007-.17-.29-.018-.447.127-.592.13-.13.29-.339.435-.509.145-.17.194-.29.29-.485.097-.194.048-.364-.024-.509-.073-.146-.653-1.577-.894-2.16-.236-.569-.475-.492-.653-.501-.17-.008-.364-.01-.557-.01-.193 0-.508.073-.773.364-.266.29-1.015.992-1.015 2.418 0 1.425 1.038 2.802 1.183 2.996.145.194 2.041 3.117 4.945 4.37.69.298 1.23.476 1.65.61.693.22 1.324.19 1.823.11.557-.089 1.722-.703 1.964-1.383.242-.68.242-1.262.169-1.383-.072-.12-.266-.193-.556-.339z"/>
                </svg>
                Chat on WhatsApp
              </a>
            </motion.div>

            {/* Stats Counters */}
            <motion.div
              variants={itemVariants}
              className="grid grid-cols-3 gap-8 pt-8 border-t border-slate-200/80 max-w-md mx-auto lg:mx-0"
            >
              {stats.map((stat, i) => (
                <div key={i}>
                  <div className="font-outfit text-3xl font-extrabold text-slate-900">{stat.value}</div>
                  <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider mt-1.5">{stat.label}</div>
                </div>
              ))}
            </motion.div>
          </motion.div>

          {/* Right Showcase Image */}
          <motion.div
            className="lg:col-span-5 relative mt-12 lg:mt-0 flex justify-center"
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ type: "spring", stiffness: 80, damping: 15, delay: 0.4 }}
          >
            <Image
              src={heroImage}
              alt={title}
              width={500}
              height={500}
              priority
              className="w-full max-w-[550px] h-auto object-contain"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
