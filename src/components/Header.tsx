"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { SPORTS, NAV } from "@/data/site";
import { SPORTS_APP_PAGES } from "@/data/sportsApps";
import { AI_PAGES } from "@/data/aiPages";
import { COST_GUIDE_PATH, COST_GUIDE_LABEL } from "@/data/costGuide";

export default function Header() {
  const [open, setOpen] = useState(false);
  const [svcOpen, setSvcOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    setOpen(false);
    setSvcOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className="sticky top-0 z-50 bg-night/80 text-white backdrop-blur-xl border-b border-white/10">
      <div className="wrap flex h-[72px] items-center justify-between gap-6">
        <Link href="/" aria-label="Fantasy App Development home" className="shrink-0">
          <Image
            src="/img/logo.webp"
            alt="Fantasy App Development"
            width={1013}
            height={240}
            className="h-10 w-auto sm:h-11"
            loading="eager"
          />
        </Link>

        <nav aria-label="Main" className="hidden lg:flex items-center gap-9 text-[15px] text-white/80">
          <div
            className="relative"
            onMouseEnter={() => setSvcOpen(true)}
            onMouseLeave={() => setSvcOpen(false)}
          >
            <button
              type="button"
              className="flex items-center gap-1.5 hover:text-white"
              aria-expanded={svcOpen}
              onClick={() => setSvcOpen((v) => !v)}
            >
              Services
              <svg width="10" height="10" viewBox="0 0 10 10" aria-hidden="true"><path d="M1 3l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.5" /></svg>
            </button>
            {svcOpen && (
              <div className="absolute left-1/2 top-full -translate-x-1/2 pt-4">
                <div className="w-[1000px] max-w-[calc(100vw-40px)] rounded-2xl border border-white/10 bg-[#0E0F14] p-3 shadow-2xl grid grid-cols-4 gap-1">
                  <p className="col-span-2 px-4 pt-2 pb-1 text-[11px] uppercase tracking-[.12em] text-white/40">Fantasy sports apps</p>
                  <p className="px-4 pt-2 pb-1 text-[11px] uppercase tracking-[.12em] text-white/40">Sports apps</p>
                  <p className="px-4 pt-2 pb-1 text-[11px] uppercase tracking-[.12em] text-white/40">✦ AI development</p>
                  <div className="col-span-2 grid grid-cols-2 gap-1">
                    {SPORTS.map((s) => (
                      <Link
                        key={s.key}
                        href={s.href}
                        className="rounded-xl px-4 py-3 hover:bg-white/5"
                      >
                        <span className="block text-[15px] text-white">{s.name}</span>
                        <span className="block text-[13px] text-white/60 mt-0.5 leading-snug">{s.blurb}</span>
                      </Link>
                    ))}
                  </div>
                  <div className="flex flex-col gap-1 border-l border-white/10 pl-1">
                    {SPORTS_APP_PAGES.map((p) => (
                      <Link key={p.slug} href={p.path} className="rounded-xl px-4 py-3 hover:bg-white/5">
                        <span className="block text-[15px] text-white">{p.name}</span>
                        <span className="block text-[13px] text-white/60 mt-0.5 leading-snug">Like {p.like}</span>
                      </Link>
                    ))}
                  </div>
                  <div className="flex flex-col gap-1 border-l border-white/10 pl-1">
                    {AI_PAGES.map((p) => (
                      <Link key={p.slug} href={p.path} className="rounded-xl px-4 py-3 hover:bg-white/5">
                        <span className="block text-[15px] text-white">{p.name}</span>
                        <span className="block text-[13px] text-white/60 mt-0.5 leading-snug">{p.capabilities.slice(0, 2).join(", ")}</span>
                      </Link>
                    ))}
                  </div>
                  <Link href={COST_GUIDE_PATH} className="col-span-4 mt-1 flex items-center justify-between rounded-xl border-t border-white/10 px-4 py-3 hover:bg-white/5">
                    <span className="text-[15px] text-white">{COST_GUIDE_LABEL}: full price &amp; build guide</span>
                    <span className="text-[13px] text-white/60">Free cost calculator →</span>
                  </Link>
                </div>
              </div>
            )}
          </div>
          {NAV.slice(1).map((n) => (
            <Link
              key={n.href}
              href={n.href}
              className={`hover:text-white ${pathname?.startsWith(n.href) ? "text-white" : ""}`}
            >
              {n.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <Link href="/contact" className="btn btn-glow hidden sm:inline-flex !py-3 !px-5 text-[14px]">
            Get a free quote
          </Link>
          <button
            type="button"
            className="lg:hidden flex h-11 w-11 items-center justify-center rounded-full border border-white/20"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
              {open ? (
                <path d="M3 3l12 12M15 3L3 15" stroke="currentColor" strokeWidth="1.6" />
              ) : (
                <path d="M2 5h14M2 9h14M2 13h14" stroke="currentColor" strokeWidth="1.6" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {open && (
        <div className="lg:hidden absolute inset-x-0 top-full h-[calc(100dvh-72px)] overflow-y-auto bg-night">
          <div className="wrap py-8 flex flex-col gap-8">
            <div>
              <p className="label text-white/55 mb-3">Services</p>
              <ul className="flex flex-col">
                {SPORTS.map((s) => (
                  <li key={s.key} className="border-b border-white/10">
                    <Link href={s.href} className="block py-3.5 text-lg">{s.name}</Link>
                  </li>
                ))}
                {SPORTS_APP_PAGES.map((p) => (
                  <li key={p.slug} className="border-b border-white/10">
                    <Link href={p.path} className="block py-3.5 text-lg">{p.name}</Link>
                  </li>
                ))}
                {AI_PAGES.map((p) => (
                  <li key={p.slug} className="border-b border-white/10">
                    <Link href={p.path} className="block py-3.5 text-lg">✦ {p.name}</Link>
                  </li>
                ))}
                <li className="border-b border-white/10">
                  <Link href={COST_GUIDE_PATH} className="block py-3.5 text-lg">{COST_GUIDE_LABEL} guide</Link>
                </li>
              </ul>
            </div>
            <ul className="flex flex-col">
              {NAV.slice(1).map((n) => (
                <li key={n.href} className="border-b border-white/10">
                  <Link href={n.href} className="block py-3.5 text-2xl display">{n.label}</Link>
                </li>
              ))}
            </ul>
            <Link href="/contact" className="btn btn-light w-full">Get a free quote</Link>
          </div>
        </div>
      )}
    </header>
  );
}
