import Link from "next/link";
import { ArrowRight } from "lucide-react";

// Each sport's service page, the keyword it targets, and words that mark a post as about that sport.
const SERVICES = [
  { href: "/services/fantasy-cricket-app-development", label: "Fantasy cricket app development", words: ["cricket", "dream11", "howzat", "vision11", "calc11", "my11circle", "ipl"] },
  { href: "/services/fantasy-football-app-development", label: "Fantasy football app development", words: ["football", "soccer", "fpl", "sleeper", "afl", "footy", "premier league", "nfl"] },
  { href: "/services/fantasy-basketball-app-development", label: "Fantasy basketball app development", words: ["basketball", "nba", "laki"] },
  { href: "/services/fantasy-hockey-app-development", label: "Fantasy hockey app development", words: ["hockey", "nhl"] },
  { href: "/services/fantasy-baseball-app-development", label: "Fantasy baseball app development", words: ["baseball", "mlb"] },
  { href: "/services/fantasy-kabaddi-app-development", label: "Fantasy kabaddi app development", words: ["kabaddi"] },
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

  return (
    <section className="bg-slate-50/50 pb-4">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-[32px] border border-indigo-100 bg-white p-8 md:p-10 shadow-sm">
          <h2 className="font-outfit text-2xl md:text-3xl font-bold text-slate-900">
            Planning to build your own fantasy app?
          </h2>
          <p className="mt-3 text-slate-600 leading-relaxed">
            Fantasy App Development is a{" "}
            <Link href="/" className="font-semibold text-brand-indigo hover:underline">
              fantasy sports app development company
            </Link>{" "}
            that has shipped apps for 400+ clients worldwide, with launches in about 30 days.
            {matched.length > 0 && (
              <>
                {" "}See our{" "}
                {matched.map((s, i) => (
                  <span key={s.href}>
                    {i > 0 && (i === matched.length - 1 ? " and " : ", ")}
                    <Link href={s.href} className="font-semibold text-brand-indigo hover:underline">
                      {s.label.toLowerCase()}
                    </Link>
                  </span>
                ))}{" "}
                {matched.length > 1 ? "services" : "service"} for features, timelines and pricing.
              </>
            )}
          </p>
          <div className="mt-6 flex flex-wrap gap-2">
            {(matched.length > 0 ? others : SERVICES).map((s) => (
              <Link
                key={s.href}
                href={s.href}
                className="rounded-full border border-slate-200 px-4 py-2 text-xs font-bold text-slate-600 hover:border-brand-indigo hover:text-brand-indigo"
              >
                {s.label}
              </Link>
            ))}
          </div>
          <Link
            href="/contact"
            className="mt-7 inline-flex items-center gap-1.5 rounded-full bg-brand-indigo px-6 py-3 text-sm font-bold text-white hover:bg-indigo-700"
          >
            Get a free quote
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
