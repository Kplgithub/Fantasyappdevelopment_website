import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import JsonLd from "@/components/seo/JsonLd";
import RelatedBlogs from "@/components/RelatedBlogs";
import { SITE_URL, serviceJsonLd } from "@/data/organization";
import { MARKET_BY_SLUG, type MarketSlug } from "@/data/markets";
import { PageHero, SectionHead, Serif, FaqList, faqJsonLd, ArrowIcon, Glow } from "@/components/site/ui";
import { WorkCases, MarketsSection, LeadSection, CostGuideBanner } from "@/components/site/sections";

export function marketMetadata(slug: MarketSlug): Metadata {
  const m = MARKET_BY_SLUG[slug];
  return {
    title: { absolute: m.metaTitle },
    description: m.metaDesc,
    alternates: { canonical: `${SITE_URL}${m.path}` },
    openGraph: {
      title: m.metaTitle,
      description: m.metaDesc,
      url: `${SITE_URL}${m.path}`,
      type: "website",
      images: [{ url: m.hero, width: 1920, height: 1280, alt: m.heroAlt }],
    },
    twitter: { card: "summary_large_image", title: m.metaTitle, description: m.metaDesc, images: [m.hero] },
  };
}

const SPORT_SPANS = ["lg:col-span-7 lg:row-span-2", "lg:col-span-5", "lg:col-span-5", "lg:col-span-6"];

