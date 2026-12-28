import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import JsonLd from "@/components/seo/JsonLd";
import RelatedBlogs from "@/components/RelatedBlogs";
import { SITE_URL, serviceJsonLd } from "@/data/organization";
import { AI_PAGE_BY_SLUG, type AiPageContent, type AiSlug } from "@/data/aiPages";
import { SectionHead, Serif, FaqList, faqJsonLd, Glow, ArrowIcon } from "@/components/site/ui";
import { WorkCases, LeadSection } from "@/components/site/sections";
import { AiStrip, AiPipeline, AiServicesSection, AiCore } from "@/components/site/ai";
import AiArena from "@/components/site/AiArena";
import Reveal from "@/components/site/Reveal";
import {
  BehaviourTree,
  GameBlueprint,
  DifficultyChart,
  ChatPhone,
  ChannelHub,
  FantasyGround,
  WinChart,
  VisionPlayer,
  InsightPitch,
} from "@/components/site/aiShowcase";

export function aiPageMetadata(slug: AiSlug): Metadata {
  const p = AI_PAGE_BY_SLUG[slug];
  return {
    title: { absolute: p.metaTitle },
    description: p.metaDesc,
    alternates: { canonical: `${SITE_URL}${p.path}` },
    openGraph: {
      title: p.metaTitle,
      description: p.metaDesc,
      url: `${SITE_URL}${p.path}`,
      type: "website",
      images: [{ url: p.hero, width: 1920, height: 1280, alt: p.heroAlt }],
    },
    twitter: { card: "summary_large_image", title: p.metaTitle, description: p.metaDesc, images: [p.hero] },
  };
}

const STATS = [
  { value: "400+", label: "Clients worldwide" },
  { value: "35", label: "In-house specialists" },
  { value: "Free", label: "Call and written estimate" },
  { value: "5", label: "Markets: US, UK, UAE, AU, IN" },
];

function Crumbs({ p, dark = true }: { p: AiPageContent; dark?: boolean }) {
  return (
    <nav aria-label="Breadcrumb" className={`mb-6 flex flex-wrap gap-2 text-[13px] ${dark ? "text-white/55" : "text-muted"}`}>
      <Link href="/" className={dark ? "hover:text-white" : "hover:text-ink"}>Home</Link>
      <span aria-hidden="true">/</span>
      <Link href="/#ai" className={dark ? "hover:text-white" : "hover:text-ink"}>AI development</Link>
      <span aria-hidden="true">/</span>
      <span className={dark ? "text-white" : "text-ink"}>{p.name}</span>
    </nav>
  );
}

function Ctas({ dark = true, center = false }: { dark?: boolean; center?: boolean }) {
  return (
    <div className={`mt-9 flex flex-wrap gap-3 ${center ? "justify-center" : ""}`}>
      <Link href="#contact" className="btn btn-glow">Get a free estimate <ArrowIcon /></Link>
      <Link href="#pricing" className={dark ? "btn btn-glass" : "btn btn-ghost"}>See launch options</Link>
    </div>
  );
}

function StatRow({ dark = true }: { dark?: boolean }) {
  return (
    <dl className="mt-14 grid grid-cols-2 gap-3 md:grid-cols-4">
      {STATS.map((s) => (
        <div key={s.label} className={`flex flex-col-reverse rounded-3xl p-5 md:p-7 ${dark ? "glass" : "border border-[#E7E6E1] bg-white"}`}>
          <dt className={`mt-1 text-[13px] ${dark ? "text-white/60" : "text-muted"}`}>{s.label}</dt>
          <dd className="display text-[30px] md:text-[44px] font-bold leading-none">{s.value}</dd>
        </div>
      ))}
    </dl>
  );
}

function Eyebrow({ children, dark = true }: { children: ReactNode; dark?: boolean }) {
  return (
    <p className={`inline-flex items-center gap-2.5 rounded-full py-2 pl-2 pr-4 text-[13px] ${dark ? "glass text-white/90" : "border border-[#E3E2DD] bg-white text-ink"}`}>
      <span className={`ai-chip !px-2 !py-0.5 ${dark ? "" : "!text-white !bg-[linear-gradient(120deg,#1078F8,#8B5CF6)]"}`}>✦ AI</span>
      {children}
    </p>
  );
}

