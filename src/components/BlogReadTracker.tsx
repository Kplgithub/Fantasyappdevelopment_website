"use client";

import { useEffect } from "react";
import { getApiBase } from "@/utils/api";

// Counts blog views, active reading time and how far into the article the reader got.
// Sends tiny beacons to our own API; no cookies, no IP or personal data, no third-party script.

const IDLE_MS = 30_000; // stop counting time after 30s without scroll, mouse, key or touch
const SEND_EVERY_S = 15;

let firstPageOfVisit = true;

function randomId() {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) return crypto.randomUUID();
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 12)}`;
}

function visitorId() {
  try {
    let id = localStorage.getItem("fad_vid");
    if (!id) {
      id = randomId();
      localStorage.setItem("fad_vid", id);
    }
    return id;
  } catch {
    return randomId();
  }
}

export default function BlogReadTracker({ slug, targetId }: { slug: string; targetId: string }) {
  useEffect(() => {
    if (!slug || typeof window === "undefined") return;
    if (!/(^|\.)fantasyappdevelopment\.com$/.test(location.hostname)) return; // skip local/dev
    if (navigator.webdriver) return;
    try {
      if (localStorage.getItem("fad_no_track")) return;
    } catch {}

    const referrer = firstPageOfVisit ? document.referrer : location.origin;
    firstPageOfVisit = false;

    const width = window.innerWidth;
    const base = {
      id: randomId(),
      v: visitorId(),
      slug: slug.toLowerCase(),
      tz: Intl.DateTimeFormat().resolvedOptions().timeZone || "",
      d: width < 768 ? "mobile" : width < 1024 ? "tablet" : "desktop",
      r: referrer,
    };
    const url = `${getApiBase()}/blog-read`;

    let seconds = 0;
    let scroll = 0;
    let lastActive = Date.now();
    let sent = "";
    let started = false;

    const send = () => {
      if (!started) return;
      const body = JSON.stringify({ ...base, t: seconds, s: scroll });
      if (body === sent) return;
      sent = body;
      const blob = new Blob([body], { type: "text/plain" });
      if (!(navigator.sendBeacon && navigator.sendBeacon(url, blob))) {
        fetch(url, { method: "POST", body: blob, keepalive: true, mode: "cors" }).catch(() => {});
      }
    };

    const measureScroll = () => {
      const el = document.getElementById(targetId);
      if (!el) return;
      const rect = el.getBoundingClientRect();
      if (rect.height <= 0) return;
      const seen = ((window.innerHeight - rect.top) / rect.height) * 100;
      const pct = Math.max(0, Math.min(100, Math.round(seen)));
      if (pct > scroll) scroll = pct;
    };

    let frame = 0;
    const onActivity = () => {
      lastActive = Date.now();
    };
    const onScroll = () => {
      lastActive = Date.now();
      if (!frame) {
        frame = requestAnimationFrame(() => {
          frame = 0;
          measureScroll();
        });
      }
    };

    const start = () => {
      if (started || document.visibilityState !== "visible") return;
      started = true;
      lastActive = Date.now();
      measureScroll();
      send();
    };

    const tick = window.setInterval(() => {
      if (!started || document.visibilityState !== "visible") return;
      if (Date.now() - lastActive > IDLE_MS) return;
      seconds += 1;
      if (seconds % SEND_EVERY_S === 0) send();
    }, 1000);

    const onVisibility = () => {
      if (document.visibilityState === "visible") {
        lastActive = Date.now();
        start();
      } else {
        send();
      }
    };

    const opts: AddEventListenerOptions = { passive: true };
    window.addEventListener("scroll", onScroll, opts);
    ["mousemove", "keydown", "touchstart", "click"].forEach((e) => window.addEventListener(e, onActivity, opts));
    document.addEventListener("visibilitychange", onVisibility);
    window.addEventListener("pagehide", send);
    start();

    return () => {
      send();
      window.clearInterval(tick);
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      ["mousemove", "keydown", "touchstart", "click"].forEach((e) => window.removeEventListener(e, onActivity));
      document.removeEventListener("visibilitychange", onVisibility);
      window.removeEventListener("pagehide", send);
    };
  }, [slug, targetId]);

  return null;
}
