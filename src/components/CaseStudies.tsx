"use client";

import { motion, AnimatePresence, useMotionValue, useTransform, useInView } from "framer-motion";
import { ChevronLeft, ChevronRight, Globe, Smartphone, Palette, Zap, ExternalLink, Pause, Play } from "lucide-react";
import Image from "next/image";
import { useState, useEffect, useRef, useCallback } from "react";

// API Base URL
const API_BASE = "https://api.fantasyappdevelopment.com";
const AUTO_PLAY_DURATION = 6000; // 6 seconds per slide

interface Category {
  id: string;
  categoryId: string;
  name: string;
  description: string;
}

interface PortfolioItem {
  _id: string;
  domain: string;
  title: string;
  description: string;
  technology: string;
  image: string;
  category: Category;
  createdAt: string;
  updatedAt: string;
}

const getImageUrl = (imagePath?: string) => {
  if (!imagePath) return null;
  if (imagePath.startsWith("http://") || imagePath.startsWith("https://")) {
    return imagePath;
  }
  const cleanPath = imagePath.startsWith("/") ? imagePath.slice(1) : imagePath;
  return `${API_BASE}/portfolio/${cleanPath}`;
};

const getCategoryIcon = (categoryName: string) => {
  const name = categoryName?.toUpperCase() || "";
  if (name.includes("E-COMMERCE")) return Zap;
  if (name.includes("MOBILE") || name.includes("APP")) return Smartphone;
  if (name.includes("WEB")) return Palette;
  return Globe;
};

const getCategoryColor = (categoryName: string) => {
  const name = categoryName?.toUpperCase() || "";
  if (name.includes("E-COMMERCE")) return "emerald";
  if (name.includes("MOBILE") || name.includes("APP")) return "blue";
  if (name.includes("WEB")) return "amber";
  return "purple";
};

