"use client";

import { useState, useEffect, useMemo, useCallback } from "react";
import Image from "next/image";
import { Star, Sparkles, ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { getApiBase } from "@/utils/api";

interface Testimonial {
  _id: string;
  author: string;
  authorPost: string;
  image?: string;
  title: string;
  description: string;
  review?: string;
  rate?: string;
  createdAt?: string;
  updatedAt?: string;
}

interface TestimonialsProps {
  initialTestimonials?: Testimonial[];
}

const DEFAULT_TESTIMONIALS: Testimonial[] = [
  {
    _id: "fb-1",
    author: "Alex Morgan",
    authorPost: "Founder, FanZone Sports",
    title: "Highly Scalable Solution",
    description:
      "Working with this team was a game-changer. They built a custom fantasy app that handles over 50,000 active users concurrently during live match hours without any lag.",
    rate: "5",
  },
  {
    _id: "fb-2",
    author: "Sarah Jenkins",
    authorPost: "Product Head, DraftKings",
    title: "Excellent UI Design",
    description: "Their UI design was absolutely stunning. Boosted retention by 35%.",
    rate: "5",
  },
  {
    _id: "fb-3",
    author: "Charles Vincent",
    authorPost: "Operations Director",
    title: "Flawless Integration",
    description:
      "The live score data feed integration is seamless. We support multiple matches simultaneously.",
    rate: "5",
  },
  {
    _id: "fb-4",
    author: "Priya Sharma",
    authorPost: "CTO, SportsTech India",
    title: "Best Partner",
    description: "Delivered on time and exceeded expectations. Highly recommend!",
    rate: "5",
  },
  {
    _id: "fb-5",
    author: "Michael Chen",
    authorPost: "CEO, FantasyPro",
    title: "Outstanding Support",
    description:
      "The team was incredibly responsive. Post-launch support has been exceptional.",
    rate: "5",
  },
];

const TRUST_STATS = [
  { value: "400+", label: "Happy Clients" },
  { value: "4.9/5", label: "Average Rating" },
  { value: "98%", label: "Retention Rate" },
  { value: "<100ms", label: "Latency" },
] as const;

const parseRating = (t: Testimonial): number => {
  const raw = t.rate || t.review;
  const num = raw ? parseInt(raw, 10) : NaN;
  if (isNaN(num) || num < 1) return 5;
  return Math.min(Math.max(num, 1), 5);
};

const getInitials = (name: string): string => {
  if (!name) return "U";
  return name.split(" ").map((n) => n[0]).slice(0, 2).join("").toUpperCase();
};

function StarRating({ rating, size = "sm" }: { rating: number; size?: "sm" | "md" }) {
  const cls = size === "md" ? "h-4 w-4" : "h-3 w-3";
  return (
    <div className="flex gap-0.5" role="img" aria-label={`${rating} out of 5 stars`}>
      {[...Array(5)].map((_, i) => (
        <Star
          key={i}
          className={`${cls} ${
            i < rating ? "fill-amber-400 text-amber-400" : "fill-slate-200 text-slate-200"
          }`}
        />
      ))}
    </div>
  );
}

// ==================== FEATURED (LARGE) CARD ====================
function FeaturedCard({
  item,
  imageUrl,
}: {
  item: Testimonial;
  imageUrl: string | null;
}) {
  const rating = parseRating(item);

  return (
    <div className="group relative h-full">
      <div className="absolute -inset-[1px] rounded-2xl bg-gradient-to-br from-blue-600 via-blue-500 to-cyan-400 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

      <div className="relative flex flex-col h-full bg-white border border-blue-200/70 p-5 rounded-2xl shadow-[0_4px_15px_rgba(15,23,42,0.04)] group-hover:shadow-[0_15px_40px_rgba(37,99,235,0.15)] transition-all duration-500 overflow-hidden">
        {/* Decorative accents */}
        <div className="absolute -top-20 -right-20 w-56 h-56 bg-gradient-to-br from-blue-500/10 to-cyan-400/8 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-16 -left-16 w-48 h-48 bg-gradient-to-tr from-cyan-400/8 to-blue-500/5 rounded-full blur-3xl pointer-events-none" />

        {/* Quote icon */}
        <Quote
          className="relative h-8 w-8 text-blue-500/30 group-hover:text-blue-500/50 mb-2 -rotate-6 transition-colors"
          strokeWidth={2.5}
        />

        {/* Stars */}
        <div className="relative mb-2">
          <StarRating rating={rating} size="md" />
        </div>

        {/* Title */}
        <h3 className="relative font-outfit text-lg md:text-xl font-extrabold mb-2 leading-tight text-slate-900 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-blue-600 group-hover:to-cyan-500 transition-all">
          {item.title}
        </h3>

        {/* Description */}
        <p className="relative text-slate-600 text-sm leading-relaxed flex-1 mb-4 line-clamp-4">
          &ldquo;{item.description}&rdquo;
        </p>

        {/* Author */}
        <div className="relative flex items-center gap-3 pt-3 border-t border-blue-100">
          {imageUrl ? (
            <div className="h-11 w-11 rounded-full overflow-hidden relative ring-2 ring-white shadow-md shrink-0 bg-gradient-to-br from-blue-100 to-cyan-100">
              <Image
                src={imageUrl}
                alt={item.author}
                fill
                className="object-cover"
                sizes="44px"
                unoptimized
              />
            </div>
          ) : (
            <div className="h-11 w-11 rounded-full bg-gradient-to-tr from-blue-600 via-blue-500 to-cyan-400 flex items-center justify-center text-sm font-black text-white shadow-md ring-2 ring-white shrink-0">
              {getInitials(item.author)}
            </div>
          )}

          <div className="flex-1 min-w-0">
            <h4 className="font-outfit text-sm font-bold text-slate-900 truncate">
              {item.author}
            </h4>
            <p className="text-[11px] text-slate-500 font-medium truncate">
              {item.authorPost}
            </p>
          </div>

          <div className="hidden sm:flex items-center gap-1 px-2 py-0.5 rounded-full bg-gradient-to-r from-blue-600 to-cyan-500 text-white text-[9px] font-bold uppercase tracking-wider shadow-md">
            <Sparkles className="h-2.5 w-2.5" />
            Featured
          </div>
        </div>

        {/* Bottom accent */}
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 h-[2px] w-0 group-hover:w-3/4 bg-gradient-to-r from-blue-600 via-blue-500 to-cyan-400 rounded-t-full transition-all duration-500" />
      </div>
    </div>
  );
}

// ==================== COMPACT CARD ====================
function CompactCard({
  item,
  imageUrl,
}: {
  item: Testimonial;
  imageUrl: string | null;
}) {
  const rating = parseRating(item);

  return (
    <div className="group relative h-full">
      <div className="absolute -inset-[1px] rounded-2xl bg-gradient-to-br from-blue-600 to-cyan-400 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

      <div className="relative flex flex-col h-full bg-white border border-blue-200/70 p-3.5 rounded-2xl shadow-[0_4px_15px_rgba(15,23,42,0.04)] group-hover:shadow-[0_12px_30px_rgba(37,99,235,0.12)] transition-all duration-500 overflow-hidden">
        <div className="absolute -top-10 -right-10 w-24 h-24 bg-gradient-to-br from-blue-500/8 to-cyan-400/5 rounded-full blur-2xl pointer-events-none" />

        {/* Header */}
        <div className="relative flex items-center gap-2 mb-2">
          {imageUrl ? (
            <div className="h-8 w-8 rounded-full overflow-hidden relative ring-2 ring-white shadow-md shrink-0">
              <Image
                src={imageUrl}
                alt={item.author}
                fill
                className="object-cover"
                sizes="32px"
                unoptimized
              />
            </div>
          ) : (
            <div className="h-8 w-8 rounded-full bg-gradient-to-tr from-blue-600 to-cyan-400 flex items-center justify-center text-[10px] font-black text-white shadow-md ring-2 ring-white shrink-0">
              {getInitials(item.author)}
            </div>
          )}
          <div className="flex-1 min-w-0">
            <h4 className="font-outfit text-xs font-bold text-slate-900 truncate">
              {item.author}
            </h4>
            <p className="text-[10px] text-slate-500 font-medium truncate leading-tight">
              {item.authorPost}
            </p>
          </div>
        </div>

        <div className="relative mb-1">
          <StarRating rating={rating} />
        </div>

        <p className="relative text-slate-600 text-[11px] leading-relaxed flex-1 line-clamp-2">
          &ldquo;{item.description}&rdquo;
        </p>

        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 h-[2px] w-0 group-hover:w-3/4 bg-gradient-to-r from-blue-600 to-cyan-400 rounded-t-full transition-all duration-500" />
      </div>
    </div>
  );
}

// ==================== WIDE CARD ====================
function WideCard({
  item,
  imageUrl,
}: {
  item: Testimonial;
  imageUrl: string | null;
}) {
  const rating = parseRating(item);

  return (
    <div className="group relative h-full">
      <div className="absolute -inset-[1px] rounded-2xl bg-gradient-to-br from-blue-600 to-cyan-400 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

      <div className="relative flex h-full bg-white border border-blue-200/70 p-4 rounded-2xl shadow-[0_4px_15px_rgba(15,23,42,0.04)] group-hover:shadow-[0_12px_30px_rgba(37,99,235,0.12)] transition-all duration-500 overflow-hidden gap-3">
        <div className="absolute -top-10 -right-10 w-28 h-28 bg-gradient-to-br from-blue-500/8 to-cyan-400/5 rounded-full blur-2xl pointer-events-none" />

        {/* Avatar */}
        <div className="relative shrink-0">
          {imageUrl ? (
            <div className="h-12 w-12 rounded-xl overflow-hidden relative ring-2 ring-white shadow-md bg-gradient-to-br from-blue-100 to-cyan-100">
              <Image
                src={imageUrl}
                alt={item.author}
                fill
                className="object-cover"
                sizes="48px"
                unoptimized
              />
            </div>
          ) : (
            <div className="h-12 w-12 rounded-xl bg-gradient-to-tr from-blue-600 to-cyan-400 flex items-center justify-center text-sm font-black text-white shadow-md ring-2 ring-white">
              {getInitials(item.author)}
            </div>
          )}
        </div>

        {/* Content */}
        <div className="relative flex-1 min-w-0 flex flex-col">
          <div className="flex items-start justify-between gap-2 mb-0.5">
            <div className="min-w-0">
              <h4 className="font-outfit text-xs font-bold text-slate-900 truncate">
                {item.author}
              </h4>
              <p className="text-[10px] text-slate-500 font-medium truncate">
                {item.authorPost}
              </p>
            </div>
            <StarRating rating={rating} />
          </div>

          <h3 className="font-outfit text-xs font-bold text-slate-900 group-hover:text-blue-600 transition-colors mb-0.5 line-clamp-1">
            {item.title}
          </h3>

          <p className="text-slate-600 text-[11px] leading-relaxed flex-1 line-clamp-2">
            &ldquo;{item.description}&rdquo;
          </p>
        </div>

        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 h-[2px] w-0 group-hover:w-3/4 bg-gradient-to-r from-blue-600 to-cyan-400 rounded-t-full transition-all duration-500" />
      </div>
    </div>
  );
}

export default function Testimonials({ initialTestimonials = [] }: TestimonialsProps) {
  const [testimonials] = useState<Testimonial[]>(() =>
    initialTestimonials && initialTestimonials.length > 0
      ? initialTestimonials
      : DEFAULT_TESTIMONIALS
  );

  const apiBase = useMemo(() => getApiBase(), []);

  const testimonialsWithImages = useMemo(
    () =>
      testimonials.map((item) => {
        let imageUrl: string | null = null;
        if (item.image) {
          if (item.image.startsWith("http://") || item.image.startsWith("https://")) {
            imageUrl = item.image;
          } else {
            const cleanPath = item.image.startsWith("/") ? item.image.slice(1) : item.image;
            imageUrl = `${apiBase}/${cleanPath}`;
          }
        }
        return { item, imageUrl };
      }),
    [testimonials, apiBase]
  );

  const VISIBLE_ITEMS = 4;
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  // Total slides - no repeats, clean pagination
  const totalSlides = useMemo(() => {
    if (testimonialsWithImages.length === 0) return 0;
    return Math.ceil(testimonialsWithImages.length / VISIBLE_ITEMS);
  }, [testimonialsWithImages.length]);

  // Reset if out of bounds
  useEffect(() => {
    if (currentSlide >= totalSlides && totalSlides > 0) {
      setCurrentSlide(0);
    }
  }, [totalSlides, currentSlide]);

  // Get current slide items - NO REPEATS
  const currentItems = useMemo(() => {
    if (testimonialsWithImages.length === 0) return [];
    const start = currentSlide * VISIBLE_ITEMS;
    return testimonialsWithImages.slice(start, start + VISIBLE_ITEMS);
  }, [currentSlide, testimonialsWithImages]);

  const goNext = useCallback(() => {
    setCurrentSlide((prev) => (prev + 1) % totalSlides);
  }, [totalSlides]);

  const goPrev = useCallback(() => {
    setCurrentSlide((prev) => (prev - 1 + totalSlides) % totalSlides);
  }, [totalSlides]);

  const goToSlide = useCallback(
    (index: number) => {
      setCurrentSlide(index % totalSlides);
    },
    [totalSlides]
  );

  // Auto-play
  useEffect(() => {
    if (isPaused || totalSlides <= 1) return;
    const interval = setInterval(() => goNext(), 7000);
    return () => clearInterval(interval);
  }, [goNext, isPaused, totalSlides]);

  const showControls = totalSlides > 1;

  const featured = currentItems[0];
  const compact1 = currentItems[1];
  const compact2 = currentItems[2];
  const wide1 = currentItems[3];
  const itemCount = currentItems.length;

  return (
    <section
      className="pt-12 md:pt-16 pb-10 md:pb-12 bg-[#f0f4ff] relative overflow-hidden border-y border-blue-200/60"
      id="testimonials"
    >
      {/* Grid background */}
      <div
        className="absolute inset-0 opacity-[0.3] pointer-events-none"
        style={{
          backgroundImage: `linear-gradient(rgba(37, 99, 235, 0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(37, 99, 235, 0.06) 1px, transparent 1px)`,
          backgroundSize: "60px 60px",
          maskImage: "radial-gradient(ellipse 70% 60% at 50% 50%, black 30%, transparent 90%)",
          WebkitMaskImage: "radial-gradient(ellipse 70% 60% at 50% 50%, black 30%, transparent 90%)",
        }}
      />

      {/* Ambient orbs */}
      <div className="absolute top-1/4 -left-40 w-[300px] h-[300px] bg-blue-500/6 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-1/4 -right-40 w-[300px] h-[300px] bg-cyan-500/6 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-8 md:mb-10">
          {/* <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.9 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border border-blue-200 text-[11px] font-bold text-blue-600 mb-2 shadow-sm shadow-blue-500/10"
          >
            <Sparkles className="h-3 w-3" />
            <span>Client Reviews</span>
          </motion.div> */}

          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="font-outfit text-lg sm:text-xl md:text-2xl lg:text-3xl font-extrabold tracking-tight text-slate-900 leading-tight"
          >
            Don&apos;t just take our word for it.
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-blue-500 to-cyan-400">
              Here&apos;s what our clients say.
            </span>
          </motion.h2>
        </div>

        {/* Asymmetric Bento Grid Slider */}
        <div
          className="relative"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          {/* Nav arrows - Desktop */}
          {showControls && (
            <>
              <button
                onClick={goPrev}
                aria-label="Previous testimonials"
                className="hidden md:flex absolute -left-3 lg:-left-5 top-1/2 -translate-y-1/2 z-20 h-9 w-9 items-center justify-center rounded-full bg-white border border-blue-200 shadow-lg hover:shadow-xl hover:bg-blue-600 hover:border-blue-600 text-slate-700 hover:text-white transition-all duration-300 hover:scale-110 group"
              >
                <ChevronLeft className="h-4 w-4 group-hover:-translate-x-0.5 transition-transform" />
              </button>
              <button
                onClick={goNext}
                aria-label="Next testimonials"
                className="hidden md:flex absolute -right-3 lg:-right-5 top-1/2 -translate-y-1/2 z-20 h-9 w-9 items-center justify-center rounded-full bg-white border border-blue-200 shadow-lg hover:shadow-xl hover:bg-blue-600 hover:border-blue-600 text-slate-700 hover:text-white transition-all duration-300 hover:scale-110 group"
              >
                <ChevronRight className="h-4 w-4 group-hover:translate-x-0.5 transition-transform" />
              </button>
            </>
          )}

          <AnimatePresence mode="wait">
            <motion.div
              key={currentSlide}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -18 }}
              transition={{ duration: 0.35, ease: "easeInOut" }}
              className="grid grid-cols-1 md:grid-cols-3 md:grid-rows-2 gap-4 md:gap-5 h-auto md:h-[360px]"
            >
              {/* ===== 1 ITEM: Featured only, spans full grid ===== */}
              {itemCount === 1 && featured && (
                <div className="md:col-span-3 md:row-span-2 min-h-[220px] md:min-h-0">
                  <FeaturedCard item={featured.item} imageUrl={featured.imageUrl} />
                </div>
              )}

              {/* ===== 2 ITEMS: Featured + 1 side card ===== */}
              {itemCount === 2 && (
                <>
                  {featured && (
                    <div className="md:col-span-2 md:row-span-2 min-h-[220px] md:min-h-0">
                      <FeaturedCard item={featured.item} imageUrl={featured.imageUrl} />
                    </div>
                  )}
                  {compact1 && (
                    <div className="md:row-span-2 min-h-[220px] md:min-h-0">
                      <CompactCard item={compact1.item} imageUrl={compact1.imageUrl} />
                    </div>
                  )}
                </>
              )}

              {/* ===== 3 ITEMS: Featured + 2 compact stacked ===== */}
              {itemCount === 3 && (
                <>
                  {featured && (
                    <div className="md:col-span-2 md:row-span-2 min-h-[220px] md:min-h-0">
                      <FeaturedCard item={featured.item} imageUrl={featured.imageUrl} />
                    </div>
                  )}
                  {compact1 && (
                    <div className="min-h-[130px] md:min-h-0">
                      <CompactCard item={compact1.item} imageUrl={compact1.imageUrl} />
                    </div>
                  )}
                  {compact2 && (
                    <div className="min-h-[130px] md:min-h-0">
                      <CompactCard item={compact2.item} imageUrl={compact2.imageUrl} />
                    </div>
                  )}
                </>
              )}

              {/* ===== 4 ITEMS: Full bento layout ===== */}
              {itemCount === 4 && (
                <>
                  {featured && (
                    <div className="md:row-span-2 min-h-[220px] md:min-h-0">
                      <FeaturedCard item={featured.item} imageUrl={featured.imageUrl} />
                    </div>
                  )}
                  {compact1 && (
                    <div className="min-h-[130px] md:min-h-0">
                      <CompactCard item={compact1.item} imageUrl={compact1.imageUrl} />
                    </div>
                  )}
                  {compact2 && (
                    <div className="min-h-[130px] md:min-h-0">
                      <CompactCard item={compact2.item} imageUrl={compact2.imageUrl} />
                    </div>
                  )}
                  {wide1 && (
                    <div className="md:col-span-2 min-h-[140px] md:min-h-0">
                      <WideCard item={wide1.item} imageUrl={wide1.imageUrl} />
                    </div>
                  )}
                </>
              )}
            </motion.div>
          </AnimatePresence>

          {/* Dots + Mobile arrows */}
          {showControls && (
            <div className="flex items-center justify-center gap-3 mt-6">
              <button
                onClick={goPrev}
                aria-label="Previous"
                className="md:hidden h-8 w-8 flex items-center justify-center rounded-full bg-white border border-blue-200 shadow-md text-slate-700 hover:bg-blue-600 hover:text-white hover:border-blue-600 transition-all"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>

              <div className="flex items-center gap-1.5">
                {Array.from({ length: totalSlides }).map((_, i) => (
                  <button
                    key={i}
                    onClick={() => goToSlide(i)}
                    aria-label={`Go to testimonial slide ${i + 1}`}
                    className={`transition-all duration-300 rounded-full ${
                      i === currentSlide
                        ? "w-6 h-2 bg-gradient-to-r from-blue-600 to-cyan-400"
                        : "w-2 h-2 bg-blue-200 hover:bg-blue-400"
                    }`}
                  />
                ))}
              </div>

              <button
                onClick={goNext}
                aria-label="Next"
                className="md:hidden h-8 w-8 flex items-center justify-center rounded-full bg-white border border-blue-200 shadow-md text-slate-700 hover:bg-blue-600 hover:text-white hover:border-blue-600 transition-all"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          )}
        </div>

        {/* Trust Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mt-8 pt-5 border-t border-blue-200/60 grid grid-cols-4 gap-3 md:gap-4"
        >
          {TRUST_STATS.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08, type: "spring" }}
              className="text-center group cursor-default"
            >
              <div className="text-base sm:text-lg md:text-xl font-extrabold font-outfit text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-500 group-hover:scale-110 transition-transform duration-300 inline-block">
                {stat.value}
              </div>
              <div className="text-[9px] md:text-[10px] font-semibold text-slate-500 mt-0.5 tracking-wider uppercase leading-tight">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}