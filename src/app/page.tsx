import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import JsonLd from "@/components/seo/JsonLd";
import RelatedBlogs from "@/components/RelatedBlogs";
import { PageHero, SectionHead, Serif, FaqList, faqJsonLd } from "@/components/site/ui";
import {
  SportCards,
  PlatformSection,
  WorkCases,
  MarketsSection,
  ApproachSection,
  TestimonialsSection,
  LeadSection,
} from "@/components/site/sections";

// Serve cached HTML and refresh it in the background every 5 minutes.
export const revalidate = 300;

const TITLE = "Fantasy Sports App Development Company | US, UK, UAE, Australia & India";
const DESC =
  "Custom and white-label fantasy sports apps for cricket, football, basketball, baseball, hockey and kabaddi. 400+ clients worldwide, launch in about 30 days. Get a free estimate.";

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
            Fantasy sports apps, <Serif className="text-accent-soft">built to win</Serif> on match day.
          </>
        }
        intro="Custom and white-label fantasy sports apps for startups, leagues, media brands and operators in the US, UK, UAE, Australia and India. Strategy, design, engineering and launch under one roof."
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

      <section className="py-24 md:py-36">
        <div className="wrap grid gap-10 lg:grid-cols-[240px_1fr] lg:gap-12">
          <p className="label text-muted">(01) Who we are</p>
          <div className="flex flex-col gap-12">
            <h2 className="display text-[30px] leading-[1.15] md:text-[44px] md:leading-[1.12] font-medium max-w-4xl">
              A 35-person studio that does one thing: <Serif>fantasy sports.</Serif> We have shipped platforms for 400+ clients worldwide, so we already know the scoring rules, the data feeds and the regulations you will face.
            </h2>
            <div className="relative aspect-[16/9] overflow-hidden rounded-3xl">
              <Image src="/img/team.webp" alt="Our developers reviewing a fantasy app build together" fill sizes="(min-width:1024px) 70vw, 100vw" className="object-cover" />
            </div>
            <div className="grid gap-8 md:grid-cols-3">
              {[
                ["Fantasy only", "No generic app work. Every engineer here builds fantasy platforms every day."],
                ["Five markets, one team", "Compliance, payments and game formats set up for the US, UK, UAE, Australia and India."],
                ["Built for match day", "Architecture tested for traffic spikes when thousands join a contest at once."],
              ].map(([t, d]) => (
                <div key={t} className="border-t border-line pt-5">
                  <h3 className="text-[16px] font-semibold">{t}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-muted">{d}</p>
                </div>
              ))}
            </div>
            <Link href="/about-us" className="self-start text-[15px] font-medium underline underline-offset-[6px]">More about the company</Link>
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
          { img: "/img/app/match-centre.webp", alt: "Fan checking live fantasy points on a match centre screen", title: "Live match centre", caption: "Points update ball by ball, play by play" },
          { img: "/img/app/leaderboard.webp", alt: "User checking a fantasy league leaderboard on a phone", title: "Leagues & leaderboards", caption: "Mega contests, private leagues, head-to-head" },
        ]}
        features={FEATURES}
      />

      <WorkCases n="04" />
      <MarketsSection n="05" />
      <ApproachSection n="06" />
      <TestimonialsSection />
      <FaqList items={FAQS} n="07" />
      <RelatedBlogs limit={3} />
      <LeadSection />
    </>
  );
}
