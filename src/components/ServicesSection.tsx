"use client";

import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { GiCricketBat, GiHockey } from "react-icons/gi";
import { FaFutbol, FaBasketball, FaBaseballBatBall, FaHockeyPuck } from "react-icons/fa6";

export default function ServicesSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const leftScrollRef = useRef<HTMLDivElement>(null);
  const rightScrollRef = useRef<HTMLDivElement>(null);
  const isSyncingRef = useRef(false); // Prevents infinite scroll loop

  const services = [
    {
      id: "cricket",
      name: "Fantasy Cricket App Development",
      icon: GiCricketBat,
      shortDesc: "IPL, BBL, and international matches",
      desc: "We help businesses create fun fantasy cricket apps for IPL, T20, ODI, Test, and local leagues. Our apps have live scores, team creation, player stats, contest management, secure wallets, and real-time point calculations. Whether you want a custom app or a ready-made solution, we build scalable fantasy cricket apps that provide great user experiences and boost player participation during big tournaments.",
      href: "/services/fantasy-cricket-app-development",
      image: "/cricket-showcase.webp"
    },
    {
      id: "football",
      name: "Fantasy Football App Development",
      icon: FaFutbol,
      shortDesc: "EPL, La Liga, and World Cup leagues",
      desc: "We create advanced fantasy football apps for global leagues and tournaments like EPL, UEFA, and FIFA. Our apps include player drafting, live scoring, contest creation, team management, analytics, and secure payments. By combining easy-to-use designs with strong technology, we help businesses launch fantasy football platforms that attract fans, increase engagement, and create steady income during the football season.",
      href: "/services/fantasy-football-app-development",
      image: "/hero-sports.png"
    },
    {
      id: "basketball",
      name: "Fantasy Basketball App Development",
      icon: FaBasketball,
      shortDesc: "NBA and EuroLeague integration",
      desc: "We offer fantasy basketball app development for businesses wanting to take advantage of popular basketball competitions. Our platforms include live match tracking, player performance stats, custom scoring, draft leagues, leaderboards, and contest management. Built for growth and keeping users, our fantasy basketball solutions provide exciting experiences while ensuring reliable performance during busy sports events and tournaments.",
      href: "/services/fantasy-basketball-app-development",
      image: "/hero_section_img.png"
    },
    {
      id: "hockey",
      name: "Hockey App Development",
      icon: GiHockey,
      shortDesc: "NHL and international league setups",
      desc: "Build immersive fantasy hockey apps for NHL and international tournaments. Provide real-time player transfer markets, customizable point rules, and advanced user dashboards. Scalable database structure built to handle rapid score updates and live game analytics.",
      href: "/services/fantasy-hockey-app-development",
      image: "/cricket-showcase.webp"
    },
    {
      id: "baseball",
      name: "Fantasy Baseball App Development",
      icon: FaBaseballBatBall,
      shortDesc: "MLB and local league configurations",
      desc: "We create custom fantasy baseball apps. Users can build teams, join leagues, check player stats, and compete in live contests. Our apps are accurate, fast, and fun to use. They have good scoring systems, live updates, safe payments, and easy-to-use designs. We make apps for local leagues and professional baseball, keeping users involved all season long.",
      href: "/services/fantasy-baseball-app-development",
      image: "/hero-sports.png"
    },
    {
      id: "kabaddi",
      name: "Fantasy Kabaddi App Development",
      icon: FaHockeyPuck,
      shortDesc: "MLB and local league configurations",
      desc: "We create custom fantasy baseball apps. Users can build teams, join leagues, check player stats, and compete in live contests. Our apps are accurate, fast, and fun to use. They have good scoring systems, live updates, safe payments, and easy-to-use designs. We make apps for local leagues and professional baseball, keeping users involved all season long.",
      href: "/services/fantasy-baseball-app-development",
      image: "/hero-sports.png"
    },
  ];

  const activeService = services[activeIndex];

  // ── Synchronized wheel scrolling ──
  useEffect(() => {
    const leftEl = leftScrollRef.current;
    const rightEl = rightScrollRef.current;
    if (!leftEl || !rightEl) return;

    // When user scrolls one side, mirror to the other
    const handleWheel = (e: WheelEvent) => {
      if (window.innerWidth < 1024) return; // desktop only

      // Determine max scrollable distance on both sides
      const rightMax = rightEl.scrollHeight - rightEl.clientHeight;
      const leftMax = leftEl.scrollHeight - leftEl.clientHeight;

      // Use RIGHT column as the "source of truth" (it has more content)
      const canScrollDown = rightEl.scrollTop < rightMax - 1;
      const canScrollUp = rightEl.scrollTop > 1;

      if ((e.deltaY > 0 && canScrollDown) || (e.deltaY < 0 && canScrollUp)) {
        e.preventDefault();

        // Scroll the right column
        rightEl.scrollTop += e.deltaY;

        // Mirror to left column — proportional scroll (in case they have different heights)
        if (leftMax > 0 && rightMax > 0) {
          const scrollRatio = rightEl.scrollTop / rightMax;
          leftEl.scrollTop = scrollRatio * leftMax;
        }
      }
    };

    // Sync via scroll event too (catches keyboard, touchpad, etc.)
    const syncFromRight = () => {
      if (isSyncingRef.current) return;
      isSyncingRef.current = true;

      const rightMax = rightEl.scrollHeight - rightEl.clientHeight;
      const leftMax = leftEl.scrollHeight - leftEl.clientHeight;

      if (rightMax > 0 && leftMax > 0) {
        const scrollRatio = rightEl.scrollTop / rightMax;
        leftEl.scrollTop = scrollRatio * leftMax;
      }

      requestAnimationFrame(() => {
        isSyncingRef.current = false;
      });
    };

    const syncFromLeft = () => {
      if (isSyncingRef.current) return;
      isSyncingRef.current = true;

      const rightMax = rightEl.scrollHeight - rightEl.clientHeight;
      const leftMax = leftEl.scrollHeight - leftEl.clientHeight;

      if (rightMax > 0 && leftMax > 0) {
        const scrollRatio = leftEl.scrollTop / leftMax;
        rightEl.scrollTop = scrollRatio * rightMax;
      }

      requestAnimationFrame(() => {
        isSyncingRef.current = false;
      });
    };

    leftEl.addEventListener("wheel", handleWheel, { passive: false });
    rightEl.addEventListener("wheel", handleWheel, { passive: false });
    leftEl.addEventListener("scroll", syncFromLeft);
    rightEl.addEventListener("scroll", syncFromRight);

    return () => {
      leftEl.removeEventListener("wheel", handleWheel);
      rightEl.removeEventListener("wheel", handleWheel);
      leftEl.removeEventListener("scroll", syncFromLeft);
      rightEl.removeEventListener("scroll", syncFromRight);
    };
  }, []);

  return (
    <section id="services" className="pt-16 pb-24 bg-slate-50 border-y border-slate-200/40 relative overflow-hidden">
      {/* Background Floating Glow Shapes */}
      <div className="absolute top-[-10%] left-[-5%] w-[450px] h-[450px] bg-gradient-to-tr from-brand-indigo/10 to-transparent rounded-full blur-[130px] pointer-events-none animate-pulse" style={{ animationDuration: '8s' }} />
      <div className="absolute bottom-[-10%] right-[-5%] w-[450px] h-[450px] bg-gradient-to-bl from-brand-violet/10 to-transparent rounded-full blur-[130px] pointer-events-none animate-pulse" style={{ animationDuration: '12s' }} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <h2 className="font-outfit text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Fantasy Sports App Development Services
          </h2>
          <p className="text-slate-600 text-lg leading-relaxed font-normal">
            We make the best fantasy sports apps that help businesses grow, keep users interested, and make money. We help new and existing companies start successful fantasy sports sites by using up-to-date information, safe systems, and technology that can grow.
          </p>
        </div>

        {/* Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">

          {/* Left Column (Desktop Showcase) — now scrollable & synced */}
          <div className="hidden lg:block lg:col-span-5 relative">
            
            {/* Top Fade */}
            <div className="absolute top-0 left-0 right-0 h-10 bg-gradient-to-b from-slate-50 via-slate-50/80 to-transparent pointer-events-none z-20" />

            {/* Bottom Fade */}
            <div className="absolute bottom-0 left-0 right-0 h-10 bg-gradient-to-t from-slate-50 via-slate-50/80 to-transparent pointer-events-none z-20" />

            <div
              ref={leftScrollRef}
              className="max-h-[570px] overflow-y-auto py-4 pr-3 scroll-smooth custom-scrollbar-thin"
            >
              <div className="bg-white/80 border border-slate-200/60 rounded-3xl p-4 shadow-[0_20px_50px_rgba(16,120,248,0.04)] backdrop-blur">
                <div className="relative w-full aspect-[4/3] rounded-2xl overflow-hidden bg-slate-100/50">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeService.id}
                      initial={{ opacity: 0, scale: 0.95, y: 15 }}
                      animate={{ opacity: 1, scale: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.95, y: -15 }}
                      transition={{ duration: 0.3, ease: "easeInOut" }}
                      className="absolute inset-0 w-full h-full"
                    >
                      <Image
                        src={activeService.image}
                        alt={activeService.name}
                        fill
                        priority
                        sizes="(max-width: 1024px) 100vw, (max-width: 1280px) 40vw, 500px"
                        className="object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/20 via-transparent to-transparent pointer-events-none" />
                    </motion.div>
                  </AnimatePresence>
                </div>

                <div className="mt-6 space-y-2">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeService.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.25 }}
                    >
                      <span className="text-xs font-bold text-brand-indigo uppercase tracking-wider">
                        {activeService.shortDesc}
                      </span>
                      <h3 className="font-outfit text-xl font-bold text-slate-900 mt-1">
                        {activeService.name}
                      </h3>
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column */}
          <div className="lg:col-span-7 w-full relative">

            {/* Top Fade overlay */}
            <div className="absolute top-0 left-0 right-0 h-10 bg-gradient-to-b from-slate-50 via-slate-50/80 to-transparent pointer-events-none z-20 hidden lg:block" />

            {/* Bottom Fade overlay */}
            <div className="absolute bottom-0 left-0 right-0 h-10 bg-gradient-to-t from-slate-50 via-slate-50/80 to-transparent pointer-events-none z-20 hidden lg:block" />

            {/* Desktop View Cards - Scrollable Container */}
            <div
              ref={rightScrollRef}
              className="hidden lg:block max-h-[570px] overflow-y-auto py-4 pr-3 space-y-4 scroll-smooth custom-scrollbar-thin"
            >
              {services.map((item, index) => {
                const Icon = item.icon;
                const isActive = activeIndex === index;

                return (
                  <div
                    key={item.id}
                    onMouseEnter={() => setActiveIndex(index)}
                    onClick={() => setActiveIndex(index)}
                    className={`flex gap-6 items-start p-6 rounded-2xl border cursor-pointer relative transition-all duration-300 group ${isActive
                      ? "bg-white border-slate-200 shadow-[0_15px_30px_-10px_rgba(16,120,248,0.06)]"
                      : "bg-white/40 border-slate-200/50 hover:bg-white hover:border-slate-200 hover:shadow-sm"
                      }`}
                  >
                    {isActive && (
                      <motion.div
                        layoutId="active-service-border"
                        className="absolute inset-0 border-2 border-brand-indigo rounded-2xl pointer-events-none"
                        transition={{ type: "spring", stiffness: 350, damping: 30 }}
                      />
                    )}

                    <div className={`h-12 w-12 rounded-xl border flex items-center justify-center shrink-0 transition-all duration-300 ${isActive
                      ? "bg-indigo-50 border-indigo-100 text-brand-indigo"
                      : "bg-white border-slate-200 text-slate-500 group-hover:bg-indigo-50 group-hover:border-indigo-100 group-hover:text-brand-indigo"
                      }`}>
                      <Icon className="h-6 w-6" />
                    </div>

                    <div className="space-y-2 flex-grow">
                      <div className="flex justify-between items-center">
                        <h3 className={`font-outfit text-lg font-bold transition-colors ${isActive ? "text-brand-indigo" : "text-slate-900 group-hover:text-brand-indigo"
                          }`}>
                          {item.name}
                        </h3>
                        <span className="text-xs text-slate-400 font-medium">
                          {item.shortDesc}
                        </span>
                      </div>
                      <p className="text-sm text-slate-600 leading-relaxed font-normal line-clamp-3">
                        {item.desc}
                      </p>

                      <div className="pt-2">
                        <Link
                          href={item.href}
                          className="inline-flex items-center gap-1.5 text-xs font-bold text-brand-indigo hover:text-indigo-700 transition-colors"
                        >
                          Learn More <ArrowRight className="h-3.5 w-3.5 group-hover:translate-x-1 transition-transform" />
                        </Link>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Mobile View Accordions */}
            <div className="block lg:hidden space-y-4">
              {services.map((item, index) => {
                const Icon = item.icon;
                const isActive = activeIndex === index;

                return (
                  <div
                    key={item.id}
                    className={`bg-white border rounded-2xl overflow-hidden transition-all duration-300 ${isActive ? "border-brand-indigo/40 shadow-md" : "border-slate-200/60"
                      }`}
                  >
                    <button
                      onClick={() => setActiveIndex(index)}
                      className="w-full flex items-center justify-between p-5 text-left focus:outline-none"
                    >
                      <div className="flex items-center gap-4">
                        <div className={`h-10 w-10 rounded-lg border flex items-center justify-center shrink-0 ${isActive ? "bg-indigo-50 border-indigo-100 text-brand-indigo" : "bg-slate-50 border-slate-200 text-slate-500"
                          }`}>
                          <Icon className="h-5 w-5" />
                        </div>
                        <div>
                          <h3 className={`font-outfit font-bold text-base ${isActive ? "text-brand-indigo" : "text-slate-900"}`}>
                            {item.name}
                          </h3>
                          <span className="text-[10px] text-slate-400 font-medium block mt-0.5">
                            {item.shortDesc}
                          </span>
                        </div>
                      </div>

                      <svg
                        className={`h-5 w-5 text-slate-400 transform transition-transform duration-300 ${isActive ? "rotate-180" : ""}`}
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                      </svg>
                    </button>

                    <AnimatePresence initial={false}>
                      {isActive && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.3 }}
                        >
                          <div className="px-5 pb-6 border-t border-slate-100 pt-5 space-y-4">
                            <div className="relative w-full aspect-[16/10] rounded-xl overflow-hidden bg-slate-100 shadow-inner">
                              <Image
                                src={item.image}
                                alt={item.name}
                                fill
                                sizes="(max-width: 1024px) 100vw, 500px"
                                className="object-cover"
                              />
                            </div>

                            <p className="text-sm text-slate-600 leading-relaxed font-normal">
                              {item.desc}
                            </p>

                            <div className="pt-2">
                              <Link
                                href={item.href}
                                className="inline-flex items-center gap-1.5 text-sm font-bold text-brand-indigo"
                              >
                                Learn More <ArrowRight className="h-4 w-4" />
                              </Link>
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}