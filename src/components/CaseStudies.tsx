"use client";

import {
  motion,
  AnimatePresence,
  useMotionValue,
  useTransform,
  useReducedMotion,
  useInView,
  type Variants,
} from "framer-motion";
import {
  ChevronLeft,
  ChevronRight,
  Globe,
  Smartphone,
  Palette,
  Zap,
  ExternalLink,
} from "lucide-react";
import Image from "next/image";
import Head from "next/head";
import {
  useState,
  useEffect,
  useRef,
  useCallback,
  useMemo,
  memo,
} from "react";


type GtagWindow = Window & {
  gtag?: (command: string, action: string, params?: Record<string, unknown>) => void;
};

// ─── Constants ───────────────────────────────────────────────
const API_BASE = "https://api.fantasyappdevelopment.com";
const SWIPE_THRESHOLD = 50;
const SCROLL_DEBOUNCE = 800;
const MAX_VISIBLE_DOTS = 7;

// ─── Types ───────────────────────────────────────────────────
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

// ─── Utility Functions ───────────────────────────────────────
const getImageUrl = (imagePath?: string): string | null => {
  if (!imagePath) return null;
  if (imagePath.startsWith("http://") || imagePath.startsWith("https://")) {
    return imagePath;
  }
  const cleanPath = imagePath.replace(/^\//, "");
  return `${API_BASE}/portfolio/${cleanPath}`;
};

// ─── Category Config ─────────────────────────────────────────
const CATEGORY_CONFIG: Record<
  string,
  { icon: typeof Globe; iconClass: string; fallbackIconClass: string }
> = {
  "E-COMMERCE": {
    icon: Zap,
    iconClass: "text-emerald-400",
    fallbackIconClass: "text-emerald-400/40",
  },
  MOBILE: {
    icon: Smartphone,
    iconClass: "text-blue-400",
    fallbackIconClass: "text-blue-400/40",
  },
  APP: {
    icon: Smartphone,
    iconClass: "text-blue-400",
    fallbackIconClass: "text-blue-400/40",
  },
  WEB: {
    icon: Palette,
    iconClass: "text-amber-400",
    fallbackIconClass: "text-amber-400/40",
  },
};

const DEFAULT_CONFIG = {
  icon: Globe,
  iconClass: "text-purple-400",
  fallbackIconClass: "text-purple-400/40",
};

function getCategoryConfig(categoryName: string) {
  const name = categoryName?.toUpperCase() || "";
  for (const [key, config] of Object.entries(CATEGORY_CONFIG)) {
    if (name.includes(key)) return config;
  }
  return DEFAULT_CONFIG;
}

// ─── Animation Variants ──────────────────────────────────────
const cardVariants: Variants = {
  enter: (direction: number) => ({
    opacity: 0,
    x: direction > 0 ? 120 : -120,
    scale: 0.95,
  }),
  center: {
    opacity: 1,
    x: 0,
    scale: 1,
    zIndex: 10,
    transition: {
      type: "spring" as const,
      stiffness: 260,
      damping: 30,
    },
  },
  exit: (direction: number) => ({
    opacity: 0,
    x: direction > 0 ? -120 : 120,
    scale: 0.95,
    zIndex: 0,
    transition: {
      type: "spring" as const,
      stiffness: 260,
      damping: 30,
    },
  }),
};

const cardVariantsReduced: Variants = {
  enter: { opacity: 0 },
  center: {
    opacity: 1,
    x: 0,
    scale: 1,
    zIndex: 10,
    transition: { duration: 0.3 },
  },
  exit: {
    opacity: 0,
    zIndex: 0,
    transition: { duration: 0.3 },
  },
};

const fadeInUp = (delay: number, reduced: boolean) =>
  reduced
    ? {
        initial: { opacity: 0 },
        animate: { opacity: 1 },
        transition: { delay, duration: 0.3 },
      }
    : {
        initial: { opacity: 0, y: 12 },
        animate: { opacity: 1, y: 0 },
        transition: { delay, duration: 0.4 },
      };

// ─── JSON-LD Structured Data ─────────────────────────────────
function PortfolioStructuredData({ items }: { items: PortfolioItem[] }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Portfolio Case Studies",
    description:
      "Showcase of premium custom software development, mobile applications, and enterprise e-commerce portals.",
    numberOfItems: items.length,
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      item: {
        "@type": "CreativeWork",
        name: item.title,
        description: item.description,
        url: item.domain,
        image: getImageUrl(item.image) || undefined,
        genre: item.category?.name || "Software Development",
        keywords: item.technology,
        datePublished: item.createdAt,
        dateModified: item.updatedAt,
      },
    })),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}

