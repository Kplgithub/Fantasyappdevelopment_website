// src/components/contact/ContactForm.tsx
"use client";

import { motion } from "framer-motion";
import { Mail, MapPin, Sparkles, Phone, Clock, Globe, Building2 } from "lucide-react";
import ContactFormContent from "@/components/contact/ContactFormContent";

export default function ContactForm() {
  return (
    <section className="relative pt-12 pb-24 md:pt-16 md:pb-32 bg-white overflow-hidden" id="contact">
      {/* Minimal grid background */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#0f172a03_1px,transparent_1px),linear-gradient(to_bottom,#0f172a03_1px,transparent_1px)] bg-[size:4rem_4rem] pointer-events-none" />
      <div className="absolute top-0 right-[-20%] w-[400px] h-[400px] bg-gradient-to-tl from-brand-indigo/5 to-transparent rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <motion.div
          className="mb-16 text-center"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ type: "spring", stiffness: 100, damping: 18 }}
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 border border-indigo-100 text-xs font-bold text-brand-indigo uppercase tracking-wider mb-4">
            <Sparkles className="h-3.5 w-3.5" /> Get in Touch
          </div>
          <h1 className="font-outfit text-4xl sm:text-5xl font-extrabold text-slate-900 mb-4">
            Let's build something <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-indigo to-brand-violet">epic</span> together
          </h1>
          <p className="text-slate-600 max-w-2xl mx-auto leading-relaxed">
            Have an idea for a fantasy sports platform or need a custom white-label solution? Reach out and our team will guide you through the process.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-stretch">
          {/* ── Contact Info Sidebar ── */}
          <motion.div
            className="lg:col-span-1 flex flex-col space-y-6"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ type: "spring", stiffness: 100, damping: 18, delay: 0.1 }}
          >
            {/* Email Section */}
            <div className="bg-slate-50/80 rounded-2xl p-6 space-y-4 hover:shadow-lg hover:shadow-brand-indigo/5 hover:bg-slate-50 transition-all duration-300 flex-1 group border border-slate-200/40 hover:border-brand-indigo/20">
              <div className="flex items-center gap-3 border-b border-slate-200/40 pb-3">
                <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-brand-indigo to-brand-violet flex items-center justify-center text-white shadow-lg shadow-brand-indigo/20 shrink-0 group-hover:shadow-xl group-hover:shadow-brand-indigo/30 transition-all duration-300">
                  <Mail className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="font-outfit text-xs font-semibold text-slate-500 uppercase tracking-wider">Email Us Directly</h4>
                  <p className="text-xs text-slate-400">For partnership &amp; general scoping requests</p>
                </div>
              </div>
              <a
                href="mailto:info@fantasyappdevelopment.com"
                className="block text-sm font-medium text-brand-indigo hover:text-brand-violet transition-colors duration-200 truncate"
              >
                info@fantasyappdevelopment.com
              </a>
            </div>

            {/* WhatsApp Section */}
            <div className="bg-slate-50/80 rounded-2xl p-6 space-y-4 hover:shadow-lg hover:shadow-emerald-500/5 hover:bg-slate-50 transition-all duration-300 flex-1 group border border-slate-200/40 hover:border-emerald-200/40">
              <div className="flex items-center gap-3 border-b border-slate-200/40 pb-3">
                <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-emerald-500 to-emerald-600 flex items-center justify-center text-white shadow-lg shadow-emerald-500/20 shrink-0 group-hover:shadow-xl group-hover:shadow-emerald-500/30 transition-all duration-300">
                  <Phone className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="font-outfit text-xs font-semibold text-slate-500 uppercase tracking-wider">Chat on WhatsApp</h4>
                  <p className="text-xs text-slate-400">For instant support &amp; quick queries</p>
                </div>
              </div>
              <a
                href="https://api.whatsapp.com/send?phone=919571999427"
                target="_blank"
                rel="noopener noreferrer"
                className="block text-sm font-medium text-emerald-600 hover:text-emerald-700 transition-colors duration-200"
              >
                +91 9571999427
              </a>
            </div>

            {/* Office Section */}
            <div className="bg-slate-50/80 rounded-2xl p-6 space-y-4 hover:shadow-lg hover:shadow-orange-500/5 hover:bg-slate-50 transition-all duration-300 flex-1 group border border-slate-200/40 hover:border-orange-200/40">
              <div className="flex items-center gap-3 border-b border-slate-200/40 pb-3">
                <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-orange-500 to-amber-600 flex items-center justify-center text-white shadow-lg shadow-orange-500/20 shrink-0 group-hover:shadow-xl group-hover:shadow-orange-500/30 transition-all duration-300">
                  <Building2 className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="font-outfit text-xs font-semibold text-slate-500 uppercase tracking-wider">Our Office</h4>
                  <p className="text-xs text-slate-400">Visit us in person</p>
                </div>
              </div>
              <div className="space-y-1">
                <p className="text-sm text-slate-700 font-medium">Fantasy App Development</p>
                <p className="text-xs text-slate-500 leading-relaxed">
                  RV Tower, Plot No-18-A, Nityanand Nagar,<br />
                  Khatipura, Jaipur, Rajasthan 302021
                </p>
              </div>
              <a
                href="https://maps.app.goo.gl/gpMUiuaNH6CVSr8x8"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-indigo hover:text-brand-violet transition-colors duration-200"
              >
                <MapPin className="h-3.5 w-3.5" />
                Open in Maps
              </a>
            </div>

            {/* Working Hours - Bonus Section */}
            <div className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-2xl p-6 space-y-3 text-white hover:shadow-2xl hover:shadow-slate-900/20 transition-all duration-300 flex-1 group border border-white/5 hover:border-white/10">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-xl bg-white/10 flex items-center justify-center backdrop-blur-sm shrink-0 group-hover:bg-white/20 transition-all duration-300">
                  <Clock className="h-5 w-5 text-white/80" />
                </div>
                <div>
                  <h4 className="font-outfit text-xs font-semibold text-white/60 uppercase tracking-wider">Working Hours</h4>
                  <p className="text-xs text-white/40">Mon - Sat, 9:00 AM - 6:00 PM</p>
                </div>
              </div>
              <div className="flex items-center gap-2 pt-1">
                <div className="flex-1 h-px bg-white/10" />
                <Globe className="h-4 w-4 text-white/40" />
                <div className="flex-1 h-px bg-white/10" />
              </div>
              <p className="text-xs text-white/50 text-center">
                We respond to all inquiries within 24 hours
              </p>
            </div>
          </motion.div>

          {/* ── Form Section ── */}
          <motion.div
            className="lg:col-span-2 w-full flex"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{
              type: "spring",
              stiffness: 100,
              damping: 18,
              delay: 0.15,
            }}
          >
            <div className="bg-white rounded-2xl p-8 md:p-10 w-full flex flex-col justify-center min-h-[600px] relative overflow-hidden shadow-xl shadow-slate-200/40 hover:shadow-2xl hover:shadow-brand-indigo/5 transition-all duration-500 border border-slate-200/30 hover:border-brand-indigo/10">
              {/* Decorative elements */}
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-brand-indigo via-brand-violet to-transparent opacity-60" />
              <div className="absolute -top-24 -right-24 w-64 h-64 bg-gradient-to-br from-brand-indigo/5 to-brand-violet/5 rounded-full blur-2xl pointer-events-none" />
              <div className="absolute -bottom-24 -left-24 w-64 h-64 bg-gradient-to-tr from-emerald-500/5 to-blue-500/5 rounded-full blur-2xl pointer-events-none" />
              <div className="absolute inset-0 bg-gradient-to-br from-white via-white to-slate-50/30 opacity-50 pointer-events-none" />

              <ContactFormContent variant="default" />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}