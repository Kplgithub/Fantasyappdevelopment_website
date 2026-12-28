import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowIcon, SectionHead, Serif } from "@/components/site/ui";
import { AI_PAGES, type AiPageContent } from "@/data/aiPages";

/* CSS-only AI visuals for the AI service pages (no client JS). */

const LAYERS = [3, 5, 5, 2];

/** Animated neural network: nodes pulse and signals flow along the wires. */
export function NeuralNet({ className = "", height = 120 }: { className?: string; height?: number }) {
  const w = 320;
  const xs = LAYERS.map((_, i) => 16 + (i * (w - 32)) / (LAYERS.length - 1));
  const pts = LAYERS.map((n, i) =>
    Array.from({ length: n }, (_, j) => ({ x: xs[i], y: ((j + 1) * height) / (n + 1) })),
  );
  const wires: { x1: number; y1: number; x2: number; y2: number; k: string }[] = [];
  pts.slice(0, -1).forEach((layer, i) =>
    layer.forEach((a, ai) =>
      pts[i + 1].forEach((b, bi) => wires.push({ x1: a.x, y1: a.y, x2: b.x, y2: b.y, k: `${i}-${ai}-${bi}` })),
    ),
  );
  return (
    <svg viewBox={`0 0 ${w} ${height}`} className={className} aria-hidden="true" preserveAspectRatio="xMidYMid meet">
      <defs>
        <linearGradient id="ai-wire-g" x1="0" x2="1">
          <stop offset="0" stopColor="#1078F8" />
          <stop offset="1" stopColor="#8B5CF6" />
        </linearGradient>
      </defs>
      {wires.map((l) => (
        <line key={l.k} {...l} stroke="rgba(156,198,255,.16)" strokeWidth="1" />
      ))}
      {wires.filter((_, i) => i % 3 === 0).map((l, i) => (
        <line key={`f${l.k}`} {...l} stroke="url(#ai-wire-g)" strokeWidth="1.4" className="ai-wire" style={{ animationDelay: `${-(i % 7) * 0.23}s` }} />
      ))}
      {pts.flat().map((p, i) => (
        <circle key={i} cx={p.x} cy={p.y} r="4.5" fill={i % 4 === 0 ? "#8B5CF6" : "#1078F8"} stroke="#CFE3FF" strokeWidth="1" className="ai-node" style={{ animationDelay: `${-(i % 6) * 0.4}s` }} />
      ))}
    </svg>
  );
}