// ─── Image Preloader ─────────────────────────────────────────
function PreloadNextImage({ src }: { src: string | null }) {
  if (!src) return null;
  return (
    <Head>
      <link rel="preload" as="image" href={src} />
    </Head>
  );
}

// ─── Analytics Hook ──────────────────────────────────────────
function useAnalytics() {
  const viewStartRef = useRef<number>(0);
  const currentIndexRef = useRef<number>(0);

  const trackView = useCallback((item: PortfolioItem, index: number) => {
    const timeSpent = viewStartRef.current ? Date.now() - viewStartRef.current : 0;
    if (currentIndexRef.current !== index && timeSpent > 500) {
      if (process.env.NODE_ENV === "development") {
        console.info(
          `[Analytics] Slide viewed — index: ${currentIndexRef.current}, duration: ${timeSpent}ms`
        );
      }
    }
    viewStartRef.current = Date.now();
    currentIndexRef.current = index;

    if (typeof window !== "undefined" && (window as GtagWindow).gtag) {
      (window as GtagWindow).gtag?.("event", "portfolio_impression", {
        event_category: "Portfolio",
        event_label: item.title,
        item_id: item._id,
        item_category: item.category?.name,
      });
    }
  }, []);

  const trackClick = useCallback((item: PortfolioItem) => {
    if (typeof window !== "undefined" && (window as GtagWindow).gtag) {
      (window as GtagWindow).gtag?.("event", "portfolio_click", {
        event_category: "Portfolio",
        event_label: item.title,
        item_id: item._id,
        item_url: item.domain,
        transport_type: "beacon",
      });
    }
    if (process.env.NODE_ENV === "development") {
      console.info(
        `[Analytics] CTA clicked — ${item.title} → ${item.domain}`
      );
    }
  }, []);

  return { trackView, trackClick };
}

// ─── Skeleton Loader ─────────────────────────────────────────
function GallerySkeleton() {
  return (
    <section className="relative bg-black overflow-hidden py-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="space-y-3 mb-8">
          <div className="h-3 w-24 bg-white/10 rounded-full animate-pulse" />
          <div className="h-8 w-64 bg-white/10 rounded-lg animate-pulse" />
          <div className="h-4 w-96 bg-white/5 rounded-lg animate-pulse" />
        </div>

        <div className="h-[520px] sm:h-[460px] rounded-2xl bg-gradient-to-br from-slate-900 via-slate-800 to-black border border-white/10 overflow-hidden">
          <div className="grid grid-cols-1 md:grid-cols-2 h-full">
            <div className="p-8 space-y-4 flex flex-col justify-center">
              <div className="block md:hidden w-full h-48 bg-white/5 rounded-xl animate-pulse mb-4" />
              <div className="h-6 w-28 bg-white/10 rounded-full animate-pulse" />
              <div className="h-10 w-3/4 bg-white/10 rounded-lg animate-pulse" />
              <div className="space-y-2">
                <div className="h-4 w-full bg-white/5 rounded animate-pulse" />
                <div className="h-4 w-5/6 bg-white/5 rounded animate-pulse" />
                <div className="h-4 w-2/3 bg-white/5 rounded animate-pulse" />
              </div>
              <div className="flex gap-2 pt-2">
                {[1, 2, 3].map((i) => (
                  <div
                    key={i}
                    className="h-7 w-20 bg-white/10 rounded-full animate-pulse"
                  />
                ))}
              </div>
              <div className="h-10 w-36 bg-indigo-500/20 rounded-full animate-pulse mt-4" />
            </div>
            <div className="hidden md:block p-6">
              <div className="w-full h-full bg-white/5 rounded-xl animate-pulse" />
            </div>
          </div>
        </div>

        <div className="flex items-center justify-center gap-6 mt-6">
          <div className="w-8 h-8 rounded-full bg-white/10 animate-pulse" />
          <div className="flex gap-1.5">
            {[1, 2, 3, 4, 5].map((i) => (
              <div
                key={i}
                className="w-1.5 h-1.5 rounded-full bg-white/10 animate-pulse"
              />
            ))}
          </div>
          <div className="w-8 h-8 rounded-full bg-white/10 animate-pulse" />
        </div>
      </div>
    </section>
  );
}

