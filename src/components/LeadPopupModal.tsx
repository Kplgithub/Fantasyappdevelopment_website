"use client";

import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import ContactFormContent from "@/components/contact/ContactFormContent";

interface LeadPopupModalProps {
  isVisible: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

// The popup UI (framer-motion + contact form + reCAPTCHA) lives in its own
// chunk so it is only downloaded once the popup is first shown.
export default function LeadPopupModal({ isVisible, onClose, onSuccess }: LeadPopupModalProps) {
  return (
    <AnimatePresence>
      {isVisible && (
        <div className="fixed inset-0 z-[60] overflow-y-auto p-3 sm:p-4" role="dialog" aria-modal="true" aria-label="Get a free estimate">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/70 backdrop-blur-sm cursor-pointer"
          />
          <div className="relative z-10 flex min-h-full items-center justify-center py-4">
            <motion.div
              initial={{ opacity: 0, y: 24, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16, scale: 0.98 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="relative grid w-full max-w-[900px] overflow-hidden rounded-[28px] bg-white shadow-2xl md:grid-cols-[0.9fr_1.1fr]"
            >
              <div className="relative hidden min-h-[560px] overflow-hidden bg-night text-white md:block">
                <Image src="/img/app/match-centre.webp" alt="" fill sizes="400px" className="object-cover opacity-70" />
                <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(6,7,10,.2),rgba(6,7,10,.92))]" />
                <div className="relative flex h-full flex-col justify-end gap-4 p-8">
                  <p className="label text-white/60">Free estimate</p>
                  <p className="display text-[34px] leading-[1.02]">
                    Planning a fantasy app? <span className="serif text-accent-soft">Let&apos;s talk.</span>
                  </p>
                  <p className="text-[14px] leading-relaxed text-white/70">
                    400+ clients worldwide. White-label launch in about 30 days. Teams in the US, UK, UAE, Australia and India work with us.
                  </p>
                </div>
              </div>
              <div className="relative max-h-[calc(100dvh-2rem)] overflow-y-auto p-6 md:p-9">
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close popup"
                  className="absolute right-4 top-4 z-20 flex h-9 w-9 items-center justify-center rounded-full bg-[#F1F0EC] text-ink hover:bg-[#E3E2DD]"
                >
                  <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true"><path d="M1 1l10 10M11 1L1 11" stroke="currentColor" strokeWidth="1.5" /></svg>
                </button>
                <p className="label text-muted">Start a project</p>
                <h2 className="display mt-3 text-[28px] leading-tight">Get your free estimate</h2>
                <p className="mt-2 mb-6 text-[14px] text-muted">A senior developer replies within one business day.</p>
                <ContactFormContent
                  variant="footer"
                  onSuccess={onSuccess}
                  buttonClassName="w-full bg-ink hover:bg-accent text-white rounded-full"
                />
              </div>
            </motion.div>
          </div>
        </div>
      )}
    </AnimatePresence>
  );
}
