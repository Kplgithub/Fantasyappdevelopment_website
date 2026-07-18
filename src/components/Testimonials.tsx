"use client";

import { useState, useRef, useEffect, useMemo, useCallback } from "react";
import Image from "next/image";
import { Quote, Star, Sparkles, Award, ChevronLeft, ChevronRight } from "lucide-react";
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
    authorPost: "Product Head, DraftKings Partner",
    title: "Excellent Scoping & UI Design",
    description:
      "Their software scoping blueprints were precise, and the final UI design was absolutely stunning. The gamified onboarding flow has significantly boosted our user retention rates by 35%.",
    rate: "5",
  },
  {
    _id: "fb-3",
    author: "Charles Vincent",
    authorPost: "Operations Director, CricketLeagues Ltd",
    title: "Flawless API Integration",
    description:
      "The live score data feed integration is seamless. We support multiple matches and tournaments, and the system automatically updates user scores and wallet payouts.",
    rate: "5",
  },
];

const TRUST_STATS = [
  { value: "400+", label: "Happy Clients" },
  { value: "4.9/5", label: "Average Rating" },
  { value: "98%", label: "Retention Rate" },
  { value: "<100ms", label: "Latency" },
] as const;

const parseRating = (testimonial: Testimonial): number => {
  const raw = testimonial.rate || testimonial.review;
  const num = raw ? parseInt(raw, 10) : NaN;
  if (isNaN(num) || num < 1) return 5;
  return Math.min(Math.max(num, 1), 5);
};

const getInitials = (name: string): string => {
  if (!name) return "U";
  return name.split(" ").map((n) => n[0]).slice(0, 2).join("").toUpperCase();
};

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex gap-0.5" aria-label={`${rating} out of 5 stars`}>
      {[...Array(5)].map((_, i) => (
        <Star
          key={i}
          className={`h-3 w-3 ${
            i < rating ? "fill-amber-400 text-amber-400" : "fill-slate-200 text-slate-200"
          }`}
        />
      ))}
    </div>
  );
}