// ─── Error State ─────────────────────────────────────────────
function GalleryError({
  error,
  onRetry,
}: {
  error: string;
  onRetry: () => void;
}) {
  return (
    <section className="relative bg-black overflow-hidden py-20 flex items-center justify-center min-h-[500px]">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center space-y-4"
      >
        <div className="w-16 h-16 rounded-full bg-red-500/10 border border-red-500/20 flex items-center justify-center mx-auto">
          <span className="text-2xl">⚠️</span>
        </div>
        <p className="text-red-400 text-sm font-medium">{error}</p>
        <motion.button
          onClick={onRetry}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="px-6 py-2.5 rounded-full bg-white/10 border border-white/20 hover:bg-white/20 transition-colors text-sm text-white font-medium"
        >
          Try Again
        </motion.button>
      </motion.div>
    </section>
  );
}

// ─── Empty State ─────────────────────────────────────────────
function GalleryEmpty() {
  return (
    <section className="relative bg-black overflow-hidden py-20 flex items-center justify-center min-h-[500px]">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="text-center space-y-3"
      >
        <Globe className="h-12 w-12 text-white/20 mx-auto" />
        <p className="text-white/50 text-sm">No portfolio items found</p>
      </motion.div>
    </section>
  );
}

// ─── Image Component ─────────────────────────────────────────
function ProjectImage({
  src,
  alt,
  fallbackIcon: FallbackIcon,
  fallbackClass,
  priority = false,
}: {
  src: string | null;
  alt: string;
  fallbackIcon: typeof Globe;
  fallbackClass: string;
  priority?: boolean;
}) {
  // Remember which src failed, so a new src is tried again automatically.
  const [failedSrc, setFailedSrc] = useState<string | null>(null);
  const imgError = failedSrc !== null && failedSrc === src;

  if (!src || imgError) {
    return (
      <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-indigo-500/20 to-purple-500/20">
        <FallbackIcon className={`h-16 w-16 ${fallbackClass}`} />
      </div>
    );
  }

  return (
    <>
      <Image
        src={src}
        alt={alt}
        fill
        className="object-cover group-hover:scale-110 transition-transform duration-700"
        sizes="(max-width: 768px) 100vw, 50vw"
        unoptimized
        priority={priority}
        onError={() => setFailedSrc(src)}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/10 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000" />
    </>
  );
}

// ─── Mobile Image Banner ──────────────────────────────────────
function MobileImageBanner({
  src,
  alt,
  fallbackIcon,
  fallbackClass,
}: {
  src: string | null;
  alt: string;
  fallbackIcon: typeof Globe;
  fallbackClass: string;
}) {
  return (
    <div className="block md:hidden w-full h-48 relative rounded-xl overflow-hidden border border-white/10 bg-gradient-to-br from-slate-800/50 to-slate-900/50 group mb-4 flex-shrink-0">
      <ProjectImage
        src={src}
        alt={alt}
        fallbackIcon={fallbackIcon}
        fallbackClass={fallbackClass}
        priority
      />
    </div>
  );
}

