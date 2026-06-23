"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Mail, MessageSquare, MapPin, CheckCircle2, Loader2, Sparkles, Phone } from "lucide-react";

export default function ContactForm() {
  // Form State
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [platforms, setPlatforms] = useState<string[]>([]);
  const [budget, setBudget] = useState("");
  const [notes, setNotes] = useState("");

  // UI Flow State
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  // Field validation warnings
  const [errors, setErrors] = useState<Record<string, string>>({});

  const budgetOptions = ["< $10k", "$10k - $25k", "$25k - $75k", "$75k+"];
  const platformOptions = ["Mobile App", "Web Dashboard", "Custom Live APIs", "White-Label Setup"];

  const handlePlatformToggle = (platform: string) => {
    if (platforms.includes(platform)) {
      setPlatforms(platforms.filter((p) => p !== platform));
    } else {
      setPlatforms([...platforms, platform]);
    }
  };

  const validate = () => {
    const tempErrors: Record<string, string> = {};
    if (!name.trim()) tempErrors.name = "Full name is required";
    if (!email.trim()) {
      tempErrors.email = "Work email is required";
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      tempErrors.email = "Please enter a valid email address";
    }
    if (!budget) tempErrors.budget = "Please select a budget range";

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);

    // Simulate API request processing
    await new Promise((resolve) => setTimeout(resolve, 1800));

    setIsSubmitting(false);
    setIsSuccess(true);
  };

  return (
    <section className="relative pt-12 pb-24 md:py-32 bg-gradient-to-b from-slate-100/90 via-slate-50/50 to-white overflow-hidden">
      {/* Subtle Stripe-like diagonal grid and glowing circles */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#0f172a05_1px,transparent_1px),linear-gradient(to_bottom,#0f172a05_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none" />
      <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-gradient-to-tr from-brand-indigo/10 to-transparent rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[600px] h-[600px] bg-gradient-to-bl from-brand-violet/10 via-brand-cyan/5 to-transparent rounded-full blur-[130px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">

          {/* Left Pane - Trust Content & Contacts */}
          <motion.div
            className="lg:col-span-5 space-y-10"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ type: "spring", stiffness: 100, damping: 18 }}
          >
            <div>
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-50 border border-indigo-100 text-xs font-semibold text-brand-indigo">
                <Sparkles className="h-3.5 w-3.5" /> Book a Scoping Consultation
              </div>
              <h1 className="font-outfit text-4xl sm:text-5xl font-extrabold tracking-tight text-slate-900 mt-6 leading-[1.15]">
                Let&apos;s build something <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-indigo via-brand-violet to-brand-cyan">epic</span> together.
              </h1>
              <p className="text-slate-600 mt-4 leading-relaxed">
                Have an idea for a fantasy sports platform or need a custom white-label solution? Complete the form and our solutions consultants will guide you through the process.
              </p>
            </div>

            {/* Quick scoping roadmap */}
            <div className="space-y-6 bg-white/70 border border-slate-200/50 p-6 rounded-3xl backdrop-blur-sm shadow-sm">
              <h3 className="font-outfit text-sm font-bold uppercase tracking-wider text-slate-400">
                Scoping Framework
              </h3>

              <div className="space-y-4">
                <div className="flex gap-4">
                  <div className="h-8 w-8 rounded-full bg-indigo-50 border border-indigo-100 flex items-center justify-center font-bold text-xs text-brand-indigo shrink-0 mt-0.5">
                    1
                  </div>
                  <div>
                    <h4 className="font-outfit text-sm font-bold text-slate-800">Discovery Alignment</h4>
                    <p className="text-xs text-slate-500 mt-1">We run scoping audits to structure your features under custom NDAs.</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="h-8 w-8 rounded-full bg-indigo-50 border border-indigo-100 flex items-center justify-center font-bold text-xs text-brand-indigo shrink-0 mt-0.5">
                    2
                  </div>
                  <div>
                    <h4 className="font-outfit text-sm font-bold text-slate-800">Dashboard Walkthrough</h4>
                    <p className="text-xs text-slate-500 mt-1">Explore live models, admin panels, and real-time score feeds.</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="h-8 w-8 rounded-full bg-indigo-50 border border-indigo-100 flex items-center justify-center font-bold text-xs text-brand-indigo shrink-0 mt-0.5">
                    3
                  </div>
                  <div>
                    <h4 className="font-outfit text-sm font-bold text-slate-800">Custom Scope & Contract</h4>
                    <p className="text-xs text-slate-500 mt-1">Get precise pricing models, scaling terms, and launch schedules.</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact list channels */}
            <div className="space-y-4 pt-4">
              <h4 className="font-outfit text-sm font-bold uppercase tracking-wider text-slate-400">
                Direct Channels
              </h4>
              <div className="space-y-3">
                <a
                  href="mailto:contact@fantasyappsolutions.com"
                  className="flex items-center gap-3.5 p-3 rounded-2xl bg-white border border-slate-100 hover:border-brand-indigo/30 shadow-sm transition-all duration-200 text-sm font-semibold text-slate-700 hover:text-brand-indigo"
                >
                  <Mail className="h-5 w-5 text-brand-indigo" />
                  contact@fantasyappsolutions.com
                </a>
                <a
                  href="https://api.whatsapp.com/send?phone=917300362111"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3.5 p-3 rounded-2xl bg-white border border-slate-100 hover:border-brand-indigo/30 shadow-sm transition-all duration-200 text-sm font-semibold text-slate-700 hover:text-brand-indigo"
                >
                  <Phone className="h-5 w-5 text-brand-indigo" />
                  +91 73003 62111 (WhatsApp Scoping)
                </a>
                <div className="flex items-center gap-3.5 p-3 rounded-2xl bg-white border border-slate-100/80 text-sm text-slate-500 shadow-sm">
                  <MapPin className="h-5 w-5 text-brand-indigo" />
                  Global Delivery Operations
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Pane - Form Card */}
          <motion.div
            className="lg:col-span-7 w-full"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ type: "spring", stiffness: 100, damping: 18, delay: 0.15 }}
          >
            <div className="bg-white border border-slate-200/80 rounded-[32px] p-8 md:p-12 shadow-[0_20px_50px_-20px_rgba(0,0,0,0.06)] relative overflow-hidden min-h-[580px] flex flex-col justify-center">

              <AnimatePresence mode="wait">
                {!isSuccess ? (
                  <motion.form
                    key="contact-form"
                    onSubmit={handleSubmit}
                    className="space-y-6"
                    initial={{ opacity: 1 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ duration: 0.25 }}
                  >
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {/* Name input */}
                      <div className="space-y-2">
                        <label htmlFor="name" className="text-xs font-bold uppercase tracking-wider text-slate-500">
                          Full Name
                        </label>
                        <input
                          id="name"
                          type="text"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="Jane Doe"
                          className={`w-full px-4 py-3 rounded-xl border bg-slate-50/50 hover:bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-indigo/20 transition-all text-sm font-medium ${errors.name ? "border-rose-400 focus:border-rose-500" : "border-slate-200 focus:border-brand-indigo"
                            }`}
                        />
                        {errors.name && <p className="text-xs text-rose-500 font-semibold">{errors.name}</p>}
                      </div>

                      {/* Email input */}
                      <div className="space-y-2">
                        <label htmlFor="email" className="text-xs font-bold uppercase tracking-wider text-slate-500">
                          Work Email
                        </label>
                        <input
                          id="email"
                          type="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="jane@company.com"
                          className={`w-full px-4 py-3 rounded-xl border bg-slate-50/50 hover:bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-indigo/20 transition-all text-sm font-medium ${errors.email ? "border-rose-400 focus:border-rose-500" : "border-slate-200 focus:border-brand-indigo"
                            }`}
                        />
                        {errors.email && <p className="text-xs text-rose-500 font-semibold">{errors.email}</p>}
                      </div>
                    </div>

                    {/* Company input */}
                    <div className="space-y-2">
                      <label htmlFor="company" className="text-xs font-bold uppercase tracking-wider text-slate-500">
                        Company / Project Name <span className="text-slate-400 font-normal">(Optional)</span>
                      </label>
                      <input
                        id="company"
                        type="text"
                        value={company}
                        onChange={(e) => setCompany(e.target.value)}
                        placeholder="My Sports Inc."
                        className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50/50 hover:bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-indigo/20 focus:border-brand-indigo transition-all text-sm font-medium"
                      />
                    </div>

                    {/* Platform Selector pills */}
                    <div className="space-y-2">
                      <label className="text-xs font-bold uppercase tracking-wider text-slate-500 block">
                        What are you looking to build?
                      </label>
                      <div className="flex flex-wrap gap-2 pt-1">
                        {platformOptions.map((opt) => {
                          const isSelected = platforms.includes(opt);
                          return (
                            <button
                              key={opt}
                              type="button"
                              onClick={() => handlePlatformToggle(opt)}
                              className={`px-4 py-2.5 rounded-xl border text-xs font-semibold transition-all cursor-pointer ${isSelected
                                ? "bg-indigo-50 border-brand-indigo text-brand-indigo shadow-[0_2px_8px_rgba(16,120,248,0.08)]"
                                : "bg-white border-slate-200 hover:border-slate-300 text-slate-600"
                                }`}
                            >
                              {opt}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Budget selector pills */}
                    <div className="space-y-2">
                      <label className="text-xs font-bold uppercase tracking-wider text-slate-500 block">
                        Project Budget Range
                      </label>
                      <div className="flex flex-wrap gap-2 pt-1">
                        {budgetOptions.map((opt) => {
                          const isSelected = budget === opt;
                          return (
                            <button
                              key={opt}
                              type="button"
                              onClick={() => {
                                setBudget(opt);
                                if (errors.budget) {
                                  setErrors({ ...errors, budget: "" });
                                }
                              }}
                              className={`px-4 py-2.5 rounded-xl border text-xs font-semibold transition-all cursor-pointer ${isSelected
                                ? "bg-indigo-50 border-brand-indigo text-brand-indigo shadow-[0_2px_8px_rgba(16,120,248,0.08)]"
                                : "bg-white border-slate-200 hover:border-slate-300 text-slate-600"
                                }`}
                            >
                              {opt}
                            </button>
                          );
                        })}
                      </div>
                      {errors.budget && <p className="text-xs text-rose-500 font-semibold">{errors.budget}</p>}
                    </div>

                    {/* Project scope details */}
                    <div className="space-y-2">
                      <label htmlFor="notes" className="text-xs font-bold uppercase tracking-wider text-slate-500">
                        Tell us more about your ideas
                      </label>
                      <textarea
                        id="notes"
                        rows={4}
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                        placeholder="Tell us about the sports you want to cover, unique game models, or any launch timelines..."
                        className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50/50 hover:bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-indigo/20 focus:border-brand-indigo transition-all text-sm font-medium resize-none leading-relaxed"
                      />
                    </div>

                    {/* Submit Button */}
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full py-4 rounded-xl text-sm font-bold text-white bg-brand-indigo hover:bg-indigo-700 shadow-[0_10px_25px_rgba(16,120,248,0.18)] hover:scale-[1.01] active:scale-[0.99] transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer disabled:opacity-85 disabled:pointer-events-none"
                    >
                      {isSubmitting ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin" /> Customizing Scoping Board...
                        </>
                      ) : (
                        "Submit Consultation Request"
                      )}
                    </button>
                  </motion.form>
                ) : (
                  <motion.div
                    key="success-card"
                    className="text-center space-y-6 py-12"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ type: "spring", stiffness: 100, damping: 15 }}
                  >
                    <div className="h-16 w-16 bg-emerald-50 border border-emerald-100 rounded-2xl flex items-center justify-center mx-auto text-emerald-600 shadow-sm animate-bounce">
                      <CheckCircle2 className="h-8 w-8" />
                    </div>
                    <div className="space-y-2">
                      <h2 className="font-outfit text-2xl font-extrabold text-slate-900">
                        Request Received Successfully
                      </h2>
                      <p className="text-slate-500 text-sm leading-relaxed max-w-md mx-auto">
                        Hi <span className="text-brand-indigo font-bold">{name}</span>, thanks for reaching out. We&apos;ve sent a scoping blueprint to <span className="text-slate-800 font-semibold">{email}</span>. One of our engineers will follow up within 24 hours.
                      </p>
                    </div>

                    <div className="pt-6">
                      <button
                        onClick={() => {
                          setIsSuccess(false);
                          setName("");
                          setEmail("");
                          setCompany("");
                          setPlatforms([]);
                          setBudget("");
                          setNotes("");
                        }}
                        className="px-6 py-2.5 rounded-full text-xs font-bold text-slate-600 border border-slate-200 hover:border-slate-300 hover:bg-slate-50 transition-colors cursor-pointer"
                      >
                        Send Another Inquiry
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
