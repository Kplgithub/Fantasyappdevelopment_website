import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { COST_GUIDE_PATH, COST_GUIDE_LABEL } from "@/data/costGuide";

// Each sport's service page, the keyword it targets, and words that mark a post as about that sport.
const SERVICES = [
  { href: "/services/fantasy-cricket-app-development", label: "Fantasy cricket app development", words: ["cricket", "dream11", "howzat", "vision11", "calc11", "my11circle", "ipl"] },
  { href: "/services/fantasy-football-app-development", label: "Fantasy football app development", words: ["football", "soccer", "fpl", "sleeper", "afl", "footy", "premier league", "nfl"] },
  { href: "/services/fantasy-basketball-app-development", label: "Fantasy basketball app development", words: ["basketball", "nba", "laki"] },
  { href: "/services/fantasy-hockey-app-development", label: "Fantasy hockey app development", words: ["hockey", "nhl"] },
  { href: "/services/fantasy-baseball-app-development", label: "Fantasy baseball app development", words: ["baseball", "mlb"] },
  { href: "/services/fantasy-kabaddi-app-development", label: "Fantasy kabaddi app development", words: ["kabaddi"] },
];

// Country landing pages, and words that mark a post as about that market.
const MARKETS = [
  { href: "/fantasy-app-development-usa", label: "Fantasy app development in the USA", words: ["usa", "united states", "nfl", "nba", "mlb", "nhl", "nascar", "draftkings", "fanduel", "prizepicks", "underdog", "sleeper", "best-ball", "best ball", "college", "canada"] },
  { href: "/fantasy-app-development-uk", label: "Fantasy app development in the UK", words: ["uk", "united kingdom", "fpl", "premier league", "europe", "darts", "rugby", "cycling", "horse"] },
  { href: "/fantasy-app-development-uae", label: "Fantasy app development in the UAE", words: ["uae", "saudi", "middle east", "gulf", "africa"] },
  { href: "/fantasy-app-development-australia", label: "Fantasy app development in Australia", words: ["australia", "afl", "footy", "nrl", "tipping"] },
  { href: "/fantasy-app-development-india", label: "Fantasy app development in India", words: ["india", "dream11", "ipl", "kabaddi", "howzat", "vision11", "akhada", "my11circle"] },
];

export function sportKeywords(text: string): string[] {
  const t = text.toLowerCase();
  return SERVICES.filter((s) => s.words.some((w) => t.includes(w))).flatMap((s) => s.words);
}

// Server-rendered links from a blog post to the matching service pages, so the money pages get
// contextual, keyword-anchored internal links from every post (not only the footer).
export default function BlogServiceLinks({ text }: { text: string }) {
  const t = text.toLowerCase();
  const matched = SERVICES.filter((s) => s.words.some((w) => t.includes(w)));
  const others = SERVICES.filter((s) => !matched.includes(s));
  // Whole-word match, so "uk" doesn't hit "duke" and "usa" doesn't hit "usage".
  const padded = ` ${t.replace(/[^a-z0-9]+/g, " ")} `;
  const markets = MARKETS.filter((m) => m.words.some((w) => padded.includes(` ${w.replace(/[^a-z0-9]+/g, " ")} `)));

  return (
    <section className="bg-paper pb-4">
      <div className="wrap max-w-[820px]">
        <div className="rounded-[32px] border border-line bg-white p-8 md:p-10 shadow-sm">
          <h2 className="display text-2xl md:text-3xl text-ink">
            Planning to build your own fantasy app?
          </h2>
          <p className="mt-3 text-[#3A3A42] leading-relaxed">
            Fantasy App Development is a{" "}
            <Link href="/" className="font-semibold text-accent hover:underline">
              fantasy sports app development company
            </Link>{" "}
            that has shipped apps for 400+ clients worldwide, with launches in about 30 days.
            {matched.length > 0 && (
              <>
                {" "}See our{" "}
                {matched.map((s, i) => (
                  <span key={s.href}>
                    {i > 0 && (i === matched.length - 1 ? " and " : ", ")}
                    <Link href={s.href} className="font-semibold text-accent hover:underline">
                      {s.label.toLowerCase()}
                    </Link>
                  </span>
                ))}{" "}
                {matched.length > 1 ? "services" : "service"} for features and timelines.
              </>
            )}
          </p>
          <p className="mt-3 text-[#3A3A42] leading-relaxed">
            Working out a budget? Our{" "}
            <Link href={COST_GUIDE_PATH} className="font-semibold text-accent hover:underline">
              {COST_GUIDE_LABEL.toLowerCase()} guide
            </Link>{" "}
            covers prices by app type, sport and market, with a free cost calculator.
          </p>
          {markets.length > 0 && (
            <p className="mt-3 text-[#3A3A42] leading-relaxed">
              Launching in a specific market? Read our{" "}
              {markets.map((m, i) => (
                <span key={m.href}>
                  {i > 0 && (i === markets.length - 1 ? " and " : ", ")}
                  <Link href={m.href} className="font-semibold text-accent hover:underline">
                    {m.label}
                  </Link>
                </span>
              ))}{" "}
              {markets.length > 1 ? "pages" : "page"}.
            </p>
          )}
          <div className="mt-6 flex flex-wrap gap-2">
            {(matched.length > 0 ? others : SERVICES).map((s) => (
              <Link
                key={s.href}
                href={s.href}
                className="rounded-full border border-line px-4 py-2 text-xs font-bold text-[#3A3A42] hover:border-ink hover:text-accent"
              >
                {s.label}
              </Link>
            ))}
          </div>
          <Link
            href="/contact"
            className="mt-7 inline-flex items-center gap-1.5 rounded-full bg-ink px-6 py-3 text-sm font-bold text-white hover:bg-accent"
          >
            Get a free quote
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