// ─── Virtualized Dot Navigation ──────────────────────────────
function NavigationDots({
  total,
  current,
  onSelect,
}: {
  total: number;
  current: number;
  onSelect: (index: number) => void;
}) {
  const isVirtualized = total > MAX_VISIBLE_DOTS;

  const visibleDots = useMemo(() => {
    if (!isVirtualized) {
      return Array.from({ length: total }, (_, i) => i);
    }

    const half = Math.floor(MAX_VISIBLE_DOTS / 2);
    let start = Math.max(0, current - half);
    let end = start + MAX_VISIBLE_DOTS - 1;

    if (end >= total) {
      end = total - 1;
      start = Math.max(0, end - MAX_VISIBLE_DOTS + 1);
    }

    return Array.from({ length: end - start + 1 }, (_, i) => start + i);
  }, [total, current, isVirtualized]);

  return (
    <div
      className="flex items-center gap-1.5"
      role="tablist"
      aria-label="Portfolio slides"
    >
      {/* Left overflow indicator */}
      {isVirtualized && visibleDots[0] > 0 && (
        <button
          onClick={() => onSelect(0)}
          aria-label="Go to first slide"
          className="w-1.5 h-1.5 rounded-full bg-white/20 hover:bg-white/40 transition-colors focus:outline-none focus:ring-2 focus:ring-indigo-500/50"
        />
      )}

      {isVirtualized && visibleDots[0] > 1 && (
        <span className="text-white/30 text-xs leading-none pb-0.5">···</span>
      )}

      {visibleDots.map((index) => (
        <button
          key={index}
          onClick={() => onSelect(index)}
          role="tab"
          aria-selected={current === index}
          aria-label={`Go to slide ${index + 1}`}
          className="relative group focus:outline-none focus:ring-2 focus:ring-indigo-500/50 rounded-full"
        >
          <motion.div
            animate={{
              width: current === index ? 24 : 6,
              height: 6,
              backgroundColor:
                current === index
                  ? "transparent"
                  : "rgba(255,255,255,0.3)",
            }}
            transition={{ duration: 0.25 }}
            className={`rounded-full ${
              current === index
                ? "bg-gradient-to-r from-indigo-500 to-purple-500"
                : "group-hover:bg-white/50"
            }`}
            style={
              current === index
                ? {
                    background:
                      "linear-gradient(to right, #6366f1, #a855f7)",
                  }
                : {}
            }
          />
        </button>
      ))}

      {/* Right overflow indicator */}
      {isVirtualized && visibleDots[visibleDots.length - 1] < total - 2 && (
        <span className="text-white/30 text-xs leading-none pb-0.5">···</span>
      )}

      {isVirtualized && visibleDots[visibleDots.length - 1] < total - 1 && (
        <button
          onClick={() => onSelect(total - 1)}
          aria-label="Go to last slide"
          className="w-1.5 h-1.5 rounded-full bg-white/20 hover:bg-white/40 transition-colors focus:outline-none focus:ring-2 focus:ring-indigo-500/50"
        />
      )}
    </div>
  );
}