// Card Component with 3D Tilt Effect
function CaseStudyCard({
  study,
  isActive,
  totalItems,
  index,
  direction,
}: {
  study: PortfolioItem;
  isActive: boolean;
  totalItems: number;
  index: number;
  direction: number;
}) {
  const Icon = getCategoryIcon(study.category?.name || "");
  const color = getCategoryColor(study.category?.name || "");
  const techList = study.technology.split(",").map((t) => t.trim());
  const imageUrl = getImageUrl(study.image);

  // 3D Tilt effect
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const rotateX = useTransform(mouseY, [-0.5, 0.5], ["7deg", "-7deg"]);
  const rotateY = useTransform(mouseX, [-0.5, 0.5], ["-7deg", "7deg"]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseXVal = e.clientX - rect.left;
    const mouseYVal = e.clientY - rect.top;
    const xPct = mouseXVal / width - 0.5;
    const yPct = mouseYVal / height - 0.5;
    mouseX.set(xPct);
    mouseY.set(yPct);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: direction > 0 ? 100 : -100, scale: 0.95 }}
      animate={
        isActive
          ? { opacity: 1, x: 0, scale: 1, zIndex: 10 }
          : { opacity: 0, x: direction > 0 ? -100 : 100, scale: 0.95, zIndex: 0 }
      }
      exit={{ opacity: 0, x: direction > 0 ? -100 : 100, scale: 0.95 }}
      transition={{ type: "spring", stiffness: 260, damping: 30 }}
      className="absolute inset-0 w-full h-full"
      style={{ perspective: "1200px" }}
    >
      <motion.div
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          rotateX,
          rotateY,
          transformStyle: "preserve-3d",
        }}
        className="relative w-full h-full rounded-2xl overflow-hidden bg-gradient-to-br from-slate-900 via-slate-800 to-black border border-white/10 shadow-2xl"
      >
        {/* Animated Background Gradients */}
        <motion.div
          animate={{
            background: [
              "radial-gradient(circle at 20% 30%, rgba(99, 102, 241, 0.15), transparent 50%)",
              "radial-gradient(circle at 80% 70%, rgba(168, 85, 247, 0.15), transparent 50%)",
              "radial-gradient(circle at 20% 30%, rgba(99, 102, 241, 0.15), transparent 50%)",
            ],
          }}
          transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
          className="absolute inset-0"
        />

        {/* Grid Pattern */}
        <div className="absolute inset-0 opacity-5">
          <div className="w-full h-full bg-[linear-gradient(90deg,rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[length:4rem_4rem]" />
        </div>

        {/* Glowing orbs */}
        <motion.div
          animate={{ x: [0, 30, 0], y: [0, -30, 0] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-10 left-10 w-32 h-32 bg-indigo-500/20 rounded-full blur-3xl"
        />
        <motion.div
          animate={{ x: [0, -30, 0], y: [0, 30, 0] }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-10 right-10 w-40 h-40 bg-purple-500/20 rounded-full blur-3xl"
        />

        {/* SPLIT LAYOUT */}
        <div className="relative h-full grid grid-cols-1 md:grid-cols-2 gap-4" style={{ transform: "translateZ(50px)" }}>
          {/* LEFT SIDE - Content */}
          <div className="flex flex-col justify-between p-6 sm:p-8 lg:p-10 z-10">
            <div className="flex-1 flex flex-col justify-center">
              {/* Category Badge */}
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={isActive ? { opacity: 1, y: 0 } : { opacity: 0 }}
                transition={{ delay: 0.1 }}
                className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 border border-white/20 backdrop-blur-sm w-fit mb-4"
              >
                <Icon className={`h-3.5 w-3.5 text-${color}-400`} />
                <span className="text-[10px] font-medium text-white/80 uppercase tracking-wider">
                  {study.category?.name || "PROJECT"}
                </span>
              </motion.div>

              {/* Title */}
              <motion.h3
                initial={{ opacity: 0, y: 15 }}
                animate={isActive ? { opacity: 1, y: 0 } : { opacity: 0 }}
                transition={{ delay: 0.15, type: "spring", stiffness: 100 }}
                className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white mb-3 leading-tight"
              >
                {study.title}
                <motion.span
                  animate={{ opacity: [1, 0.3, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="text-indigo-400"
                >
                  .
                </motion.span>
              </motion.h3>

              {/* Description */}
              <motion.p
                initial={{ opacity: 0, y: 8 }}
                animate={isActive ? { opacity: 1, y: 0 } : { opacity: 0 }}
                transition={{ delay: 0.2 }}
                className="text-sm text-white/70 leading-relaxed line-clamp-3"
              >
                {study.description}
              </motion.p>

              {/* Technologies */}
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={isActive ? { opacity: 1, y: 0 } : { opacity: 0 }}
                transition={{ delay: 0.25 }}
                className="mt-4 flex flex-wrap gap-1.5"
              >
                {techList.slice(0, 4).map((tech, idx) => (
                  <motion.span
                    key={idx}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={isActive ? { opacity: 1, scale: 1 } : { opacity: 0 }}
                    transition={{ delay: 0.3 + idx * 0.05 }}
                    className="px-3 py-1 text-xs font-medium rounded-full bg-white/10 border border-white/20 text-white/80 backdrop-blur-sm hover:bg-white/20 transition-colors"
                  >
                    {tech.trim()}
                  </motion.span>
                ))}
              </motion.div>
            </div>

            {/* CTA Button */}
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={isActive ? { opacity: 1, y: 0 } : { opacity: 0 }}
              transition={{ delay: 0.4 }}
              className="mt-6"
            >
              <motion.a
                href={study.domain}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.05, boxShadow: "0 20px 40px -10px rgba(99, 102, 241, 0.5)" }}
                whileTap={{ scale: 0.98 }}
                className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full font-semibold text-sm text-white bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 transition-all duration-300 shadow-lg w-fit group/btn"
              >
                Visit Website
                <ExternalLink className="h-4 w-4 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform" />
              </motion.a>
            </motion.div>
          </div>

          {/* RIGHT SIDE - Image */}
          <motion.div
            initial={{ opacity: 0, x: 30, rotateY: 15 }}
            animate={isActive ? { opacity: 1, x: 0, rotateY: 0 } : { opacity: 0, x: 30 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="relative hidden md:block p-4 lg:p-6"
          >
            <div className="relative w-full h-full rounded-xl overflow-hidden bg-gradient-to-br from-slate-800/50 to-slate-900/50 border border-white/10 shadow-2xl group">
              {imageUrl ? (
                <>
                  <Image
                    src={imageUrl}
                    alt={study.title}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-700"
                    sizes="(max-width: 768px) 100vw, 50vw"
                    unoptimized
                    priority
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
                  {/* Shine effect on hover */}
                  <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/10 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000" />
                </>
              ) : (
                <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-indigo-500/20 to-purple-500/20">
                  <Icon className={`h-16 w-16 text-${color}-400/40`} />
                </div>
              )}

              {/* Decorative accents */}
              <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-bl from-indigo-500/20 to-transparent pointer-events-none" />
              <div className="absolute bottom-0 left-0 w-20 h-20 bg-gradient-to-tr from-purple-500/20 to-transparent pointer-events-none" />
            </div>
          </motion.div>
        </div>

        {/* Index indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isActive ? { opacity: 1 } : { opacity: 0 }}
          className="absolute top-4 right-4 z-20"
        >
          <div className="px-3 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20">
            <span className="font-mono text-xs text-white/60 tracking-widest">
              {String(index + 1).padStart(2, "0")} / {String(totalItems).padStart(2, "0")}
            </span>
          </div>
        </motion.div>
      </motion.div>
    </motion.div>
  );
}

// Main Component
export default function CaseStudiesGallery() {
  const [current, setCurrent] = useState(0);
  const [autoPlay, setAutoPlay] = useState(true);
  const [caseStudies, setCaseStudies] = useState<PortfolioItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [direction, setDirection] = useState(1);
  const [isPaused, setIsPaused] = useState(false);
  const [progress, setProgress] = useState(0);
  const [isHoveringCard, setIsHoveringCard] = useState(false);

  const sectionRef = useRef<HTMLElement>(null);
  const galleryRef = useRef<HTMLDivElement>(null);
  const touchStartX = useRef(0);
  const touchEndX = useRef(0);
  const lastScrollTime = useRef(0);

  const isInView = useInView(sectionRef, { amount: 0.3 });

  // Fetch data
  useEffect(() => {
    const fetchPortfolio = async () => {
      try {
        setLoading(true);
        const response = await fetch(`${API_BASE}/portfolio`);
        const data = await response.json();

        if (data.status && Array.isArray(data.data)) {
          setCaseStudies(data.data);
          setError(null);
        } else {
          setError("Failed to load portfolio data");
        }
      } catch (err) {
        setError("Error fetching portfolio data");
        console.error("Fetch error:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchPortfolio();
  }, []);

  // Navigation functions
  const next = useCallback(() => {
    setDirection(1);
    setCurrent((prev) => (prev + 1) % caseStudies.length);
    setProgress(0);
  }, [caseStudies.length]);

  const prev = useCallback(() => {
    setDirection(-1);
    setCurrent((prev) => (prev - 1 + caseStudies.length) % caseStudies.length);
    setProgress(0);
  }, [caseStudies.length]);

  const goTo = useCallback(
    (index: number) => {
      setDirection(index > current ? 1 : -1);
      setCurrent(index);
      setProgress(0);
    },
    [current]
  );

  // Auto-play with progress bar
  useEffect(() => {
    if (!autoPlay || isPaused || !isInView || caseStudies.length === 0) return;

    const interval = 50;
    const step = (interval / AUTO_PLAY_DURATION) * 100;

    const progressTimer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          next();
          return 0;
        }
        return prev + step;
      });
    }, interval);

    return () => clearInterval(progressTimer);
  }, [autoPlay, isPaused, isInView, caseStudies.length, next]);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isInView || caseStudies.length === 0) return;
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
      if (e.key === " ") {
        e.preventDefault();
        setAutoPlay((p) => !p);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isInView, caseStudies.length, next, prev]);

  // ✨ Scroll wheel navigation on card
  useEffect(() => {
    const gallery = galleryRef.current;
    if (!gallery || caseStudies.length === 0) return;

    const handleWheel = (e: WheelEvent) => {
      if (!isHoveringCard) return;

      // Throttle - prevent too fast scrolling (800ms cooldown)
      const now = Date.now();
      if (now - lastScrollTime.current < 800) {
        e.preventDefault();
        return;
      }

      // Prevent page scroll while cursor is on card
      e.preventDefault();
      lastScrollTime.current = now;

      // Scroll down → next, scroll up → previous
      if (e.deltaY > 0) {
        next();
      } else if (e.deltaY < 0) {
        prev();
      }
    };

    gallery.addEventListener("wheel", handleWheel, { passive: false });
    return () => gallery.removeEventListener("wheel", handleWheel);
  }, [isHoveringCard, caseStudies.length, next, prev]);

  // Touch swipe support
  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    touchEndX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = () => {
    const diff = touchStartX.current - touchEndX.current;
    if (Math.abs(diff) > 50) {
      if (diff > 0) next();
      else prev();
    }
  };

  if (loading) {
    return (
      <section className="relative bg-black overflow-hidden py-20 flex items-center justify-center">
        <div className="text-center">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
            className="w-12 h-12 border-4 border-indigo-500/30 border-t-indigo-500 rounded-full mx-auto"
          />
          <p className="text-white/70 mt-3 text-sm">Loading portfolio...</p>
        </div>
      </section>
    );
  }

  if (error) {
    return (
      <section className="relative bg-black overflow-hidden py-20 flex items-center justify-center">
        <div className="text-center text-white">
          <p className="text-red-400 text-sm">{error}</p>
          <button
            onClick={() => window.location.reload()}
            className="mt-3 px-5 py-2 rounded-full bg-white/10 border border-white/20 hover:bg-white/20 transition-colors text-sm"
          >
            Retry
          </button>
        </div>
      </section>
    );
  }

  if (caseStudies.length === 0) {
    return (
      <section className="relative bg-black overflow-hidden py-20 flex items-center justify-center">
        <div className="text-center text-white/70">
          <p className="text-sm">No portfolio items found</p>
        </div>
      </section>
    );
  }

  const currentStudy = caseStudies[current];

  return (
    <section ref={sectionRef} className="relative bg-black overflow-hidden">
      {/* Animated background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.6, 0.3] }}
          transition={{ duration: 8, repeat: Infinity }}
          className="absolute top-1/4 -right-1/4 w-64 h-64 bg-gradient-to-r from-indigo-500/10 to-purple-500/10 rounded-full blur-[100px]"
        />
        <motion.div
          animate={{ scale: [1.2, 1, 1.2], opacity: [0.6, 0.3, 0.6] }}
          transition={{ duration: 8, repeat: Infinity }}
          className="absolute -bottom-1/4 -left-1/4 w-56 h-56 bg-gradient-to-r from-blue-500/10 to-cyan-500/10 rounded-full blur-[100px]"
        />
      </div>

      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-3"
      >
        <div className="flex flex-col space-y-1">
          <div className="flex items-center gap-3">
            <motion.span
              key={currentStudy?.category?.name}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              className="text-[10px] font-medium text-white/40 uppercase tracking-wider"
            >
              {currentStudy?.category?.name || "PROJECT"}
            </motion.span>
          </div>
          <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold text-white tracking-tight">
            Our Case Studies
          </h1>
          <p className="text-xs text-white/60 max-w-2xl">
            Explore our curated showcase of premium custom software development, mobile application launches, and enterprise e-commerce portals.
          </p>
        </div>

        {/* Keyboard hint */}
        <div className="hidden md:flex items-center gap-3 mt-3 text-[10px] text-white/30">
          <span className="flex items-center gap-1">
            <kbd className="px-1.5 py-0.5 rounded bg-white/5 border border-white/10">←</kbd>
            <kbd className="px-1.5 py-0.5 rounded bg-white/5 border border-white/10">→</kbd>
            Navigate
          </span>
          <span className="flex items-center gap-1">
            <kbd className="px-1.5 py-0.5 rounded bg-white/5 border border-white/10">Space</kbd>
            Pause
          </span>
          <span className="flex items-center gap-1">
            <kbd className="px-1.5 py-0.5 rounded bg-white/5 border border-white/10">Scroll</kbd>
            On card
          </span>
        </div>
      </motion.div>

      {/* Gallery Container with scroll wheel + touch + hover */}
      <div
        ref={galleryRef}
        className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-[420px] sm:h-[460px]"
        onMouseEnter={() => {
          setIsPaused(true);
          setIsHoveringCard(true);
        }}
        onMouseLeave={() => {
          setIsPaused(false);
          setIsHoveringCard(false);
        }}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
      >
        <AnimatePresence mode="wait" custom={direction}>
          {caseStudies.map((study, index) => {
            if (index !== current) return null;
            return (
              <CaseStudyCard
                key={study._id}
                study={study}
                isActive={true}
                totalItems={caseStudies.length}
                index={index}
                direction={direction}
              />
            );
          })}
        </AnimatePresence>

        {/* Scroll indicator hint */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: isHoveringCard ? 0 : 1 }}
          transition={{ delay: 2 }}
          className="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 pointer-events-none z-30"
        >
          <motion.svg
            animate={{ y: [0, 4, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="w-3 h-3 text-white/60"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </motion.svg>
          <span className="text-[10px] text-white/60 font-medium">Scroll to explore</span>
        </motion.div>
      </div>

      {/* Progress bar */}
      {autoPlay && !isPaused && isInView && (
        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 mt-3">
          <div className="h-0.5 bg-white/5 rounded-full overflow-hidden">
            <motion.div
              className="h-full bg-gradient-to-r from-indigo-500 to-purple-500"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      )}

      {/* Navigation Controls */}
      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-4 pb-6 flex items-center justify-between">
        {/* Arrows */}
        <div className="flex items-center gap-2">
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={prev}
            className="p-2 rounded-full bg-white/10 border border-white/20 hover:bg-white/20 transition-all duration-300 backdrop-blur-sm"
          >
            <ChevronLeft className="h-3.5 w-3.5 text-white" />
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={next}
            className="p-2 rounded-full bg-white/10 border border-white/20 hover:bg-white/20 transition-all duration-300 backdrop-blur-sm"
          >
            <ChevronRight className="h-3.5 w-3.5 text-white" />
          </motion.button>
        </div>

        {/* Dots */}
        <div className="flex items-center gap-1.5">
          {caseStudies.map((study, index) => (
            <button key={study._id} onClick={() => goTo(index)} className="relative group">
              <div
                className={`rounded-full transition-all duration-300 ${
                  current === index
                    ? "w-6 h-1.5 bg-gradient-to-r from-indigo-500 to-purple-500"
                    : "w-1.5 h-1.5 bg-white/30 group-hover:bg-white/50"
                }`}
              />
            </button>
          ))}
        </div>

        {/* Play/Pause */}
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setAutoPlay(!autoPlay)}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full font-medium text-[10px] transition-all duration-300 ${
            autoPlay
              ? "bg-indigo-500/20 text-indigo-300 border border-indigo-500/30"
              : "bg-white/10 text-white/70 border border-white/20"
          }`}
        >
          {autoPlay ? <Pause className="h-3 w-3" /> : <Play className="h-3 w-3" />}
          {autoPlay ? "Pause" : "Play"}
        </motion.button>
      </div>
    </section>
  );
}