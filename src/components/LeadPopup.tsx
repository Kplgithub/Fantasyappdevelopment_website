"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Calendar } from "lucide-react";
import ContactFormContent from "@/components/contact/ContactFormContent";

export default function LeadPopup() {
  const [isVisible, setIsVisible] = useState(false);
  const [hasSubmitted, setHasSubmitted] = useState(false);

  const hasTriggeredRef = useRef(false);
  const reShowTimerRef = useRef<NodeJS.Timeout | null>(null);

  // Initialize and check local storage
  useEffect(() => {
    if (typeof window !== "undefined") {
      const submitted = localStorage.getItem("lead-popup-submitted") === "true";
      setHasSubmitted(submitted);
    }
  }, []);

  useEffect(() => {
    if (hasSubmitted) return;

    const showPopup = () => {
      if (hasTriggeredRef.current || hasSubmitted) return;
      hasTriggeredRef.current = true;
      setIsVisible(true);
    };

    // 50% scroll depth trigger
    const handleScroll = () => {
      const scrollTop = window.scrollY || document.documentElement.scrollTop;
      const docHeight =
        document.documentElement.scrollHeight -
        document.documentElement.clientHeight;

      if (docHeight <= 0) return;
      const scrollPercent = (scrollTop / docHeight) * 100;

      if (scrollPercent >= 50) {
        showPopup();
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      if (reShowTimerRef.current) clearTimeout(reShowTimerRef.current);
      window.removeEventListener("scroll", handleScroll);
    };
  }, [hasSubmitted]);

  const handleClose = () => {
    setIsVisible(false);

    // If already submitted, do not set up a re-show loop
    if (hasSubmitted) return;

    // Clear any previous re-show timer
    if (reShowTimerRef.current) clearTimeout(reShowTimerRef.current);

    // 3. Re-show popup after 30 seconds if manually closed
    reShowTimerRef.current = setTimeout(() => {
      // Recheck submission state right before showing
      const stillNotSubmitted =
        localStorage.getItem("lead-popup-submitted") !== "true";
      if (stillNotSubmitted) {
        setIsVisible(true);
      }
    }, 30000);
  };

  const handleSuccess = () => {
    setHasSubmitted(true);
    localStorage.setItem("lead-popup-submitted", "true");

    // Clear the re-show timer completely so it never triggers again
    if (reShowTimerRef.current) clearTimeout(reShowTimerRef.current);

    // Let the user read the success state inside the card for 3 seconds, then slide away
    setTimeout(() => {
      setIsVisible(false);
    }, 3500);
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop Glassmorphism */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
            className="absolute inset-0 bg-slate-950/40 backdrop-blur-md cursor-pointer"
          />

          {/* Premium Modal Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.92, y: 15 }}
            transition={{ type: "spring", stiffness: 350, damping: 26 }}
            className="relative w-full max-w-lg bg-white rounded-3xl overflow-hidden shadow-[0_25px_60px_-15px_rgba(16,120,248,0.22)] border border-slate-200/80 z-10 flex flex-col"
          >
            {/* Header Banner */}
            <div className="bg-gradient-to-r from-brand-indigo via-blue-600 to-brand-violet p-6 text-white text-center space-y-1 relative">
              {/* Close Button */}
              <button
                onClick={handleClose}
                aria-label="Close popup"
                className="absolute top-4 right-4 text-white/80 hover:text-white bg-white/10 hover:bg-white/20 p-1.5 rounded-full transition-all duration-200 cursor-pointer focus:outline-none"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="h-10 w-10 rounded-xl bg-white/10 flex items-center justify-center mx-auto mb-2 border border-white/10">
                <Calendar className="h-5 w-5 text-white animate-pulse" />
              </div>

              <h3 className="font-outfit text-xl font-bold tracking-tight">
                Request Free Consultation
              </h3>
              <p className="text-xs text-indigo-100/90 font-normal leading-relaxed max-w-sm mx-auto">
                Discuss your custom fantasy platform ideas with our product
                engineers. Receive blueprints and price scopes.
              </p>
            </div>

            {/* Form Fields Section */}
            <div className="p-6 md:p-8 overflow-y-auto max-h-[70vh] custom-scrollbar">
              <ContactFormContent
                variant="footer"
                onSuccess={handleSuccess}
                buttonClassName="w-full bg-brand-indigo hover:bg-indigo-700 text-white font-bold py-3.5 px-4 rounded-xl shadow-[0_10px_20px_-5px_rgba(16,120,248,0.25)] hover:shadow-[0_15px_25px_-5px_rgba(16,120,248,0.35)] transition-all duration-300 cursor-pointer"
              />
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
