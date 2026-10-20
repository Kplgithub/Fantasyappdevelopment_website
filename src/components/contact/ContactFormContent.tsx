// src/components/contact/ContactFormContent.tsx
"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import { ContactFormFields } from "@/components/contact/ContactFormFields";

interface ContactFormContentProps {
  variant?: "default" | "footer";
  onSuccess?: (name: string) => void;
  buttonClassName?: string;
}

export default function ContactFormContent({ 
  variant = "default", 
  onSuccess,
  buttonClassName = "bg-slate-800 hover:bg-slate-900 text-white shadow-lg shadow-slate-800/20 hover:shadow-xl hover:shadow-slate-800/30 transition-all duration-300"
}: ContactFormContentProps) {
  const [isSuccess, setIsSuccess] = useState(false);
  const [submittedName, setSubmittedName] = useState("");

  const handleSuccess = (name: string) => {
    setSubmittedName(name);
    setIsSuccess(true);
    if (onSuccess) {
      onSuccess(name);
    }
  };

  const resetForm = () => {
    setIsSuccess(false);
    setSubmittedName("");
  };

  const isFooter = variant === "footer";

  return (
    <div className="w-full">
      <AnimatePresence mode="wait">
        {!isSuccess ? (
          <motion.div
            key="contact-form"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="w-full"
          >
            {!isFooter && (
              <div className="mb-6">
                <h2 className="font-outfit text-xl font-bold text-slate-900">Send us a message</h2>
                <p className="text-sm text-slate-500 mt-1">Fill in the details and we&apos;ll get back to you</p>
              </div>
            )}
            <ContactFormFields
              recaptchaBadge={isFooter ? "bottomright" : "bottomleft"}
              onSuccess={handleSuccess}
              variant={variant}
              buttonClassName={buttonClassName}
            />
          </motion.div>
        ) : (
          <motion.div
            key="success-card"
            className={`text-center space-y-4 ${isFooter ? 'py-4' : ''}`}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{
              type: "spring",
              stiffness: 100,
              damping: 15,
            }}
          >
            <div className={`flex justify-center ${isFooter ? 'mb-1' : 'mb-2'}`}>
              <div className={`${isFooter ? 'h-12 w-12' : 'h-16 w-16'} bg-emerald-50 border border-emerald-200 rounded-full flex items-center justify-center text-emerald-600 shadow-lg shadow-emerald-500/20`}>
                <CheckCircle2 className={`${isFooter ? 'h-6 w-6' : 'h-8 w-8'}`} />
              </div>
            </div>
            <div>
              <h2 className={`font-outfit font-extrabold text-slate-900 ${isFooter ? 'text-lg' : 'text-2xl'}`}>
                Request Received!
              </h2>
              <p className={`text-slate-600 leading-relaxed ${isFooter ? 'text-xs mt-2' : 'text-sm mt-3'} max-w-sm mx-auto`}>
                Hi <span className="font-bold text-brand-indigo">{submittedName}</span>, thanks for reaching out. We&apos;ve received your inquiry and one of our engineers will follow up within 24 hours.
              </p>
            </div>
            <div className={`${isFooter ? 'pt-1' : 'pt-4'}`}>
              <button
                onClick={resetForm}
                className={`px-6 py-2 rounded-lg text-sm font-semibold text-slate-700 border border-slate-300 hover:bg-white hover:border-slate-400 hover:shadow-md transition-all duration-200 ${isFooter ? 'text-xs py-1.5 px-4' : ''}`}
              >
                Send Another Inquiry
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}