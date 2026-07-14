"use client";

import { useState } from "react";
import Image from "next/image";
import { Quote, Star, Sparkles } from "lucide-react";
import { motion } from "framer-motion";
import { getApiBase } from "@/utils/api";

interface Testimonial {
  _id: string;
  author: string;
  authorPost: string;
  image?: string;
  title: string;
  description: string;
  createdAt?: string;
  updatedAt?: string;
}

interface TestimonialsProps {
  initialTestimonials: Testimonial[];
}

export default function Testimonials({ initialTestimonials }: TestimonialsProps) {
  const [testimonials] = useState<Testimonial[]>(initialTestimonials);

  // Helper to resolve absolute image URL from the API backend
  const getImageUrl = (imagePath?: string) => {
    if (!imagePath) return null;
    if (imagePath.startsWith("http://") || imagePath.startsWith("https://")) {
      return imagePath;
    }
    const cleanPath = imagePath.startsWith("/") ? imagePath.slice(1) : imagePath;
    return `${getApiBase()}/${cleanPath}`;
  };

  // Helper to get initials for the avatar fallback
  const getInitials = (name: string) => {
    if (!name) return "U";
    return name
      .split(" ")
      .map((n) => n[0])
      .slice(0, 2)
      .join("")
      .toUpperCase();
  };

  // If there are no testimonials in the database, we render high-quality fallback cards
  const displayTestimonials = testimonials.length > 0 ? testimonials : [
    {
      _id: "fb-1",
      author: "Alex Morgan",
      authorPost: "Founder, FanZone Sports",
      title: "Highly Scalable Solution",
      description: "Working with this team was a game-changer. They built a custom fantasy app that handles over 50,000 active users concurrently during live match hours without any lag. Their API scoring engine is exceptionally fast.",
    },
    {
      _id: "fb-2",
      author: "Sarah Jenkins",
      authorPost: "Product Head, DraftKings Partner",
      title: "Excellent Scoping & UI Design",
      description: "Their software scoping blueprints were precise, and the final UI design was absolutely stunning. The gamified onboarding flow has significantly boosted our user retention rates by 35% compared to our previous version.",
    },
    {
      _id: "fb-3",
      author: "Charles Vincent",
      authorPost: "Operations Director, CricketLeagues Ltd",
      title: "Flawless API Integration",
      description: "The live score data feed integration is seamless. We support multiple matches and tournaments, and the system automatically updates user scores and wallet payouts. High quality coding and professional support.",
    }
  ];

  return (
    <section className="py-20 md:py-28 bg-slate-950 relative overflow-hidden" id="testimonials">
      {/* Background radial gradient highlights */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-brand-indigo/5 rounded-full blur-[160px] pointer-events-none" />
      <div className="absolute top-0 right-10 w-[300px] h-[300px] bg-brand-violet/10 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-0 left-10 w-[300px] h-[300px] bg-brand-cyan/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* Header Title section */}
        <div className="text-center max-w-3xl mx-auto mb-16 md:mb-20">
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-950/60 border border-indigo-900/60 text-xs font-bold text-brand-indigo mb-6"
          >
            <Sparkles className="h-3.5 w-3.5" /> Client Reviews
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="font-outfit text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-white leading-tight"
          >
            What Our Clients <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-indigo via-brand-violet to-brand-cyan">Say About Us</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-slate-400 mt-4 text-sm sm:text-base leading-relaxed font-normal"
          >
            Hear from startup founders, product directors, and sports platform operators who have launched scalable applications using our services.
          </motion.p>
        </div>

        {/* Testimonials Card Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {displayTestimonials.map((item, idx) => {
            const imageUrl = getImageUrl(item.image);

            return (
              <motion.div
                key={item._id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ type: "spring", stiffness: 60, damping: 15, delay: idx * 0.1 }}
                className="group relative flex flex-col justify-between bg-slate-900/40 backdrop-blur-sm border border-slate-800/80 hover:border-brand-indigo/30 hover:bg-slate-900/70 p-8 rounded-3xl transition-all duration-300 shadow-[0_10px_30px_rgba(0,0,0,0.04)]"
              >
                {/* Decorative glow and quotes icon */}
                <div className="absolute top-6 right-8 text-brand-indigo/10 group-hover:text-brand-indigo/20 group-hover:scale-105 transition-all duration-300">
                  <Quote className="h-10 w-10 stroke-[2.5]" />
                </div>

                <div className="space-y-4">
                  {/* Star Ratings */}
                  <div className="flex gap-1 text-amber-500">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="h-3.5 w-3.5 fill-current" />
                    ))}
                  </div>

                  <div className="space-y-2">
                    <h3 className="font-outfit text-sm font-extrabold text-white group-hover:text-brand-indigo transition-colors duration-300 uppercase tracking-wider">
                      {item.title}
                    </h3>
                    <p className="text-slate-400 text-xs sm:text-sm font-medium leading-relaxed">
                      "{item.description}"
                    </p>
                  </div>
                </div>

                {/* Author Info */}
                <div className="flex items-center gap-3.5 pt-6 border-t border-slate-800/60 mt-6">
                  {imageUrl ? (
                    <div className="h-11 w-11 rounded-full overflow-hidden relative border border-slate-800 shrink-0">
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
                    // Initials Avatar Gradient fallback
                    <div className="h-11 w-11 rounded-full bg-gradient-to-tr from-brand-indigo to-brand-violet flex items-center justify-center text-xs font-black text-white shrink-0 shadow-md">
                      {getInitials(item.author)}
                    </div>
                  )}

                  <div className="space-y-0.5 truncate">
                    <h4 className="font-outfit text-xs font-bold text-white tracking-wide">
                      {item.author}
                    </h4>
                    <p className="text-[10px] text-slate-500 font-medium tracking-wide truncate">
                      {item.authorPost}
                    </p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
