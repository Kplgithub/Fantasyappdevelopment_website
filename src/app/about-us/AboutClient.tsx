"use client";

import { getApiBase } from "@/utils/api";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  Target,
  Eye,
  Heart,
  Zap,
  Shield,
  Users,
  TrendingUp,
  Award,
  Sparkles,
  Rocket,
  Globe,
  Star,
  Quote,
  ChevronRight,
  BarChart3,
  Code2,
  Palette,
  Trophy,
  Flame,
  Cpu,
  Medal,
  Loader2,
} from "lucide-react";

/* ─── Types ─────────────────────────────────────────────── */
export interface Testimonial {
  _id: string;
  author: string;
  authorPost: string;
  image: string;
  title: string;
  description: string;
  createdAt: string;
  updatedAt: string;
}

interface TestimonialsApiResponse {
  status: boolean;
  success: boolean;
  data: Testimonial[];
}

/* ─── Constants ─────────────────────────────────────────── */

const stats = [
  { value: "5M+", label: "Active Users", icon: Users },
  { value: "10K+", label: "Matches Powered", icon: Trophy },
  { value: "50+", label: "Global Clients", icon: Globe },
  { value: "99.9%", label: "Uptime SLA", icon: Shield },
];

const values = [
  {
    icon: Zap,
    title: "Speed Without Compromise",
    desc: "Every millisecond matters in fantasy sports. We build for real-time performance, so your users never wait.",
  },
  {
    icon: Shield,
    title: "Security by Default",
    desc: "Bank-grade encryption, secure wallets, and regulatory compliance — trust is engineered into every feature.",
  },
  {
    icon: Users,
    title: "User-First Design",
    desc: "We obsess over the player experience. Clean interfaces, intuitive flows, and delight in every interaction.",
  },
  {
    icon: TrendingUp,
    title: "Built to Scale",
    desc: "From 100 users to 10 million — our architecture handles peak traffic during championship finals with ease.",
  },
];

const journey = [
  {
    year: "2019",
    title: "The Beginning",
    desc: "Founded with a single vision — make fantasy sports platform development accessible to everyone.",
    icon: Rocket,
  },
  {
    year: "2020",
    title: "First 1M Users",
    desc: "Our early cricket platform crossed 1M active users during the IPL season — proving our tech works at scale.",
    icon: Flame,
  },
  {
    year: "2022",
    title: "Multi-Sport Expansion",
    desc: "Launched full-stack solutions across football, basketball, kabaddi, and 10+ other sports globally.",
    icon: Globe,
  },
  {
    year: "2024",
    title: "Enterprise & Beyond",
    desc: "Trusted by 50+ enterprise clients across 12 countries. Powering the next generation of fantasy platforms.",
    icon: Award,
  },
];

const capabilities = [
  { name: "Custom Fantasy App Development", icon: Code2 },
  { name: "White-Label Platform Solutions", icon: Palette },
  { name: "Real-Time Score Integrations", icon: BarChart3 },
  { name: "Secure Payment Gateways", icon: Shield },
  { name: "Admin & Analytics Dashboards", icon: TrendingUp },
  { name: "Cross-Platform Deployment", icon: Globe },
  { name: "Post-Launch Support & Scaling", icon: Cpu },
  { name: "Regulatory Compliance Consulting", icon: Medal },
];

/* ─── Skeleton Card ─────────────────────────────────────── */
function TestimonialSkeleton() {
  return (
    <div className="relative bg-slate-50 rounded-3xl p-8 border border-slate-200 animate-pulse">
      <div className="flex mb-4 gap-1">
        {[...Array(5)].map((_, i) => (
          <div key={i} className="h-5 w-5 rounded bg-slate-200" />
        ))}
      </div>
      {/* title */}
      <div className="h-5 w-3/4 rounded bg-slate-200 mb-3" />
      {/* description */}
      <div className="space-y-2 mb-6">
        <div className="h-4 w-full rounded bg-slate-200" />
        <div className="h-4 w-5/6 rounded bg-slate-200" />
        <div className="h-4 w-4/6 rounded bg-slate-200" />
      </div>
      <div className="flex items-center gap-3 pt-4 border-t border-slate-200">
        <div className="h-10 w-10 rounded-full bg-slate-200" />
        <div className="space-y-2">
          <div className="h-4 w-24 rounded bg-slate-200" />
          <div className="h-3 w-16 rounded bg-slate-200" />
        </div>
      </div>
    </div>
  );
}