function TestimonialCard({
  item,
  imageUrl,
}: {
  item: Testimonial;
  imageUrl: string | null;
}) {
  const rating = parseRating(item);

  return (
    <div className="group relative h-full">
      <div className="absolute -inset-[1px] rounded-xl bg-gradient-to-br from-blue-600 via-blue-500 to-cyan-400 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

      <div className="relative flex flex-col h-full bg-white border border-blue-200/70 p-4 rounded-xl shadow-[0_4px_15px_rgba(15,23,42,0.04)] group-hover:shadow-[0_12px_35px_rgba(37,99,235,0.12)] transition-all duration-500 overflow-hidden">
        {/* Corner gradient */}
        <div className="absolute -top-12 -right-12 w-28 h-28 bg-gradient-to-br from-blue-500/10 to-cyan-400/5 rounded-full blur-2xl pointer-events-none" />

        {/* Quote icon */}
        <div className="absolute top-2.5 right-2.5 text-blue-600/20 group-hover:text-blue-600/40 transition-all duration-500 group-hover:scale-110 group-hover:-rotate-6">
          <Quote className="h-6 w-6 stroke-[2.5]" />
        </div>

        {/* Rating */}
        <div className="relative mb-1.5">
          <StarRating rating={rating} />
        </div>

        {/* Title */}
        <h3 className="relative font-outfit text-[11px] font-extrabold text-slate-900 group-hover:text-blue-600 transition-colors duration-300 uppercase tracking-wide mb-1.5 pr-7 line-clamp-1">
          {item.title}
        </h3>

        {/* Description */}
        <p className="relative text-slate-600 text-xs leading-relaxed flex-1 line-clamp-3 mb-3">
          &ldquo;{item.description}&rdquo;
        </p>

        {/* Author */}
        <div className="relative flex items-center gap-2 pt-2.5 border-t border-blue-100">
          {imageUrl ? (
            <div className="h-8 w-8 rounded-full overflow-hidden relative ring-2 ring-white shadow-md shrink-0 bg-gradient-to-br from-blue-100 to-cyan-100">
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
            <div className="h-8 w-8 rounded-full bg-gradient-to-tr from-blue-600 via-blue-500 to-cyan-400 flex items-center justify-center text-[10px] font-black text-white shadow-md ring-2 ring-white shrink-0">
              {getInitials(item.author)}
            </div>
          )}

          <div className="flex-1 min-w-0">
            <h4 className="font-outfit text-[11px] font-bold text-slate-900 truncate flex items-center gap-1">
              {item.author}
              <Award className="h-2.5 w-2.5 text-blue-500 shrink-0" />
            </h4>
            <p className="text-[10px] text-slate-500 font-medium truncate leading-tight">
              {item.authorPost}
            </p>
          </div>
        </div>

        {/* Bottom accent */}
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 h-[2px] w-0 group-hover:w-3/4 bg-gradient-to-r from-blue-600 via-blue-500 to-cyan-400 rounded-t-full transition-all duration-500" />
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

  const [currentPage, setCurrentPage] = useState(0);
  const [itemsPerPage, setItemsPerPage] = useState(3);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    const updateItemsPerPage = () => {
      if (window.innerWidth < 768) setItemsPerPage(1);
      else if (window.innerWidth < 1024) setItemsPerPage(2);
      else setItemsPerPage(3);
    };
    updateItemsPerPage();
    window.addEventListener("resize", updateItemsPerPage);
    return () => window.removeEventListener("resize", updateItemsPerPage);
  }, []);

  const totalPages = Math.ceil(testimonialsWithImages.length / itemsPerPage);

  useEffect(() => {
    if (currentPage >= totalPages) setCurrentPage(0);
  }, [totalPages, currentPage]);

  const currentItems = useMemo(() => {
    const start = currentPage * itemsPerPage;
    return testimonialsWithImages.slice(start, start + itemsPerPage);
  }, [currentPage, itemsPerPage, testimonialsWithImages]);

  const goToPage = useCallback(
    (page: number) => {
      setCurrentPage(((page % totalPages) + totalPages) % totalPages);
    },
    [totalPages]
  );

  const goNext = useCallback(() => goToPage(currentPage + 1), [currentPage, goToPage]);
  const goPrev = useCallback(() => goToPage(currentPage - 1), [currentPage, goToPage]);

  useEffect(() => {
    if (isPaused || totalPages <= 1) return;
    const interval = setInterval(() => goNext(), 6000);
    return () => clearInterval(interval);
  }, [goNext, isPaused, totalPages]);

  const showControls = totalPages > 1;

  return (
    <section
      className="py-8 md:py-10 bg-[#f0f4ff] relative overflow-hidden border-y border-blue-200/60"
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
        {/* Header - Compact */}
        <div className="text-center max-w-2xl mx-auto mb-5 md:mb-6">
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.9 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border border-blue-200 text-[11px] font-bold text-blue-600 mb-2.5 shadow-sm shadow-blue-500/10"
          >
            <Sparkles className="h-3 w-3" />
            <span>Client Reviews</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="font-outfit text-xl sm:text-2xl md:text-3xl font-extrabold tracking-tight text-slate-900 leading-tight"
          >
            What Our Clients{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-blue-500 to-cyan-400">
              Say About Us
            </span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.15 }}
            className="text-slate-600 mt-1.5 text-xs sm:text-sm leading-relaxed max-w-xl mx-auto"
          >
            Hear from founders and product directors who have launched scalable applications with us.
          </motion.p>
        </div>

        {/* Slider */}
        <div
          className="relative"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          {showControls && (
            <>
              <button
                onClick={goPrev}
                aria-label="Previous testimonials"
                className="hidden md:flex absolute -left-3 lg:-left-5 top-1/2 -translate-y-1/2 z-20 h-10 w-10 items-center justify-center rounded-full bg-white border border-blue-200 shadow-lg hover:shadow-xl hover:bg-blue-600 hover:border-blue-600 text-slate-700 hover:text-white transition-all duration-300 hover:scale-110 group"
              >
                <ChevronLeft className="h-4 w-4 group-hover:-translate-x-0.5 transition-transform" />
              </button>
              <button
                onClick={goNext}
                aria-label="Next testimonials"
                className="hidden md:flex absolute -right-3 lg:-right-5 top-1/2 -translate-y-1/2 z-20 h-10 w-10 items-center justify-center rounded-full bg-white border border-blue-200 shadow-lg hover:shadow-xl hover:bg-blue-600 hover:border-blue-600 text-slate-700 hover:text-white transition-all duration-300 hover:scale-110 group"
              >
                <ChevronRight className="h-4 w-4 group-hover:translate-x-0.5 transition-transform" />
              </button>
            </>
          )}

          <div className="overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentPage}
                initial={{ opacity: 0, x: 40 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -40 }}
                transition={{ duration: 0.4, ease: "easeInOut" }}
                className={`grid gap-4 ${
                  itemsPerPage === 1
                    ? "grid-cols-1"
                    : itemsPerPage === 2
                    ? "grid-cols-2"
                    : "grid-cols-3"
                }`}
              >
                {currentItems.map(({ item, imageUrl }) => (
                  <TestimonialCard key={item._id} item={item} imageUrl={imageUrl} />
                ))}
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Dots + Mobile arrows */}
          {showControls && (
            <div className="flex items-center justify-center gap-3 mt-4">
              <button
                onClick={goPrev}
                aria-label="Previous"
                className="md:hidden h-8 w-8 flex items-center justify-center rounded-full bg-white border border-blue-200 shadow-md text-slate-700 hover:bg-blue-600 hover:text-white hover:border-blue-600 transition-all"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>

              <div className="flex items-center gap-1.5">
                {Array.from({ length: totalPages }).map((_, i) => (
                  <button
                    key={i}
                    onClick={() => goToPage(i)}
                    aria-label={`Go to page ${i + 1}`}
                    className={`transition-all duration-300 rounded-full ${
                      i === currentPage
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

        {/* Trust Stats - Compact */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mt-5 pt-4 border-t border-blue-200/60 grid grid-cols-4 gap-3 md:gap-4"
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