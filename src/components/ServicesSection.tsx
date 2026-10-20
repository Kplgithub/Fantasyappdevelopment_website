"use client";

import React, { useState, useRef } from "react";
import { motion, useMotionValue, useTransform } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  Sparkles,
  TrendingUp,
  Users,
  Trophy,
  Zap,
} from "lucide-react";
import { GiCricketBat, GiHockey } from "react-icons/gi";
import {
  FaFutbol,
  FaBasketball,
  FaBaseballBatBall,
  FaHockeyPuck,
} from "react-icons/fa6";

export default function ServicesSection() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  const services = [
    {
      id: "cricket",
      name: "Fantasy Cricket App Development",
      icon: GiCricketBat,
      shortDesc: "IPL, BBL, and international matches",
      desc: "We help businesses create fun fantasy cricket apps for IPL, T20, ODI, Test, and local leagues. Our apps have live scores, team creation, player stats, contest management, secure wallets, and real-time point calculations.",
      href: "/services/fantasy-cricket-app-development",
      image: "/cricket-showcase.webp",
      color: "from-emerald-500 to-teal-600",
      bgColor: "bg-emerald-50",
      accentColor: "text-emerald-600",
      borderColor: "border-emerald-200",
      shadowColor: "shadow-emerald-500/20",
      stats: { users: "10M+", leagues: "500+", contests: "1M+" },
      emoji: "🏏",
      featured: true,
    },
    {
      id: "football",
      name: "Fantasy Football App Development",
      icon: FaFutbol,
      shortDesc: "EPL, La Liga, and World Cup leagues",
      desc: "We create advanced fantasy football apps for global leagues and tournaments like EPL, UEFA, and FIFA. Our apps include player drafting, live scoring, contest creation, team management, analytics, and secure payments.",
      href: "/services/fantasy-football-app-development",
      image: "/hero-sports.webp",
      color: "from-blue-500 to-indigo-600",
      bgColor: "bg-blue-50",
      accentColor: "text-blue-600",
      borderColor: "border-blue-200",
      shadowColor: "shadow-blue-500/20",
      stats: { users: "15M+", leagues: "800+", contests: "2M+" },
      emoji: "⚽",
    },
    {
      id: "basketball",
      name: "Fantasy Basketball App Development",
      icon: FaBasketball,
      shortDesc: "NBA and EuroLeague integration",
      desc: "We offer fantasy basketball app development for businesses wanting to take advantage of popular basketball competitions. Our platforms include live match tracking, player performance stats, custom scoring, draft leagues, leaderboards, and contest management.",
      href: "/services/fantasy-basketball-app-development",
      image: "/hero_section_img.webp",
      color: "from-orange-500 to-red-600",
      bgColor: "bg-orange-50",
      accentColor: "text-orange-600",
      borderColor: "border-orange-200",
      shadowColor: "shadow-orange-500/20",
      stats: { users: "8M+", leagues: "300+", contests: "500K+" },
      emoji: "🏀",
    },
    {
      id: "hockey",
      name: "Hockey App Development",
      icon: GiHockey,
      shortDesc: "NHL and international league setups",
      desc: "Build immersive fantasy hockey apps for NHL and international tournaments. Provide real-time player transfer markets, customizable point rules, and advanced user dashboards.",
      href: "/services/fantasy-hockey-app-development",
      image: "/hero_section_img.webp",
      color: "from-cyan-500 to-blue-600",
      bgColor: "bg-cyan-50",
      accentColor: "text-cyan-600",
      borderColor: "border-cyan-200",
      shadowColor: "shadow-cyan-500/20",
      stats: { users: "5M+", leagues: "200+", contests: "300K+" },
      emoji: "🏒",
    },
    {
      id: "baseball",
      name: "Fantasy Baseball App Development",
      icon: FaBaseballBatBall,
      shortDesc: "MLB and local league configurations",
      desc: "We create custom fantasy baseball apps. Users can build teams, join leagues, check player stats, and compete in live contests. Our apps are accurate, fast, and fun to use.",
      href: "/services/fantasy-baseball-app-development",
      image: "/hero_section_img.webp",
      color: "from-rose-500 to-pink-600",
      bgColor: "bg-rose-50",
      accentColor: "text-rose-600",
      borderColor: "border-rose-200",
      shadowColor: "shadow-rose-500/20",
      stats: { users: "6M+", leagues: "250+", contests: "400K+" },
      emoji: "⚾",
    },
    {
      id: "kabaddi",
      name: "Fantasy Kabaddi App Development",
      icon: FaHockeyPuck,
      shortDesc: "Pro Kabaddi and local league support",
      desc: "We create custom fantasy kabaddi apps with live scoring, team creation, contest management, secure payments, and easy-to-use designs for local and professional kabaddi leagues.",
      href: "/services/fantasy-kabaddi-app-development",
      image: "/kabaddi_hero_section.webp",
      color: "from-amber-500 to-orange-600",
      bgColor: "bg-violet-50",
      accentColor: "text-violet-600",
      borderColor: "border-violet-200",
      shadowColor: "shadow-violet-500/20",
      stats: { users: "4M+", leagues: "150+", contests: "200K+" },
      emoji: "🤼",
    },
  ];

  return (
    <section
      id="services"
      className="relative py-10 lg:py-14 overflow-hidden bg-gradient-to-b from-slate-50 via-white to-slate-50"
    >
      {/* Background decorations */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div
          className="absolute top-20 -left-20 w-96 h-96 bg-gradient-to-tr from-brand-indigo/10 to-transparent rounded-full blur-3xl animate-pulse"
          style={{ animationDuration: "8s" }}
        />
        <div
          className="absolute bottom-20 -right-20 w-96 h-96 bg-gradient-to-bl from-violet-500/10 to-transparent rounded-full blur-3xl animate-pulse"
          style={{ animationDuration: "12s" }}
        />
        <div className="absolute inset-0 bg-[linear-gradient(rgba(148,163,184,0.04)_1px,transparent_1px),linear-gradient(90deg,rgba(148,163,184,0.04)_1px,transparent_1px)] bg-[size:50px_50px]" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-8 lg:mb-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white border border-brand-indigo/20 text-brand-indigo text-xs font-bold uppercase tracking-wider mb-5 shadow-sm">
              <Sparkles className="w-3.5 h-3.5" />
              Our Services
              <Sparkles className="w-3.5 h-3.5" />
            </div>
            <h2 className="font-outfit text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold text-slate-900 tracking-tight leading-tight">
              Fantasy Sports App{" "}
              <span className="relative inline-block">
                <span className="relative z-10 bg-gradient-to-r from-brand-indigo via-violet-600 to-pink-500 bg-clip-text text-transparent">
                  Development Services
                </span>
                <motion.span
                  className="absolute -bottom-2 left-0 right-0 h-3 bg-gradient-to-r from-brand-indigo/20 via-violet-500/20 to-pink-500/20 rounded-full -z-0"
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: 0.3 }}
                />
              </span>
            </h2>
            <p className="mt-5 text-slate-600 text-base lg:text-lg leading-relaxed">
              We make the AI-driven fantasy sports apps that help businesses
              grow, keep users interested, and make money.
            </p>
          </motion.div>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6">
          {services.map((service, index) => (
            <SportCard
              key={service.id}
              service={service}
              index={index}
              isHovered={hoveredIndex === index}
              onHover={() => setHoveredIndex(index)}
              onLeave={() => setHoveredIndex(null)}
            />
          ))}
        </div>

        {/* Bottom CTA banner */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-10 lg:mt-12 relative overflow-hidden rounded-3xl bg-gradient-to-r from-brand-indigo via-violet-600 to-pink-500 p-8 lg:p-12 shadow-2xl shadow-brand-indigo/20"
        >
          <div className="absolute -top-16 -right-16 w-64 h-64 rounded-full bg-white/10 blur-2xl" />
          <div className="absolute -bottom-16 -left-16 w-64 h-64 rounded-full bg-pink-300/20 blur-2xl" />
          <div
            className="absolute top-4 right-4 text-6xl opacity-20 animate-bounce"
            style={{ animationDuration: "3s" }}
          >
            🏆
          </div>

          <div className="relative flex flex-col lg:flex-row items-center justify-between gap-6">
            <div className="text-center lg:text-left">
              <h3 className="font-outfit text-2xl lg:text-3xl font-extrabold text-white leading-tight">
                Don&apos;t see your sport?
              </h3>
              <p className="mt-2 text-white/80 text-base lg:text-lg">
                We build custom fantasy apps for{" "}
                <span className="font-bold">any sport</span> you can imagine.
              </p>
            </div>
            <Link
              href="/contact"
              className="group inline-flex items-center gap-2 px-7 py-4 rounded-2xl bg-white text-brand-indigo font-bold shadow-xl hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 whitespace-nowrap"
            >
              <Zap className="h-5 w-5 fill-brand-indigo" />
              Contact Us
              <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

// ==================== Interactive Sport Card ====================
type Service = {
  id: string;
  name: string;
  icon: React.ElementType;
  shortDesc: string;
  desc: string;
  href: string;
  image: string;
  color: string;
  bgColor: string;
  accentColor: string;
  borderColor: string;
  shadowColor: string;
  stats: { users: string; leagues: string; contests: string };
  emoji: string;
  featured?: boolean;
};

function SportCard({
  service,
  index,
  isHovered,
  onHover,
  onLeave,
}: {
  service: Service;
  index: number;
  isHovered: boolean;
  onHover: () => void;
  onLeave: () => void;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const rotateX = useTransform(mouseY, [-100, 100], [8, -8]);
  const rotateY = useTransform(mouseX, [-100, 100], [-8, 8]);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left - rect.width / 2);
    mouseY.set(e.clientY - rect.top - rect.height / 2);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
    onLeave();
  };

  const Icon = service.icon;

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      onMouseMove={handleMouseMove}
      onMouseEnter={onHover}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateX,
        rotateY,
        transformStyle: "preserve-3d",
        transformPerspective: 1000,
      }}
      className="group relative"
    >
      <Link href={service.href}>
        <div
          className={`relative h-full bg-white rounded-3xl border-2 ${service.borderColor} overflow-hidden transition-all duration-500 ${
            isHovered
              ? `shadow-2xl ${service.shadowColor} -translate-y-1`
              : "shadow-md shadow-slate-200/50"
          }`}
        >
          {/* Gradient overlay top */}
          <div
            className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${service.color}`}
          />

          {/* Floating emoji badge */}
          <motion.div
            className="absolute top-4 right-4 z-20"
            animate={
              isHovered
                ? { rotate: [0, -15, 15, 0], scale: 1.2 }
                : { rotate: 0, scale: 1 }
            }
            transition={{ duration: 0.5 }}
          >
            <div className="text-3xl drop-shadow-lg">{service.emoji}</div>
          </motion.div>

          {/* Image area */}
          <div
            className={`relative w-full aspect-[16/10] ${service.bgColor} overflow-hidden`}
          >
            <div className="absolute inset-0 opacity-30">
              <div
                className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 rounded-full bg-gradient-to-br ${service.color} blur-3xl transition-transform duration-700 ${
                  isHovered ? "scale-125" : "scale-100"
                }`}
              />
            </div>

            <div
              className={`absolute -bottom-6 -right-6 ${service.accentColor} opacity-10 transition-all duration-500 ${
                isHovered ? "scale-110 rotate-12 opacity-20" : ""
              }`}
            >
              <Icon className="w-40 h-40" />
            </div>

            <motion.div
              className="absolute inset-0 flex items-center justify-center p-6"
              animate={isHovered ? { scale: 1.08, y: -4 } : { scale: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              style={{ transform: "translateZ(40px)" }}
            >
              <div className="relative w-full h-full">
                <Image
                  src={service.image}
                  alt={service.name}
                  fill
                  sizes="(max-width: 768px) 100vw, 400px"
                  className="object-contain drop-shadow-xl"
                />
              </div>
            </motion.div>

            {service.featured && (
              <div className="absolute top-4 left-4 z-20">
                <div className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-yellow-400 text-yellow-900 text-[10px] font-black uppercase tracking-wider shadow-lg">
                  <Trophy className="w-3 h-3" />
                  Popular
                </div>
              </div>
            )}
          </div>

          {/* Content */}
          <div className="p-5 space-y-4">
            <div className="flex items-start gap-3">
              <div
                className={`h-11 w-11 shrink-0 rounded-xl bg-gradient-to-br ${service.color} flex items-center justify-center text-white shadow-lg transition-transform duration-300 ${
                  isHovered ? "scale-110 -rotate-6" : ""
                }`}
              >
                <Icon className="h-5 w-5" />
              </div>
              <div className="min-w-0 flex-1">
                <h3 className="font-outfit font-extrabold text-base text-slate-900 leading-tight">
                  {service.name}
                </h3>
                <p
                  className={`text-xs font-bold ${service.accentColor} mt-0.5`}
                >
                  {service.shortDesc}
                </p>
              </div>
            </div>

            <p className="text-sm text-slate-600 leading-relaxed line-clamp-3">
              {service.desc}
            </p>

            {/* Stats row */}
            <div
              className={`grid grid-cols-3 gap-2 p-3 rounded-xl ${service.bgColor} border ${service.borderColor}`}
            >
              <div className="text-center">
                <div
                  className={`flex items-center justify-center gap-1 text-sm font-black ${service.accentColor}`}
                >
                  <Users className="w-3 h-3" />
                  {service.stats.users}
                </div>
                <div className="text-[10px] text-slate-500 font-semibold mt-0.5">
                  Users
                </div>
              </div>
              <div className="text-center border-x border-slate-200/50">
                <div
                  className={`flex items-center justify-center gap-1 text-sm font-black ${service.accentColor}`}
                >
                  <Trophy className="w-3 h-3" />
                  {service.stats.leagues}
                </div>
                <div className="text-[10px] text-slate-500 font-semibold mt-0.5">
                  Leagues
                </div>
              </div>
              <div className="text-center">
                <div
                  className={`flex items-center justify-center gap-1 text-sm font-black ${service.accentColor}`}
                >
                  <TrendingUp className="w-3 h-3" />
                  {service.stats.contests}
                </div>
                <div className="text-[10px] text-slate-500 font-semibold mt-0.5">
                  Contests
                </div>
              </div>
            </div>

            {/* CTA */}
            <div className="flex items-center justify-between pt-1">
              <span
                className={`inline-flex items-center gap-1.5 text-sm font-bold ${service.accentColor} group-hover:gap-2.5 transition-all`}
              >
                Learn More
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </span>
              <div
                className={`h-8 w-8 rounded-full bg-gradient-to-br ${service.color} flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 shadow-lg ${
                  isHovered ? "scale-100" : "scale-50"
                }`}
              >
                <ArrowRight className="h-4 w-4 text-white" />
              </div>
            </div>
          </div>

          {/* Shine effect */}
          <div className="absolute inset-0 pointer-events-none overflow-hidden rounded-3xl">
            <div
              className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/30 to-transparent transition-transform duration-1000"
              style={{
                transform: isHovered
                  ? "translate(100%, 100%) rotate(45deg)"
                  : "translate(-100%, -100%) rotate(45deg)",
              }}
            />
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