export default function MarketPage({ slug }: { slug: MarketSlug }) {
  const m = MARKET_BY_SLUG[slug];
  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
      { "@type": "ListItem", position: 2, name: `Fantasy app development ${m.inName}`, item: `${SITE_URL}${m.path}` },
    ],
  };

  return (
    <>
      <JsonLd data={serviceJsonLd({ path: m.path, name: `Fantasy Sports App Development ${m.inName}`, description: m.answer })} />
      <JsonLd data={faqJsonLd(m.faqs)} />
      <JsonLd data={breadcrumb} />

      <PageHero
        crumbs={[{ label: "Home", href: "/" }, { label: "Markets", href: "/#markets" }, { label: m.name }]}
        eyebrow={m.eyebrow}
        title={
          <>
            {m.h1Lead} <Serif className="font-normal text-accent-soft">{m.h1Accent}</Serif>
          </>
        }
        intro={m.intro}
        image={m.hero}
        imageAlt={m.heroAlt}
        imagePos={m.heroPos}
        primary={{ label: `Get a ${m.short} project estimate`, href: "#contact" }}
        secondary={{ label: "See launch options", href: "#pricing" }}
        aside={
          <aside className="glass rounded-[32px] p-7 md:p-9">
            <p className="label text-accent-soft">Quick answer</p>
            <p className="mt-4 text-[16px] md:text-[17px] leading-relaxed text-white/85">{m.answer}</p>
            <div className="mt-6 grid grid-cols-2 gap-2.5">
              <div className="rounded-[18px] bg-white/[.06] p-4">
                <p className="display text-[28px] md:text-[34px] font-bold leading-none">{m.fact.value}</p>
                <p className="mt-2 text-[13px] text-white/60">{m.fact.label}</p>
              </div>
              <div className="rounded-[18px] bg-white/[.06] p-4">
                <p className="display text-[28px] md:text-[34px] font-bold leading-none">~30 days</p>
                <p className="mt-2 text-[13px] text-white/60">White-label launch</p>
              </div>
            </div>
          </aside>
        }
        stats={[
          { value: "400+", label: "Clients worldwide" },
          { value: "35", label: "In-house specialists" },
          { value: "Free", label: "Call and written estimate" },
          { value: "3 apps", label: "Android, iOS and web" },
        ]}
      />

      {/* Sports */}
      <section className="py-24 md:py-36">
        <div className="wrap">
          <SectionHead n="01" label={`${m.short} sports`} title={<>{m.sportsTitle[0]} <Serif>{m.sportsTitle[1]}</Serif></>} />
          <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-12 lg:auto-rows-[290px]">
            {m.sports.map((s, i) => {
              const inner = (
                <>
                  {s.img && <Image src={s.img} alt={`${s.name} app development`} fill sizes={i === 0 ? "(min-width:1024px) 58vw, 100vw" : "(min-width:1024px) 40vw, 100vw"} className="zoom object-cover" style={{ objectPosition: s.pos }} />}
                  <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,0)_35%,rgba(0,0,0,.86)_100%)]" />
                  <div className="relative flex items-end justify-between gap-4">
                    <div className="min-w-0">
                      <p className="text-[13px] text-white/70">{s.season}</p>
                      <h3 className={`display mt-1 font-bold leading-none tracking-[-0.04em] ${i === 0 ? "text-[34px] md:text-[52px]" : "text-[28px] md:text-[34px]"}`}>{s.name}</h3>
                      <p className="mt-2.5 max-w-[46ch] text-[14px] leading-snug text-white/75">{s.formats}</p>
                    </div>
                    {s.href && (
                      <span className="arrow flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-white text-ink" aria-hidden="true">
                        <ArrowIcon className="" />
                      </span>
                    )}
                  </div>
                </>
              );
              const cls = `tile group flex min-h-[320px] flex-col justify-end bg-night p-6 text-white lg:min-h-0 ${SPORT_SPANS[i]} ${i === 0 ? "sm:col-span-2" : ""}`;
              return s.href ? (
                <Link key={s.name} href={s.href} className={cls}>{inner}</Link>
              ) : (
                <div key={s.name} className={cls}>{inner}</div>
              );
            })}
            <div className="tile tile-light flex min-h-[240px] flex-col gap-3 p-7 md:p-8 lg:col-span-6 lg:min-h-0">
              <p className="label text-muted">Also popular {m.inName.replace(/^in /, "in ")}</p>
              <h3 className="display text-[26px] md:text-[32px] font-bold leading-[1.05] tracking-[-0.035em]">{m.alsoPopular.title}</h3>
              <p className="mt-auto text-[15px] leading-relaxed text-muted">{m.alsoPopular.d}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="relative overflow-hidden bg-[#07080C] py-24 text-white md:py-36 scroll-mt-20">
        <Glow variant="center" />
        <div className="wrap relative">
          <SectionHead dark n="02" label={`${m.short} launch options`} title={<>Pick how you want <Serif className="text-accent-soft">to launch.</Serif></>} />
          <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {m.tiers.map((t) => (
              <div key={t.name} className="glass tile tile-glass flex min-h-[200px] md:min-h-[340px] flex-col gap-3 p-7 md:p-8">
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

      {/* Rules */}
      <section className="py-24 md:py-36">
        <div className="wrap">
          <SectionHead n="03" label={`${m.short} rules`} title={<>{m.rulesTitle[0]} <Serif>{m.rulesTitle[1]}</Serif></>} intro={m.rulesIntro} />
          <dl className="tile tile-light mt-14 px-6 md:px-9 hover:!translate-y-0">
            {m.rules.map((r, i) => (
              <div key={r.k} className={`grid gap-2 py-6 md:grid-cols-[300px_1fr] md:gap-8 md:py-7 ${i ? "border-t border-[#ECEBE6]" : ""}`}>
                <dt className="display text-[20px] md:text-[22px] font-semibold tracking-tight">{r.k}</dt>
                <dd className="text-[16px] leading-relaxed text-muted">{r.v}</dd>
              </div>
            ))}
          </dl>
          <Link href={m.guide.href} className="ulink mt-6 inline-block text-[15px] font-semibold">{m.guide.label} →</Link>
        </div>
      </section>

      {/* Features */}
      <section className="pb-24 md:pb-36">
        <div className="wrap">
          <SectionHead n="04" label={`${m.short} features`} title={<>What players {m.inName} <Serif>expect.</Serif></>} />
          <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-12">
            <div className="tile flex min-h-[360px] flex-col gap-4 bg-night p-8 text-white sm:col-span-2 md:p-10 lg:col-span-6 lg:row-span-2">
              <Glow variant="corner" />
              <p className="label relative text-accent-soft">{m.highlight.label}</p>
              <h3 className="display relative text-[36px] md:text-[48px] font-bold leading-none tracking-[-0.045em]">{m.highlight.t}</h3>
              <p className="relative mt-auto max-w-md text-[16px] leading-relaxed text-white/65">{m.highlight.d}</p>
            </div>
            {m.features.map((f, i) => (
              <div key={f.t} className="tile tile-light flex min-h-[200px] flex-col gap-2 p-7 lg:col-span-3">
                <span className="text-[13px] font-semibold text-accent">0{i + 1}</span>
                <h3 className="display mt-auto text-[22px] md:text-[24px] font-bold tracking-[-0.03em]">{f.t}</h3>
                <p className="text-[14px] leading-relaxed text-muted">{f.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Season timeline */}
      <section className="pb-24 md:pb-36">
        <div className="wrap">
          <div className="tile relative bg-night p-8 text-white md:p-16">
            <div aria-hidden="true" className="orb -bottom-64 -left-40 h-[520px] w-[520px] bg-[rgba(16,120,248,.4)]" />
            <h2 className="display relative text-[36px] md:text-[56px] font-bold leading-none tracking-[-0.045em]">
              Launch before <Serif className="text-accent-soft">the season starts.</Serif>
            </h2>
            <div className="relative mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {m.seasons.map((s) => (
                <div key={s.t} className="glass tile tile-glass rounded-[22px] p-6">
                  <h3 className="display text-[26px] font-bold">{s.t}</h3>
                  <p className="mt-1.5 text-[14px] leading-relaxed text-white/65">{s.d}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <CostGuideBanner topic={`${m.short} fantasy app`} />
      <WorkCases n="05" />
      <FaqList items={m.faqs} n="06" title={<>Asked by {m.short} <Serif>founders.</Serif></>} />
      <MarketsSection n="07" exclude={m.slug} />
      <RelatedBlogs keywords={m.blogKeywords} limit={3} heading={`Guides for ${m.short} founders`} />
      <LeadSection title={<>Let&apos;s build your {m.short} <Serif className="text-accent-soft">fantasy platform.</Serif></>} />
    </>
  );
}
