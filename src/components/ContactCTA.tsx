"use client";

import { motion } from "framer-motion";

export default function ContactCTA() {
  return (
    <section className="py-16 md:py-20 bg-white relative overflow-hidden">
      {/* Background blurs */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-brand-indigo/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          className="max-w-4xl mx-auto text-center bg-gradient-to-tr from-slate-50 via-white to-slate-50 p-12 md:p-16 rounded-[32px] border border-slate-200/80 shadow-[0_20px_50px_-20px_rgba(0,0,0,0.04)]"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ type: "spring", stiffness: 60, damping: 15 }}
        >
          <h2 className="font-outfit text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mb-6">
            Launch Your Custom Platform Today
          </h2>
          <p className="text-slate-600 text-lg leading-relaxed font-normal mb-10 max-w-2xl mx-auto">
            Ready to capture a share of the rapidly growing global fantasy sports market? Schedule a call with our development team for direct pricing plans.
          </p>
          <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
            <a
              href="https://api.whatsapp.com/send?phone=919571999427"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto px-8 py-4 rounded-full text-base font-semibold text-white bg-brand-indigo hover:bg-indigo-700 hover:scale-[1.02] shadow-[0_8px_20px_rgba(16,120,248,0.18)] transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer"
            >
              Get Free Consultation
            </a>
            <a
              href="mailto:info@fantasyappdevelopment.com"
              className="w-full sm:w-auto px-8 py-4 rounded-full text-base font-semibold text-slate-700 border border-slate-200 hover:border-slate-300 hover:bg-slate-50 hover:scale-[1.02] transition-all duration-200 flex items-center justify-center cursor-pointer"
            >
              Email Us Directly
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
