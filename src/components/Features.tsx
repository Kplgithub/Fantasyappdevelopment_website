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
  Settings
} from "lucide-react";

export default function Features() {
  const [activeTab, setActiveTab] = useState<"user" | "admin">("user");

  const userFeatures = [
    {
      title: "Live Match Lobby",
      description: "Filter matches by sport, view entry fees, prize pools, and spots remaining in real-time.",
      icon: Layers,
    },
    {
      title: "Tactical Team Builder",
      description: "Select your dream roster within standard credit cap limits with detailed player statistics.",
      icon: UserCheck,
    },
    {
      title: "Secure Instant Wallet",
      description: "Quick, hassle-free deposits and withdrawals using encrypted payment gateways.",
      icon: Wallet,
    },
    {
      title: "Private League Creation",
      description: "Create custom leagues with custom rules to invite friends and play privately.",
      icon: Lock,
    },
    {
      title: "Live Real-time Scoreboards",
      description: "Track player performances and live scoreboard updates seamlessly during games.",
      icon: Tv,
    },
    {
      title: "AI Team Suggestions",
      description: "Intelligent analytics-based auto-picks to guide users in drafting competitive teams.",
      icon: Sparkles,
    },
  ];

  const adminFeatures = [
    {
      title: "Dynamic Contest Creator",
      description: "Create mega pools, head-to-head, or private contests with dynamic pricing instantly.",
      icon: PlusCircle,
    },
    {
      title: "Real-time Analytics Desk",
      description: "Detailed graphs and tabular logs of active users, league entries, and fees collected.",
      icon: BarChart3,
    },
    {
      title: "User Management Hub",
      description: "Full control over profiles, wallets, KYC verification, and user compliance.",
      icon: Users,
    },
    {
      title: "Profit & Revenue Insights",
      description: "Track platform commission rates, earnings, payouts, and net profit distribution.",
      icon: TrendingUp,
    },
    {
      title: "Gateway Configuration",
      description: "Activate/deactivate credit card processing, local UPIs, and secure bank transfers.",
      icon: CreditCard,
    },
    {
      title: "Platform CMS Control",
      description: "Manage FAQs, banners, marketing campaigns, and real-time push notifications.",
      icon: Settings,
    },
  ];

  return (
    <section id="features" className="py-24 bg-white relative overflow-hidden">
      {/* Background blurs */}
      <div className="absolute bottom-[-10%] left-[-10%] w-[500px] h-[500px] bg-brand-indigo/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute top-[10%] right-[-10%] w-[500px] h-[500px] bg-brand-violet/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-6">
          <h2 className="font-outfit text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Feature-Rich Management Suite
          </h2>
          <p className="text-slate-600 text-lg leading-relaxed">
            Our software isolates user interaction interfaces and administrator command panels to deliver smooth, scalable operations.
          </p>

          {/* Dynamic Tab Switcher (Stripe Style) */}
          <div className="inline-flex p-1.5 rounded-full bg-slate-100 border border-slate-200/50 relative">
            <button
              onClick={() => setActiveTab("user")}
              className={`relative z-10 px-6 py-2.5 rounded-full text-sm font-semibold transition-colors duration-300 cursor-pointer ${
                activeTab === "user" ? "text-slate-900" : "text-slate-500 hover:text-slate-800"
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
                activeTab === "admin" ? "text-slate-900" : "text-slate-500 hover:text-slate-800"
              }`}
            >
              {activeTab === "admin" && (
                <motion.div
                  layoutId="active-tab-pill"
                  className="absolute inset-0 bg-white rounded-full shadow-[0_2px_8px_rgba(0,0,0,0.06)]"
                  transition={{ type: "spring", stiffness: 350, damping: 25 }}
                />
              )}
              <span className="relative z-20">Admin Panel Capabilities</span>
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
            {(activeTab === "user" ? userFeatures : adminFeatures).map((feat, index) => {
              const Icon = feat.icon;
              return (
                <div
                  key={index}
                  className="bg-white border border-slate-200/60 p-8 rounded-2xl space-y-4 shadow-sm hover:shadow-[0_15px_30px_-10px_rgba(99,91,255,0.08)] hover:border-brand-indigo/35 hover:-translate-y-1 transition-all duration-300"
                >
                  <div className="h-10 w-10 rounded-xl bg-indigo-50 border border-indigo-100 flex items-center justify-center text-brand-indigo">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="font-outfit text-lg font-bold text-slate-950">{feat.title}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed font-normal">{feat.description}</p>
                </div>
              );
            })}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
