import Link from "next/link";
import Image from "next/image";
import type { ReactNode } from "react";
import LazyContactForm from "@/components/contact/LazyContactForm";
import { SectionHead, Serif, ArrowIcon, Glow } from "@/components/site/ui";
import { SPORTS, CONTACT, type SportKey } from "@/data/site";
import { MARKET_PAGES } from "@/data/markets";
import { SPORTS_APP_PAGES } from "@/data/sportsApps";
import { COST_GUIDE_YEAR, COST_GUIDE_PATH, COST_GUIDE_LABEL } from "@/data/costGuide";
import { getApiBase } from "@/utils/api";

/* ------------------------------------------------------------------ */
/* Lead capture: dark stadium section with the enquiry form.           */
/* ------------------------------------------------------------------ */
export function LeadSection({
  title,
  intro,
  id = "contact",
}: {
  title?: ReactNode;
  intro?: ReactNode;
  id?: string;
}) {
  return (
    <section id={id} className="relative overflow-hidden bg-night text-white scroll-mt-20">
      <Image src="/img/stadium.webp" alt="" fill sizes="100vw" className="object-cover opacity-25 grayscale" />
      <div className="absolute inset-0 bg-[linear-gradient(180deg,#06070A_0%,rgba(6,7,10,.55)_40%,rgba(6,7,10,.92)_100%)]" />
      <div aria-hidden="true" className="orb -right-48 top-48 h-[760px] w-[760px] bg-[rgba(16,120,248,.38)]" />
      <div className="wrap relative py-24 md:py-36">
        <p className="label text-white/55">Start a project</p>
        <h2 className="display-xl mt-6 max-w-6xl text-[52px] leading-[.9] md:text-[96px] lg:text-[136px]">
          {title ?? (
            <>
              Let&apos;s build your <Serif className="text-accent-soft">fantasy platform.</Serif>
            </>
          )}
        </h2>
        <div className="mt-14 grid gap-5 lg:grid-cols-[1fr_1.35fr]">
          <div className="glass-dark flex flex-col gap-8 rounded-[28px] p-7 md:p-10">
            <p className="text-[17px] leading-relaxed text-white/80">
              {intro ??
                "Tell us your sport, market and launch date. A senior developer replies within one business day with a scope, timeline and cost estimate. No obligation."}
            </p>

            <div>
              <p className="label text-accent-soft">What happens next</p>
              <ol className="mt-5 flex flex-col">
                {[
                  ["We reply within one business day", "A senior developer reads your brief and asks anything that is missing."],
                  ["A short discovery call", "We talk through sports, formats, market rules and your launch date."],
                  ["Your written estimate", "Scope, timeline and estimate, with white-label and custom options."],
                ].map(([t, d], i) => (
                  <li key={t} className="relative flex gap-4 pb-6 last:pb-0">
                    {i < 2 && <span aria-hidden="true" className="absolute left-[17px] top-10 bottom-1 w-px bg-white/15" />}
                    <span className="display flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-accent text-[14px] font-bold text-white shadow-[0_0_24px_rgba(16,120,248,.6)]">{i + 1}</span>
                    <div>
                      <p className="text-[16px] font-semibold text-white">{t}</p>
                      <p className="mt-1 text-[14px] leading-relaxed text-white/60">{d}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>

            <ul className="grid gap-x-6 gap-y-3 text-[14px] text-white/80 sm:grid-cols-2">
              {[
                "Free scope and cost estimate",
                "White-label launch in about 30 days",
                "Android, iOS, web and admin panel",
                "400+ clients worldwide",
              ].map((t) => (
                <li key={t} className="flex items-start gap-2.5">
                  <svg className="mt-0.5 shrink-0 text-accent-soft" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20 6L9 17l-5-5" /></svg>
                  {t}
                </li>
              ))}
            </ul>

            <div className="mt-auto grid gap-3">
              <a href={CONTACT.whatsapp} target="_blank" rel="noopener" className="tile tile-glass glass group flex items-center gap-3 !rounded-2xl p-4">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#25D366] text-white" aria-hidden="true">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 00-8.6 15.1L2 22l5-1.3A10 10 0 1012 2zm5.4 14.1c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .1-3.3-.8-2.8-1.1-4.5-3.9-4.7-4.1-.1-.2-1.1-1.5-1.1-2.8s.7-2 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.8 2c.1.2.1.4 0 .5l-.3.5-.4.4c-.1.1-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.2 1 2.1 1.3 2.4 1.5.3.1.5.1.6-.1l.9-1c.2-.3.4-.2.6-.1l1.9.9c.3.1.5.2.5.3.1.2.1.7-.1 1.3z"/></svg>
                </span>
                <span className="min-w-0">
                  <span className="block text-[12px] label text-white/55">WhatsApp</span>
                  <span className="block text-[15px] text-white">{CONTACT.phoneDisplay}</span>
                </span>
              </a>
              <a href={`mailto:${CONTACT.email}`} className="tile tile-glass glass group flex items-center gap-3 !rounded-2xl p-4">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-accent text-white" aria-hidden="true">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/></svg>
                </span>
                <span className="min-w-0">
                  <span className="block text-[12px] label text-white/55">Email</span>
                  <span className="block break-all text-[15px] text-white">{CONTACT.email}</span>
                </span>
              </a>
            </div>

            <div className="flex flex-wrap items-center gap-2 border-t border-white/10 pt-6 text-[12px] text-white/80">
              <span className="mr-1 text-white/60">Market pages:</span>
              {MARKET_PAGES.map((m) => (
                <Link key={m.slug} href={m.path} className="rounded-full border border-white/15 px-3 py-1.5 transition-colors hover:border-white/50 hover:bg-white/10">{m.short}</Link>
              ))}
            </div>
          </div>
          <div className="rounded-[28px] bg-white p-6 text-ink shadow-2xl md:p-9">
            <LazyContactForm placeholderClassName="min-h-[560px]" buttonClassName="bg-ink hover:bg-accent text-white rounded-full" />
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Sport photo cards.                                                  */
/* ------------------------------------------------------------------ */
// Bento spans for six cards (first card is the hero tile) and for five.
const BENTO_6 = [
  "lg:col-span-7 lg:row-span-2",
  "lg:col-span-5",
  "lg:col-span-5",
  "lg:col-span-4",
  "lg:col-span-4",
  "lg:col-span-4",
];
const BENTO_5 = ["lg:col-span-7 lg:row-span-2", "lg:col-span-5", "lg:col-span-5", "lg:col-span-6", "lg:col-span-6"];

export function SportCards({ exclude }: { exclude?: SportKey }) {
  const list = SPORTS.filter((s) => s.key !== exclude);
  const spans = list.length === 6 ? BENTO_6 : BENTO_5;
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-12 lg:auto-rows-[300px]">
      {list.map((s, i) => (
        <Link
          key={s.key}
          href={s.href}
          className={`tile group flex min-h-[340px] flex-col justify-end bg-night p-6 text-white lg:min-h-0 ${spans[i] ?? "lg:col-span-4"} ${i === 0 ? "sm:col-span-2" : ""}`}
        >
          <Image
            src={s.card}
            alt={`${s.name} app development`}
            fill
            sizes={i === 0 ? "(min-width:1024px) 58vw, 100vw" : "(min-width:1024px) 40vw, (min-width:640px) 50vw, 100vw"}
            className="zoom object-cover"
            style={{ objectPosition: s.pos }}
          />
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,0)_40%,rgba(0,0,0,.85)_100%)]" />
          <span className="glass absolute left-5 top-5 rounded-full px-3 py-1.5 text-[12px] tracking-[.1em] text-white">{String(i + 1).padStart(2, "0")}</span>
          <div className="relative flex items-end justify-between gap-4">
            <div className="min-w-0">
              <h3 className={`display font-bold leading-none tracking-[-0.04em] ${i === 0 ? "text-[34px] md:text-[56px]" : "text-[28px] md:text-[34px]"}`}>{s.name}</h3>
              <p className="mt-2.5 max-w-[42ch] text-[14px] leading-snug text-white/75">{s.blurb}</p>
            </div>
            <span className="arrow flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-white text-ink" aria-hidden="true">
              <ArrowIcon className="" />
            </span>
          </div>
        </Link>
      ))}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Markets we serve.                                                    */
/* ------------------------------------------------------------------ */
export function MarketsSection({ n = "05", sport, exclude }: { n?: string; sport?: string; exclude?: string }) {
  const list = MARKET_PAGES.filter((m) => m.slug !== exclude);
  return (
    <section id="markets" className="py-24 md:py-32 scroll-mt-20">
      <div className="wrap">
        <SectionHead
          n={n}
          label="Markets"
          title={
            <>
              Built for <Serif>your</Serif> market.
            </>
          }
          intro={`Every market has its own rules, payment methods and fan habits. We set up your ${sport ? sport + " " : ""}app for the country you launch in, then add more as you grow.`}
        />
        <div className={`mt-14 grid gap-4 sm:grid-cols-2 ${list.length === 5 ? "lg:grid-cols-5" : "lg:grid-cols-4"}`}>
          {list.map((m) => (
            <Link key={m.slug} href={m.path} className="tile tile-light group flex min-h-[260px] flex-col gap-4 p-7">
              <div className="flex items-start justify-between gap-3">
                <span className="display text-[40px] font-bold leading-none tracking-[-0.04em] text-ink">{m.code}</span>
                <span className="arrow flex h-10 w-10 items-center justify-center rounded-full bg-[#F1F0EC]" aria-hidden="true"><ArrowIcon className="" /></span>
              </div>
              <h3 className="mt-auto text-[16px] font-semibold">{m.name}</h3>
              <p className="text-[14px] leading-relaxed text-muted">{m.note}</p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Homepage app showcase: store-style screens.                          */
/* ------------------------------------------------------------------ */
const SHOWCASE = [
  { img: "/img/work/screens/myfab11.webp", alt: "Myfab11 fantasy cricket app home screen", tag: "Live client app" },
  { img: "/img/work/screens/battle11.webp", alt: "Battle11 multi-sport fantasy app home screen", tag: "Live client app" },
  { img: "/img/work/screens/live.webp", alt: "Live score app screen with scorecard, win probability and commentary", tag: "Sample design" },
  { img: "/img/work/screens/pitch.webp", alt: "Fantasy football team screen with players on a pitch", tag: "Sample design" },
  { img: "/img/work/screens/contest.webp", alt: "Fantasy contest list with upcoming cricket and football matches", tag: "Sample design" },
  { img: "/img/work/screens/table.webp", alt: "Cricket tournament app with points table and live stream", tag: "Sample design" },
  { img: "/img/work/screens/shorts.webp", alt: "Sports shorts feed with a match highlight", tag: "Sample design" },
];

export function AppShowcase({ n = "03" }: { n?: string }) {
  return (
    <section className="relative overflow-hidden bg-night py-24 text-white md:py-32">
      <Glow variant="center" />
      <div className="wrap relative">
        <SectionHead
          n={n}
          dark
          label="App showcase"
          title={<>Screens fans <Serif className="text-accent-soft">love to open.</Serif></>}
          intro="Myfab11 and Battle11 are live apps we built for clients. The rest are sample screens from our design team for live score, fantasy, tournament and shorts apps."
        />
      </div>
      <div className="relative mt-14 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-4 md:px-[max(20px,calc((100vw-1320px)/2+20px))]">
        {SHOWCASE.map((s) => (
          <figure key={s.img} className="w-[64vw] shrink-0 snap-center sm:w-[260px] lg:w-[280px]">
            <div className="tile tile-glass relative aspect-[9/16] border border-white/10">
              <Image src={s.img} alt={s.alt} fill sizes="(min-width:1024px) 280px, (min-width:640px) 260px, 64vw" className="zoom object-cover" />
            </div>
            {s.tag !== "Live client app" && (
              <figcaption className="mt-3 flex items-center gap-2 text-[12px] uppercase tracking-[.08em] text-white/60">
                {s.tag}
              </figcaption>
            )}
          </figure>
        ))}
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Sports apps beyond fantasy: live score, news, stats, tournaments.    */
/* ------------------------------------------------------------------ */
export function SportsAppsSection({ n = "02", exclude }: { n?: string; exclude?: string }) {
  const list = SPORTS_APP_PAGES.filter((p) => p.slug !== exclude);
  return (
    <section id="sports-apps" className="py-24 md:py-32 scroll-mt-20">
      <div className="wrap">
        <SectionHead
          n={n}
          label="Beyond fantasy"
          title={<>Every kind of <Serif>sports app.</Serif></>}
          intro="Live score apps, sports news and media, stats portals and tournament apps for any sport, built by the same team that builds our fantasy platforms."
        />
        <div className={`mt-14 grid gap-4 sm:grid-cols-2 ${list.length === 4 ? "lg:grid-cols-4" : "lg:grid-cols-3"}`}>
          {list.map((p, i) => (
            <Link key={p.slug} href={p.path} className={`tile group flex min-h-[300px] flex-col gap-4 p-7 ${i === 0 && !exclude ? "bg-night text-white" : "tile-light"}`}>
              <div className="flex items-start justify-between gap-3">
                <span className={`text-[13px] font-semibold ${i === 0 && !exclude ? "text-accent-soft" : "text-accent"}`}>Like {p.like}</span>
                <span className={`arrow flex h-10 w-10 items-center justify-center rounded-full ${i === 0 && !exclude ? "bg-white text-ink" : "bg-[#F1F0EC]"}`} aria-hidden="true"><ArrowIcon className="" /></span>
              </div>
              <h3 className="display mt-auto text-[28px] md:text-[32px] font-bold leading-[1.02] tracking-[-0.035em]">{p.name}</h3>
              <p className={`text-[14px] leading-relaxed ${i === 0 && !exclude ? "text-white/65" : "text-muted"}`}>{p.note}</p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Case studies: our live client platforms.                            */
/* ------------------------------------------------------------------ */
export const CASES = [
  {
    name: "Myfab11",
    cat: "Fantasy cricket",
    href: "https://www.myfab11.com/",
    img: "/img/work/myfab11.webp",
    alt: "Myfab11 fantasy cricket app open on a phone in a city street at night",
    desc: "A free-to-play fantasy cricket app where fans build teams for every match, talk cricket with the community and earn Fab Coins rewards. Built for iOS and Android.",
    built: ["Match-by-match team builder with live points", "Community discussion and live leaderboards", "Fab Coins rewards and referral loop"],
  },
  {
    name: "Battle11",
    cat: "Multi-sport fantasy",
    href: "https://battle11.com/",
    img: "/img/work/battle11.webp",
    alt: "Battle11 multi-sport fantasy app open on a phone held in hand",
    desc: "A multi-sport fantasy platform with a dual wallet for USDT and coins, instant cashouts and a referral programme that turns players into promoters.",
    built: ["Several sports in one app", "Dual USDT and coin wallet with instant cashouts", "Referral programme and Android app"],
  },
];

export function WorkCases({ n = "04", heading = true }: { n?: string; heading?: boolean }) {
  return (
    <section id="work" className="py-24 md:py-36">
      <div className="wrap flex flex-col gap-14 md:gap-20">
        {heading && (
          <SectionHead
            n={n}
            label="Selected work"
            title={
              <>
                Platforms live <Serif>today.</Serif>
              </>
            }
            action={
              <Link href="/portfolio" className="ulink text-[15px] font-semibold">
                View all projects →
              </Link>
            }
          />
        )}
        <div className="grid gap-4 lg:grid-cols-12">
          {CASES.map((c, i) => {
            const photo = (
              <div key={c.name + "-img"} className={`tile relative min-h-[340px] md:min-h-[520px] lg:col-span-7 ${i % 2 ? "lg:order-2" : ""}`}>
                <Image src={c.img} alt={c.alt} fill sizes="(min-width:1024px) 58vw, 100vw" className="zoom object-cover" />
              </div>
            );
            const text = (
              <article key={c.name} className={`tile tile-light flex flex-col gap-5 p-7 md:p-10 lg:col-span-5 ${i % 2 ? "lg:order-1" : ""}`}>
                <p className="label text-muted">Case {String(i + 1).padStart(2, "0")}</p>
                <h3 className="display text-[48px] font-bold leading-[.95] tracking-[-0.045em] md:text-[72px]">{c.name}</h3>
                <p className="text-[17px] leading-relaxed text-[#4A4A52]">{c.desc}</p>
                <ul className="border-b border-[#ECEBE6]">
                  {c.built.map((b, k) => (
                    <li key={b} className="flex gap-4 border-t border-[#ECEBE6] py-3.5 text-[15px] text-[#3A3A42]">
                      <span className="min-w-[22px] text-[13px] font-semibold text-accent">0{k + 1}</span>
                      {b}
                    </li>
                  ))}
                </ul>
                <div className="mt-auto flex flex-wrap gap-3 pt-2">
                  <Link href="/contact" className="btn btn-dark">Build an app like {c.name} <ArrowIcon /></Link>
                  <a href={c.href} target="_blank" rel="noopener" className="btn btn-ghost">Visit live site ↗</a>
                </div>
              </article>
            );
            return i % 2 ? [text, photo] : [photo, text];
          })}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* App screens gallery + Battle11 how-to-play steps (portfolio page).   */
/* ------------------------------------------------------------------ */
const SCREENS = [
  { img: "/img/work/screens/myfab11.webp", alt: "Myfab11 fantasy cricket app home screen with match list and Refer and Earn banner" },
  { img: "/img/work/screens/battle11.webp", alt: "Battle11 multi-sport fantasy app home screen with cricket, football and basketball tabs" },
  { img: "/img/work/screens/app-home.webp", alt: "Fantasy cricket app home screen with upcoming matches and contests" },
  { img: "/img/work/screens/app-team.webp", alt: "Fantasy cricket team builder screen with player picks and points" },
  { img: "/img/work/screens/app-score.webp", alt: "Fantasy cricket live scorecard screen with batting figures" },
];

const BATTLE11_STEPS = [
  ["Select a match", "Pick the match you want to play from the upcoming list."],
  ["Select a contest", "Choose from mega, head-to-head and free contests for that match."],
  ["Create your team", "Pick 11 players across categories inside the credit limit."],
  ["Pick captain and vice-captain", "Captain earns 2x points and vice-captain 1.5x."],
  ["Join contests", "Check the entry fee and discount, then join in one tap."],
];

export function ScreensSection({ n = "02" }: { n?: string }) {
  return (
    <>
      <section className="relative overflow-hidden bg-night py-24 text-white md:py-32">
        <Glow variant="center" />
        <div className="wrap relative">
          <SectionHead
            n={n}
            label="Inside the apps"
            dark
            title={<>Real screens from <Serif className="text-accent-soft">live apps.</Serif></>}
            intro="Home, team builder and live scorecard screens from fantasy apps we built and run for clients."
          />
          <div className="mask-x -mx-5 mt-14 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-4 lg:mx-0 lg:grid lg:grid-cols-5 lg:overflow-visible lg:px-0">
            {SCREENS.map((s) => (
              <div key={s.img} className="tile tile-glass relative aspect-[9/16] w-[68vw] shrink-0 snap-center border border-white/10 sm:w-[300px] lg:w-auto">
                <Image src={s.img} alt={s.alt} fill sizes="(min-width:1024px) 20vw, 68vw" className="zoom object-cover" />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 md:py-32">
        <div className="wrap">
          <SectionHead
            label="Battle11 · How it plays"
            title={<>Six steps from match to <Serif>leaderboard.</Serif></>}
            intro="The user journey we built for Battle11, from picking a match to joining contests."
            action={
              <a href="https://www.battle11.com/how" target="_blank" rel="noopener" className="ulink text-[15px] font-semibold">
                See it on battle11.com ↗
              </a>
            }
          />
          <ol className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {BATTLE11_STEPS.map(([t, d], i) => (
              <li key={t} className="tile tile-light flex flex-col">
                <div className="relative aspect-square overflow-hidden bg-white">
                  <Image src={`/img/work/screens/battle11-step${i + 1}.webp`} alt={`Battle11 app: ${t.toLowerCase()} screen`} fill sizes="(min-width:1024px) 30vw, (min-width:640px) 45vw, 90vw" className="zoom object-contain" />
                </div>
                <div className="flex gap-4 border-t border-[#ECEBE6] p-6">
                  <span className="display text-[28px] font-bold leading-none text-accent">0{i + 1}</span>
                  <div>
                    <h3 className="text-[17px] font-semibold">{t}</h3>
                    <p className="mt-1 text-[14px] leading-relaxed text-muted">{d}</p>
                  </div>
                </div>
              </li>
            ))}
            <li className="tile flex flex-col justify-between gap-6 bg-night p-8 text-white">
              <span className="display text-[64px] font-bold leading-none text-accent-soft">06</span>
              <div>
                <h3 className="display text-[32px] font-bold leading-tight tracking-[-0.03em]">Create up to 6 teams per match</h3>
                <p className="mt-3 text-[15px] leading-relaxed text-white/70">More teams, more strategies. Want this flow in your own app?</p>
              </div>
              <Link href="/contact" className="btn btn-glow self-start">Build an app like Battle11 <ArrowIcon /></Link>
            </li>
          </ol>
        </div>
      </section>
    </>
  );
}

/* ------------------------------------------------------------------ */
/* Launch options + process.                                            */
/* ------------------------------------------------------------------ */
export function ApproachSection({ n = "05" }: { n?: string }) {
  const steps = [
    ["Discovery", "We study your market, sports and business model, then agree scope, timeline and budget in writing."],
    ["Design", "Clickable product design for the app and the admin console, refined with you before any code."],
    ["Engineering", "Weekly builds you can test, with sports data feeds, payments and compliance built in."],
    ["Launch & scale", "App Store, Play Store and web release, then monitoring through live match days and new features."],
  ];
  return (
    <section id="approach" className="py-24 md:py-32">
      <div className="wrap">
        <SectionHead n={n} label="Approach" title={<>Two ways to launch. <Serif>One standard.</Serif></>} />
        <div className="mt-14 grid gap-4 lg:grid-cols-12">
          <div className="tile tile-light flex min-h-[300px] flex-col gap-4 p-8 md:p-11 lg:col-span-5">
            <p className="label text-muted">White-label</p>
            <p className="display text-[56px] font-bold leading-none tracking-[-0.05em] md:text-[80px]">~30 days</p>
            <p className="mt-auto text-[16px] leading-relaxed text-muted">A proven platform with your brand, sports and contest formats. The fastest and lowest-cost way to test a market.</p>
          </div>
          <div className="tile flex min-h-[300px] flex-col gap-4 bg-night p-8 text-white md:p-11 lg:col-span-7">
            <Glow variant="corner" />
            <p className="label relative text-white/55">Custom build</p>
            <p className="display relative text-[56px] font-bold leading-none tracking-[-0.05em] md:text-[80px]">8–20 weeks</p>
            <p className="relative mt-auto max-w-lg text-[16px] leading-relaxed text-white/65">Your own scoring, formats, experience and integrations, built from the ground up for scale.</p>
          </div>
        </div>
        <ol className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map(([t, d], i) => (
            <li key={t} className="tile tile-light flex min-h-[250px] flex-col gap-3 p-7">
              <span className="display text-[52px] font-bold leading-none tracking-[-0.05em] text-accent">0{i + 1}</span>
              <h3 className="display mt-auto text-[24px] font-semibold tracking-tight">{t}</h3>
              <p className="text-[15px] leading-relaxed text-muted">{d}</p>
            </li>
          ))}
        </ol>
        <p className="mt-8 text-[15px] text-muted">
          Want the numbers first? Read our <Link href={COST_GUIDE_PATH} className="ulink font-semibold text-ink">{COST_GUIDE_LABEL.toLowerCase()} and timeline guide</Link>.
        </p>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Testimonials from the admin panel.                                   */
/* ------------------------------------------------------------------ */
type Testimonial = { _id: string; author: string; authorPost?: string; title?: string; description: string; image?: string };

export async function TestimonialsSection() {
  let items: Testimonial[] = [];
  try {
    const res = await fetch(`${getApiBase()}/testimonials`, { next: { revalidate: 300 } });
    if (res.ok) {
      const json = await res.json();
      if (json.status && Array.isArray(json.data)) items = json.data;
    }
  } catch {
    items = [];
  }
  if (!items.length) return null;
  return (
    <section className="py-12 md:py-20">
      <div className="wrap">
        <div className="tile relative bg-night p-8 text-white md:p-16">
          <div aria-hidden="true" className="orb -bottom-64 -left-40 h-[520px] w-[520px] bg-[rgba(16,120,248,.4)]" />
          <p className="label relative text-white/55">What clients say</p>
          <div className={`relative mt-10 grid gap-12 ${items.length > 1 ? "lg:grid-cols-2" : ""}`}>
            {items.slice(0, 4).map((t) => (
              <figure key={t._id} className="flex flex-col gap-6">
                <span className="serif text-[96px] leading-[.4] text-accent" aria-hidden="true">“</span>
                <blockquote className="serif text-[28px] leading-[1.2] md:text-[36px]">{t.description}</blockquote>
                <figcaption className="text-[14px] text-white/60">
                  <span className="font-semibold text-white">{t.author}</span>
                  {t.authorPost ? ` · ${t.authorPost}` : ""}
                  {t.title ? ` · ${t.title}` : ""}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Internal link to the yearly cost guide.                              */
/* ------------------------------------------------------------------ */
export function CostGuideBanner({ topic = "fantasy app" }: { topic?: string }) {
  return (
    <section className="pb-6 pt-2 md:pb-10">
      <div className="wrap">
        <div className="tile tile-light flex flex-col items-start justify-between gap-5 p-7 md:flex-row md:items-center md:p-9">
          <div className="max-w-2xl">
            <p className="label text-muted">Planning your budget?</p>
            <p className="display mt-2 text-[24px] font-semibold leading-tight tracking-tight md:text-[28px]">
              See what your {topic} will cost to build in {COST_GUIDE_YEAR}.
            </p>
            <p className="mt-2 text-[15px] leading-relaxed text-muted">
              Our <Link href={COST_GUIDE_PATH} className="ulink font-semibold text-ink">{COST_GUIDE_LABEL.toLowerCase()} guide</Link> breaks it down by app type, sport, feature and market, with a free calculator.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link href={`${COST_GUIDE_PATH}#calculator`} className="btn btn-dark">Estimate my cost <ArrowIcon /></Link>
            <Link href={COST_GUIDE_PATH} className="btn btn-ghost">Read the guide</Link>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Simple CTA band.                                                     */
/* ------------------------------------------------------------------ */
export function CtaBand({ title, text, label = "Get a free quote" }: { title: ReactNode; text?: string; label?: string }) {
  return (
    <section className="py-20 md:py-24">
      <div className="wrap">
        <div className="tile relative flex flex-col items-start justify-between gap-8 bg-night p-10 text-white md:flex-row md:items-center md:p-14">
          <div aria-hidden="true" className="orb -left-40 -bottom-60 h-[520px] w-[520px] bg-[rgba(16,120,248,.4)]" />
          <div className="relative max-w-2xl">
            <h2 className="display text-[34px] font-bold leading-[1.02] tracking-[-0.04em] md:text-[52px]">{title}</h2>
            {text && <p className="mt-4 text-[16px] text-white/65">{text}</p>}
          </div>
          <div className="relative flex flex-wrap gap-3">
            <Link href="/contact" className="btn btn-glow">{label} <ArrowIcon /></Link>
            <a href={CONTACT.whatsapp} target="_blank" rel="noopener" className="btn btn-glass">WhatsApp</a>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Platform: real phones + feature grid (dark).                         */
/* ------------------------------------------------------------------ */
export function PlatformSection({
  n = "03",
  title,
  intro,
  shots,
  features,
}: {
  n?: string;
  title?: ReactNode;
  intro?: string;
  shots: { img: string; alt: string; title: string; caption: string }[];
  features: { t: string; d: string }[];
}) {
  // With two photos: photo (7 cols, 2 rows) beside two glass cards, then the mirror.
  // Remaining feature cards fill rows below. Without photos: an even glass grid.
  const glassCard = (f: { t: string; d: string }, i: number, span: string) => (
    <div key={f.t} className={`glass tile tile-glass flex min-h-[220px] flex-col gap-3 p-7 md:p-9 ${span}`}>
      <span className="text-[13px] text-white/60">{String(i + 1).padStart(2, "0")}</span>
      <h3 className="display text-[26px] font-bold tracking-[-0.035em] md:text-[32px]">{f.t}</h3>
      <p className="text-[15px] leading-relaxed text-white/65">{f.d}</p>
    </div>
  );
  const shot = (s: { img: string; alt: string; title: string; caption: string }, k: number) => (
    <figure key={s.img} className="tile relative m-0 min-h-[380px] border border-white/10 sm:col-span-2 lg:col-span-7 lg:row-span-2">
      <Image src={s.img} alt={s.alt} fill sizes="(min-width:1024px) 58vw, 100vw" className="zoom object-cover" />
      <figcaption className="glass-dark absolute inset-x-4 bottom-4 flex flex-wrap items-center justify-between gap-2 rounded-[20px] px-5 py-4 text-[14px] text-white/70">
        {k !== 0 && <span className="text-[16px] font-semibold text-white">{s.title}</span>}
        <span>{s.caption}</span>
      </figcaption>
    </figure>
  );
  const cells: ReactNode[] = [];
  if (shots.length >= 2 && features.length >= 4) {
    cells.push(shot(shots[0], 0), glassCard(features[0], 0, "lg:col-span-5"), glassCard(features[1], 1, "lg:col-span-5"));
    cells.push(glassCard(features[2], 2, "lg:col-span-5"), shot(shots[1], 1), glassCard(features[3], 3, "lg:col-span-5"));
    features.slice(4).forEach((f, j) => cells.push(glassCard(f, j + 4, features.length - 4 === 2 ? "lg:col-span-6" : "lg:col-span-4")));
  } else {
    shots.forEach((s, k) => cells.push(shot(s, k)));
    features.forEach((f, i) => cells.push(glassCard(f, i, "lg:col-span-4")));
  }
  return (
    <section className="relative overflow-hidden bg-[#07080C] py-24 text-white md:py-36">
      <Glow variant="center" />
      <div aria-hidden="true" className="orb -left-32 bottom-0 h-[500px] w-[500px] bg-[rgba(125,182,255,.16)]" style={{ animationDelay: "-5s" }} />
      <div className="wrap relative">
        <SectionHead
          dark
          n={n}
          label="The platform"
          title={title ?? <>Everything a fantasy business needs, <Serif className="text-accent-soft">engineered for scale.</Serif></>}
          intro={intro}
        />
        <div className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-12 lg:auto-rows-[minmax(220px,auto)]">{cells}</div>
      </div>
    </section>
  );
}
