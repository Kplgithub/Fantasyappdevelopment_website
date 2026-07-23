"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Sparkles,
  Layers,
  UserCheck,
  Wallet,
  Lock,
  Tv,
  PlusCircle,
  BarChart3,
  Users,
  TrendingUp,
  CreditCard,
  Settings,
} from "lucide-react";

export default function Features() {
  const [activeTab, setActiveTab] = useState<"user" | "admin">("user");

  const userFeatures = [
    {
      title: "Easy Sign Up & Login",
      description:
        "Users can sign up easily with their email, phone number, or social media for a simple start.",
      icon: Layers,
    },
    {
      title: "Build Fantasy Teams",
      description:
        "Users can create their teams by picking players based on AI-driven suggestions for upcoming games, budgets, and stats.",
      icon: UserCheck,
    },
    {
      title: "Different Contest Types",
      description:
        "We offer many contest options like public contests, private leagues, head-to-head matches, and big competitions.",
      icon: Wallet,
    },
    {
      title: "Live Match Updates",
      description:
        "Users get real-time scores, player stats, and fantasy points to stay engaged during matches.",
      icon: Lock,
    },
    {
      title: "Safe Wallet Management",
      description:
        "Users can add money, take out winnings, track their transactions, and manage bonuses safely.",
      icon: Tv,
    },
    {
      title: "Leaderboards & Rankings",
      description:
        "We increase competition and engagement with leaderboards that show top players and contest winners.",
      icon: Sparkles,
    },
  ];

  const adminFeatures = [
    {
      title: "Contest Management",
      description:
        "Create and manage contests. Control prizes, entry fees, and rules.",
      icon: PlusCircle,
    },
    {
      title: "User Management",
      description:
        "Handle user accounts, check profiles, answer support requests, and watch user activities from one place.",
      icon: BarChart3,
    },
    {
      title: "Reports & Analytics",
      description:
        "Get detailed information about user growth, contest results, money made, and how users engage with the platform.",
      icon: Users,
    },
    {
      title: "Match & Player Management",
      description:
        "Update match times, player details, scoring rules, and sports information easily.",
      icon: TrendingUp,
    },
    {
      title: "Wallet & Transaction Monitoring",
      description:
        "Keep track of deposits, withdrawals, bonuses, and all money activity on the platform with AI-powered monitoring.",
      icon: CreditCard,
    },
    {
      title: "Security & Fraud Detection",
      description:
        "Keep the platform safe with tools to monitor activity, find suspicious actions, and verify users securely.",
      icon: Settings,
    },
  ];

  return (
    <section
      id="features"
      className="pt-12 pb-24 md:pt-16 bg-white relative overflow-hidden"
    >
      {/* Background blurs */}
      <div className="absolute bottom-[-10%] left-[-10%] w-[500px] h-[500px] bg-brand-indigo/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute top-[10%] right-[-10%] w-[500px] h-[500px] bg-brand-violet/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-6">
          <h2 className="font-outfit text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Features That Drive User Engagement
          </h2>
          <p className="text-slate-600 text-lg leading-relaxed">
            A good fantasy sports app needs to give a smooth and fun experience
            for players and managers. Our fantasy app has strong features to get
            more users, keep them coming back, and make managing the platform
            easier.
          </p>

          {/* Dynamic Tab Switcher (Stripe Style) */}
          <div className="inline-flex p-1.5 rounded-full bg-slate-100 border border-slate-200/50 relative">
            <button
              onClick={() => setActiveTab("user")}
              className={`relative z-10 px-6 py-2.5 rounded-full text-sm font-semibold transition-colors duration-300 cursor-pointer ${
                activeTab === "user"
                  ? "text-slate-900"
                  : "text-slate-500 hover:text-slate-800"
              }`}
            >
              {activeTab === "user" && (
                <motion.div
                  layoutId="active-tab-pill"
                  className="absolute inset-0 bg-white rounded-full shadow-[0_2px_8px_rgba(0,0,0,0.06)]"
                  transition={{ type: "spring", stiffness: 350, damping: 25 }}
                />
              )}
              <span className="relative z-20">User App Features</span>
            </button>
            <button
              onClick={() => setActiveTab("admin")}
              className={`relative z-10 px-6 py-2.5 rounded-full text-sm font-semibold transition-colors duration-300 cursor-pointer ${
                activeTab === "admin"
                  ? "text-slate-900"
                  : "text-slate-500 hover:text-slate-800"
              }`}
            >
              {activeTab === "admin" && (
                <motion.div
                  layoutId="active-tab-pill"
                  className="absolute inset-0 bg-white rounded-full shadow-[0_2px_8px_rgba(0,0,0,0.06)]"
                  transition={{ type: "spring", stiffness: 350, damping: 25 }}
                />
              )}
              <span className="relative z-20">Admin Panel Features</span>
            </button>
          </div>
        </div>

        {/* Tab Content Panel with Animation */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.25, ease: "easeInOut" }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {(activeTab === "user" ? userFeatures : adminFeatures).map(
              (feat, index) => {
                const Icon = feat.icon;
                return (
                  <div
                    key={index}
                    className="bg-white border border-slate-200/60 p-8 rounded-2xl space-y-4 shadow-sm hover:shadow-[0_15px_30px_-10px_rgba(16,120,248,0.08)] hover:border-brand-indigo/35 hover:-translate-y-1 transition-all duration-300"
                  >
                    <div className="h-10 w-10 rounded-xl bg-indigo-50 border border-indigo-100 flex items-center justify-center text-brand-indigo">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="font-outfit text-lg font-bold text-slate-950">
                      {feat.title}
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed font-normal">
                      {feat.description}
                    </p>
                  </div>
                );
              },
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
