"use client";

import { useRef, useEffect } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { TrendingUp, Cpu, Globe } from "lucide-react";

import { BenefitItem } from "@/types/sports";

interface BenefitsSectionProps {
  accentGradient: string;
  badgeBg: string;
  benefits?: {
    title: string | React.ReactNode;
    subtitle: string;
    items: BenefitItem[];
  };
}

export default function BenefitsSection({
  accentGradient,
  badgeBg,
  benefits,
}: BenefitsSectionProps) {
  const leftColRef = useRef<HTMLDivElement>(null);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  // Smooth scroll state
  const targetScrollRef = useRef(0);
  const currentScrollRef = useRef(0);
  const rafIdRef = useRef<number | null>(null);
  const isAnimatingRef = useRef(false);

  useEffect(() => {
    const leftCol = leftColRef.current;
    const rightContainer = scrollContainerRef.current;

    if (!leftCol || !rightContainer) return;

    // Initialize scroll positions
    targetScrollRef.current = rightContainer.scrollTop;
    currentScrollRef.current = rightContainer.scrollTop;

    const animate = () => {
      const diff = targetScrollRef.current - currentScrollRef.current;

      // Stop when close enough
      if (Math.abs(diff) < 0.5) {
        currentScrollRef.current = targetScrollRef.current;
        rightContainer.scrollTop = currentScrollRef.current;
        isAnimatingRef.current = false;
        rafIdRef.current = null;
        return;
      }

      // Ease toward target (lerp) — 0.12 = smooth, higher = snappier
      currentScrollRef.current += diff * 0.12;
      rightContainer.scrollTop = currentScrollRef.current;

      rafIdRef.current = requestAnimationFrame(animate);
    };

    const startAnimation = () => {
      if (!isAnimatingRef.current) {
        isAnimatingRef.current = true;
        rafIdRef.current = requestAnimationFrame(animate);
      }
    };

    const handleWheel = (e: WheelEvent) => {
      if (window.innerWidth < 1024) return;

      const maxScroll =
        rightContainer.scrollHeight - rightContainer.clientHeight;

      // Sync target with actual scroll if user scrolled via other means
      if (!isAnimatingRef.current) {
        currentScrollRef.current = rightContainer.scrollTop;
        targetScrollRef.current = rightContainer.scrollTop;
      }

      const canScrollDown = targetScrollRef.current < maxScroll - 1;
      const canScrollUp = targetScrollRef.current > 1;

      if ((e.deltaY > 0 && canScrollDown) || (e.deltaY < 0 && canScrollUp)) {
        e.preventDefault();

        // Add wheel delta to target (clamped)
        targetScrollRef.current = Math.max(
          0,
          Math.min(maxScroll, targetScrollRef.current + e.deltaY)
        );

        startAnimation();
      }
    };

    leftCol.addEventListener("wheel", handleWheel, { passive: false });
    rightContainer.addEventListener("wheel", handleWheel, { passive: false });

    return () => {
      leftCol.removeEventListener("wheel", handleWheel);
      rightContainer.removeEventListener("wheel", handleWheel);
      if (rafIdRef.current) cancelAnimationFrame(rafIdRef.current);
    };
  }, []);

  const defaultBenefitCards = [
    {
      num: "01",
      title: "Profitable Market Entry",
      desc: "There is no doubt that fantasy cricket is gaining immense popularity, which makes it a very profitable opportunity for ventures wanting to join the online gaming industry. The process of developing a fantasy cricket app can help you get a platform that will attract true cricket fanatics, engage them, and offer numerous sources of income. No matter whether you have a newly formed company or want to expand your current one, collaborating with a proven Fantasy Cricket App Development Company can help you get a secure and scalable platform for the future.",
      icon: TrendingUp,
      glow: "from-brand-indigo/10 to-transparent",
      image: "/cricket-revenue.webp",
    },
    {
      num: "02",
      title: "End-to-End Cricket Ecosystem",
      desc: (
        <>
          As a{" "}
          <Link
            href="/"
            className="text-brand-indigo font-semibold hover:text-indigo-700 transition-colors"
          >
            Fantasy App Development
          </Link>
          , our fantasy cricket app development services are meant not only to
          provide you with an app but to give you a whole fantasy cricket
          ecosystem with live game information, smart contests, secured wallets,
          payments processing, and user-friendly interface. Being a professional
          fantasy cricket app developer, we pay special attention to developing
          products that engage users and increase their loyalty.
        </>
      ),
      icon: Cpu,
      glow: "from-brand-indigo/10 to-transparent",
      image: "/cricket-ecosystem.webp",
    },
    {
      num: "03",
      title: "Global Scalability & Efficiency",
      desc: "In case you're seeking fantasy cricket app development services in India, or if you're planning to take the app global, you have to consider an appropriate development partner. While the cost involved in developing a fantasy cricket app will vary according to features, integration, and customization, there is no doubt that an appropriately developed platform will offer great value through increased user satisfaction, enhanced efficiency, and scalable infrastructure.",
      icon: Globe,
      glow: "from-brand-indigo/10 to-transparent",
      image: "/platform-scale.webp",
    },
  ];

  const hasCustomBenefits = benefits && benefits.items && benefits.items.length > 0;

  const benefitCards = hasCustomBenefits
    ? benefits.items.map((item, idx) => {
        const icons = [TrendingUp, Cpu, Globe];
        return {
          num: item.num,
          title: item.title,
          desc: item.desc,
          icon: icons[idx] || TrendingUp,
          glow: "from-brand-indigo/10 to-transparent",
          image: item.image,
        };
      })
    : defaultBenefitCards;

  const sectionTitle = hasCustomBenefits ? (
    benefits.title
  ) : (
    <>
      Benefits of <span className="text-brand-indigo">Fantasy Cricket</span> App Development
    </>
  );

  const sectionSubtitle = hasCustomBenefits
    ? benefits.subtitle
    : "Learn how leveraging the huge popularity of cricket games can create an extremely profitable business model with various monetization channels and high fan engagement.";

  return (
    <section className="py-16 md:py-20 bg-gradient-to-br from-indigo-50/30 via-white to-blue-50/20 relative overflow-hidden border-b border-slate-100">
      <div className="absolute top-[-10%] right-[-5%] w-[400px] h-[400px] bg-brand-indigo/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-[-10%] left-[-5%] w-[400px] h-[400px] bg-brand-indigo/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Left Column */}
          <div ref={leftColRef} className="lg:col-span-5 space-y-6">
            <h2 className="font-outfit text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight">
              {sectionTitle}
            </h2>
            <p className="text-slate-600 text-sm md:text-base leading-relaxed">
              {sectionSubtitle}
            </p>

            <div className="pt-4 space-y-3">
              {benefitCards.map((b, i) => {
                const Icon = b.icon;
                return (
                  <div 
                    key={i} 
                    className="flex items-center gap-4 p-4 rounded-2xl bg-white border border-slate-200/50 shadow-sm hover:border-slate-300 transition-colors"
                  >
                    <div className="h-10 w-10 rounded-xl bg-brand-indigo flex items-center justify-center text-white shadow-sm">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <h4 className="font-outfit text-sm font-bold text-slate-900">{b.title}</h4>
                      {/* <p className="text-xs text-slate-500">Phase {b.num} Advantage</p> */}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Column — smooth scroll container */}
          <div 
            ref={scrollContainerRef} 
            className="lg:col-span-7 lg:max-h-[650px] lg:overflow-y-auto pr-2 lg:pr-4 space-y-6 custom-scrollbar"
            style={{ scrollBehavior: "auto" }} // We handle smoothing manually
          >
            {benefitCards.map((b, idx) => {
              const Icon = b.icon;
              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  className="bg-white border border-slate-200/60 rounded-3xl p-8 shadow-sm hover:shadow-md hover:border-slate-300 transition-all duration-300 relative group overflow-hidden"
                >
                  <div className={`absolute -inset-10 bg-gradient-to-br ${b.glow} opacity-0 group-hover:opacity-100 blur-xl transition-opacity duration-500 pointer-events-none`} />
                  <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-brand-indigo opacity-60 group-hover:opacity-100 transition-opacity" />
                  <span className="absolute right-6 top-4 font-outfit text-[64px] font-black leading-none text-brand-indigo opacity-[0.04] group-hover:opacity-[0.08] transition-opacity select-none" aria-hidden>
                    {b.num}
                  </span>

                  <div className="relative z-10 grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
                    <div className={`md:col-span-7 space-y-4 ${idx % 2 === 1 ? "md:order-2" : ""}`}>
                      <div className="flex items-center gap-3">
                        <div className={`h-8 w-8 rounded-lg bg-indigo-50 border border-indigo-100/50 flex items-center justify-center text-brand-indigo`}>
                          <Icon className="h-4 w-4" />
                        </div>
                        <h3 className="font-outfit text-lg font-bold text-slate-900 group-hover:text-brand-indigo transition-colors">
                          {b.title}
                        </h3>
                      </div>
                      <p className="text-slate-600 text-sm md:text-[14px] lg:text-[15px] leading-relaxed font-normal">
                        {b.desc}
                      </p>
                    </div>

                    <div className={`md:col-span-5 relative w-full aspect-square ${idx % 2 === 1 ? "md:order-1" : ""}`}>
                      <div className="absolute inset-0 bg-gradient-to-br from-indigo-100 to-transparent rounded-2xl opacity-40 blur-lg pointer-events-none group-hover:scale-105 transition-transform duration-500" />
                      {b.image ? (
                        <Image
                          src={b.image}
                          alt={b.title}
                          width={300}
                          height={300}
                          className="relative z-10 w-full h-full object-cover rounded-2xl border border-slate-100 shadow-sm group-hover:scale-[1.03] transition-transform duration-500"
                        />
                      ) : (
                        <div
                          aria-hidden="true"
                          className="relative z-10 w-full h-full rounded-2xl border border-indigo-100 bg-gradient-to-br from-indigo-50 via-white to-cyan-50 shadow-sm flex items-center justify-center group-hover:scale-[1.03] transition-transform duration-500"
                        >
                          <Icon className="h-24 w-24 text-brand-indigo/70" strokeWidth={1.25} />
                        </div>
                      )}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>

        </div>
      </div>
    </section>
  );
}