import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import JsonLd from "@/components/seo/JsonLd";
import RelatedBlogs from "@/components/RelatedBlogs";
import { SITE_URL, ORG_ID } from "@/data/organization";
import { SectionHead, Serif, FaqList, faqJsonLd, Glow, ArrowIcon } from "@/components/site/ui";
import { LeadSection, WorkCases } from "@/components/site/sections";
import CostEstimator from "@/components/site/CostEstimator";
import { CONTACT } from "@/data/site";

export const revalidate = 300;

// Change YEAR (and UPDATED) once a year; the URL stays the same.
const YEAR = 2027;
const UPDATED = "2026-12-28";
const PATH = "/fantasy-app-development-cost";
const TITLE = `Fantasy App Development Cost ${YEAR}: Full Price & Build Guide`;
const DESC = `How much does fantasy app development cost in ${YEAR}? USD prices by app type, sport, feature and market, running costs, timelines and a free cost calculator.`;

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESC,
  alternates: { canonical: `${SITE_URL}${PATH}` },
  openGraph: { title: TITLE, description: DESC, url: `${SITE_URL}${PATH}`, type: "article", images: [{ url: "/img/stadium.webp", width: 1920, height: 1280, alt: "Floodlit stadium on match night" }] },
  twitter: { card: "summary_large_image", title: TITLE, description: DESC, images: ["/img/stadium.webp"] },
};

const TOC = [
  ["calculator", "Cost calculator"],
  ["by-type", "Cost by app type"],
  ["by-approach", "White label vs custom"],
  ["by-sport", "Cost by sport"],
  ["by-feature", "Cost by feature"],
  ["by-market", "Cost by market"],
  ["breakdown", "Where the budget goes"],
  ["running", "Running costs"],
  ["sample", "Sample first-year budget"],
  ["timeline", "Timeline"],
  ["ai", "AI features cost"],
  ["save", "Ways to save"],
  ["choose", "Choosing a developer"],
  ["faq", "FAQ"],
] as const;

const TYPES = [
  ["Basic MVP", "One sport, one format, sign-up, team builder, contests or leagues, live scoring, leaderboard, admin panel", "$5,000 – $10,000", "6–10 weeks"],
  ["Full-featured app", "MVP plus private leagues, referrals, push alerts, chat, several contest types, full admin panel", "$10,000 – $15,000", "2–3 months"],
  ["Advanced platform", "Multi-sport, AI tips, gamification, live match centre, advanced analytics", "$15,000 – $25,000", "3–5 months"],
  ["Real-money / enterprise", "Wallet, KYC, geolocation, responsible gaming, multi-region compliance, high-scale infrastructure", "$25,000+", "6–9+ months"],
];

const APPROACHES = [
  ["White label platform", "$7,500 – $12,500", "2–6 weeks", "Fast launches, media brands, sponsors", "Less control over the roadmap"],
  ["Clone script", "Low upfront price", "Days", "Quick tests only", "Code quality, security and licence risks"],
  ["Custom MVP", "$5,000 – $10,000", "6–10 weeks", "Startups with a clear idea", "One sport and format first"],
  ["Full custom platform", "$10,000 – $25,000+", "3–9 months", "Unique formats, long-term products", "Bigger budget and longer build"],
];

const SPORTS_COST: { s: string; href?: string; m: string; mvp: string; adds: string }[] = [
  { s: "Fantasy cricket", href: "/services/fantasy-cricket-app-development", m: "UK, Australia, India, UAE, US", mvp: "$5,000 – $10,000", adds: "Test, ODI and T20 formats, ball-by-ball scoring, credits and captain rules" },
  { s: "Fantasy football (soccer)", href: "/services/fantasy-football-app-development", m: "UK, Europe, Middle East, Africa", mvp: "$5,000 – $10,000", adds: "Many leagues, transfers, chips and gameweek deadlines" },
  { s: "NFL fantasy football", m: "US, Canada", mvp: "$6,000 – $12,000", adds: "Draft rooms, waivers, trades, playoffs and weekly matchups" },
  { s: "Fantasy basketball", href: "/services/fantasy-basketball-app-development", m: "US, Europe, Philippines", mvp: "$5,000 – $10,000", adds: "Many games a week, 9-category or points leagues, daily lineups" },
  { s: "Fantasy baseball", href: "/services/fantasy-baseball-app-development", m: "US, Japan, Latin America", mvp: "$5,500 – $11,000", adds: "Long season, deep stat categories, pitcher and batter scoring" },
  { s: "Fantasy hockey", href: "/services/fantasy-hockey-app-development", m: "US, Canada, Nordics", mvp: "$5,500 – $11,000", adds: "Line changes, goalie scoring, dense schedules" },
  { s: "Fantasy kabaddi", href: "/services/fantasy-kabaddi-app-development", m: "India, South Asia", mvp: "$5,000 – $9,000", adds: "Raid and tackle points, smaller but growing data market" },
  { s: "Esports, golf, F1, tennis, MMA", m: "Global", mvp: "$6,000 – $12,000", adds: "Event-based formats and niche data feeds" },
];