// ─── Card Component (Memoized) ───────────────────────────────
const CaseStudyCard = memo(function CaseStudyCard({
  study,
  direction,
  onCtaClick,
}: {
  study: PortfolioItem;
  direction: number;
  onCtaClick: (item: PortfolioItem) => void;
}) {
  const prefersReducedMotion = useReducedMotion();

  const config = useMemo(
    () => getCategoryConfig(study.category?.name || ""),
    [study.category?.name]
  );

  const techList = useMemo(
    () =>
      study.technology
        .split(",")
        .map((t) => t.trim())
        .filter(Boolean),
    [study.technology]
  );

  const imageUrl = useMemo(() => getImageUrl(study.image), [study.image]);

  const Icon = config.icon;

  // 3D Tilt
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const rotateX = useTransform(mouseY, [-0.5, 0.5], ["7deg", "-7deg"]);
  const rotateY = useTransform(mouseX, [-0.5, 0.5], ["-7deg", "7deg"]);

  const handleMouseMove = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      if (prefersReducedMotion) return;
      const rect = e.currentTarget.getBoundingClientRect();
      mouseX.set(e.clientX / rect.width - rect.left / rect.width - 0.5);
      mouseY.set(e.clientY / rect.height - rect.top / rect.height - 0.5);
    },
    [mouseX, mouseY, prefersReducedMotion]
  );

  const handleMouseLeave = useCallback(() => {
    mouseX.set(0);
    mouseY.set(0);
  }, [mouseX, mouseY]);

  const variants = prefersReducedMotion ? cardVariantsReduced : cardVariants;

  return (
    <motion.div
      custom={direction}
      variants={variants}
      initial="enter"
      animate="center"
      exit="exit"
      className="absolute inset-0 w-full h-full"
      style={prefersReducedMotion ? {} : { perspective: "1200px" }}
    >
      <motion.div
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={
          prefersReducedMotion
            ? {}
            : { rotateX, rotateY, transformStyle: "preserve-3d" }
        }
        className="relative w-full h-full rounded-2xl overflow-hidden bg-gradient-to-br from-slate-900 via-slate-800 to-black border border-white/10 shadow-2xl"
      >
        {/* Background Effects */}
        <div className="absolute inset-0">
          {!prefersReducedMotion && (
            <motion.div
              animate={{
                background: [
                  "radial-gradient(circle at 20% 30%, rgba(99,102,241,0.15), transparent 50%)",
                  "radial-gradient(circle at 80% 70%, rgba(168,85,247,0.15), transparent 50%)",
                  "radial-gradient(circle at 20% 30%, rgba(99,102,241,0.15), transparent 50%)",
                ],
              }}
              transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
              className="absolute inset-0"
            />
          )}
          <div className="absolute inset-0 opacity-5 bg-[linear-gradient(90deg,rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[length:4rem_4rem]" />
        </div>

        {/* Glowing Orbs */}
        {!prefersReducedMotion && (
          <>
            <motion.div
              animate={{ x: [0, 30, 0], y: [0, -30, 0] }}
              transition={{
                duration: 10,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute top-10 left-10 w-32 h-32 bg-indigo-500/15 rounded-full blur-3xl pointer-events-none"
            />
            <motion.div
              animate={{ x: [0, -30, 0], y: [0, 30, 0] }}
              transition={{
                duration: 12,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute bottom-10 right-10 w-40 h-40 bg-purple-500/15 rounded-full blur-3xl pointer-events-none"
            />
          </>
        )}

        {/* Content Grid */}
        <div
          className="relative h-full grid grid-cols-1 md:grid-cols-2 gap-4"
          style={
            prefersReducedMotion ? {} : { transform: "translateZ(50px)" }
          }
        >
          {/* LEFT - Content */}
          <div className="flex flex-col justify-between p-6 sm:p-8 lg:p-10 z-10 overflow-y-auto">
            <div className="flex-1 flex flex-col justify-center space-y-4">
              {/* Mobile Image */}
              <MobileImageBanner
                src={imageUrl}
                alt={study.title}
                fallbackIcon={Icon}
                fallbackClass={config.fallbackIconClass}
              />

              {/* Category Badge */}
              <motion.div
                {...fadeInUp(0.1, prefersReducedMotion ?? false)}
                className="w-fit"
              >
                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 border border-white/20 backdrop-blur-sm">
                  <Icon className={`h-3.5 w-3.5 ${config.iconClass}`} />
                  <span className="text-[10px] font-medium text-white/80 uppercase tracking-wider">
                    {study.category?.name || "PROJECT"}
                  </span>
                </div>
              </motion.div>

              {/* Title */}
              <motion.h3
                {...fadeInUp(0.15, prefersReducedMotion ?? false)}
                className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white leading-tight"
              >
                {study.title}
                {!prefersReducedMotion && (
                  <motion.span
                    animate={{ opacity: [1, 0.3, 1] }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className="text-indigo-400"
                  >
                    .
                  </motion.span>
                )}
                {prefersReducedMotion && (
                  <span className="text-indigo-400">.</span>
                )}
              </motion.h3>

              {/* Description */}
              <motion.p
                {...fadeInUp(0.2, prefersReducedMotion ?? false)}
                className="text-sm text-white/70 leading-relaxed line-clamp-3"
              >
                {study.description}
              </motion.p>

              {/* Technologies */}
              <motion.div
                {...fadeInUp(0.25, prefersReducedMotion ?? false)}
                className="flex flex-wrap gap-1.5"
                role="list"
                aria-label="Technologies used"
              >
                {techList.slice(0, 4).map((tech, idx) => (
                  <motion.span
                    key={tech}
                    initial={{
                      opacity: 0,
                      scale: prefersReducedMotion ? 1 : 0.8,
                    }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.3 + idx * 0.05 }}
                    role="listitem"
                    className="px-3 py-1 text-xs font-medium rounded-full bg-white/10 border border-white/20 text-white/80 backdrop-blur-sm hover:bg-white/20 transition-colors cursor-default"
                  >
                    {tech}
                  </motion.span>
                ))}
                {techList.length > 4 && (
                  <span className="px-3 py-1 text-xs font-medium rounded-full bg-white/5 border border-white/10 text-white/50">
                    +{techList.length - 4} more
                  </span>
                )}
              </motion.div>
            </div>

            {/* CTA */}
            <motion.div
              {...fadeInUp(0.4, prefersReducedMotion ?? false)}
              className="mt-6"
            >
              <motion.a
                href={study.domain}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={
                  prefersReducedMotion
                    ? {}
                    : {
                        scale: 1.05,
                        boxShadow:
                          "0 20px 40px -10px rgba(99,102,241,0.5)",
                      }
                }
                whileTap={prefersReducedMotion ? {} : { scale: 0.98 }}
                onClick={() => onCtaClick(study)}
                className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full font-semibold text-sm text-white bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 transition-all duration-300 shadow-lg w-fit group/btn focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:ring-offset-2 focus:ring-offset-black"
                aria-label={`Visit ${study.title} website`}
              >
                Visit Website
                <ExternalLink className="h-4 w-4 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform" />
              </motion.a>
            </motion.div>
          </div>

          {/* RIGHT - Desktop Image */}
          <motion.div
            initial={
              prefersReducedMotion
                ? { opacity: 0 }
                : { opacity: 0, x: 30, rotateY: 15 }
            }
            animate={
              prefersReducedMotion
                ? { opacity: 1 }
                : { opacity: 1, x: 0, rotateY: 0 }
            }
            transition={{ delay: 0.2, duration: 0.5 }}
            className="relative hidden md:block p-4 lg:p-6"
          >
            <div className="relative w-full h-full rounded-xl overflow-hidden bg-gradient-to-br from-slate-800/50 to-slate-900/50 border border-white/10 shadow-2xl group">
              <ProjectImage
                src={imageUrl}
                alt={study.title}
                fallbackIcon={Icon}
                fallbackClass={config.fallbackIconClass}
                priority
              />
              <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-bl from-indigo-500/20 to-transparent pointer-events-none" />
              <div className="absolute bottom-0 left-0 w-20 h-20 bg-gradient-to-tr from-purple-500/20 to-transparent pointer-events-none" />
            </div>
          </motion.div>
        </div>
      </motion.div>
    </motion.div>
  );
});

// ─── Custom Hook: usePortfolioData ───────────────────────────
type PortfolioResult = { data: PortfolioItem[] } | { error: string };

async function fetchPortfolioData(): Promise<PortfolioResult> {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 10000);
  try {
    const response = await fetch(`${API_BASE}/portfolio`, {
      signal: controller.signal,
    });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);

    const data = await response.json();
    if (data.status && Array.isArray(data.data)) {
      return { data: data.data };
    }
    throw new Error("Invalid response format");
  } catch (err) {
    console.error("Portfolio fetch error:", err);
    if (err instanceof Error && err.name === "AbortError") {
      return { error: "Request timed out. Please try again." };
    }
    return { error: "Failed to load portfolio. Please try again." };
  } finally {
    clearTimeout(timeoutId);
  }
}

