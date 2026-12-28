import Link from "next/link";
import type { ReactNode } from "react";

/** Section heading: numbered label on the left, big headline on the right. */
export function SectionHead({
  n,
  label,
  title,
  intro,
  dark = false,
  action,
  as: Tag = "h2",
}: {
  n?: string;
  label: string;
  title: ReactNode;
  intro?: ReactNode;
  dark?: boolean;
  action?: ReactNode;
  as?: "h1" | "h2";
}) {
  return (
    <div className="grid gap-6 lg:grid-cols-[240px_1fr] lg:gap-12 items-end">
      <p className={`label ${dark ? "text-white/60" : "text-muted"}`}>
        {n ? `(${n}) ` : ""}
        {label}
      </p>
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div className="max-w-4xl">
          <Tag className="display text-[40px] leading-[1.02] md:text-[64px] lg:text-[84px] lg:leading-[.95] font-bold tracking-[-0.045em]">{title}</Tag>
          {intro && (
            <p className={`mt-5 max-w-xl text-[17px] leading-relaxed ${dark ? "text-white/65" : "text-muted"}`}>{intro}</p>
          )}
        </div>
        {action}
      </div>
    </div>
  );
}

export function Serif({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <span className={`serif ${className}`}>{children}</span>;
}

/** Arrow icon used on buttons and cards. */
export function ArrowIcon({ className = "ico" }: { className?: string }) {
  return (
    <svg className={className} width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M7 17L17 7M8 7h9v9" />
    </svg>
  );
}

/** Soft blue light blobs that drift behind dark sections. */
export function Glow({ variant = "hero" }: { variant?: "hero" | "center" | "corner" }) {
  if (variant === "center")
    return <div aria-hidden="true" className="orb left-1/2 top-[15%] h-[800px] w-[800px] bg-[rgba(16,120,248,.32)]" style={{ marginLeft: -400 }} />;
  if (variant === "corner")
    return <div aria-hidden="true" className="orb -right-24 -top-36 h-[420px] w-[420px] bg-[rgba(16,120,248,.5)]" />;
  return (
    <>
      <div aria-hidden="true" className="orb -left-44 top-32 h-[720px] w-[720px] bg-[rgba(16,120,248,.42)]" />
      <div aria-hidden="true" className="orb -right-32 -top-40 h-[520px] w-[520px] bg-[rgba(125,182,255,.26)]" style={{ animationDelay: "-6s" }} />
    </>
  );
}

/** Dark cinematic hero used at the top of every page: photo, blue glow, glass stats. */
export function PageHero({
  eyebrow,
  title,
  intro,
  image,
  imageAlt,
  imagePos = "center",
  primary = { label: "Get a free quote", href: "/contact" },
  secondary,
  stats,
  children,
  aside,
  crumbs,
  compact = false,
}: {
  eyebrow: string;
  title: ReactNode;
  intro?: ReactNode;
  image: string;
  imageAlt: string;
  imagePos?: string;
  primary?: { label: string; href: string } | null;
  secondary?: { label: string; href: string };
  stats?: { value: string; label: string }[];
  children?: ReactNode;
  /** Optional right-hand column (glass card, app preview). */
  aside?: ReactNode;
  crumbs?: { label: string; href?: string }[];
  compact?: boolean;
}) {
  return (
    <section id="top" className="relative overflow-hidden bg-night text-white">
      <picture>
        <source media="(max-width: 767px)" srcSet={image.replace(/\.webp$/, "-m.webp")} />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={image}
          alt={imageAlt}
          fetchPriority="high"
          decoding="async"
          className="absolute inset-0 h-full w-full object-cover opacity-50"
          style={{ objectPosition: imagePos }}
        />
      </picture>
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(5,6,10,.95)_0%,rgba(5,6,10,.72)_50%,rgba(5,6,10,.35)_100%)]" />
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(5,6,10,0)_50%,#06070A_100%)]" />
      <Glow />
      <div aria-hidden="true" className="grid-bg absolute inset-0" />
      <div className={`wrap relative ${compact ? "pt-16 pb-16 md:pt-24 md:pb-20" : "pt-20 pb-14 md:pt-28 md:pb-16"}`}>
        <div className={aside ? "grid items-center gap-12 lg:grid-cols-[1.1fr_.9fr] lg:gap-14" : ""}>
          <div className="rise min-w-0">
            {crumbs && (
              <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap gap-2 text-[13px] text-white/55">
                {crumbs.map((c, i) => (
                  <span key={c.label} className="flex gap-2">
                    {c.href ? <Link href={c.href} className="hover:text-white">{c.label}</Link> : <span className="text-white">{c.label}</span>}
                    {i < crumbs.length - 1 && <span aria-hidden="true">/</span>}
                  </span>
                ))}
              </nav>
            )}
            <p className="glass inline-flex items-center gap-2.5 rounded-full py-2 pl-3 pr-4 text-[13px] text-white/90">
              <span className="live-dot" aria-hidden="true" />
              {eyebrow}
            </p>
            <h1 className={`display-xl mt-7 max-w-5xl ${compact ? "text-[44px] md:text-[72px]" : "text-[50px] md:text-[88px] lg:text-[104px]"} leading-[0.92]`}>
              {title}
            </h1>
            {intro && <p className="mt-7 max-w-xl text-[17px] md:text-[19px] leading-relaxed text-white/75">{intro}</p>}
            {(primary || secondary) && (
              <div className="mt-9 flex flex-wrap gap-3">
                {primary && (
                  <Link href={primary.href} className="btn btn-glow">
                    {primary.label} <ArrowIcon />
                  </Link>
                )}
                {secondary && (
                  <Link href={secondary.href} className="btn btn-glass">
                    {secondary.label}
                  </Link>
                )}
              </div>
            )}
            {children}
          </div>
          {aside && <div className="rise min-w-0" style={{ animationDelay: ".2s" }}>{aside}</div>}
        </div>
        {stats && (
          <dl className="mt-14 md:mt-20 grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-3.5">
            {stats.map((s) => (
              <div key={s.label} className="glass tile tile-glass flex flex-col-reverse rounded-3xl p-5 md:p-7">
                <dt className="mt-1 text-[13px] text-white/60">{s.label}</dt>
                <dd className="display text-[30px] md:text-[48px] font-bold leading-none">{s.value}</dd>
              </div>
            ))}
          </dl>
        )}
      </div>
    </section>
  );
}