const FEATURES_COST = [
  ["Sign-up, login and profiles", "$500 – $1,000", "MVP"],
  ["Team builder (credits, roles, captain)", "$1,000 – $2,500", "MVP"],
  ["Contests and leagues", "$1,000 – $2,000", "MVP"],
  ["Live scoring engine + data feed", "$1,500 – $3,000", "MVP"],
  ["Leaderboards and results", "$500 – $1,000", "MVP"],
  ["Admin panel", "$1,500 – $3,000", "MVP"],
  ["Private leagues, chat, referrals", "$1,000 – $2,000", "Growth"],
  ["Push notifications", "$300 – $800", "Growth"],
  ["Live match centre", "$1,500 – $3,000", "Growth"],
  ["AI team builder and predictions", "$2,000 – $4,000", "Advanced"],
  ["Wallet, payments and KYC", "$3,000 – $6,000", "Paid contests"],
  ["Geolocation and responsible gaming", "$1,500 – $3,000", "Paid contests"],
  ["Multi-language", "$1,000 – $2,000", "Global"],
];

const MARKETS_COST = [
  ["United States", "Free leagues nationwide", "State-by-state rules, registration or licences in some states, age and location checks", "/fantasy-app-development-usa"],
  ["United Kingdom", "Free-to-play with sponsor prizes", "Paid games that count as gambling need a Gambling Commission licence and ID checks", "/fantasy-app-development-uk"],
  ["UAE & Middle East", "Free-to-play funded by brands", "Gambling elements are usually not allowed; Arabic and right-to-left UI", "/fantasy-app-development-uae"],
  ["Australia", "Free leagues and footy tipping", "State wagering and promotion rules for paid prizes", "/fantasy-app-development-australia"],
  ["India", "Free-to-play only", "Real-money online games banned under the Online Gaming Act, 2025", "/fantasy-app-development-india"],
  ["Europe", "Free-to-play, media partnerships", "National rules, GDPR and strong customer authentication for payments", ""],
];

const SPLIT = [
  ["UI/UX design", 12],
  ["Team builder & game rules", 18],
  ["Scoring engine & live data", 18],
  ["Contests & leagues", 12],
  ["Wallet, payments & KYC", 10],
  ["Admin panel & reports", 13],
  ["Testing & launch", 12],
  ["Project management", 5],
] as const;

const RUNNING = [
  ["Sports data feed", "$1,000 – $10,000+ / month", "Depends on sports, leagues and data speed; single-sport entry plans can be much cheaper"],
  ["Cloud hosting", "$200 – $5,000+ / month", "Grows with users and match-day peaks"],
  ["Maintenance & updates", "15–25% of build cost / year", "New season rules, OS updates, bug fixes"],
  ["App store accounts", "$99 / year + $25 once", "Apple Developer Program and Google Play"],
  ["Compliance (paid contests)", "Per check and licence fees", "KYC, geolocation, payment processing, audits"],
];

const SAMPLE = [
  ["MVP build", "One sport, one format, iOS, Android and admin", "$7,500"],
  ["Sports data", "$1,000 a month for 9 in-season months", "$9,000"],
  ["Hosting", "About $300 a month on average", "$3,600"],
  ["Maintenance", "20% of build cost", "$1,500"],
  ["App stores", "Apple yearly + Google one-time", "$124"],
  ["Launch marketing", "Small paid and creator campaigns", "$3,000"],
];

const PHASES = [
  ["Week 1–2", "Discovery", "Goals, market rules, sport, format, feature list, fixed-price estimate."],
  ["Week 2–4", "Design", "User flows, team builder, live scoring screens, admin panel, brand UI."],
  ["Week 4–9", "Build", "Apps, backend, scoring engine, data feed, contests, admin, payments if needed."],
  ["Week 9–10", "Test", "Match-day load tests, scoring checks, security, store review."],
  ["Launch", "Go live", "App Store, Google Play, web, monitoring and first-season support."],
];

