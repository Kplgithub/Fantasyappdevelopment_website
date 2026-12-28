import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import JsonLd from "@/components/seo/JsonLd";
import RelatedBlogs from "@/components/RelatedBlogs";
import { PageHero, SectionHead, Serif, FaqList, faqJsonLd, MarketMarquee } from "@/components/site/ui";
import { MARKET_PAGES } from "@/data/markets";
import { AiServicesSection } from "@/components/site/ai";
import {
  SportCards,
  SportsAppsSection,
  AppShowcase,
  PlatformSection,
  WorkCases,
  MarketsSection,
  ApproachSection,
  TestimonialsSection,
  LeadSection,
} from "@/components/site/sections";

// Serve cached HTML and refresh it in the background every 5 minutes.
export const revalidate = 300;

const TITLE = "Fantasy Sports App Development Company | Global Clients";
const DESC =
  "Custom and white-label fantasy sports apps for cricket, football, basketball, baseball, hockey and kabaddi. 400+ clients worldwide, launch in ~30 days.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESC,
  alternates: { canonical: "https://fantasyappdevelopment.com/" },
  openGraph: {
    title: TITLE,
    description: DESC,
    url: "https://fantasyappdevelopment.com/",
    type: "website",
    images: [{ url: "/img/hero.webp", width: 1920, height: 1280, alt: "Fan following a live match on a fantasy sports app" }],
  },
  twitter: { card: "summary_large_image", title: TITLE, description: DESC, images: ["/img/hero.webp"] },
};

const FAQS = [
  {
    q: "How much does fantasy sports app development cost?",
    a: "It depends on the sports, features, platforms and markets you need. A white-label app is the lowest-cost route because the core is already built; a custom platform costs more because everything is designed for you. Share your brief and we send a written estimate within one business day.",
  },
  {
    q: "How long does it take to build a fantasy sports app?",
    a: "A white-label fantasy app can launch in about 30 days. A custom platform usually takes 8 to 20 weeks, depending on scope, integrations and the number of sports.",
  },
  {
    q: "Do you build fantasy apps for the US, UK, UAE and Australia?",
    a: "Yes. We work with clients worldwide, including the US, UK, UAE and the wider Middle East, Australia, Europe and India, and set up the compliance, payments and game formats each market needs.",
  },
  {
    q: "Can you build an app like Dream11, DraftKings, FanDuel or Sleeper?",
    a: "Yes. We build platforms with comparable features, such as daily contests, season-long leagues, best ball, pick'em and live scoring, under your own brand and product vision.",
  },
  {
    q: "Is real-money fantasy sports legal in my country?",
    a: "It depends on the country and sometimes the state. In India, real-money games are banned under the Online Gaming Act, 2025, so Indian apps are free-to-play or rewards-based. In the US it varies by state. We help you choose a model that fits local rules before we build.",
  },
  {
    q: "Do you build sports apps other than fantasy?",
    a: "Yes. We also build live score apps like Cricbuzz, sports news and media apps like ESPN, stats portals like ESPNcricinfo, and tournament and league apps for cricket, football and other sports.",
  },
  {
    q: "Do you support the app after launch?",
    a: "Yes. We offer maintenance, updates, security monitoring, new features and match-day support after launch.",
  },
];

const FEATURES = [
  { t: "Contest engine", d: "Daily, season-long, head-to-head, private leagues, best ball and pick'em." },
  { t: "Live scoring", d: "Real-time points from licensed sports data feeds, built for match-day spikes." },
  { t: "Wallet & payments", d: "Multi-currency wallets, global payment gateways and fast payouts where permitted." },
  { t: "Compliance", d: "KYC, geolocation and responsible-gaming controls for each market." },
  { t: "Retention", d: "Referrals, streaks, rewards and push notifications that bring users back." },
  { t: "Admin & analytics", d: "One console for matches, contests, users, payouts, fraud checks and reporting." },
];

