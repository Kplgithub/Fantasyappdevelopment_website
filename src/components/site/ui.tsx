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
      <p className={`label ${dark ? "text-white/50" : "text-muted"}`}>
        {n ? `(${n}) ` : ""}
        {label}
      </p>
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div className="max-w-3xl">
          <Tag className="display text-[38px] leading-[1.05] md:text-[56px] lg:text-[64px] lg:leading-[1.02]">{title}</Tag>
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

/** Dark photo hero used at the top of every page. */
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
          className="absolute inset-0 h-full w-full object-cover opacity-55"
          style={{ objectPosition: imagePos }}
        />
      </picture>
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(6,7,10,.92)_0%,rgba(6,7,10,.7)_45%,rgba(6,7,10,.25)_100%)]" />
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(6,7,10,0)_55%,#06070A_100%)]" />
      <div className={`wrap relative ${compact ? "pt-20 pb-20 md:pt-28 md:pb-24" : "pt-24 pb-16 md:pt-36 md:pb-20"}`}>
        <p className="inline-flex rounded-full border border-white/20 bg-white/5 px-4 py-2 text-[13px] text-white/85 backdrop-blur">
          {eyebrow}
        </p>
        <h1 className={`display mt-7 max-w-4xl ${compact ? "text-[42px] md:text-[64px]" : "text-[46px] md:text-[80px] lg:text-[96px]"} leading-[0.98]`}>
          {title}
        </h1>
        {intro && <p className="mt-7 max-w-xl text-[17px] md:text-[18px] leading-relaxed text-white/75">{intro}</p>}
        {(primary || secondary) && (
          <div className="mt-9 flex flex-wrap gap-3">
            {primary && (
              <Link href={primary.href} className="btn btn-light">
                {primary.label} <span aria-hidden="true">↗</span>
              </Link>
            )}
            {secondary && (
              <Link href={secondary.href} className="btn btn-ghost-dark">
                {secondary.label}
              </Link>
            )}
          </div>
        )}
        {children}
        {stats && (
          <dl className="mt-16 md:mt-24 grid grid-cols-2 gap-y-8 border-t border-white/10 pt-8 md:grid-cols-4">
            {stats.map((s) => (
              <div key={s.label} className="flex flex-col-reverse">
                <dt className="mt-1 text-[13px] text-white/55">{s.label}</dt>
                <dd className="display text-[30px] md:text-[34px]">{s.value}</dd>
              </div>
            ))}
          </dl>
        )}
      </div>
    </section>
  );
}

/** FAQ list rendered with native details/summary (no JS). */
export function FaqList({ items, n = "06", title }: { items: { q: string; a: string }[]; n?: string; title?: ReactNode }) {
  return (
    <section className="py-24 md:py-32">
      <div className="wrap">
        <SectionHead n={n} label="Questions" title={title ?? <>Answers before <Serif>you ask.</Serif></>} />
        <div className="mt-12 lg:ml-[288px] border-t border-line">
          {items.map((f) => (
            <details key={f.q} className="group border-b border-line">
              <summary className="flex items-start justify-between gap-6 py-6">
                <h3 className="display text-[19px] md:text-[21px] font-medium tracking-tight">{f.q}</h3>
                <span className="faq-plus mt-1 text-2xl leading-none text-muted transition-transform" aria-hidden="true">+</span>
              </summary>
              <p className="-mt-1 pb-7 pr-10 max-w-3xl text-[16px] leading-relaxed text-[#3A3A42]">{f.a}</p>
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