function usePortfolioData() {
  const [caseStudies, setCaseStudies] = useState<PortfolioItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    let cancelled = false;
    fetchPortfolioData().then((result) => {
      if (cancelled) return;
      if ("data" in result) {
        setCaseStudies(result.data);
      } else {
        setError(result.error);
      }
      setLoading(false);
    });
    return () => {
      cancelled = true;
    };
  }, [reloadKey]);

  const retry = useCallback(() => {
    setLoading(true);
    setError(null);
    setReloadKey((key) => key + 1);
  }, []);

  return { caseStudies, loading, error, retry };
}

// ─── Custom Hook: useCarousel ────────────────────────────────
function useCarousel(totalItems: number) {
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(1);

  const next = useCallback(() => {
    if (totalItems === 0) return;
    setDirection(1);
    setCurrent((prev) => (prev + 1) % totalItems);
  }, [totalItems]);

  const prev = useCallback(() => {
    if (totalItems === 0) return;
    setDirection(-1);
    setCurrent((prev) => (prev - 1 + totalItems) % totalItems);
  }, [totalItems]);

  const goTo = useCallback(
    (index: number) => {
      if (index === current) return;
      setDirection(index > current ? 1 : -1);
      setCurrent(index);
    },
    [current]
  );

  return { current, direction, next, prev, goTo };
}