export default function Home() {
  return (
    <>
      <JsonLd data={faqJsonLd(FAQS)} />
      <PageHero
        eyebrow="Fantasy sports app development company"
        title={
          <>
            Fantasy sports apps, <Serif className="font-normal text-accent-soft">built to win</Serif> on match day.
          </>
        }
        intro="Custom and white-label fantasy sports apps for startups, leagues, media brands and operators in the US, UK, UAE, Australia and India. Plus live score, sports news, stats and tournament apps. Strategy, design, engineering and launch under one roof."
        image="/img/hero.webp"
        imageAlt="Fan filming a stadium match on a phone"
        imagePos="70% center"
        primary={{ label: "Get a free estimate", href: "/contact" }}
        secondary={{ label: "See our work", href: "/#work" }}
        stats={[
          { value: "400+", label: "Clients worldwide" },
          { value: "35", label: "In-house specialists" },
          { value: "~30 days", label: "White-label launch" },
          { value: "Millions", label: "Of users on our apps" },
        ]}
      />

      <MarketMarquee />

      <section id="about-us" className="py-24 md:py-36">
        <div className="wrap">
          <div className="grid gap-8 lg:grid-cols-[240px_1fr] lg:gap-12">
            <p className="label text-muted">(01) Who we are</p>
            <h2 className="display text-[30px] leading-[1.1] md:text-[52px] md:leading-[1.06] font-semibold tracking-[-0.04em] max-w-5xl">
              A 35-person studio that does one thing: <Serif className="text-accent">fantasy sports.</Serif> We have shipped platforms for 400+ clients worldwide, so we already know the scoring rules, the data feeds and the regulations you will face.
            </h2>
          </div>
          <div className="mt-14 grid gap-4 lg:grid-cols-12">
            <div className="tile relative min-h-[320px] md:min-h-[460px] lg:col-span-8">
              <Image src="/img/team.webp" alt="Our developers reviewing a fantasy app build together" fill sizes="(min-width:1024px) 66vw, 100vw" className="zoom object-cover" />
              <span className="glass-dark absolute bottom-5 left-5 rounded-full px-4 py-2 text-[13px] text-white">Our in-house team, Jaipur</span>
            </div>
            <div className="tile tile-light flex flex-col gap-5 p-7 md:p-9 lg:col-span-4">
              <p className="label text-muted">Markets we serve</p>
              <ul className="flex flex-col">
                {MARKET_PAGES.map((m, i) => (
                  <li key={m.slug} className={i ? "border-t border-[#ECEBE6]" : ""}>
                    <Link href={m.path} className="group flex items-center justify-between py-3 display text-[22px] md:text-[26px] font-semibold tracking-[-0.03em] hover:text-accent">
                      {m.name}
                      <span aria-hidden="true" className="text-[18px] transition-transform group-hover:translate-x-1">→</span>
                    </Link>
                  </li>
                ))}
              </ul>
              <Link href="/about-us" className="ulink mt-auto self-start text-[15px] font-semibold">More about the company →</Link>
            </div>
            {[
              ["Fantasy only", "No generic app work. Every engineer here builds fantasy platforms every day."],
              ["Five markets, one team", "Compliance, payments and game formats set up for the US, UK, UAE, Australia and India."],
              ["Built for match day", "Architecture tested for traffic spikes when thousands join a contest at once."],
            ].map(([t, d]) => (
              <div key={t} className="tile tile-light p-7 lg:col-span-4">
                <h3 className="display text-[22px] font-bold tracking-[-0.03em]">{t}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-muted">{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="services" className="pb-24 md:pb-36 scroll-mt-20">
        <div className="wrap">
          <SectionHead
            n="02"
            label="Services"
            title={<>Fantasy apps for <Serif>every sport.</Serif></>}
            intro="Sport-specific scoring, data feeds and contest formats, ready on day one. Pick a sport to see features, formats and how we launch it."
          />
          <div className="mt-14">
            <SportCards />
          </div>
        </div>
      </section>

      <PlatformSection
        shots={[
          { img: "/img/app/match-centre.webp", alt: "Live cricket scorecard screen in a fantasy app we built, held in hand", title: "Live scorecard", caption: "Scores and fantasy points update ball by ball" },
          { img: "/img/app/leaderboard.webp", alt: "Create team screen of a fantasy cricket app we built, held in both hands", title: "Team builder", caption: "Pick players by role, form and selection %" },
        ]}
        features={FEATURES}
      />

      <SportsAppsSection n="04" />
      <AiServicesSection n="05" />
      <AppShowcase n="06" />
      <WorkCases n="07" />
      <MarketsSection n="08" />
      <ApproachSection n="09" />
      <TestimonialsSection />
      <FaqList items={FAQS} n="10" />
      <RelatedBlogs limit={3} />
      <LeadSection />
    </>
  );
}