const SAVE = [
  ["Start with one sport and one format", "Add more after your first season, when you know what users want."],
  ["Launch free-to-play first", "It removes the most expensive compliance work and opens more countries."],
  ["Use one cross-platform codebase", "Flutter or React Native for iOS and Android costs less to build and maintain."],
  ["Match the data plan to your format", "Don't pay for second-by-second data if your game scores once a day."],
  ["Use white label for speed", "A ready platform with your brand can go live in weeks."],
  ["Agree a fixed price for a clear scope", "It is the fairest way to compare teams and avoid surprise invoices."],
];

const CHOOSE = [
  "Live fantasy apps you can open and test, not only screenshots",
  "Experience with your sport's scoring rules and data providers",
  "Load-tested live scoring for match-day spikes",
  "Clear answers on compliance for your market",
  "Full source code ownership written into the contract",
  "A fixed-price quote with a feature-by-feature breakdown",
  "Post-launch support and a maintenance plan",
];

const FAQS = [
  { q: `How much does it cost to develop a fantasy app in ${YEAR}?`, a: `Fantasy app development usually costs $5,000 to $10,000 for a one-sport MVP, $10,000 to $15,000 for a full-featured app, $15,000 to $25,000 for an advanced multi-sport platform and $25,000+ for a real-money platform with wallet, KYC and geolocation. A branded white label app costs about $7,500 to $12,500.` },
  { q: "How long does it take to build a fantasy sports app?", a: "A white label app can launch in 2 to 6 weeks. A custom MVP takes about 6 to 10 weeks, a full-featured app 2 to 3 months, and a real-money multi-sport platform 6 to 9 months or more." },
  { q: "What is the cheapest way to launch a fantasy sports app?", a: "Start free-to-play with one sport and one game format, on a white label base or a small custom MVP. This avoids wallet, KYC and licensing costs and gets you live fastest." },
  { q: "How much does a fantasy cricket app cost?", a: "A fantasy cricket app costs about $5,000 to $10,000 for an MVP and $15,000 to $25,000 for an advanced platform with AI tips and a live match centre. Cricket's three formats and ball-by-ball scoring add some scoring-engine work." },
  { q: "How much does a fantasy football app cost?", a: "A fantasy football app costs about $5,000 to $10,000 for an MVP. NFL-style apps with drafts, waivers and trades usually cost a little more, about $6,000 to $12,000 for an MVP." },
  { q: "What are the monthly running costs of a fantasy app?", a: "Most commercial apps spend about $1,000 to $10,000+ a month on sports data, $200 to $5,000+ on hosting, and 15 to 25% of the build cost each year on maintenance. Paid-contest apps also pay KYC, geolocation and payment fees." },
  { q: "Does a real-money fantasy app cost more?", a: "Yes. Paid contests need a wallet, payment gateway, KYC, geolocation, responsible-gaming tools and legal review per market, which can double the budget compared with a free-to-play app." },
  { q: "Is a white label fantasy app cheaper than custom development?", a: "Usually yes for launch: about $7,500 to $12,500 and live in weeks. A custom build costs more over time but gives you full control of features and the roadmap." },
  { q: "How much do AI features add to a fantasy app?", a: "An AI team builder, player projections and captain picks typically add $2,000 to $4,000 to the build, plus model hosting. See our AI fantasy sports app page for what is included." },
  { q: "Can I get an exact quote for my fantasy app?", a: "Yes. Share your sport, format, markets and must-have features by call, WhatsApp or email and we send a free, written estimate within one business day." },
];

function H2({ id, n, children }: { id: string; n: string; children: ReactNode }) {
  return (
    <h2 id={id} className="display scroll-mt-28 text-ink text-[34px] font-bold leading-[1.02] tracking-[-0.04em] md:text-[48px]">
      <span className="mr-3 align-top font-mono text-[13px] font-medium tracking-normal text-accent">{n}</span>
      {children}
    </h2>
  );
}