/** Hero console: live AI demo with neural net, chat and model meters. */
export function AiConsole({ p }: { p: AiPageContent }) {
  return (
    <aside className="glass relative overflow-hidden rounded-[32px] p-6 md:p-8">
      <div className="ai-scan" aria-hidden="true" />
      <div className="relative flex items-center justify-between gap-3">
        <p className="flex items-center gap-2.5 text-[13px] text-white/75">
          <span className="live-dot" aria-hidden="true" />
          {p.demo.title}
        </p>
        <span className="ai-chip">✦ AI</span>
      </div>
      <NeuralNet className="relative mt-5 h-[96px] w-full" height={110} />
      <div className="relative mt-5 flex flex-col gap-3" aria-label="Sample AI conversation">
        {p.demo.chat.map((m, i) =>
          m.from === "user" ? (
            <p key={i} className="ai-bubble ml-auto max-w-[82%] rounded-[18px] rounded-br-md bg-white/[.1] px-4 py-3 text-[14px] leading-snug text-white/90" style={{ animationDelay: `${0.5 + i * 1.2}s` }}>
              {m.text}
            </p>
          ) : (
            <div key={i} className="ai-bubble flex max-w-[90%] gap-2.5" style={{ animationDelay: `${0.5 + i * 1.2}s` }}>
              <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[linear-gradient(135deg,#1078F8,#8B5CF6)] text-[12px] font-bold" aria-hidden="true">AI</span>
              <p className="rounded-[18px] rounded-tl-md border border-[rgba(156,198,255,.25)] bg-[rgba(16,120,248,.16)] px-4 py-3 text-[14px] leading-snug text-white">{m.text}</p>
            </div>
          ),
        )}
        <p className="ai-bubble ai-typing pl-10" style={{ animationDelay: `${0.5 + p.demo.chat.length * 1.2}s` }} aria-hidden="true">
          <span /><span /><span />
        </p>
      </div>
      <dl className="relative mt-5 grid gap-3 border-t border-white/10 pt-5">
        {p.demo.meters.map((m, i) => (
          <div key={m.label}>
            <div className="flex justify-between text-[12px] text-white/65">
              <dt>{m.label}</dt>
              <dd className="font-semibold text-white">{m.value}%</dd>
            </div>
            <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-white/10">
              <div className="ai-bar h-full rounded-full bg-[linear-gradient(90deg,#1078F8,#8B5CF6)]" style={{ width: `${m.value}%`, animationDelay: `${0.8 + i * 0.25}s` }} />
            </div>
          </div>
        ))}
      </dl>
      <p className="relative mt-4 text-[11px] text-white/45">Sample data from a demo model.</p>
    </aside>
  );
}

/** Spinning rings around an AI core, used inside the highlight tile. */
export function AiCore({ className = "" }: { className?: string }) {
  return (
    <div className={`relative h-[200px] w-[200px] ${className}`} aria-hidden="true">
      <div className="ai-ring inset-0" />
      <div className="ai-ring ai-ring-rev inset-6" />
      <div className="ai-ring inset-12" style={{ animationDuration: "14s" }} />
      <div className="absolute inset-[66px] flex items-center justify-center rounded-full bg-[linear-gradient(135deg,#1078F8,#8B5CF6)] shadow-[0_0_60px_rgba(16,120,248,.8)]">
        <span className="display text-[22px] font-bold text-white">AI</span>
      </div>
      {[0, 72, 144, 216, 288].map((deg) => (
        <span key={deg} className="absolute left-1/2 top-1/2 h-2.5 w-2.5" style={{ transform: `rotate(${deg}deg) translateY(-96px)`, marginLeft: -5, marginTop: -5 }}>
          <span className="ai-node block h-full w-full rounded-full bg-[#9CC6FF]" style={{ animationDelay: `${-deg / 100}s` }} />
        </span>
      ))}
    </div>
  );
}

/** Scrolling strip of AI capabilities. */
export function AiStrip({ items }: { items: string[] }) {
  const row = items.flatMap((t) => [t, "✦"]);
  return (
    <div className="relative overflow-hidden border-t border-white/10 bg-night py-6 text-white" aria-hidden="true">
      <div className="mask-x">
        <div className="marquee display whitespace-nowrap text-[18px] md:text-[22px] font-medium tracking-tight text-white/60">
          {[...row, ...row].map((t, i) => (
            <span key={i} className={t === "✦" ? "ai-grad" : ""}>{t}</span>
          ))}
        </div>
      </div>
    </div>
  );
}

/** Four-step "how the AI works" loop with a moving light beam between steps. */
export function AiPipeline({ steps, n, title }: { steps: { t: string; d: string }[]; n: string; title: ReactNode }) {
  return (
    <section className="relative overflow-hidden bg-[#07080C] py-24 text-white md:py-36">
      <div aria-hidden="true" className="orb left-[10%] top-[20%] h-[520px] w-[520px] bg-[rgba(139,92,246,.22)]" />
      <div aria-hidden="true" className="orb right-[5%] bottom-0 h-[520px] w-[520px] bg-[rgba(16,120,248,.28)]" style={{ animationDelay: "-5s" }} />
      <div aria-hidden="true" className="grid-bg absolute inset-0" />
      <div className="wrap relative">
        <SectionHead dark n={n} label="How the AI works" title={title} />
        <div className="relative mt-16">
          <div aria-hidden="true" className="absolute left-0 right-0 top-[27px] hidden h-px bg-white/10 lg:block">
            <div className="ai-beam h-full w-full" />
          </div>
          <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((s, i) => (
              <li key={s.t} className="relative flex flex-col gap-4">
                <span className="relative flex h-14 w-14 items-center justify-center rounded-2xl border border-[rgba(156,198,255,.35)] bg-[linear-gradient(135deg,rgba(16,120,248,.35),rgba(139,92,246,.35))] display text-[18px] font-bold shadow-[0_0_40px_rgba(16,120,248,.45)]">
                  0{i + 1}
                </span>
                <div className="glass tile tile-glass flex min-h-[170px] flex-col gap-2 rounded-[24px] p-6">
                  <h3 className="display text-[24px] font-bold tracking-[-0.03em]">{s.t}</h3>
                  <p className="text-[15px] leading-relaxed text-white/70">{s.d}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

/** Cards linking to the AI service pages (homepage and AI pages). */
export function AiServicesSection({ n = "05", exclude }: { n?: string; exclude?: string }) {
  const list = AI_PAGES.filter((p) => p.slug !== exclude);
  return (
    <section id="ai" className="relative overflow-hidden bg-night py-24 text-white md:py-32 scroll-mt-20">
      <div aria-hidden="true" className="orb -left-40 top-10 h-[560px] w-[560px] bg-[rgba(139,92,246,.25)]" />
      <div aria-hidden="true" className="orb -right-40 bottom-0 h-[560px] w-[560px] bg-[rgba(16,120,248,.3)]" style={{ animationDelay: "-7s" }} />
      <div className="wrap relative">
        <SectionHead
          dark
          n={n}
          label="AI development"
          title={<>Games and sports apps <Serif className="ai-grad">powered by AI.</Serif></>}
          intro="AI game apps, in-game AI chatbots, game AI for Unity and Unreal, and AI fantasy team builders, built by the same team behind our fantasy platforms."
        />
        <div className={`mt-14 grid gap-4 sm:grid-cols-2 ${list.length === 4 ? "lg:grid-cols-4" : "lg:grid-cols-3"}`}>
          {list.map((p) => (
            <Link key={p.slug} href={p.path} className="glass tile tile-glass group relative flex min-h-[300px] flex-col gap-4 rounded-[28px] p-7">
              <NeuralNet className="pointer-events-none absolute -right-6 top-10 h-[90px] w-[200px] opacity-40" height={100} />
              <div className="relative flex items-start justify-between gap-3">
                <span className="ai-chip">✦ {p.short}</span>
                <span className="arrow flex h-10 w-10 items-center justify-center rounded-full bg-white text-ink" aria-hidden="true"><ArrowIcon className="" /></span>
              </div>
              <h3 className="display relative mt-auto text-[28px] md:text-[30px] font-bold leading-[1.02] tracking-[-0.035em]">{p.name}</h3>
              <p className="relative text-[14px] leading-relaxed text-white/65">{p.note}</p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