/* ─── Testimonial Card ──────────────────────────────────── */
function TestimonialCard({
  testimonial,
  index,
}: {
  testimonial: Testimonial;
  index: number;
}) {
  const initials = testimonial.author
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase();

  const imageUrl = testimonial.image
    ? testimonial.image.startsWith("http://") || testimonial.image.startsWith("https://")
      ? testimonial.image
      : `${getApiBase()}/${testimonial.image.replace(/^\/+/, "")}`
    : null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
      whileHover={{ y: -8 }}
      className="relative bg-slate-50 rounded-3xl p-8 border border-slate-200 hover:border-brand-indigo/30 hover:bg-white hover:shadow-xl transition-all duration-300 flex flex-col"
    >
      {/* Decorative quote icon */}
      <Quote className="absolute top-6 right-6 h-10 w-10 text-brand-indigo/15" />

      {/* Star rating — static 5 stars; adjust if API returns rating */}
      <div className="flex mb-4">
        {[...Array(5)].map((_, j) => (
          <Star key={j} className="h-5 w-5 fill-amber-400 text-amber-400" />
        ))}
      </div>

      {/* Title */}
      {testimonial.title && (
        <h4 className="font-outfit font-bold text-slate-900 text-lg mb-3 pr-8">
          {testimonial.title}
        </h4>
      )}

      {/* Description */}
      <p className="text-slate-700 leading-relaxed mb-6 flex-1">
        &quot;{testimonial.description}&quot;
      </p>

      {/* Author row */}
      <div className="flex items-center gap-3 pt-4 border-t border-slate-200">
        {/* Avatar — image or initials fallback */}
        <div className="relative h-10 w-10 rounded-full overflow-hidden flex-shrink-0 bg-brand-indigo">
          {imageUrl ? (
            <Image
              src={imageUrl}
              alt={testimonial.author}
              fill
              sizes="40px"
              className="object-cover"
              onError={(e) => {
                // hide broken image, show initials underneath
                (e.currentTarget as HTMLImageElement).style.display = "none";
              }}
            />
          ) : null}
          {/* Initials always rendered below image (visible on error / no image) */}
          <span className="absolute inset-0 flex items-center justify-center text-white font-bold text-sm">
            {initials}
          </span>
        </div>

        <div>
          <div className="font-semibold text-slate-900">{testimonial.author}</div>
          <div className="text-sm text-slate-500">{testimonial.authorPost}</div>
        </div>
      </div>
    </motion.div>
  );
}

