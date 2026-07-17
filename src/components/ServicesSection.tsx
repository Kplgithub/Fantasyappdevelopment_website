"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { GiCricketBat, GiHockey } from "react-icons/gi";
import {
  FaFutbol,
  FaBasketball,
  FaBaseballBatBall,
  FaHockeyPuck,
} from "react-icons/fa6";

export default function ServicesSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const sectionRef = useRef<HTMLDivElement>(null);
  const stickyRef = useRef<HTMLDivElement>(null);
  const isAnimatingRef = useRef(false);
  const lastScrollTimeRef = useRef(0);

  const services = [
    {
      id: "cricket",
      name: "Fantasy Cricket App Development",
      icon: GiCricketBat,
      shortDesc: "IPL, BBL, and international matches",
      desc: "We help businesses create fun fantasy cricket apps for IPL, T20, ODI, Test, and local leagues. Our apps have live scores, team creation, player stats, contest management, secure wallets, and real-time point calculations.",
      href: "/services/fantasy-cricket-app-development",
      image: "/cricket-showcase.webp",
    },
    {
      id: "football",
      name: "Fantasy Football App Development",
      icon: FaFutbol,
      shortDesc: "EPL, La Liga, and World Cup leagues",
      desc: "We create advanced fantasy football apps for global leagues and tournaments like EPL, UEFA, and FIFA. Our apps include player drafting, live scoring, contest creation, team management, analytics, and secure payments.",
      href: "/services/fantasy-football-app-development",
      image: "/hero-sports.png",
    },
    {
      id: "basketball",
      name: "Fantasy Basketball App Development",
      icon: FaBasketball,
      shortDesc: "NBA and EuroLeague integration",
      desc: "We offer fantasy basketball app development for businesses wanting to take advantage of popular basketball competitions. Our platforms include live match tracking, player performance stats, custom scoring, draft leagues, leaderboards, and contest management.",
      href: "/services/fantasy-basketball-app-development",
      image: "/hero_section_img.png",
    },
    {
      id: "hockey",
      name: "Hockey App Development",
      icon: GiHockey,
      shortDesc: "NHL and international league setups",
      desc: "Build immersive fantasy hockey apps for NHL and international tournaments. Provide real-time player transfer markets, customizable point rules, and advanced user dashboards.",
      href: "/services/fantasy-hockey-app-development",
      image: "/cricket-showcase.webp",
    },
    {
      id: "baseball",
      name: "Fantasy Baseball App Development",
      icon: FaBaseballBatBall,
      shortDesc: "MLB and local league configurations",
      desc: "We create custom fantasy baseball apps. Users can build teams, join leagues, check player stats, and compete in live contests. Our apps are accurate, fast, and fun to use.",
      href: "/services/fantasy-baseball-app-development",
      image: "/hero-sports.png",
    },
    {
      id: "kabaddi",
      name: "Fantasy Kabaddi App Development",
      icon: FaHockeyPuck,
      shortDesc: "Pro Kabaddi and local league support",
      desc: "We create custom fantasy kabaddi apps with live scoring, team creation, contest management, secure payments, and easy-to-use designs for local and professional kabaddi leagues.",
      href: "/services/fantasy-kabaddi-app-development",
      image: "/hero-sports.png",
    },
  ];

  const activeService = services[activeIndex];

  // Measure sticky content height and set the scroll "runway" to just enough
  // buffer to keep it pinned while the wheel handler steps through cards.
  // IMPORTANT: this height must NOT scale with services.length â€” none of the
  // card-to-card transitions consume real scroll distance (they're blocked
  // via preventDefault), so a per-card height multiplier just creates dead
  // blank space at the end once the last card is reached.
  useEffect(() => {
    const section = sectionRef.current;
    const sticky = stickyRef.current;
    if (!section || !sticky) return;

    const setHeight = () => {
      const buffer = window.innerHeight * 0.2; // small runway for the pin trigger
      section.style.height = `${sticky.offsetHeight + buffer}px`;
    };

    setHeight();
    window.addEventListener("resize", setHeight);
    return () => window.removeEventListener("resize", setHeight);
  }, []);

  // Synchronize activeIndex when scrolling past the section boundaries
  useEffect(() => {
    const handleScroll = () => {
      if (window.innerWidth < 1024) return;

      const section = sectionRef.current;
      const sticky = stickyRef.current;
      if (!section || !sticky) return;

      const rect = section.getBoundingClientRect();
      const stickyHeight = sticky.offsetHeight;

      // Scrolled past the section to the bottom
      if (rect.bottom < stickyHeight + 96) {
        if (activeIndex !== services.length - 1) {
          setActiveIndex(services.length - 1);
        }
      }
      // Scrolled before the section to the top
      else if (rect.top > 96) {
        if (activeIndex !== 0) {
          setActiveIndex(0);
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [activeIndex, services.length]);

  useEffect(() => {
    const section = sectionRef.current;
    const sticky = stickyRef.current;
    if (!section || !sticky) return;

    const handleWheel = (e: WheelEvent) => {
      if (window.innerWidth < 1024) return;

      const rect = section.getBoundingClientRect();
      const stickyHeight = sticky.offsetHeight;

      // Pin trigger: only start when heading of the section reaches viewport (below the 96px sticky main navigation header)
      // AND we still have runway left
      const isPinned = rect.top <= 96 && rect.bottom >= stickyHeight + 96;
      if (!isPinned) return;

      const scrollingDown = e.deltaY > 0;
      const scrollingUp = e.deltaY < 0;

      const isFirstCard = activeIndex === 0;
      const isLastCard = activeIndex === services.length - 1;

      // On the boundary cards, let native scroll take over immediately so
      // the page can move past/before the section without any blank gap.
      if (scrollingDown && isLastCard) return;
      if (scrollingUp && isFirstCard) return;

      e.preventDefault();

      const now = Date.now();
      if (isAnimatingRef.current || now - lastScrollTimeRef.current < 500)
        return;
      if (Math.abs(e.deltaY) < 5) return;

      isAnimatingRef.current = true;
      lastScrollTimeRef.current = now;

      if (scrollingDown) {
        setDirection(1);
        setActiveIndex((prev) => Math.min(prev + 1, services.length - 1));
      } else if (scrollingUp) {
        setDirection(-1);
        setActiveIndex((prev) => Math.max(prev - 1, 0));
      }

      setTimeout(() => {
        isAnimatingRef.current = false;
      }, 500);
    };

    window.addEventListener("wheel", handleWheel, { passive: false });

    return () => {
      window.removeEventListener("wheel", handleWheel);
    };
  }, [activeIndex, services.length]);

  const imageVariants = {
    enter: (dir: number) => ({
      x: dir > 0 ? 40 : -40,
      opacity: 0,
      scale: 0.95,
    }),
    center: {
      x: 0,
      opacity: 1,
      scale: 1,
    },
    exit: (dir: number) => ({
      x: dir > 0 ? -40 : 40,
      opacity: 0,
      scale: 0.95,
    }),
  };

  const textSlideVariants = {
    enter: (dir: number) => ({
      x: dir > 0 ? 30 : -30,
      opacity: 0,
    }),
    center: {
      x: 0,
      opacity: 1,
    },
    exit: (dir: number) => ({
      x: dir > 0 ? -30 : 30,
      opacity: 0,
    }),
  };

  return (
    <section
      id="services"
      className="bg-slate-50 border-y border-slate-200/40 relative"
    >
      {/* Outer wrapper - runway for scroll transitions (height set via JS above) */}
      <div ref={sectionRef} className="relative">
        {/* Sticky container - pins exactly below the 96px sticky main navigation header (top-24) */}
        <div
          ref={stickyRef}
          className="sticky top-24 w-full overflow-hidden py-10 lg:py-12"
        >
          {/* Background Glow */}
          <div
            className="absolute top-[-10%] left-[-5%] w-[400px] h-[400px] bg-gradient-to-tr from-brand-indigo/10 to-transparent rounded-full blur-[120px] pointer-events-none animate-pulse"
            style={{ animationDuration: "8s" }}
          />
          <div
            className="absolute bottom-[-10%] right-[-5%] w-[400px] h-[400px] bg-gradient-to-bl from-brand-violet/10 to-transparent rounded-full blur-[120px] pointer-events-none animate-pulse"
            style={{ animationDuration: "12s" }}
          />

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
            {/* Heading - this is the first thing to hit the top */}
            <div className="text-center max-w-3xl mx-auto mb-8 space-y-2">
              <h2 className="font-outfit text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
                Fantasy Sports App Development Services
              </h2>
              <p className="text-slate-600 text-base leading-relaxed font-normal">
                We make the best fantasy sports apps that help businesses grow,
                keep users interested, and make money.
              </p>
            </div>

            {/* Layout Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              {/* Left Showcase Card */}
              <div className="hidden lg:block lg:col-span-5">
                <div className="bg-white border border-slate-200/70 rounded-3xl p-4 shadow-[0_20px_50px_rgba(16,120,248,0.06)]">
                  <div className="relative w-full aspect-[4/3] rounded-2xl overflow-hidden bg-gradient-to-br from-blue-50 via-indigo-50 to-white">
                    <AnimatePresence mode="wait" custom={direction}>
                      <motion.div
                        key={activeService.id}
                        custom={direction}
                        variants={imageVariants}
                        initial="enter"
                        animate="center"
                        exit="exit"
                        transition={{ duration: 0.4, ease: "easeInOut" }}
                        className="absolute inset-0 w-full h-full"
                      >
                        <Image
                          src={activeService.image}
                          alt={activeService.name}
                          fill
                          priority
                          sizes="(max-width: 1024px) 100vw, 500px"
                          className="object-contain p-4"
                        />
                      </motion.div>
                    </AnimatePresence>
                  </div>

                  <div className="mt-4 px-2 pb-1 space-y-1 overflow-hidden min-h-[70px]">
                    <AnimatePresence mode="wait" custom={direction}>
                      <motion.div
                        key={activeService.id}
                        custom={direction}
                        variants={textSlideVariants}
                        initial="enter"
                        animate="center"
                        exit="exit"
                        transition={{ duration: 0.4, ease: "easeInOut" }}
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

              {/* Right Column - Vertical Accordion List */}
              <div className="lg:col-span-7 w-full">
                {/* Desktop */}
                <div className="hidden lg:block">
                  {/* Counter */}
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                      Our Services
                    </span>
                    <span className="text-xs font-semibold text-slate-500">
                      {String(activeIndex + 1).padStart(2, "0")} /{" "}
                      {String(services.length).padStart(2, "0")}
                    </span>
                  </div>

                  {/* Vertical Accordion List */}
                  <div className="space-y-2">
                    {services.map((service, index) => {
                      const Icon = service.icon;
                      const isActive = activeIndex === index;

                      return (
                        <motion.div
                          key={service.id}
                          onClick={() => {
                            setDirection(index > activeIndex ? 1 : -1);
                            setActiveIndex(index);
                          }}
                          initial={false}
                          animate={{
                            backgroundColor: isActive
                              ? "#ffffff"
                              : "rgba(255, 255, 255, 0)",
                            borderColor: isActive
                              ? "#4f46e5"
                              : "rgba(226, 232, 240, 0.6)",
                          }}
                          transition={{ duration: 0.3 }}
                          className={`w-full rounded-2xl border-2 cursor-pointer overflow-hidden ${
                            isActive
                              ? "shadow-[0_10px_25px_-8px_rgba(79,70,229,0.15)]"
                              : "hover:bg-white/40"
                          }`}
                        >
                          {/* Header row */}
                          <div className="flex items-center gap-4 p-4">
                            <div
                              className={`h-11 w-11 rounded-xl border flex items-center justify-center shrink-0 transition-all ${
                                isActive
                                  ? "bg-indigo-50 border-indigo-100 text-brand-indigo"
                                  : "bg-slate-100 border-slate-200 text-slate-500"
                              }`}
                            >
                              <Icon className="h-5 w-5" />
                            </div>

                            <div className="flex-grow min-w-0 flex items-center justify-between gap-3">
                              <h3
                                className={`font-outfit font-bold text-base leading-tight transition-colors ${
                                  isActive
                                    ? "text-brand-indigo"
                                    : "text-slate-900"
                                }`}
                              >
                                {service.name}
                              </h3>
                              <span
                                className={`text-xs font-medium whitespace-nowrap transition-colors ${
                                  isActive ? "text-slate-500" : "text-slate-400"
                                }`}
                              >
                                {service.shortDesc}
                              </span>
                            </div>
                          </div>

                          {/* Expanded content */}
                          <AnimatePresence initial={false}>
                            {isActive && (
                              <motion.div
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: "auto", opacity: 1 }}
                                exit={{ height: 0, opacity: 0 }}
                                transition={{
                                  duration: 0.35,
                                  ease: "easeInOut",
                                }}
                                className="overflow-hidden"
                              >
                                <div className="px-4 pb-4 pl-[76px]">
                                  <p className="text-sm text-slate-600 leading-relaxed">
                                    {service.desc}
                                  </p>
                                  <div className="pt-3">
                                    <Link
                                      href={service.href}
                                      onClick={(e) => e.stopPropagation()}
                                      className="inline-flex items-center gap-1.5 text-sm font-bold text-brand-indigo hover:text-indigo-700 transition-colors"
                                    >
                                      Learn More{" "}
                                      <ArrowRight className="h-4 w-4" />
                                    </Link>
                                  </div>
                                </div>
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </motion.div>
                      );
                    })}
                  </div>

                  <p className="text-center text-xs text-slate-400 mt-4">
                    {activeIndex < services.length - 1
                      ? "Scroll to see next service â†“"
                      : "Scroll to continue â†“"}
                  </p>
                </div>

                {/* Mobile Accordions */}
                <div className="block lg:hidden space-y-4">
                  {services.map((item, index) => {
                    const Icon = item.icon;
                    const isActive = activeIndex === index;

                    return (
                      <div
                        key={item.id}
                        className={`bg-white border rounded-2xl overflow-hidden transition-all duration-300 ${
                          isActive
                            ? "border-brand-indigo/50 shadow-md"
                            : "border-slate-200/60"
                        }`}
                      >
                        <button
                          onClick={() => setActiveIndex(isActive ? -1 : index)}
                          className="w-full flex items-center justify-between p-5 text-left focus:outline-none"
                        >
                          <div className="flex items-center gap-4">
                            <div
                              className={`h-10 w-10 rounded-lg border flex items-center justify-center shrink-0 ${
                                isActive
                                  ? "bg-indigo-50 border-indigo-100 text-brand-indigo"
                                  : "bg-slate-50 border-slate-200 text-slate-500"
                              }`}
                            >
                              <Icon className="h-5 w-5" />
                            </div>
                            <div>
                              <h3
                                className={`font-outfit font-bold text-base ${
                                  isActive
                                    ? "text-brand-indigo"
                                    : "text-slate-900"
                                }`}
                              >
                                {item.name}
                              </h3>
                              <span className="text-[10px] text-slate-400 font-medium block mt-0.5">
                                {item.shortDesc}
                              </span>
                            </div>
                          </div>

                          <svg
                            className={`h-5 w-5 text-slate-400 transform transition-transform duration-300 ${
                              isActive ? "rotate-180" : ""
                            }`}
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M19 9l-7 7-7-7"
                            />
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
                                <div className="relative w-full aspect-[16/10] rounded-xl overflow-hidden bg-gradient-to-br from-blue-50 to-indigo-50">
                                  <Image
                                    src={item.image}
                                    alt={item.name}
                                    fill
                                    sizes="(max-width: 1024px) 100vw, 500px"
                                    className="object-contain p-3"
                                  />
                                </div>

                                <p className="text-sm text-slate-600 leading-relaxed">
                                  {item.desc}
                                </p>

                                <div className="pt-2">
                                  <Link
                                    href={item.href}
                                    className="inline-flex items-center gap-1.5 text-sm font-bold text-brand-indigo"
                                  >
                                    Learn More{" "}
                                    <ArrowRight className="h-4 w-4" />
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
        </div>
      </div>
    </section>
  );
}