/* ------------------------------------------------------------------ */
/* Heroes: one distinct layout per page                                */
/* ------------------------------------------------------------------ */
function Hero({ p }: { p: AiPageContent }) {
  const title = (
    <>
      {p.h1Lead} <Serif className="ai-grad font-normal">{p.h1Accent}</Serif>
    </>
  );

  if (p.slug === "game-ai")
    return (
      <section id="top" className="relative overflow-hidden bg-[#03050B] text-white">
        <Glow />
        <div aria-hidden="true" className="grid-bg absolute inset-0" />
        <div className="wrap relative pb-16 pt-12 md:pt-16">
          <div className="mx-auto max-w-4xl text-center">
            <div className="flex justify-center"><Crumbs p={p} /></div>
            <Eyebrow>{p.eyebrow}</Eyebrow>
            <h1 className="display-xl mt-6 text-[44px] leading-[.95] md:text-[72px]">{title}</h1>
            <p className="mx-auto mt-5 max-w-2xl text-[17px] leading-relaxed text-white/70 md:text-[18px]">{p.intro}</p>
            <Ctas center />
          </div>
          <div className="relative mx-auto mt-12 max-w-6xl">
            <AiArena />
            <p className="mt-3 text-center text-[12px] text-white/45">Real-time simulation running in your browser: every move above is decided by AI.</p>
          </div>
          <StatRow />
        </div>
      </section>
    );

  if (p.slug === "ai-game-app")
    return (
      <section id="top" className="relative overflow-hidden bg-paper text-ink">
        <div aria-hidden="true" className="dot-grid absolute inset-0 [mask-image:radial-gradient(ellipse_at_70%_40%,#000,transparent_75%)]" />
        <div aria-hidden="true" className="orb -right-40 -top-40 h-[620px] w-[620px] bg-[rgba(16,120,248,.18)]" />
        <div aria-hidden="true" className="orb left-1/3 top-[50%] h-[520px] w-[520px] bg-[rgba(139,92,246,.14)]" />
        <div className="wrap relative pb-16 pt-14 md:pt-20">
          <div className="grid items-start gap-12 xl:grid-cols-[.8fr_1.2fr]">
            <div className="xl:pt-10">
              <Crumbs p={p} dark={false} />
              <Eyebrow dark={false}>{p.eyebrow}</Eyebrow>
              <h1 className="display-xl mt-7 text-[46px] leading-[.95] md:text-[76px]">
                {p.h1Lead} <Serif className="font-normal text-accent">{p.h1Accent}</Serif>
              </h1>
              <p className="mt-6 max-w-xl text-[17px] leading-relaxed text-muted md:text-[19px]">{p.intro}</p>
              <Ctas dark={false} />
              <p className="mt-8 max-w-md border-l-2 border-accent pl-4 text-[14px] leading-relaxed text-muted">
                Next to this: our AI design agent drafting a complete game plan, from concept to retention forecast, in under a minute.
              </p>
            </div>
            <GameBlueprint />
          </div>
          <StatRow dark={false} />
        </div>
      </section>
    );

  if (p.slug === "ai-game-chatbot")
    return (
      <section id="top" className="relative overflow-hidden bg-[radial-gradient(ellipse_at_50%_0%,#2A1060_0%,#0D0620_55%,#07040F_100%)] text-white">
        <div aria-hidden="true" className="grid-bg absolute inset-0 opacity-60" />
        <div className="wrap relative pb-16 pt-16 md:pt-24">
          <div className="mx-auto max-w-4xl text-center">
            <div className="flex justify-center"><Crumbs p={p} /></div>
            <Eyebrow>{p.eyebrow}</Eyebrow>
            <h1 className="display-xl mt-7 text-[46px] leading-[.95] md:text-[84px]">{title}</h1>
            <p className="mx-auto mt-6 max-w-2xl text-[17px] leading-relaxed text-white/70 md:text-[19px]">{p.intro}</p>
            <Ctas center />
          </div>
          <div className="relative mt-16 grid items-center gap-8 lg:grid-cols-[1fr_auto_1fr]">
            <div className="hidden flex-col gap-4 lg:flex">
              {[
                ["Understands", "Rules, stats, wallet and the player's own history"],
                ["Speaks", "40+ languages, by text or voice"],
              ].map(([k, v], i) => (
                <div key={k} className="a-float glass ml-auto max-w-[280px] rounded-3xl p-5" style={{ animationDelay: `${-i * 2}s` }}>
                  <p className="font-mono text-[11px] uppercase tracking-[.1em] text-[#C9B8FF]">{k}</p>
                  <p className="mt-1.5 text-[15px] text-white/85">{v}</p>
                </div>
              ))}
            </div>
            <ChatPhone />
            <div className="hidden flex-col gap-4 lg:flex">
              {[
                ["Acts", "Applies teams, opens KYC, books support, with permission"],
                ["Stays safe", "Moderation, responsible-gaming rules, human hand-off"],
              ].map(([k, v], i) => (
                <div key={k} className="a-float glass max-w-[280px] rounded-3xl p-5" style={{ animationDelay: `${-i * 2 - 1}s` }}>
                  <p className="font-mono text-[11px] uppercase tracking-[.1em] text-[#C9B8FF]">{k}</p>
                  <p className="mt-1.5 text-[15px] text-white/85">{v}</p>
                </div>
              ))}
            </div>
          </div>
          <StatRow />
        </div>
      </section>
    );

  if (p.slug === "ai-fantasy")
    return (
      <section id="top" className="relative overflow-hidden bg-[#02090A] text-white">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={p.hero} alt={p.heroAlt} fetchPriority="high" decoding="async" className="absolute inset-0 h-full w-full object-cover opacity-30" style={{ objectPosition: p.heroPos }} />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,#02090A_25%,rgba(2,9,10,.7)_60%,rgba(2,9,10,.9))]" />
        <div aria-hidden="true" className="orb -left-40 top-20 h-[620px] w-[620px] bg-[rgba(61,220,132,.18)]" />
        <div className="wrap relative pb-16 pt-16 md:pt-24">
          <div className="grid items-center gap-12 lg:grid-cols-[1fr_.95fr]">
            <div>
              <Crumbs p={p} />
              <Eyebrow>{p.eyebrow}</Eyebrow>
              <h1 className="display-xl mt-7 text-[46px] leading-[.95] md:text-[80px]">
                {p.h1Lead} <Serif className="font-normal text-[#7CF0B0]">{p.h1Accent}</Serif>
              </h1>
              <p className="mt-6 max-w-xl text-[17px] leading-relaxed text-white/70 md:text-[19px]">{p.intro}</p>
              <Ctas />
            </div>
            <FantasyGround />
          </div>
          <StatRow />
        </div>
      </section>
    );

  // ai-sports-analytics
  return (
    <section id="top" className="relative overflow-hidden bg-black text-white">
      <div aria-hidden="true" className="orb -right-40 top-0 h-[620px] w-[620px] bg-[rgba(16,120,248,.3)]" />
      <div className="wrap relative pb-16 pt-16 md:pt-24">
        <div className="grid items-end gap-8 lg:grid-cols-[1.1fr_.9fr]">
          <div>
            <Crumbs p={p} />
            <Eyebrow>{p.eyebrow}</Eyebrow>
            <h1 className="display-xl mt-7 text-[46px] leading-[.95] md:text-[84px]">{title}</h1>
          </div>
          <div>
            <p className="text-[17px] leading-relaxed text-white/70 md:text-[19px]">{p.intro}</p>
            <Ctas />
          </div>
        </div>
        <div className="mt-14 grid gap-4 lg:grid-cols-[1fr_280px]">
          <VisionPlayer />
          <div className="grid grid-cols-2 content-start gap-3 lg:grid-cols-1">
            {[
              ["Distance · #12", "3.84 km"],
              ["Top speed · #12", "31.2 km/h"],
              ["Sprints", "27"],
              ["Shots tagged", "14"],
            ].map(([k, v], i) => (
              <div key={k} className="a-in corner-box rounded-2xl border border-white/10 bg-white/[.04] p-5" style={{ animationDelay: `${1 + i * 0.25}s` }}>
                <p className="font-mono text-[10.5px] uppercase tracking-[.1em] text-white/50">{k}</p>
                <p className="display mt-1 text-[28px] font-bold">{v}</p>
              </div>
            ))}
          </div>
        </div>
        <p className="mt-3 text-[12px] text-white/45">Illustration of our tracking output on a stock match photo. Sample numbers.</p>
        <StatRow />
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Signature section per page                                          */
/* ------------------------------------------------------------------ */
function Signature({ p }: { p: AiPageContent }) {
  const dark = p.slug !== "ai-game-app";
  const conf: Record<AiSlug, { label: string; title: ReactNode; intro: string; body: ReactNode }> = {
    "game-ai": {
      label: "Inside the NPC brain",
      title: <>Every enemy <Serif className="ai-grad">thinks before it moves.</Serif></>,
      intro: "A behaviour tree picks what to do, utility scores pick how, and learned policies make it feel human. All inside a strict frame budget.",
      body: <BehaviourTree />,
    },
    "ai-game-app": {
      label: "Adaptive difficulty",
      title: <>The game tunes itself <Serif className="text-accent">to every player.</Serif></>,
      intro: "The AI watches skill grow session by session and keeps each player in the flow zone: never bored, never stuck.",
      body: <DifficultyChart />,
    },
    "ai-game-chatbot": {
      label: "One brain, every channel",
      title: <>The same AI, <Serif className="ai-grad">wherever players are.</Serif></>,
      intro: "One assistant connected to your game data, answering in the app, by voice and in your community channels.",
      body: <ChannelHub />,
    },
    "ai-fantasy": {
      label: "Live match intelligence",
      title: <>Win probability, <Serif className="text-[#7CF0B0]">ball by ball.</Serif></>,
      intro: "Models update after every ball or play, so users see their chances move in real time and get AI nudges at the right moment.",
      body: <WinChart />,
    },
    "ai-sports-analytics": {
      label: "From video to insight",
      title: <>Tactics you can <Serif className="ai-grad">actually see.</Serif></>,
      intro: "Tracking data becomes heatmaps, passing networks and workload reports that coaches, fans and fantasy players understand at a glance.",
      body: <InsightPitch />,
    },
  };
  const c = conf[p.slug];
  return (
    <section className={`relative overflow-hidden py-24 md:py-32 ${dark ? "bg-[#05070D] text-white" : "bg-[#F1F0EC]"}`}>
      {dark && <div aria-hidden="true" className="orb -left-40 top-10 h-[560px] w-[560px] bg-[rgba(139,92,246,.2)]" />}
      <div className="wrap relative">
        <SectionHead dark={dark} n="01" label={c.label} title={c.title} intro={c.intro} />
        <Reveal className="mt-14">{c.body}</Reveal>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Feature layouts                                                     */
/* ------------------------------------------------------------------ */
function Features({ p }: { p: AiPageContent }) {
  const head = <SectionHead n="02" label="AI features" title={<>What the AI <Serif>does for you.</Serif></>} />;

  if (p.slug === "ai-game-app")
    return (
      <section className="py-24 md:py-32">
        <div className="wrap">
          {head}
          <ol className="mt-14 border-t border-line">
            {p.features.map((f, i) => (
              <li key={f.t} className="group grid gap-3 border-b border-line py-7 md:grid-cols-[120px_1fr_1.2fr] md:items-center md:gap-8">
                <span className="display text-[44px] font-bold leading-none text-ink/15 transition-colors group-hover:text-accent">0{i + 1}</span>
                <h3 className="display text-[26px] font-bold tracking-[-0.03em] md:text-[34px]">{f.t}</h3>
                <p className="text-[16px] leading-relaxed text-muted">{f.d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
    );

  if (p.slug === "game-ai")
    return (
      <section className="bg-[#03050B] py-24 text-white md:py-32">
        <div className="wrap">
          <SectionHead dark n="02" label="AI systems" title={<>Game AI <Serif className="ai-grad">we ship.</Serif></>} />
          <div className="mt-14 grid gap-px overflow-hidden rounded-[28px] border border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-3">
            {p.features.map((f, i) => (
              <div key={f.t} className="relative flex min-h-[220px] flex-col gap-3 bg-[#05070D] p-7 transition-colors hover:bg-[#0A1020]">
                <span className="font-mono text-[11px] uppercase tracking-[.12em] text-[#3DDC84]">sys.{String(i + 1).padStart(2, "0")} · online</span>
                <h3 className="display mt-auto text-[24px] font-bold tracking-[-0.03em]">{f.t}</h3>
                <p className="text-[14px] leading-relaxed text-white/60">{f.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    );

  if (p.slug === "ai-game-chatbot")
    return (
      <section className="py-24 md:py-32">
        <div className="wrap">
          {head}
          <div className="mx-auto mt-14 flex max-w-4xl flex-col gap-4">
            {p.features.map((f, i) => (
              <div key={f.t} className={`flex max-w-[620px] gap-3 ${i % 2 ? "self-end flex-row-reverse" : ""}`}>
                <span className={`mt-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-[12px] font-bold text-white ${i % 2 ? "bg-ink" : "bg-[linear-gradient(135deg,#8B5CF6,#1078F8)]"}`}>{i % 2 ? "✓" : "AI"}</span>
                <div className={`rounded-[24px] px-6 py-5 ${i % 2 ? "rounded-tr-md bg-ink text-white" : "rounded-tl-md border border-[#E7E6E1] bg-white"}`}>
                  <h3 className="display text-[21px] font-bold tracking-[-0.02em]">{f.t}</h3>
                  <p className={`mt-1 text-[15px] leading-relaxed ${i % 2 ? "text-white/70" : "text-muted"}`}>{f.d}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    );

  if (p.slug === "ai-sports-analytics")
    return (
      <section className="py-24 md:py-32">
        <div className="wrap">
          {head}
          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {p.features.map((f, i) => (
              <div key={f.t} className="corner-box tile tile-light flex min-h-[220px] flex-col gap-3 p-7">
                <span className="w-fit rounded-md bg-[#E9F8EF] px-2 py-1 font-mono text-[10.5px] font-semibold text-[#14843F]">detected · 0.9{9 - i}</span>
                <h3 className="display mt-auto text-[24px] font-bold tracking-[-0.03em]">{f.t}</h3>
                <p className="text-[14px] leading-relaxed text-muted">{f.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    );

  // ai-fantasy: bento with AI core
  return (
    <section className="py-24 md:py-32">
      <div className="wrap">
        {head}
        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-12">
          <div className="tile relative flex min-h-[380px] flex-col gap-4 overflow-hidden bg-[#02090A] p-8 text-white sm:col-span-2 md:p-10 lg:col-span-6 lg:row-span-2">
            <div aria-hidden="true" className="orb -right-24 -top-36 h-[420px] w-[420px] bg-[rgba(61,220,132,.3)]" />
            <p className="label relative text-[#7CF0B0]">{p.highlight.label}</p>
            <h3 className="display relative max-w-md text-[34px] md:text-[48px] font-bold leading-none tracking-[-0.045em]">{p.highlight.t}</h3>
            <AiCore className="relative mx-auto my-4 scale-90 md:scale-100" />
            <p className="relative mt-auto max-w-lg text-[16px] leading-relaxed text-white/65">{p.highlight.d}</p>
          </div>
          {p.features.map((f, i) => (
            <div key={f.t} className={`tile tile-light flex min-h-[200px] flex-col gap-2 p-7 ${i >= 4 ? "lg:col-span-6" : "lg:col-span-3"}`}>
              <span className="text-[13px] font-semibold text-[#14843F]">0{i + 1}</span>
              <h3 className="display mt-auto text-[22px] md:text-[24px] font-bold tracking-[-0.03em]">{f.t}</h3>
              <p className="text-[14px] leading-relaxed text-muted">{f.d}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function AiPage({ slug }: { slug: AiSlug }) {
  const p = AI_PAGE_BY_SLUG[slug];
  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
      { "@type": "ListItem", position: 2, name: p.eyebrow, item: `${SITE_URL}${p.path}` },
    ],
  };

  return (
    <>
      <JsonLd data={serviceJsonLd({ path: p.path, name: p.eyebrow, description: p.answer })} />
      <JsonLd data={faqJsonLd(p.faqs)} />
      <JsonLd data={breadcrumb} />

      <Hero p={p} />
      <AiStrip items={p.capabilities} />

      {/* Quick answer for search and AI engines */}
      <section className="pb-4 pt-20 md:pt-24">
        <div className="wrap">
          <div className="tile tile-light grid gap-6 p-8 md:grid-cols-[220px_1fr] md:p-10 hover:!translate-y-0">
            <p className="label text-accent">Quick answer</p>
            <p className="text-[18px] md:text-[21px] leading-relaxed text-ink">{p.answer}</p>
          </div>
        </div>
      </section>

      <div className="mt-20 md:mt-24">
        <Signature p={p} />
      </div>
      <Features p={p} />
      <AiPipeline n="03" steps={p.pipeline} title={<>From data to <Serif className="ai-grad">smart decisions.</Serif></>} />

      {/* Use cases */}
      <section className="py-24 md:py-32">
        <div className="wrap">
          <SectionHead n="04" label="Where it fits" title={<>Built for <Serif>your product.</Serif></>} />
          <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {p.useCases.map((t, i) => (
              <div key={t.t} className="tile tile-light flex min-h-[220px] flex-col gap-3 p-7">
                <span className="display text-[40px] font-bold leading-none tracking-[-0.04em] text-ink/15">0{i + 1}</span>
                <h3 className="display mt-auto text-[24px] font-bold tracking-[-0.03em]">{t.t}</h3>
                <p className="text-[14px] leading-relaxed text-muted">{t.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Launch options (no prices on the website) */}
      <section id="pricing" className="relative overflow-hidden bg-[#07080C] py-24 text-white md:py-32 scroll-mt-20">
        <Glow variant="center" />
        <div className="wrap relative">
          <SectionHead dark n="05" label={`${p.short} launch options`} title={<>Pick how you want <Serif className="text-accent-soft">to launch.</Serif></>} />
          <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {p.tiers.map((t) => (
              <div key={t.name} className="glass tile tile-glass flex min-h-[200px] md:min-h-[300px] flex-col gap-3 p-7 md:p-8">
                <p className="label text-accent-soft">{t.name}</p>
                <p className="display text-[30px] md:text-[34px] font-bold leading-[1.05] tracking-[-0.035em]">{t.time}</p>
                <p className="mt-auto text-[15px] leading-relaxed text-white/75">{t.d}</p>
                <a href="#contact" className="ulink mt-2 self-start text-[14px] font-semibold text-white">Get a free quote →</a>
              </div>
            ))}
          </div>
          <p className="mt-8 text-[15px] text-white/70">Tell us your idea on a call, WhatsApp or email. We reply within one business day with a free, written plan and estimate.</p>
        </div>
      </section>

      {/* Tech */}
      <section className="py-24 md:py-32">
        <div className="wrap">
          <SectionHead n="06" label="AI tech stack" title={<>Models, engines <Serif>and guardrails.</Serif></>} />
          <dl className="tile tile-light mt-14 px-6 md:px-9 hover:!translate-y-0">
            {p.tech.map((r, i) => (
              <div key={r.k} className={`grid gap-2 py-6 md:grid-cols-[300px_1fr] md:gap-8 md:py-7 ${i ? "border-t border-[#ECEBE6]" : ""}`}>
                <dt className="display text-[20px] md:text-[22px] font-semibold tracking-tight">{r.k}</dt>
                <dd className="text-[16px] leading-relaxed text-muted">{r.v}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-6 text-[13px] text-muted">
            Model and engine names are trademarks of their owners. We pick the model per project for quality, cost and data rules in your market.
          </p>
        </div>
      </section>

      <WorkCases n="07" />
      <FaqList items={p.faqs} n="08" title={<>{p.short} <Serif>questions.</Serif></>} />
      <AiServicesSection n="09" exclude={p.slug} />
      <RelatedBlogs keywords={p.blogKeywords} limit={3} heading="Guides from our team" />
      <LeadSection title={<>Let&apos;s build your <Serif className="text-accent-soft">AI-powered app.</Serif></>} />
    </>
  );
}