/* ─── Main Page ─────────────────────────────────────────── */
export default function AboutClient({
  initialTestimonials = [],
}: {
  initialTestimonials?: Testimonial[];
}) {
  /* ── Testimonials state ── */
  const hasInitialTestimonials = initialTestimonials.length > 0;
  const [testimonials, setTestimonials] = useState<Testimonial[]>(initialTestimonials);
  const [testimonialsLoading, setTestimonialsLoading] = useState(!hasInitialTestimonials);
  const [testimonialsError, setTestimonialsError] = useState<string | null>(null);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, []);

  useEffect(() => {
    if (hasInitialTestimonials) return;
    const controller = new AbortController();

    async function fetchTestimonials() {
      try {
        setTestimonialsLoading(true);
        setTestimonialsError(null);

        const res = await fetch(`${getApiBase()}/testimonials`, {
          signal: controller.signal,
        });

        if (!res.ok) {
          throw new Error(`Request failed with status ${res.status}`);
        }

        const json: TestimonialsApiResponse = await res.json();

        if (json.success && Array.isArray(json.data)) {
          setTestimonials(json.data);
        } else {
          throw new Error("Unexpected response shape from testimonials API.");
        }
      } catch (err) {
        if ((err as Error).name === "AbortError") return; // component unmounted
        setTestimonialsError(
          (err as Error).message || "Failed to load testimonials."
        );
      } finally {
        setTestimonialsLoading(false);
      }
    }

    fetchTestimonials();

    return () => controller.abort();
  }, [hasInitialTestimonials]);

  return (
    <main className="bg-white overflow-x-hidden">

      {/* ═══════════════════════════════════════════════════════
          1. HERO SECTION
      ═══════════════════════════════════════════════════════ */}
      <section className="relative min-h-[85vh] flex items-center bg-gradient-to-b from-slate-50 via-white to-white overflow-hidden">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -right-40 w-96 h-96 bg-brand-indigo/10 rounded-full blur-3xl" />
          <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-brand-cyan/10 rounded-full blur-3xl" />
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#0f172a05_1px,transparent_1px),linear-gradient(to_bottom,#0f172a05_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full py-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-5xl mx-auto"
          >
            <h1 className="font-outfit text-5xl sm:text-6xl lg:text-7xl font-extrabold text-slate-900 tracking-tight leading-[1.1]">
              We build the platforms that{" "}
              <span className="relative inline-block">
                <span className="relative z-10 text-brand-indigo">
                  power fantasy sports.
                </span>
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: "100%" }}
                  transition={{ delay: 0.5, duration: 0.8 }}
                  className="absolute bottom-1 left-0 h-3 bg-brand-indigo/15 -z-0 rounded-full"
                />
              </span>
            </h1>

            <p className="text-xl text-slate-600 mt-8 leading-relaxed max-w-3xl mx-auto">
              A team of passionate engineers, designers, and sports enthusiasts
              on a mission to help entrepreneurs and enterprises launch
              world-class fantasy platforms — faster, safer, and smarter.
            </p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="mt-10 flex flex-col sm:flex-row justify-center gap-4"
            >
              <Link
                href="/contact"
                className="group px-8 py-4 rounded-full text-base font-semibold text-white bg-brand-indigo hover:bg-slate-900 transition-all duration-300 flex items-center justify-center gap-2 shadow-lg shadow-brand-indigo/25"
              >
                Work With Us
                <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                href="/portfolio"
                className="group px-8 py-4 rounded-full text-base font-semibold text-slate-700 border-2 border-slate-200 hover:border-slate-400 hover:bg-slate-50 transition-all duration-300 flex items-center justify-center gap-2"
              >
                View Our Work
                <ChevronRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </motion.div>
          </motion.div>

          {/* Stats bar */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-6 max-w-5xl mx-auto"
          >
            {stats.map((stat, i) => {
              const Icon = stat.icon;
              return (
                <motion.div
                  key={i}
                  whileHover={{ y: -4 }}
                  className="group relative bg-white rounded-2xl p-6 border border-slate-200 shadow-sm hover:shadow-lg hover:border-brand-indigo/30 transition-all duration-300"
                >
                  <div className="relative">
                    <div className="inline-flex p-2.5 rounded-xl bg-brand-indigo/10 text-brand-indigo mb-3 group-hover:bg-brand-indigo group-hover:text-white transition-colors duration-300">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div className="font-outfit text-3xl md:text-4xl font-extrabold text-slate-900 leading-none">
                      {stat.value}
                    </div>
                    <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider mt-2">
                      {stat.label}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════
          2. OUR STORY
      ═══════════════════════════════════════════════════════ */}
      <section className="py-24 bg-white relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">

            <div className="lg:col-span-5 space-y-8">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-brand-indigo/20 bg-brand-indigo/5 text-xs font-semibold text-brand-indigo">
                  <span className="h-1.5 w-1.5 rounded-full bg-brand-indigo" />
                  Our Story
                </span>
                <h2 className="font-outfit text-4xl sm:text-5xl font-extrabold text-slate-900 tracking-tight leading-[1.15] mt-4">
                  Born from a love of{" "}
                  <span className="text-brand-indigo">sports & code.</span>
                </h2>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                className="relative p-8 bg-slate-50 rounded-3xl border border-slate-200 border-l-4 border-l-brand-indigo"
              >
                <Quote className="absolute top-4 right-4 h-8 w-8 text-slate-300" />
                <p className="text-lg font-medium text-slate-700 leading-relaxed relative z-10">
                  &quot;Our mission is simple: give every visionary the tools to
                  build the next great fantasy sports experience, without the
                  technical headaches.&quot;
                </p>
                <div className="mt-4 flex items-center gap-3">
                  <div className="h-8 w-8 rounded-full bg-brand-indigo flex items-center justify-center">
                    <Rocket className="h-4 w-4 text-white" />
                  </div>
                  <span className="text-sm font-semibold text-slate-700">
                    — Our founding team
                  </span>
                </div>
              </motion.div>
            </div>

            <div className="lg:col-span-7 space-y-6">
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="space-y-6 text-slate-600 leading-relaxed text-lg"
              >
                <p className="font-medium text-slate-800">
                  It started with a simple question back in 2019:{" "}
                  <em className="text-brand-indigo not-italic font-semibold">
                    &quot;Why is it so hard to launch a reliable fantasy sports
                    platform?&quot;
                  </em>
                </p>
                <p>
                  We watched countless entrepreneurs and businesses get stuck in
                  development hell for months — wrestling with unreliable score
                  APIs, complex payment gateway integrations, and architecture
                  that would crash during major tournaments. The barrier to
                  entry was simply too high.
                </p>
                <p>
                  We knew the tech. We knew the sports. So we built the
                  platform we wished existed. One that eliminates the heavy
                  lifting, integrates the best data providers natively, and lets
                  you go from idea to launch in weeks, not years.
                </p>
                <p className="font-medium text-slate-800">
                  Today, we&apos;re proud to power some of the fastest-growing
                  fantasy platforms across cricket, football, basketball, and
                  beyond.
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 }}
                className="flex flex-wrap items-center gap-6 pt-6 border-t border-slate-200"
              >
                <div className="flex items-center gap-4">
                  <div className="h-14 w-14 rounded-2xl bg-brand-indigo flex items-center justify-center text-white shadow-md">
                    <Rocket className="h-7 w-7" />
                  </div>
                  <div>
                    <div className="font-outfit font-bold text-slate-900 text-lg">
                      Since 2019
                    </div>
                    <div className="text-sm text-slate-500 font-medium">
                      Powering fantasy dreams globally
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <Star
                      key={i}
                      className="h-5 w-5 fill-amber-400 text-amber-400"
                    />
                  ))}
                  <span className="text-sm font-semibold text-slate-700 ml-1">
                    4.9/5
                  </span>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════
          3. MISSION, VISION, VALUES
      ═══════════════════════════════════════════════════════ */}
      <section className="py-24 bg-slate-50 relative border-y border-slate-200">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#0f172a03_1px,transparent_1px),linear-gradient(to_bottom,#0f172a03_1px,transparent_1px)] bg-[size:4rem_4rem]" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center max-w-3xl mx-auto mb-16"
          >
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-brand-indigo/20 bg-white text-xs font-semibold text-brand-indigo">
              What Drives Us
            </span>
            <h2 className="font-outfit text-4xl sm:text-5xl font-extrabold text-slate-900 tracking-tight mt-4 leading-[1.15]">
              Mission, vision & the{" "}
              <span className="text-brand-indigo">values that guide us.</span>
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-20">
            {[
              {
                icon: Target,
                title: "Our Mission",
                desc: "To democratize fantasy sports platform development — making world-class tech accessible to entrepreneurs of every size.",
              },
              {
                icon: Eye,
                title: "Our Vision",
                desc: "A world where launching a fantasy sports platform is as easy as launching a website — powerful, fast, and beautiful.",
              },
              {
                icon: Heart,
                title: "Our Purpose",
                desc: "We exist to fuel the next generation of sports experiences — connecting fans, players, and platforms across the globe.",
              },
            ].map((item, i) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  whileHover={{ y: -8 }}
                  className="group relative bg-white rounded-3xl p-8 border border-slate-200 shadow-sm hover:shadow-2xl hover:border-brand-indigo/30 transition-all duration-500 overflow-hidden"
                >
                  <div className="absolute top-0 left-0 right-0 h-1 bg-brand-indigo scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
                  <div className="inline-flex p-4 rounded-2xl bg-brand-indigo/10 text-brand-indigo mb-5 group-hover:bg-brand-indigo group-hover:text-white group-hover:scale-110 group-hover:-rotate-3 transition-all duration-300">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="font-outfit text-xl font-bold text-slate-900 mb-3">
                    {item.title}
                  </h3>
                  <p className="text-slate-600 leading-relaxed">{item.desc}</p>
                </motion.div>
              );
            })}
          </div>

          <div className="text-center max-w-2xl mx-auto mb-12">
            <div className="text-xs font-mono text-brand-indigo/70 uppercase tracking-[0.3em] mb-3">
              — Core Values
            </div>
            <h3 className="font-outfit text-3xl font-bold text-slate-900">
              The values behind every line of code.
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((v, i) => {
              const Icon = v.icon;
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.08 }}
                  whileHover={{ y: -4 }}
                  className="group relative bg-white rounded-2xl p-6 border border-slate-200 shadow-sm hover:shadow-xl hover:border-brand-indigo/30 transition-all duration-300"
                >
                  <div className="inline-flex p-3 rounded-xl bg-slate-100 text-slate-700 mb-4 group-hover:bg-brand-indigo group-hover:text-white group-hover:scale-110 transition-all duration-300">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h4 className="font-outfit font-bold text-slate-900 mb-2">
                    {v.title}
                  </h4>
                  <p className="text-slate-600 text-sm leading-relaxed">
                    {v.desc}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════
          4. OUR JOURNEY
      ═══════════════════════════════════════════════════════ */}
      <section className="py-24 bg-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center max-w-3xl mx-auto mb-16"
          >
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-brand-indigo/20 bg-brand-indigo/5 text-xs font-semibold text-brand-indigo">
              Our Journey
            </span>
            <h2 className="font-outfit text-4xl sm:text-5xl font-extrabold text-slate-900 tracking-tight mt-4 leading-[1.15]">
              From a small idea to a{" "}
              <span className="text-brand-indigo">global platform partner.</span>
            </h2>
          </motion.div>

          <div className="relative max-w-4xl mx-auto">
            <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-1 bg-gradient-to-b from-brand-indigo/20 via-brand-indigo/40 to-brand-indigo/20 md:-translate-x-1/2 rounded-full" />

            {journey.map((item, i) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: i % 2 === 0 ? -20 : 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  className={`relative flex items-center mb-12 last:mb-0 ${
                    i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                  }`}
                >
                  <div className="absolute left-8 md:left-1/2 h-16 w-16 rounded-full bg-brand-indigo shadow-lg shadow-brand-indigo/40 flex items-center justify-center text-white md:-translate-x-1/2 z-10">
                    <Icon className="h-6 w-6" />
                    <div className="absolute inset-0 rounded-full bg-brand-indigo animate-ping opacity-20" />
                  </div>

                  <div
                    className={`ml-24 md:ml-0 md:w-1/2 ${
                      i % 2 === 0
                        ? "md:pr-16 md:text-right"
                        : "md:pl-16"
                    }`}
                  >
                    <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm hover:shadow-xl hover:border-brand-indigo/30 transition-all duration-300 group">
                      <div className="font-mono text-sm font-bold text-brand-indigo mb-2 tracking-wider">
                        {item.year}
                      </div>
                      <h3 className="font-outfit text-xl font-bold text-slate-900 mb-2">
                        {item.title}
                      </h3>
                      <p className="text-slate-600 leading-relaxed">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════
          5. CAPABILITIES
      ═══════════════════════════════════════════════════════ */}
      <section className="py-24 bg-slate-50 relative border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">

            <div className="lg:col-span-5 space-y-6">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-brand-indigo/20 bg-white text-xs font-semibold text-brand-indigo">
                  What We Do
                </span>
                <h2 className="font-outfit text-4xl sm:text-5xl font-extrabold text-slate-900 tracking-tight leading-[1.15] mt-4">
                  End-to-end fantasy platform{" "}
                  <span className="text-brand-indigo">expertise.</span>
                </h2>
              </motion.div>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                className="text-slate-600 leading-relaxed text-lg"
              >
                We&apos;re not just developers — we&apos;re your long-term
                platform partners. From strategy and design to launch and
                scaling, we cover every step of your fantasy sports journey.
              </motion.p>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 }}
              >
                <Link
                  href="/services"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-slate-900 hover:bg-brand-indigo text-white font-semibold text-sm transition-all group"
                >
                  Explore all services
                  <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </Link>
              </motion.div>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {capabilities.map((cap, i) => {
                const Icon = cap.icon;
                return (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: i * 0.05 }}
                    whileHover={{ y: -4 }}
                    className="group flex items-center gap-4 p-5 rounded-2xl bg-white border border-slate-200 shadow-sm hover:shadow-lg hover:border-brand-indigo/30 transition-all duration-300"
                  >
                    <div className="p-3 rounded-xl bg-brand-indigo/10 text-brand-indigo group-hover:bg-brand-indigo group-hover:text-white group-hover:scale-110 transition-all duration-300">
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="font-semibold text-slate-800 text-sm">
                      {cap.name}
                    </span>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════
          6. TESTIMONIALS  ← dynamic from API
      ═══════════════════════════════════════════════════════ */}
      <section className="py-24 bg-white relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center max-w-3xl mx-auto mb-16"
          >
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-brand-indigo/20 bg-brand-indigo/5 text-xs font-semibold text-brand-indigo">
              Testimonials
            </span>
            <h2 className="font-outfit text-4xl sm:text-5xl font-extrabold text-slate-900 tracking-tight mt-4">
              What our clients{" "}
              <span className="text-brand-indigo">say about us.</span>
            </h2>
          </motion.div>

          {/* ── Loading state ── */}
          {testimonialsLoading && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
              {[...Array(2)].map((_, i) => (
                <TestimonialSkeleton key={i} />
              ))}
            </div>
          )}

          {/* ── Error state ── */}
          {!testimonialsLoading && testimonialsError && (
            <div className="flex flex-col items-center justify-center gap-4 py-16 max-w-md mx-auto text-center">
              <div className="h-14 w-14 rounded-2xl bg-red-50 border border-red-100 flex items-center justify-center">
                <Loader2 className="h-6 w-6 text-red-400" />
              </div>
              <p className="text-slate-500 text-sm leading-relaxed">
                {testimonialsError}
              </p>
              <button
                onClick={() => {
                  setTestimonialsLoading(true);
                  setTestimonialsError(null);
                  fetch("/testimonials")
                    .then((r) => r.json())
                    .then((json: TestimonialsApiResponse) => {
                      if (json.success && Array.isArray(json.data)) {
                        setTestimonials(json.data);
                      }
                    })
                    .catch((e) => setTestimonialsError(e.message))
                    .finally(() => setTestimonialsLoading(false));
                }}
                className="px-5 py-2.5 rounded-full bg-brand-indigo text-white text-sm font-semibold hover:bg-slate-900 transition-colors"
              >
                Try again
              </button>
            </div>
          )}

          {/* ── Empty state ── */}
          {!testimonialsLoading &&
            !testimonialsError &&
            testimonials.length === 0 && (
              <div className="flex flex-col items-center justify-center gap-3 py-16 text-center">
                <Quote className="h-10 w-10 text-slate-300" />
                <p className="text-slate-400 font-medium">
                  No testimonials yet. Check back soon!
                </p>
              </div>
            )}

          {/* ── Success state ── */}
          {!testimonialsLoading &&
            !testimonialsError &&
            testimonials.length > 0 && (
              <div
                className={`grid grid-cols-1 gap-8 max-w-5xl mx-auto ${
                  testimonials.length === 1
                    ? "md:grid-cols-1 max-w-2xl"
                    : testimonials.length === 2
                    ? "md:grid-cols-2"
                    : "md:grid-cols-2 lg:grid-cols-3"
                }`}
              >
                {testimonials.map((t, i) => (
                  <TestimonialCard key={t._id} testimonial={t} index={i} />
                ))}
              </div>
            )}
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════
          7. FINAL CTA
      ═══════════════════════════════════════════════════════ */}
      <section className="relative py-24 overflow-hidden bg-slate-950">
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff08_1px,transparent_1px),linear-gradient(to_bottom,#ffffff08_1px,transparent_1px)] bg-[size:3rem_3rem]" />
          <div className="absolute top-[-30%] right-[-10%] w-[600px] h-[600px] bg-brand-indigo/30 rounded-full blur-[120px]" />
          <div className="absolute bottom-[-30%] left-[-10%] w-[600px] h-[600px] bg-brand-cyan/20 rounded-full blur-[120px]" />
        </div>

        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/20 bg-white/5 text-xs font-semibold text-brand-cyan backdrop-blur-sm mb-6">
              <Sparkles className="h-3.5 w-3.5" />
              Ready to Build?
            </div>

            <h2 className="font-outfit text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-[1.15] mb-6">
              Let&apos;s build the next big{" "}
              <span className="text-brand-cyan">fantasy platform</span>{" "}
              — together.
            </h2>
            <p className="text-white/70 text-xl leading-relaxed max-w-2xl mx-auto mb-10">
              Whether you&apos;re a founder with a vision or an enterprise
              scaling up, we&apos;re here to make it happen.
            </p>

            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <Link
                href="/contact"
                className="group px-10 py-5 rounded-full text-base font-bold text-slate-900 bg-white hover:scale-105 transition-all duration-300 flex items-center justify-center gap-2 shadow-2xl"
              >
                Start Your Project
                <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                href="/portfolio"
                className="px-10 py-5 rounded-full text-base font-bold text-white border-2 border-white/30 hover:bg-white/10 hover:border-white/60 transition-all duration-300 flex items-center justify-center gap-2 backdrop-blur-sm"
              >
                See Case Studies
              </Link>
            </div>

            <div className="mt-12 flex flex-wrap items-center justify-center gap-6 text-white/60 text-sm">
              <div className="flex items-center gap-2">
                <Award className="h-4 w-4 text-brand-cyan" />
                <span>5+ Years Experience</span>
              </div>
              <div className="hidden sm:block w-px h-4 bg-white/20" />
              <div className="flex items-center gap-2">
                <Users className="h-4 w-4 text-brand-cyan" />
                <span>50+ Clients Trust Us</span>
              </div>
              <div className="hidden sm:block w-px h-4 bg-white/20" />
              <div className="flex items-center gap-2">
                <Globe className="h-4 w-4 text-brand-cyan" />
                <span>12 Countries Served</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  );
}