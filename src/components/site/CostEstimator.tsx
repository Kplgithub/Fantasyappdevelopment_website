"use client";

import { useMemo, useState } from "react";
import Link from "next/link";

type Opt = { id: string; label: string; note: string; lo: number; hi: number; weeks: [number, number] };

const TYPES: Opt[] = [
  { id: "mvp", label: "MVP", note: "One sport, one format, core features", lo: 5000, hi: 10000, weeks: [6, 10] },
  { id: "white", label: "White label", note: "Branded, ready platform", lo: 7500, hi: 12500, weeks: [2, 6] },
  { id: "mid", label: "Full-featured", note: "Leagues, chat, referrals, full admin", lo: 10000, hi: 15000, weeks: [8, 12] },
  { id: "adv", label: "Advanced", note: "Multi-sport, AI tips, live centre", lo: 15000, hi: 25000, weeks: [12, 20] },
  { id: "real", label: "Real-money", note: "Wallet, KYC, geolocation, compliance", lo: 25000, hi: 45000, weeks: [24, 36] },
];

const SPORTS = ["Cricket", "Football", "Basketball", "Baseball", "Hockey", "Kabaddi", "NFL", "Esports", "Golf", "F1"];

const ADDONS: { id: string; label: string; lo: number; hi: number }[] = [
  { id: "ai", label: "AI team builder & predictions", lo: 2000, hi: 4000 },
  { id: "wallet", label: "Wallet, payments & KYC", lo: 3000, hi: 6000 },
  { id: "social", label: "Private leagues, chat & referrals", lo: 1000, hi: 2000 },
  { id: "live", label: "Live match centre", lo: 1500, hi: 3000 },
  { id: "lang", label: "Multi-language", lo: 1000, hi: 2000 },
  { id: "web", label: "Web app", lo: 1500, hi: 3000 },
];

const usd = (n: number) => `$${(Math.round(n / 500) * 500).toLocaleString("en-US")}`;

export default function CostEstimator() {
  const [type, setType] = useState("mvp");
  const [sports, setSports] = useState<string[]>(["Cricket"]);
  const [addons, setAddons] = useState<string[]>([]);

  const est = useMemo(() => {
    const t = TYPES.find((x) => x.id === type)!;
    const extra = Math.max(0, sports.length - 1) * 0.3;
    let lo = t.lo * (1 + extra);
    let hi = t.hi * (1 + extra);
    addons.forEach((a) => {
      if (a === "wallet" && type === "real") return;
      const o = ADDONS.find((x) => x.id === a)!;
      lo += o.lo;
      hi += o.hi;
    });
    const w0 = Math.round(t.weeks[0] + Math.max(0, sports.length - 1) * 2 + addons.length);
    const w1 = Math.round(t.weeks[1] + Math.max(0, sports.length - 1) * 3 + addons.length * 1.5);
    return { lo, hi, w0, w1, plus: type === "real" };
  }, [type, sports, addons]);

  const toggle = (list: string[], v: string, set: (x: string[]) => void, min = 0) => {
    if (list.includes(v)) {
      if (list.length > min) set(list.filter((x) => x !== v));
    } else set([...list, v]);
  };

  return (
    <div className="grid overflow-hidden rounded-[32px] border border-white/12 bg-white/[.04] backdrop-blur-xl lg:grid-cols-[1.25fr_.75fr]">
      <div className="flex flex-col gap-7 p-6 md:p-9">
        <fieldset>
          <legend className="font-mono text-[11px] uppercase tracking-[.12em] text-white/55">1 · App type</legend>
          <div className="mt-3 grid gap-2 sm:grid-cols-3 lg:grid-cols-5">
            {TYPES.map((t) => (
              <button
                key={t.id}
                type="button"
                aria-pressed={type === t.id}
                onClick={() => setType(t.id)}
                className={`rounded-2xl border px-3.5 py-3 text-left transition-colors ${type === t.id ? "border-[#7DB6FF] bg-[#1078F8]/25" : "border-white/12 hover:border-white/30"}`}
              >
                <span className="block text-[14px] font-semibold text-white">{t.label}</span>
                <span className="mt-0.5 block text-[11.5px] leading-snug text-white/55">{t.note}</span>
              </button>
            ))}
          </div>
        </fieldset>
        <fieldset>
          <legend className="font-mono text-[11px] uppercase tracking-[.12em] text-white/55">2 · Sports ({sports.length})</legend>
          <div className="mt-3 flex flex-wrap gap-2">
            {SPORTS.map((s) => (
              <button
                key={s}
                type="button"
                aria-pressed={sports.includes(s)}
                onClick={() => toggle(sports, s, setSports, 1)}
                className={`rounded-full border px-4 py-2 text-[13px] transition-colors ${sports.includes(s) ? "border-[#7DB6FF] bg-[#1078F8]/25 text-white" : "border-white/15 text-white/70 hover:border-white/35"}`}
              >
                {s}
              </button>
            ))}
          </div>
        </fieldset>
        <fieldset>
          <legend className="font-mono text-[11px] uppercase tracking-[.12em] text-white/55">3 · Add-ons</legend>
          <div className="mt-3 grid gap-2 sm:grid-cols-2">
            {ADDONS.map((a) => {
              const on = addons.includes(a.id);
              const included = a.id === "wallet" && type === "real";
              return (
                <button
                  key={a.id}
                  type="button"
                  aria-pressed={on || included}
                  disabled={included}
                  onClick={() => toggle(addons, a.id, setAddons)}
                  className={`flex items-center gap-3 rounded-2xl border px-4 py-3 text-left text-[13.5px] transition-colors ${on || included ? "border-[#7DB6FF] bg-[#1078F8]/20 text-white" : "border-white/12 text-white/75 hover:border-white/30"}`}
                >
                  <span className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-md border text-[11px] ${on || included ? "border-[#7DB6FF] bg-[#1078F8]" : "border-white/30"}`} aria-hidden="true">{on || included ? "✓" : ""}</span>
                  {a.label}
                  {included && <span className="ml-auto text-[11px] text-white/50">included</span>}
                </button>
              );
            })}
          </div>
        </fieldset>
      </div>

      <div className="relative flex flex-col justify-between gap-6 overflow-hidden border-t border-white/10 bg-[linear-gradient(160deg,#0B6BE4,#5B3BD9)] p-6 md:p-9 lg:border-l lg:border-t-0">
        <div aria-hidden="true" className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-white/15 blur-3xl" />
        <div className="relative" aria-live="polite">
          <p className="font-mono text-[11px] uppercase tracking-[.12em] text-white/75">Estimated build cost</p>
          <p className="display mt-3 text-[40px] font-bold leading-none tracking-[-0.04em] text-white md:text-[52px]">
            {usd(est.lo)}
            <span className="text-white/70"> – </span>
            {usd(est.hi)}
            {est.plus ? "+" : ""}
          </p>
          <p className="mt-4 text-[15px] text-white/85">Timeline: about {est.w0} to {est.w1} weeks</p>
          <p className="mt-1 text-[13px] text-white/65">Android + iOS apps, admin panel, backend and launch. Running costs not included.</p>
        </div>
        <div className="relative">
          <Link href="#contact" className="btn btn-light w-full">Get my exact quote →</Link>
          <p className="mt-3 text-center text-[12px] text-white/70">Free, written estimate within one business day.</p>
        </div>
      </div>
    </div>
  );
}