function Table({ head, rows, highlight = 2 }: { head: string[]; rows: (string | ReactNode)[][]; highlight?: number }) {
  return (
    <>
    <div className="mt-7 flex flex-col gap-3 md:hidden">
      {rows.map((r, i) => (
        <div key={i} className="rounded-[18px] border border-[#E7E6E1] bg-white p-5">
          <div className="flex items-start justify-between gap-3">
            <p className="font-semibold text-ink">{r[0]}</p>
            {r[highlight] && <p className="whitespace-nowrap text-[14.5px] font-semibold text-accent">{r[highlight]}</p>}
          </div>
          {r.map((c, j) =>
            j === 0 || j === highlight || !c ? null : (
              <p key={j} className="mt-2 text-[14px] leading-relaxed text-[#3A3A42]">
                <span className="font-mono text-[10.5px] uppercase tracking-[.08em] text-muted">{head[j]}: </span>
                {c}
              </p>
            ),
          )}
        </div>
      ))}
    </div>
    <div className="mt-7 hidden overflow-x-auto rounded-[22px] border border-[#E7E6E1] bg-white md:block">
      <table className="w-full min-w-[640px] border-collapse text-left text-[14.5px]">
        <thead>
          <tr className="bg-[#F6F6F3]">
            {head.map((h) => (
              <th key={h} scope="col" className="px-5 py-4 font-mono text-[11px] font-semibold uppercase tracking-[.1em] text-muted">{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i} className="border-t border-[#EFEEEA] align-top">
              {r.map((c, j) => (
                <td key={j} className={`px-5 py-4 leading-relaxed ${j === 0 ? "font-semibold text-ink" : j === highlight ? "whitespace-nowrap font-semibold text-accent" : "text-[#3A3A42]"}`}>{c}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
    </>
  );
}

function InlineCta({ title, text }: { title: string; text: string }) {
  return (
    <div className="relative my-14 overflow-hidden rounded-[28px] bg-night p-7 text-white md:p-9">
      <div aria-hidden="true" className="orb -right-24 -top-28 h-[360px] w-[360px] bg-[rgba(16,120,248,.5)]" />
      <div className="relative flex flex-wrap items-center justify-between gap-6">
        <div className="max-w-xl">
          <p className="display text-[26px] font-bold tracking-[-0.03em] md:text-[30px]">{title}</p>
          <p className="mt-2 text-[15px] text-white/70">{text}</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Link href="#contact" className="btn btn-glow">Get a free quote <ArrowIcon /></Link>
          <a href={CONTACT.whatsapp} target="_blank" rel="noopener" className="btn btn-glass">WhatsApp us</a>
        </div>
      </div>
    </div>
  );
}

export default function CostGuidePage() {
  const article = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: TITLE,
    description: DESC,
    datePublished: "2026-12-28",
    dateModified: UPDATED,
    mainEntityOfPage: `${SITE_URL}${PATH}`,
    image: `${SITE_URL}/img/stadium.webp`,
    author: { "@id": ORG_ID },
    publisher: { "@id": ORG_ID },
  };
  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
      { "@type": "ListItem", position: 2, name: `Fantasy app development cost ${YEAR}`, item: `${SITE_URL}${PATH}` },
    ],
  };
  const sampleTotal = "$24,700";

  return (
    <>
      <JsonLd data={article} />
      <JsonLd data={faqJsonLd(FAQS)} />
      <JsonLd data={breadcrumb} />

      {/* Hero */}
      <section id="top" className="relative overflow-hidden bg-night text-white">
        <Glow />
        <div aria-hidden="true" className="grid-bg absolute inset-0" />
        <div aria-hidden="true" className="display-xl pointer-events-none absolute -right-6 top-6 select-none text-[180px] leading-none text-transparent [-webkit-text-stroke:1.5px_rgba(156,198,255,.18)] md:text-[340px]">{YEAR}</div>
        <div className="wrap relative pb-20 pt-16 md:pt-24">
          <nav aria-label="Breadcrumb" className="mb-6 flex gap-2 text-[13px] text-white/55">
            <Link href="/" className="hover:text-white">Home</Link>
            <span aria-hidden="true">/</span>
            <span className="text-white">Cost guide {YEAR}</span>
          </nav>
          <p className="glass inline-flex items-center gap-2.5 rounded-full py-2 pl-3 pr-4 text-[13px] text-white/90">
            <span className="live-dot" aria-hidden="true" />
            Updated for {YEAR} · prices in USD
          </p>
          <h1 className="display-xl mt-7 max-w-5xl text-[46px] leading-[.95] md:text-[88px]">
            Fantasy app development cost <Serif className="font-normal text-accent-soft">{YEAR}.</Serif>
          </h1>
          <p className="mt-6 max-w-2xl text-[17px] leading-relaxed text-white/75 md:text-[19px]">
            The complete guide to what a fantasy sports app really costs: by app type, sport, feature and market, plus running costs, timelines and a free calculator.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Link href="#calculator" className="btn btn-glow">Calculate my cost <ArrowIcon /></Link>
            <Link href="#contact" className="btn btn-glass">Get an exact quote</Link>
          </div>
          <div className="mt-14 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {[
              ["$5k – $10k", "One-sport MVP"],
              ["$7.5k – $12.5k", "White label app"],
              ["$15k – $25k", "Advanced multi-sport"],
              ["$25k+", "Real-money platform"],
            ].map(([v, k]) => (
              <div key={k} className="glass tile tile-glass rounded-3xl p-6">
                <p className="display text-[30px] font-bold leading-none md:text-[36px]">{v}</p>
                <p className="mt-2 text-[13px] text-white/60">{k}</p>
              </div>
            ))}
          </div>
          <p className="mt-6 text-[13px] text-white/50">By the Fantasy App Development team · 400+ clients worldwide · Last updated {new Date(UPDATED).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })}</p>
        </div>
      </section>

      {/* Quick answer */}
      <section className="pt-16 md:pt-20">
        <div className="wrap">
          <div className="tile tile-light grid gap-6 p-8 md:grid-cols-[220px_1fr] md:p-10 hover:!translate-y-0">
            <p className="label text-accent">Quick answer</p>
            <p className="text-[18px] leading-relaxed text-ink md:text-[21px]">
              In {YEAR}, fantasy app development costs about <strong>$5,000 to $10,000</strong> for a one-sport MVP, <strong>$10,000 to $15,000</strong> for a full-featured app, <strong>$15,000 to $25,000</strong> for an advanced multi-sport platform and <strong>$25,000+</strong> for a real-money platform. White label apps cost about <strong>$7,500 to $12,500</strong> and launch in weeks. Plan another <strong>$1,000 to $10,000+ a month</strong> for sports data and hosting.
            </p>
          </div>
        </div>
      </section>

      {/* Calculator */}
      <section id="calculator" className="relative mt-16 overflow-hidden bg-[#07080C] py-20 text-white md:mt-20 md:py-28 scroll-mt-20">
        <Glow variant="center" />
        <div className="wrap relative">
          <SectionHead dark n="01" label="Cost calculator" title={<>Estimate your app <Serif className="text-accent-soft">in 30 seconds.</Serif></>} intro="Pick your app type, sports and add-ons. You get a planning range now and an exact, free quote from our team after a short call or email." />
          <div className="mt-12">
            <CostEstimator />
          </div>
        </div>
      </section>

      {/* Guide body with sticky TOC */}
      <div className="wrap grid gap-12 py-20 md:py-28 lg:grid-cols-[260px_1fr] lg:gap-16">
        <aside className="hidden lg:block">
          <nav aria-label="On this page" className="sticky top-28 rounded-[22px] border border-[#E7E6E1] bg-white p-5">
            <p className="font-mono text-[11px] uppercase tracking-[.12em] text-muted">On this page</p>
            <ol className="mt-3 flex flex-col gap-1.5 text-[14px]">
              {TOC.map(([id, t], i) => (
                <li key={id}>
                  <a href={`#${id}`} className="flex gap-2 rounded-lg px-2 py-1 text-[#3A3A42] hover:bg-[#F1F0EC] hover:text-ink">
                    <span className="w-5 font-mono text-[11px] leading-[21px] text-muted">{String(i + 1).padStart(2, "0")}</span>
                    {t}
                  </a>
                </li>
              ))}
            </ol>
            <Link href="#contact" className="btn btn-dark mt-5 w-full !py-3 text-[14px]">Get a free quote</Link>
          </nav>
        </aside>

        <article className="min-w-0 max-w-[860px] text-[17px] leading-relaxed text-[#3A3A42]">
          <section>
            <H2 id="by-type" n="02">How much does a fantasy app cost in {YEAR}?</H2>
            <p className="mt-5">Scope decides cost more than anything else. Here are the four common budget bands. All include design, Android and iOS apps, backend, admin panel, data integration, testing and store launch.</p>
            <Table head={["App type", "What's included", "Cost (USD)", "Timeline"]} rows={TYPES} />
            <p className="mt-4 text-[14px] text-muted">Planning estimates, not quotes. Your exact price depends on features, sports and markets.</p>
          </section>

          <section className="mt-20">
            <H2 id="by-approach" n="03">White label, clone script or custom build?</H2>
            <p className="mt-5">How you build changes both the launch cost and what you pay over time.</p>
            <Table head={["Approach", "Cost (USD)", "Launch", "Best for", "Trade-off"]} rows={APPROACHES} highlight={1} />
          </section>

          <InlineCta title="Not sure which route fits?" text="Tell us your sport and market. We'll recommend white label or custom, with a written estimate." />

          <section>
            <H2 id="by-sport" n="04">Fantasy app cost by sport</H2>
            <p className="mt-5">The core app is the same for every sport. Cost changes with scoring rules, positions, data feeds and game formats. Each extra sport adds roughly 25 to 35% to the build.</p>
            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              {SPORTS_COST.map((s) => (
                <div key={s.s} className="tile tile-light flex flex-col gap-2 p-6">
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="display text-[21px] font-bold tracking-[-0.02em] text-ink">{s.s}</h3>
                    <span className="whitespace-nowrap rounded-full bg-[#EAF3FF] px-3 py-1 text-[12.5px] font-semibold text-accent">{s.mvp}</span>
                  </div>
                  <p className="font-mono text-[11px] uppercase tracking-[.08em] text-muted">MVP · {s.m}</p>
                  <p className="text-[14.5px] leading-relaxed">{s.adds}</p>
                  {s.href && <Link href={s.href} className="ulink mt-auto self-start pt-2 text-[14px] font-semibold text-ink">See {s.s.toLowerCase()} app development →</Link>}
                </div>
              ))}
            </div>
          </section>

          <section className="mt-20">
            <H2 id="by-feature" n="05">Fantasy app cost by feature</H2>
            <p className="mt-5">Typical cost to add each feature to a cross-platform app with an admin panel. MVP features come first; add the rest as you grow.</p>
            <Table head={["Feature", "Cost (USD)", "Stage"]} rows={FEATURES_COST} highlight={1} />
          </section>

          <section className="mt-20">
            <H2 id="by-market" n="06">Does your launch market change the cost?</H2>
            <p className="mt-5">Yes, mainly through compliance. Free-to-play keeps costs low almost everywhere; paid contests add licences, KYC and location checks.</p>
            <div className="mt-8 grid gap-3">
              {MARKETS_COST.map(([m, cheap, extra, href]) => (
                <div key={m} className="grid gap-2 rounded-[20px] border border-[#E7E6E1] bg-white p-5 md:grid-cols-[180px_1fr_1.3fr] md:items-center md:gap-6">
                  <p className="display text-[19px] font-bold text-ink">{href ? <Link href={href} className="ulink">{m}</Link> : m}</p>
                  <p className="text-[14.5px]"><span className="font-semibold text-[#14843F]">Lowest cost: </span>{cheap}</p>
                  <p className="text-[14.5px]"><span className="font-semibold text-[#C2410C]">Paid contests: </span>{extra}</p>
                </div>
              ))}
            </div>
            <p className="mt-4 text-[14px] text-muted">A summary, not legal advice. Take local advice before you budget for paid contests.</p>
          </section>

          <section className="mt-20">
            <H2 id="breakdown" n="07">Where does the budget go?</H2>
            <p className="mt-5">Typical split of a custom fantasy app build. Wallet and KYC drop to zero for free-to-play apps.</p>
            <div className="mt-8 flex flex-col gap-3 rounded-[22px] border border-[#E7E6E1] bg-white p-6">
              {SPLIT.map(([k, v]) => (
                <div key={k} className="grid grid-cols-[1fr_auto] items-center gap-x-4 gap-y-1.5 md:grid-cols-[240px_1fr_48px]">
                  <span className="text-[14.5px] font-medium text-ink">{k}</span>
                  <span className="order-last col-span-2 h-2.5 overflow-hidden rounded-full bg-[#F1F0EC] md:order-none md:col-span-1">
                    <span className="block h-full rounded-full bg-[linear-gradient(90deg,#1078F8,#8B5CF6)]" style={{ width: `${v * 4.5}%` }} />
                  </span>
                  <span className="text-right font-mono text-[13px] text-muted">{v}%</span>
                </div>
              ))}
            </div>
          </section>

          <section className="mt-20">
            <H2 id="running" n="08">What does a fantasy app cost to run?</H2>
            <p className="mt-5">The build is only the first cost. Sports data is usually the biggest monthly bill, so pick a plan that matches your format.</p>
            <Table head={["Running cost", "Typical range (USD)", "Notes"]} rows={RUNNING} highlight={1} />
          </section>

          <section className="mt-20">
            <H2 id="sample" n="09">Sample first-year budget</H2>
            <p className="mt-5">An illustrative one-sport, free-to-play fantasy football app with private leagues, launched as a custom MVP.</p>
            <Table head={["Item", "Assumption", "First year (USD)"]} rows={[...SAMPLE, ["Total", "", sampleTotal]]} />
          </section>

          <InlineCta title={`Get your own ${YEAR} budget`} text="We'll map your exact build and first-year running costs, free and in writing." />

          <section>
            <H2 id="timeline" n="10">How long does it take?</H2>
            <p className="mt-5">A typical custom MVP timeline. White label launches skip most of the build and can go live in 2 to 6 weeks.</p>
            <ol className="mt-8 grid gap-3 md:grid-cols-5">
              {PHASES.map(([w, t, d], i) => (
                <li key={t} className="relative flex flex-col gap-2 rounded-[20px] border border-[#E7E6E1] bg-white p-5">
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-ink font-mono text-[12px] text-white">{i + 1}</span>
                  <p className="font-mono text-[11px] uppercase tracking-[.08em] text-accent">{w}</p>
                  <p className="display text-[19px] font-bold text-ink">{t}</p>
                  <p className="text-[13.5px] leading-snug">{d}</p>
                </li>
              ))}
            </ol>
          </section>

          <section className="mt-20">
            <H2 id="ai" n="11">How much do AI features cost?</H2>
            <p className="mt-5">AI is now a key way fantasy apps stand out. An AI team builder with player projections and captain picks typically adds <strong>$2,000 to $4,000</strong> to the build, plus model hosting. An in-app AI chatbot for rules, tips and support adds a similar amount.</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link href="/services/ai-fantasy-sports-app-development" className="btn btn-dark">AI fantasy app development <ArrowIcon /></Link>
              <Link href="/services/ai-game-chatbot-development" className="btn btn-ghost">AI game chatbot</Link>
            </div>
          </section>

          <section className="mt-20">
            <H2 id="save" n="12">How can you reduce the cost?</H2>
            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              {SAVE.map(([t, d], i) => (
                <div key={t} className="tile tile-light p-6">
                  <span className="font-mono text-[12px] text-accent">0{i + 1}</span>
                  <h3 className="display mt-2 text-[20px] font-bold tracking-[-0.02em] text-ink">{t}</h3>
                  <p className="mt-1 text-[14.5px]">{d}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="mt-20">
            <H2 id="choose" n="13">How to choose a fantasy app developer</H2>
            <p className="mt-5">Price matters, but a cheap build that fails on match day costs more. Check these before you sign:</p>
            <ul className="mt-6 flex flex-col gap-3">
              {CHOOSE.map((c) => (
                <li key={c} className="flex gap-3 rounded-2xl border border-[#E7E6E1] bg-white px-5 py-4 text-[15.5px]">
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#E9F8EF] text-[12px] font-bold text-[#14843F]" aria-hidden="true">✓</span>
                  {c}
                </li>
              ))}
            </ul>
            <p className="mt-6">We build fantasy apps for clients in the US, UK, UAE, Australia and India. See <Link href="/portfolio" className="ulink font-semibold text-ink">our work</Link>, or read our <Link href="/blogs/fantasy-sports-app-maintenance-cost" className="ulink font-semibold text-ink">maintenance cost guide</Link> and <Link href="/blogs/fantasy-sports-app-features" className="ulink font-semibold text-ink">features checklist</Link>.</p>
          </section>
        </article>
      </div>

      <WorkCases n="14" />
      <div id="faq" className="scroll-mt-20">
        <FaqList items={FAQS} n="15" title={<>Cost <Serif>questions.</Serif></>} />
      </div>
      <RelatedBlogs keywords={["cost", "white label", "features"]} limit={3} heading="Related guides" />
      <LeadSection title={<>Get your exact <Serif className="text-accent-soft">{YEAR} quote.</Serif></>} />
    </>
  );
}