/** Scrolling strip of the five markets and the sports we build for. */
export function MarketMarquee() {
  const items = ["United States", "United Arab Emirates", "Australia", "United Kingdom", "India", "Football · Cricket · Basketball · Baseball · Hockey · Kabaddi"];
  const row = items.flatMap((t) => [t, "✦"]);
  return (
    <div className="relative overflow-hidden border-t border-white/10 bg-night py-6 text-white" aria-hidden="true">
      <div className="mask-x">
        <div className="marquee display whitespace-nowrap text-[18px] md:text-[22px] font-medium tracking-tight text-white/60">
          {[...row, ...row].map((t, i) => (
            <span key={i} className={t === "✦" ? "text-accent" : ""}>{t}</span>
          ))}
        </div>
      </div>
    </div>
  );
}

/** FAQ list rendered with native details/summary (no JS), as rounded cards. */
export function FaqList({ items, n = "06", title }: { items: { q: string; a: string }[]; n?: string; title?: ReactNode }) {
  return (
    <section className="py-24 md:py-32">
      <div className="wrap grid gap-10 lg:grid-cols-[380px_1fr] lg:gap-12">
        <div className="flex flex-col gap-5">
          <p className="label text-muted">({n}) Questions</p>
          <h2 className="display text-[40px] md:text-[64px] leading-[.98] font-bold tracking-[-0.045em]">{title ?? <>Answers before <Serif>you ask.</Serif></>}</h2>
        </div>
        <div className="flex flex-col gap-3">
          {items.map((f, i) => (
            <details key={f.q} className="group tile tile-light !rounded-[20px] px-6 md:px-7 hover:!translate-y-0" open={i === 0}>
              <summary className="flex min-h-[76px] items-center justify-between gap-6 py-4">
                <h3 className="display text-[18px] md:text-[21px] font-semibold tracking-tight">{f.q}</h3>
                <span className="faq-plus flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#F1F0EC] text-xl leading-none transition-transform" aria-hidden="true">+</span>
              </summary>
              <p className="pb-6 pr-6 max-w-3xl text-[16px] leading-relaxed text-[#3A3A42]">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

export function faqJsonLd(items: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}
