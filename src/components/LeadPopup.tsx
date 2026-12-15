"use client";

import { useState, useEffect, useRef } from "react";
import dynamic from "next/dynamic";
import { usePathname } from "next/navigation";

const LeadPopupModal = dynamic(() => import("@/components/LeadPopupModal"), {
  ssr: false,
});

export default function LeadPopup() {
  const pathname = usePathname();
  const onContactPage = pathname === "/contact";
  const [isVisible, setIsVisible] = useState(false);
  // Stays true after the first show so the modal can play its exit animation.
  const [hasOpened, setHasOpened] = useState(false);
  const [hasSubmitted, setHasSubmitted] = useState(false);

  const hasTriggeredRef = useRef(false);
  const reShowTimerRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    if (typeof window !== "undefined") {
      const submitted = localStorage.getItem("lead-popup-submitted") === "true";
      setHasSubmitted(submitted);
    }
  }, []);

  useEffect(() => {
    if (hasSubmitted || onContactPage) return;

    const showPopup = () => {
      if (hasTriggeredRef.current || hasSubmitted) return;
      hasTriggeredRef.current = true;
      setHasOpened(true);
      setIsVisible(true);
    };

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
  }, [hasSubmitted, onContactPage]);

  const handleClose = () => {
    setIsVisible(false);
    if (hasSubmitted) return;
    if (reShowTimerRef.current) clearTimeout(reShowTimerRef.current);
    reShowTimerRef.current = setTimeout(() => {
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
    if (reShowTimerRef.current) clearTimeout(reShowTimerRef.current);
    setTimeout(() => {
      setIsVisible(false);
    }, 3500);
  };

  if (!hasOpened) return null;

  return (
    <LeadPopupModal
      isVisible={isVisible}
      onClose={handleClose}
      onSuccess={handleSuccess}
    />
  );
}