// ─── Main Component ──────────────────────────────────────────
export default function CaseStudiesGallery() {
  const sectionRef = useRef<HTMLElement>(null);
  const galleryRef = useRef<HTMLDivElement>(null);
  const touchStartX = useRef(0);
  const lastScrollTime = useRef(0);

  const isInView = useInView(sectionRef, { amount: 0.3 });

  const { caseStudies, loading, error, retry } = usePortfolioData();
  const { current, direction, next, prev, goTo } = useCarousel(
    caseStudies.length
  );
  const { trackView, trackClick } = useAnalytics();

  const currentStudy = caseStudies[current];
  const nextStudy = caseStudies[(current + 1) % caseStudies.length];
  const nextImageUrl = nextStudy ? getImageUrl(nextStudy.image) : null;

  // Track slide views
  useEffect(() => {
    if (currentStudy) trackView(currentStudy, current);
  }, [current, currentStudy, trackView]);

  // Keyboard navigation
  useEffect(() => {
    if (!isInView || caseStudies.length === 0) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        prev();
      }
      if (e.key === "ArrowRight") {
        e.preventDefault();
        next();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isInView, caseStudies.length, next, prev]);

  // Wheel navigation
  useEffect(() => {
    const gallery = galleryRef.current;
    if (!gallery || caseStudies.length === 0) return;

    const handleWheel = (e: WheelEvent) => {
      const now = Date.now();
      if (now - lastScrollTime.current < SCROLL_DEBOUNCE) {
        e.preventDefault();
        return;
      }
      e.preventDefault();
      lastScrollTime.current = now;
      if (e.deltaY > 0) next();
      else if (e.deltaY < 0) prev();
    };

    gallery.addEventListener("wheel", handleWheel, { passive: false });
    return () => gallery.removeEventListener("wheel", handleWheel);
  }, [caseStudies.length, next, prev]);

  // Touch handlers
  const handleTouchStart = useCallback((e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  }, []);

  const handleTouchEnd = useCallback(
    (e: React.TouchEvent) => {
      const diff = touchStartX.current - e.changedTouches[0].clientX;
      if (Math.abs(diff) > SWIPE_THRESHOLD) {
        if (diff > 0) next();
        else prev();
      }
    },
    [next, prev]
  );

  // ─── Render States ───────────────────────────────────────
  if (loading) return <GallerySkeleton />;
  if (error) return <GalleryError error={error} onRetry={retry} />;
  if (caseStudies.length === 0) return <GalleryEmpty />;

  return (
    <>
      {/* JSON-LD Structured Data */}
      <PortfolioStructuredData items={caseStudies} />

      {/* Preload next slide image */}
      <PreloadNextImage src={nextImageUrl} />

      <section
        ref={sectionRef}
        className="relative bg-black overflow-hidden"
        aria-label="Portfolio case studies"
        role="region"
      >
        {/* Background Orbs */}
        <div
          className="absolute inset-0 overflow-hidden pointer-events-none"
          aria-hidden="true"
        >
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
        <motion.header
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-3"
        >
          <div className="flex flex-col space-y-1">
            <motion.span
              key={currentStudy?.category?.name}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              className="text-[10px] font-medium text-white/40 uppercase tracking-wider"
            >
              {currentStudy?.category?.name || "PROJECT"}
            </motion.span>
            <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold text-white tracking-tight">
              Our Case Studies
            </h2>
            <p className="text-xs text-white/60 max-w-2xl">
              Explore our curated showcase of premium custom software
              development, mobile application launches, and enterprise
              e-commerce portals.
            </p>
          </div>
        </motion.header>

        {/* Gallery */}
        <div
          ref={galleryRef}
          className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-[520px] sm:h-[460px]"
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          role="group"
          aria-roledescription="carousel"
          aria-label="Portfolio projects"
        >
          {/* Screen reader live region */}
          <div
            className="sr-only"
            aria-live="polite"
            aria-atomic="true"
          >
            Showing project {current + 1} of {caseStudies.length}:{" "}
            {currentStudy?.title}
          </div>

          <AnimatePresence mode="wait" custom={direction}>
            <CaseStudyCard
              key={currentStudy._id}
              study={currentStudy}
              direction={direction}
              onCtaClick={trackClick}
            />
          </AnimatePresence>
        </div>

        {/* Navigation */}
        <nav
          className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-4 pb-6 flex items-center justify-center gap-6"
          aria-label="Carousel navigation"
        >
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={prev}
            aria-label="Previous project"
            className="p-2 rounded-full bg-white/10 border border-white/20 hover:bg-white/20 transition-all duration-300 backdrop-blur-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/50"
          >
            <ChevronLeft className="h-3.5 w-3.5 text-white" />
          </motion.button>

          <NavigationDots
            total={caseStudies.length}
            current={current}
            onSelect={goTo}
          />

          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={next}
            aria-label="Next project"
            className="p-2 rounded-full bg-white/10 border border-white/20 hover:bg-white/20 transition-all duration-300 backdrop-blur-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/50"
          >
            <ChevronRight className="h-3.5 w-3.5 text-white" />
          </motion.button>
        </nav>
      </section>
    </>
  );
}