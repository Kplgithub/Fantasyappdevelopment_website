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
  stats,
}: SportHeroProps) {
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

  // Floating particles config around the image
  const particles = [
    { size: 10, top: "10%", left: "5%", delay: 0, duration: 3.5 },
    { size: 7, top: "25%", right: "3%", delay: 0.5, duration: 4 },
    { size: 12, top: "65%", left: "2%", delay: 1, duration: 3 },
    { size: 8, top: "80%", right: "6%", delay: 0.8, duration: 4.5 },
    { size: 6, top: "45%", left: "8%", delay: 1.5, duration: 3.8 },
    { size: 9, top: "15%", right: "8%", delay: 0.3, duration: 4.2 },
  ];

  return (
    <section className="relative pt-4 pb-16 md:pt-6 md:pb-20 bg-gradient-to-b from-slate-100/90 via-slate-50/60 to-white overflow-hidden">
      {/* Background grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#0f172a05_1px,transparent_1px),linear-gradient(to_bottom,#0f172a05_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none" />

      {/* Glowing blobs */}
      <div
        className={`absolute top-[-20%] left-[-10%] w-[600px] h-[600px] bg-gradient-to-tr ${accentGlow} rounded-full blur-[140px] pointer-events-none`}
      />
      <div
        className={`absolute top-[10%] right-[-10%] w-[700px] h-[700px] bg-gradient-to-bl ${accentGlow} rounded-full blur-[150px] pointer-events-none`}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          {/* ── Left Content ── */}
          <motion.div
            className="lg:col-span-7 space-y-5 text-center lg:text-left"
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
              <span
                className={`text-transparent bg-clip-text bg-gradient-to-r ${accentGradient}`}
              >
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
                <svg
                  className="h-5 w-5 fill-emerald-600 group-hover:scale-110 transition-transform duration-300"
                  viewBox="0 0 24 24"
                >
                  <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.717-1.456L0 24zm6.59-4.846c1.6.95 3.498 1.452 5.42 1.453 5.485 0 9.948-4.467 9.952-9.953.002-2.657-1.03-5.155-2.905-7.03C17.24 1.747 14.74 .713 12.083.713c-5.489 0-9.952 4.467-9.956 9.953-.001 1.996.52 3.949 1.512 5.671l-.991 3.616 3.702-.97L6.647 19.15zM17.433 14.33c-.29-.146-1.722-.85-1.988-.948-.266-.097-.46-.146-.653.146-.193.29-.748.948-.917 1.14-.169.193-.339.219-.63.073-.29-.147-1.222-.45-2.328-1.437-.86-.767-1.442-1.716-1.61-2.007-.17-.29-.018-.447.127-.592.13-.13.29-.339.435-.509.145-.17.194-.29.29-.485.097-.194.048-.364-.024-.509-.073-.146-.653-1.577-.894-2.16-.236-.569-.475-.492-.653-.501-.17-.008-.364-.01-.557-.01-.193 0-.508.073-.773.364-.266.29-1.015.992-1.015 2.418 0 1.425 1.038 2.802 1.183 2.996.145.194 2.041 3.117 4.945 4.37.69.298 1.23.476 1.65.61.693.22 1.324.19 1.823.11.557-.089 1.722-.703 1.964-1.383.242-.68.242-1.262.169-1.383-.072-.12-.266-.193-.556-.339z" />
                </svg>
                Chat on WhatsApp
              </a>
            </motion.div>

            {/* Stats */}
            <motion.div
              variants={itemVariants}
              className="grid grid-cols-3 gap-8 pt-5 border-t border-slate-200/80 max-w-md mx-auto lg:mx-0"
            >
              {stats.map((stat, i) => (
                <div key={i}>
                  <div className="font-outfit text-3xl font-extrabold text-slate-900">
                    {stat.value}
                  </div>
                  <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider mt-1.5">
                    {stat.label}
                  </div>
                </div>
              ))}
            </motion.div>
          </motion.div>

          {/* ── Right: Animated Image Showcase ── */}
          <motion.div
            className="lg:col-span-5 relative mt-12 lg:mt-0 flex justify-center items-center"
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ type: "spring", stiffness: 70, damping: 16, delay: 0.3 }}
          >
            {/* Slow-spinning outer dashed ring */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 28, repeat: Infinity, ease: "linear" }}
              className="absolute w-[360px] h-[360px] sm:w-[440px] sm:h-[440px] rounded-full border-2 border-dashed border-slate-300/50 pointer-events-none"
            />

            {/* Counter-spinning inner dashed ring */}
            <motion.div
              animate={{ rotate: -360 }}
              transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
              className="absolute w-[270px] h-[270px] sm:w-[330px] sm:h-[330px] rounded-full border border-dashed border-slate-300/40 pointer-events-none"
            />

            {/* Pulsing gradient glow behind image */}
            <motion.div
              animate={{ scale: [1, 1.18, 1], opacity: [0.25, 0.5, 0.25] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className={`absolute w-64 h-64 sm:w-80 sm:h-80 rounded-full bg-gradient-to-br ${accentGradient} blur-[80px] pointer-events-none`}
            />

            {/* Floating particles */}
            {particles.map((p, i) => (
              <motion.span
                key={i}
                animate={{ y: [0, -14, 0], opacity: [0.5, 1, 0.5] }}
                transition={{
                  duration: p.duration,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: p.delay,
                }}
                className={`absolute rounded-full bg-gradient-to-br ${accentGradient} pointer-events-none`}
                style={{
                  width: p.size,
                  height: p.size,
                  top: p.top,
                  left: "left" in p ? p.left : undefined,
                  right: "right" in p ? p.right : undefined,
                }}
              />
            ))}

            {/* The floating image */}
            <motion.div
              animate={{ y: [0, -14, 0] }}
              transition={{
                duration: 5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="relative z-10"
            >
              {/* Drop shadow glow that pulses with the float */}
              <motion.div
                animate={{ opacity: [0.35, 0.65, 0.35], scaleX: [1, 1.08, 1] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                className={`absolute -bottom-6 left-1/2 -translate-x-1/2 w-3/4 h-8 rounded-full bg-gradient-to-r ${accentGradient} blur-2xl pointer-events-none`}
              />

              {/* Shimmer sweep on hover */}
              <motion.div
                className="relative group cursor-pointer"
                whileHover={{ scale: 1.04 }}
                transition={{ type: "spring", stiffness: 260, damping: 20 }}
              >
                <Image
                  src={heroImage}
                  alt={title}
                  width={500}
                  height={500}
                  priority
                  className="w-full max-w-[480px] h-auto object-contain relative z-10 drop-shadow-2xl"
                />

                {/* Shimmer overlay — loops every 4s */}
                <motion.div
                  animate={{ x: ["-120%", "220%"] }}
                  transition={{
                    duration: 1.4,
                    repeat: Infinity,
                    repeatDelay: 3,
                    ease: "easeInOut",
                  }}
                  className="absolute inset-0 z-20 bg-gradient-to-r from-transparent via-white/30 to-transparent skew-x-[-18deg] pointer-events-none"
                />
              </motion.div>
            </motion.div>

            {/* Floating badge — top right */}
            <motion.div
              initial={{ opacity: 0, scale: 0.6, y: -10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ delay: 0.9, type: "spring", stiffness: 200, damping: 14 }}
              whileHover={{ scale: 1.08 }}
              className={`absolute top-2 -right-2 sm:top-4 sm:-right-4 z-30 flex items-center gap-1.5 px-3 py-1.5 sm:px-4 sm:py-2 rounded-2xl text-xs sm:text-sm font-semibold text-white shadow-lg ${primaryBtnBg}`}
            >
              ⚡ Live Contests
            </motion.div>

            {/* Floating badge — bottom left */}
            <motion.div
              initial={{ opacity: 0, scale: 0.6, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ delay: 1.1, type: "spring", stiffness: 200, damping: 14 }}
              whileHover={{ scale: 1.08 }}
              className="absolute bottom-2 -left-2 sm:bottom-4 sm:-left-4 z-30 flex items-center gap-2 px-3 py-1.5 sm:px-4 sm:py-2 rounded-2xl text-xs sm:text-sm font-semibold text-slate-700 bg-white/90 backdrop-blur-md border border-slate-200 shadow-lg"
            >
              🏆 Real-time Scores
            </motion.div>
          </motion.div>
          {/* ── End Right ── */}
        </div>
      </div>

{/* ── Ocean Blue Filled Waves Divider ── */}
<div className="absolute bottom-0 left-0 right-0 pointer-events-none leading-[0] z-[5]">
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 1440 120"
    preserveAspectRatio="none"
    className="w-full h-16 md:h-20 block"
  >
    <defs>
      {/* Ocean gradient — lighter at top, deeper at bottom */}
      <linearGradient id="oceanWave1" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor="#60a5fa" stopOpacity="0.25" />
        <stop offset="100%" stopColor="#3b82f6" stopOpacity="0.4" />
      </linearGradient>
      <linearGradient id="oceanWave2" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.5" />
        <stop offset="100%" stopColor="#2563eb" stopOpacity="0.7" />
      </linearGradient>
      <linearGradient id="oceanWave3" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor="#2563eb" stopOpacity="0.85" />
        <stop offset="100%" stopColor="#1d4ed8" stopOpacity="1" />
      </linearGradient>
    </defs>

    {/* Back wave — lightest, tallest */}
    <path
      d="M0,40 C240,10 480,70 720,40 C960,10 1200,70 1440,40 L1440,120 L0,120 Z"
      fill="url(#oceanWave1)"
    />
    {/* Middle wave */}
    <path
      d="M0,60 C240,30 480,90 720,60 C960,30 1200,90 1440,60 L1440,120 L0,120 Z"
      fill="url(#oceanWave2)"
    />
    {/* Front wave — deepest ocean blue */}
    <path
      d="M0,80 C240,50 480,110 720,80 C960,50 1200,110 1440,80 L1440,120 L0,120 Z"
      fill="url(#oceanWave3)"
    />
  </svg>
</div>
    </section>
  );
}