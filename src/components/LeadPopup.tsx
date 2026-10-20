"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  Sparkles,
  Trophy,
  Zap,
  Send,
  Users,
  TrendingUp,
  Shield,
  Target,
  Award,
  Flame,
} from "lucide-react";
import ContactFormContent from "@/components/contact/ContactFormContent";

function readStorage(storage: "local" | "session", key: string): string | null {
  try {
    const store = storage === "local" ? window.localStorage : window.sessionStorage;
    return store.getItem(key);
  } catch {
    return null;
  }
}

function writeStorage(storage: "local" | "session", key: string, value: string): void {
  try {
    const store = storage === "local" ? window.localStorage : window.sessionStorage;
    store.setItem(key, value);
  } catch {
    // Storage can be blocked (private mode); the popup still works without it.
  }
}

export default function LeadPopup() {
  const [isVisible, setIsVisible] = useState(false);
  const [hasSubmitted, setHasSubmitted] = useState(false);

  const hasTriggeredRef = useRef(false);

  useEffect(() => {
    if (hasSubmitted) return;
    // Never show again after the visitor has submitted the form.
    if (readStorage("local", "lead-popup-submitted") === "true") return;
    // Show the popup at most once per browser session.
    if (readStorage("session", "lead-popup-shown") === "true") return;

    const showPopup = () => {
      if (hasTriggeredRef.current || hasSubmitted) return;
      hasTriggeredRef.current = true;
      writeStorage("session", "lead-popup-shown", "true");
      setIsVisible(true);
    };

    const handleScroll = () => {
      const scrollTop = window.scrollY || document.documentElement.scrollTop;
      const docHeight =
        document.documentElement.scrollHeight -
        document.documentElement.clientHeight;

      if (docHeight <= 0) return;
      const scrollPercent = (scrollTop / docHeight) * 100;

      if (scrollPercent >= 50) {
        showPopup();
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, [hasSubmitted]);

  // Close with the Escape key while the popup is open.
  useEffect(() => {
    if (!isVisible) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsVisible(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isVisible]);

  const handleClose = () => {
    setIsVisible(false);
  };

  const handleSuccess = () => {
    setHasSubmitted(true);
    writeStorage("local", "lead-popup-submitted", "true");
    setTimeout(() => {
      setIsVisible(false);
    }, 3500);
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <div className="fixed inset-0 z-50 overflow-y-auto p-3 sm:p-4">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={handleClose}
            className="fixed inset-0 bg-black/70 backdrop-blur-xl cursor-pointer"
          />

          {/* Centering Wrapper */}
          <div className="relative z-10 flex min-h-full items-center justify-center py-4">
            {/* Modal */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 30 }}
              transition={{
                type: "spring",
                stiffness: 300,
                damping: 24,
                mass: 0.8,
              }}
              role="dialog"
              aria-modal="true"
              aria-label="Get a free fantasy app consultation"
              className="relative w-full max-w-[920px] max-h-[calc(100dvh-2rem)]"
            >
              {/* Outer Glow — Green/Gold sports feel */}
              <div className="absolute -inset-1 bg-gradient-to-r from-emerald-500 via-green-500 to-amber-500 rounded-[28px] opacity-25 blur-xl animate-pulse" />

              <div className="relative bg-white rounded-[24px] overflow-hidden shadow-2xl border border-white/20 max-h-[calc(100dvh-2rem)] grid grid-cols-1 md:grid-cols-2">
                
                {/* ==================== LEFT SIDE — SPORTS STADIUM ANIMATION ==================== */}
                <div className="relative min-h-[320px] md:min-h-full bg-gradient-to-br from-emerald-950 via-green-900 to-emerald-950 overflow-hidden">
                  
                  {/* Stadium Field Lines Background */}
                  <div className="absolute inset-0 opacity-[0.12]">
                    <svg
                      width="100%"
                      height="100%"
                      viewBox="0 0 400 600"
                      preserveAspectRatio="xMidYMid slice"
                    >
                      {/* Field horizontal lines */}
                      {[...Array(12)].map((_, i) => (
                        <line
                          key={i}
                          x1="0"
                          y1={i * 50}
                          x2="400"
                          y2={i * 50}
                          stroke="white"
                          strokeWidth="1"
                        />
                      ))}
                      {/* Center circle */}
                      <circle
                        cx="200"
                        cy="300"
                        r="80"
                        stroke="white"
                        strokeWidth="2"
                        fill="none"
                      />
                      <circle cx="200" cy="300" r="3" fill="white" />
                      {/* Center line */}
                      <line
                        x1="0"
                        y1="300"
                        x2="400"
                        y2="300"
                        stroke="white"
                        strokeWidth="2"
                      />
                      {/* Penalty boxes */}
                      <rect
                        x="100"
                        y="0"
                        width="200"
                        height="80"
                        stroke="white"
                        strokeWidth="2"
                        fill="none"
                      />
                      <rect
                        x="100"
                        y="520"
                        width="200"
                        height="80"
                        stroke="white"
                        strokeWidth="2"
                        fill="none"
                      />
                    </svg>
                  </div>

                  {/* Stadium Light Glow Effects */}
                  <div className="absolute inset-0">
                    <motion.div
                      animate={{ opacity: [0.4, 0.7, 0.4] }}
                      transition={{
                        duration: 4,
                        repeat: Infinity,
                        ease: "easeInOut",
                      }}
                      className="absolute top-0 left-1/4 w-56 h-56 bg-amber-400/30 rounded-full blur-[80px]"
                    />
                    <motion.div
                      animate={{ opacity: [0.3, 0.6, 0.3] }}
                      transition={{
                        duration: 5,
                        repeat: Infinity,
                        ease: "easeInOut",
                        delay: 1,
                      }}
                      className="absolute top-0 right-1/4 w-56 h-56 bg-emerald-400/40 rounded-full blur-[80px]"
                    />
                    <motion.div
                      animate={{ opacity: [0.3, 0.5, 0.3] }}
                      transition={{
                        duration: 6,
                        repeat: Infinity,
                        ease: "easeInOut",
                        delay: 2,
                      }}
                      className="absolute bottom-0 left-1/2 -translate-x-1/2 w-64 h-64 bg-yellow-500/25 rounded-full blur-[80px]"
                    />
                  </div>

                  {/* Confetti / Particle celebration */}
                  {[...Array(20)].map((_, i) => {
                    const colors = [
                      "bg-amber-400",
                      "bg-emerald-400",
                      "bg-yellow-300",
                      "bg-orange-400",
                      "bg-lime-400",
                    ];
                    const color = colors[i % colors.length];
                    return (
                      <motion.div
                        key={i}
                        className={`absolute w-1.5 h-1.5 ${color} rounded-sm`}
                        initial={{
                          // Deterministic spread (no Math.random during render).
                          x: ((i * 37) % 100) + "%",
                          y: "-10%",
                          opacity: 0,
                          rotate: 0,
                        }}
                        animate={{
                          y: "110%",
                          opacity: [0, 1, 1, 0],
                          rotate: 360,
                        }}
                        transition={{
                          duration: 4 + ((i * 1.7) % 4),
                          repeat: Infinity,
                          delay: (i * 0.9) % 5,
                          ease: "linear",
                        }}
                      />
                    );
                  })}

                  {/* Content */}
                  <div className="relative z-10 h-full flex flex-col justify-between p-6 md:p-7">
                    
                    {/* Top LIVE Badge */}
                    {/* <motion.div
                      initial={{ opacity: 0, y: -20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.2 }}
                      className="inline-flex items-center gap-2 bg-red-500/20 backdrop-blur-md border border-red-400/40 rounded-full px-3 py-1.5 self-start"
                    >
                      <span className="relative flex h-2 w-2">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-500 opacity-75" />
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500" />
                      </span>
                      <span className="text-[10px] font-bold text-white tracking-wider">
                        🔴 LIVE MATCH DAY
                      </span>
                    </motion.div> */}

                    {/* Center Trophy Stage */}
                    <div className="relative flex-1 flex items-center justify-center py-6">
                      
                      {/* Big Rotating Ring — Stadium Circle */}
                      <motion.div
                        animate={{ rotate: 360 }}
                        transition={{
                          duration: 25,
                          repeat: Infinity,
                          ease: "linear",
                        }}
                        className="absolute w-52 h-52 md:w-60 md:h-60 border-2 border-dashed border-amber-400/30 rounded-full"
                      >
                        {/* Cricket Ball on ring */}
                        <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2">
                          <div className="relative w-6 h-6 rounded-full bg-gradient-to-br from-red-600 to-red-800 shadow-[0_0_15px_rgba(220,38,38,0.7)] flex items-center justify-center overflow-hidden">
                            {/* Cricket ball seam */}
                            <div className="absolute inset-x-0 top-1/2 h-[1.5px] bg-white/80" />
                            <div className="absolute inset-x-1 top-[45%] h-[1px] bg-white/50" />
                          </div>
                        </div>
                      </motion.div>

                      {/* Middle Ring */}
                      <motion.div
                        animate={{ rotate: -360 }}
                        transition={{
                          duration: 18,
                          repeat: Infinity,
                          ease: "linear",
                        }}
                        className="absolute w-40 h-40 md:w-48 md:h-48 border border-emerald-400/40 rounded-full"
                      >
                        {/* Football */}
                        <div className="absolute top-1/2 right-0 translate-x-1/2 -translate-y-1/2">
                          <div className="relative w-5 h-5 rounded-full bg-white shadow-[0_0_15px_rgba(255,255,255,0.6)] flex items-center justify-center overflow-hidden border border-slate-800">
                            <div className="absolute inset-0 flex items-center justify-center">
                              <div className="w-2 h-2 bg-slate-900 rotate-45" style={{clipPath: 'polygon(50% 0%, 100% 38%, 82% 100%, 18% 100%, 0% 38%)'}} />
                            </div>
                          </div>
                        </div>

                        {/* Basketball */}
                        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2">
                          <div className="relative w-5 h-5 rounded-full bg-gradient-to-br from-orange-500 to-orange-700 shadow-[0_0_15px_rgba(249,115,22,0.7)] overflow-hidden">
                            <div className="absolute inset-x-0 top-1/2 h-[1px] bg-slate-900/60" />
                            <div className="absolute inset-y-0 left-1/2 w-[1px] bg-slate-900/60" />
                          </div>
                        </div>
                      </motion.div>

                      {/* Inner Ring */}
                      <motion.div
                        animate={{ rotate: 360 }}
                        transition={{
                          duration: 12,
                          repeat: Infinity,
                          ease: "linear",
                        }}
                        className="absolute w-28 h-28 md:w-32 md:h-32 border border-amber-400/50 rounded-full"
                      >
                        {/* Star */}
                        <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2">
                          <div className="w-3 h-3 bg-amber-400 shadow-[0_0_12px_rgba(251,191,36,0.9)]" style={{clipPath: 'polygon(50% 0%, 61% 35%, 98% 35%, 68% 57%, 79% 91%, 50% 70%, 21% 91%, 32% 57%, 2% 35%, 39% 35%)'}} />
                        </div>
                      </motion.div>

                      {/* Central Trophy Orb */}
                      <motion.div
                        animate={{ scale: [1, 1.05, 1] }}
                        transition={{
                          duration: 2.5,
                          repeat: Infinity,
                          ease: "easeInOut",
                        }}
                        className="relative w-24 h-24 md:w-28 md:h-28 rounded-full bg-gradient-to-br from-amber-300 via-yellow-400 to-amber-600 shadow-[0_0_60px_rgba(251,191,36,0.8)] flex items-center justify-center"
                      >
                        {/* Inner shimmer */}
                        <motion.div
                          animate={{
                            scale: [1, 1.4, 1],
                            opacity: [0.6, 0, 0.6],
                          }}
                          transition={{
                            duration: 2,
                            repeat: Infinity,
                            ease: "easeInOut",
                          }}
                          className="absolute inset-0 rounded-full bg-white/40"
                        />

                        {/* Trophy Icon */}
                        <motion.div
                          animate={{ 
                            rotate: [0, -8, 8, 0],
                            y: [0, -2, 0]
                          }}
                          transition={{
                            duration: 3,
                            repeat: Infinity,
                            ease: "easeInOut",
                          }}
                        >
                          <Trophy className="h-11 w-11 md:h-12 md:w-12 text-white drop-shadow-[0_2px_8px_rgba(0,0,0,0.3)] fill-white/20" />
                        </motion.div>

                        {/* Sparkle orbiting */}
                        <motion.div
                          animate={{ rotate: 360 }}
                          transition={{
                            duration: 6,
                            repeat: Infinity,
                            ease: "linear",
                          }}
                          className="absolute inset-0"
                        >
                          <Sparkles className="absolute -top-2 left-1/2 -translate-x-1/2 h-4 w-4 text-white drop-shadow-[0_0_8px_rgba(255,255,255,0.9)]" />
                        </motion.div>
                      </motion.div>

                      {/* Floating Sport Cards */}
                      
                      {/* Card 1 - Winnings */}
                      <motion.div
                        animate={{ y: [0, -8, 0] }}
                        transition={{
                          duration: 4,
                          repeat: Infinity,
                          ease: "easeInOut",
                        }}
                        className="absolute top-0 left-0 bg-white/10 backdrop-blur-xl border border-amber-300/30 rounded-xl px-2.5 py-1.5 shadow-2xl"
                      >
                        <div className="flex items-center gap-1.5">
                          <div className="w-6 h-6 rounded-md bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center">
                            <TrendingUp className="h-3 w-3 text-white" />
                          </div>
                          <div>
                            <p className="text-[8px] text-white/60 uppercase tracking-wide leading-none">
                              Prize Pool
                            </p>
                            <p className="text-[10px] font-bold text-amber-300 leading-tight">
                              ₹10 Cr+
                            </p>
                          </div>
                        </div>
                      </motion.div>

                      {/* Card 2 - Users */}
                      <motion.div
                        animate={{ y: [0, 8, 0] }}
                        transition={{
                          duration: 5,
                          repeat: Infinity,
                          ease: "easeInOut",
                          delay: 1,
                        }}
                        className="absolute top-0 right-0 bg-white/10 backdrop-blur-xl border border-emerald-300/30 rounded-xl px-2.5 py-1.5 shadow-2xl"
                      >
                        <div className="flex items-center gap-1.5">
                          <div className="w-6 h-6 rounded-md bg-gradient-to-br from-emerald-500 to-green-600 flex items-center justify-center">
                            <Users className="h-3 w-3 text-white" />
                          </div>
                          <div>
                            <p className="text-[8px] text-white/60 uppercase tracking-wide leading-none">
                              Players
                            </p>
                            <p className="text-[10px] font-bold text-emerald-300 leading-tight">
                              1M+
                            </p>
                          </div>
                        </div>
                      </motion.div>

                      {/* Card 3 - Winner */}
                      {/* <motion.div
                        animate={{ y: [0, -6, 0] }}
                        transition={{
                          duration: 4.5,
                          repeat: Infinity,
                          ease: "easeInOut",
                          delay: 0.5,
                        }}
                        className="absolute bottom-0 left-0 bg-white/10 backdrop-blur-xl border border-red-300/30 rounded-xl px-2.5 py-1.5 shadow-2xl"
                      >
                        <div className="flex items-center gap-1.5">
                          <div className="w-6 h-6 rounded-md bg-gradient-to-br from-red-500 to-rose-600 flex items-center justify-center">
                            <Flame className="h-3 w-3 text-white" />
                          </div>
                          <div>
                            <p className="text-[8px] text-white/60 uppercase tracking-wide leading-none">
                              Live
                            </p>
                            <p className="text-[10px] font-bold text-red-300 leading-tight">
                              Contests
                            </p>
                          </div>
                        </div>
                      </motion.div> */}

                      {/* Card 4 - Wins */}
                      {/* <motion.div
                        animate={{ y: [0, 10, 0] }}
                        transition={{
                          duration: 5.5,
                          repeat: Infinity,
                          ease: "easeInOut",
                          delay: 1.5,
                        }}
                        className="absolute bottom-0 right-0 bg-white/10 backdrop-blur-xl border border-yellow-300/30 rounded-xl px-2.5 py-1.5 shadow-2xl"
                      >
                        <div className="flex items-center gap-1.5">
                          <div className="w-6 h-6 rounded-md bg-gradient-to-br from-yellow-400 to-amber-500 flex items-center justify-center">
                            <Award className="h-3 w-3 text-white" />
                          </div>
                          <div>
                            <p className="text-[8px] text-white/60 uppercase tracking-wide leading-none">
                              #1
                            </p>
                            <p className="text-[10px] font-bold text-yellow-300 leading-tight">
                              Fantasy
                            </p>
                          </div>
                        </div>
                      </motion.div> */}
                    </div>

                    {/* Bottom Tagline */}
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.4 }}
                      className="text-center"
                    >
                      <h4 className="text-white text-base md:text-lg font-bold leading-tight mb-1">
                        Launch Your{" "}
                        <span className="bg-gradient-to-r from-amber-300 via-yellow-300 to-amber-400 bg-clip-text text-transparent">
                          Fantasy Empire
                        </span>
                      </h4>
                      <div className="flex items-center justify-center gap-1.5 text-[11px] text-white/70">
                        <Target className="h-3 w-3 text-emerald-400" />
                        <span>Cricket</span>
                        <span className="text-white/30">•</span>
                        <span>Football</span>
                        <span className="text-white/30">•</span>
                        <span>Kabaddi</span>
                        <span className="text-white/30">•</span>
                        <span>NBA</span>
                      </div>
                    </motion.div>
                  </div>
                </div>

                {/* ==================== RIGHT SIDE — FORM ==================== */}
                <div className="relative flex flex-col overflow-hidden bg-gradient-to-br from-white via-emerald-50/30 to-white">
                  
                  {/* Subtle Field Pattern Background */}
                  <div className="absolute inset-0 opacity-[0.03] pointer-events-none">
                    <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
                      <defs>
                        <pattern
                          id="field-lines"
                          width="30"
                          height="30"
                          patternUnits="userSpaceOnUse"
                        >
                          <path
                            d="M 30 0 L 0 0 0 30"
                            fill="none"
                            stroke="#059669"
                            strokeWidth="1"
                          />
                        </pattern>
                      </defs>
                      <rect width="100%" height="100%" fill="url(#field-lines)" />
                    </svg>
                  </div>

                  {/* Close Button */}
                  <motion.button
                    whileHover={{ scale: 1.1, rotate: 90 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={handleClose}
                    aria-label="Close popup"
                    className="absolute top-4 right-4 z-20 text-slate-500 hover:text-slate-900 bg-slate-100 hover:bg-slate-200 p-2 rounded-full transition-colors duration-200 cursor-pointer focus:outline-none"
                  >
                    <X className="h-4 w-4" />
                  </motion.button>

                  <div className="relative flex-1 overflow-y-auto p-6 md:p-8 custom-scrollbar">
                    {/* Form Header */}
                    <div className="mb-5">
                      <div className="inline-flex items-center gap-1.5 bg-gradient-to-r from-emerald-50 to-amber-50 border border-emerald-200 rounded-full px-3 py-1 mb-3">
                        <Trophy className="h-3 w-3 text-amber-600" />
                        <span className="text-[10px] font-bold bg-gradient-to-r from-emerald-700 to-amber-700 bg-clip-text text-transparent tracking-wider">
                          KICK-OFF YOUR PROJECT
                        </span>
                      </div>

                      <h3 className="font-outfit text-2xl md:text-[26px] font-bold tracking-tight text-slate-900 leading-tight">
                        Build Your{" "}
                        <span className="bg-gradient-to-r from-emerald-600 via-green-600 to-amber-600 bg-clip-text text-transparent">
                          Fantasy App
                        </span>
                      </h3>

                      <p className="text-xs text-slate-500 leading-relaxed mt-2">
                        Get a free consultation with our fantasy sports experts.
                        {/* Custom blueprint delivered within 2 hours! 🏆 */}
                      </p>
                    </div>

                    {/* Form */}
                    <ContactFormContent
                      variant="footer"
                      onSuccess={handleSuccess}
                      buttonClassName="w-full bg-gradient-to-r from-emerald-600 via-green-600 to-emerald-600 hover:from-emerald-700 hover:via-green-700 hover:to-emerald-700 text-white font-bold py-3.5 px-6 rounded-xl shadow-lg shadow-emerald-500/30 hover:shadow-xl hover:shadow-emerald-500/40 transition-all duration-300 cursor-pointer"
                    />

                    {/* Bottom Trust Row */}
                    <div className="mt-4 pt-4 border-t border-slate-100 space-y-2">
                      <div className="flex items-center justify-center gap-3 flex-wrap">
                        <div className="flex items-center gap-1 text-[10px] font-semibold text-slate-600">
                          <Shield className="h-3 w-3 text-emerald-500" />
                          <span>100% Secure</span>
                        </div>
                        <div className="w-1 h-1 rounded-full bg-slate-300" />
                        {/* <div className="flex items-center gap-1 text-[10px] font-semibold text-slate-600">
                          <Zap className="h-3 w-3 text-amber-500" />
                          <span>2hr Response</span>
                        </div> */}
                        <div className="w-1 h-1 rounded-full bg-slate-300" />
                        <div className="flex items-center gap-1 text-[10px] font-semibold text-slate-600">
                          <Trophy className="h-3 w-3 text-yellow-500" />
                          <span>500+ Apps Built</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      )}
    </AnimatePresence>
  );
}