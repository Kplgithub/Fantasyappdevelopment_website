import type { Metadata } from "next";
import Link from "next/link";
import JsonLd from "@/components/seo/JsonLd";
import RelatedBlogs from "@/components/RelatedBlogs";
import { SITE_URL, serviceJsonLd } from "@/data/organization";
import { SPORTS_APP_BY_SLUG, type SportsAppSlug } from "@/data/sportsApps";
import { PageHero, SectionHead, Serif, FaqList, faqJsonLd, Glow } from "@/components/site/ui";
import { WorkCases, SportsAppsSection, LeadSection, CostGuideBanner } from "@/components/site/sections";

export function sportsAppMetadata(slug: SportsAppSlug): Metadata {
  const p = SPORTS_APP_BY_SLUG[slug];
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

export default function SportsAppPage({ slug }: { slug: SportsAppSlug }) {
  const p = SPORTS_APP_BY_SLUG[slug];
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

      <PageHero
        crumbs={[{ label: "Home", href: "/" }, { label: "Sports apps", href: "/#sports-apps" }, { label: p.name }]}
        eyebrow={p.eyebrow}
        title={
          <>
            {p.h1Lead} <Serif className="font-normal text-accent-soft">{p.h1Accent}</Serif>
          </>
        }
        intro={p.intro}
        image={p.hero}
        imageAlt={p.heroAlt}
        imagePos={p.heroPos}
        primary={{ label: "Get a free estimate", href: "#contact" }}
        secondary={{ label: "See launch options", href: "#pricing" }}
        aside={
          <aside className="glass rounded-[32px] p-7 md:p-9">
            <p className="label text-accent-soft">Quick answer</p>
            <p className="mt-4 text-[16px] md:text-[17px] leading-relaxed text-white/85">{p.answer}</p>
            <div className="mt-6 grid grid-cols-2 gap-2.5">
              <div className="rounded-[18px] bg-white/[.06] p-4">
                <p className="display text-[28px] md:text-[34px] font-bold leading-none">{p.fact.value}</p>
                <p className="mt-2 text-[13px] text-white/60">{p.fact.label}</p>
              </div>
              <div className="rounded-[18px] bg-white/[.06] p-4">
                <p className="display text-[28px] md:text-[34px] font-bold leading-none">3 apps</p>
                <p className="mt-2 text-[13px] text-white/60">Android, iOS and web</p>
              </div>
            </div>
          </aside>
        }
        stats={[
          { value: "400+", label: "Clients worldwide" },
          { value: "35", label: "In-house specialists" },
          { value: "Free", label: "Call and written estimate" },
          { value: "5", label: "Markets: US, UK, UAE, AU, IN" },
        ]}
      />

      {/* Features */}
      <section className="py-24 md:py-36">
        <div className="wrap">
          <SectionHead n="01" label="What we build" title={<>Everything fans expect from an app <Serif>like {p.like}.</Serif></>} />
          <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-12">
            <div className="tile relative flex min-h-[360px] flex-col gap-4 bg-night p-8 text-white sm:col-span-2 md:p-10 lg:col-span-6 lg:row-span-2">
              <Glow variant="corner" />
              <p className="label relative text-accent-soft">{p.highlight.label}</p>
              <h3 className="display relative text-[36px] md:text-[52px] font-bold leading-none tracking-[-0.045em]">{p.highlight.t}</h3>
              <p className="relative mt-auto max-w-md text-[16px] leading-relaxed text-white/65">{p.highlight.d}</p>
            </div>
            {p.features.map((f, i) => (
              <div key={f.t} className="tile tile-light flex min-h-[200px] flex-col gap-2 p-7 lg:col-span-3">
                <span className="text-[13px] font-semibold text-accent">0{i + 1}</span>
                <h3 className="display mt-auto text-[22px] md:text-[24px] font-bold tracking-[-0.03em]">{f.t}</h3>
                <p className="text-[14px] leading-relaxed text-muted">{f.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Types */}
      <section className="pb-24 md:pb-36">
        <div className="wrap">
          <SectionHead n="02" label={`${p.short} app types`} title={<>Pick the product <Serif>you want to launch.</Serif></>} />
          <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {p.types.map((t, i) => (
              <div key={t.t} className="tile tile-light flex min-h-[240px] flex-col gap-3 p-7">
                <span className="display text-[40px] font-bold leading-none tracking-[-0.04em] text-ink/15">0{i + 1}</span>
                <h3 className="display mt-auto text-[24px] font-bold tracking-[-0.03em]">{t.t}</h3>
                <p className="text-[14px] leading-relaxed text-muted">{t.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="relative overflow-hidden bg-[#07080C] py-24 text-white md:py-36 scroll-mt-20">
        <Glow variant="center" />
        <div className="wrap relative">
          <SectionHead dark n="03" label={`${p.short} app launch options`} title={<>Pick how you want <Serif className="text-accent-soft">to launch.</Serif></>} />
          <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {p.tiers.map((t) => (
              <div key={t.name} className="glass tile tile-glass flex min-h-[200px] md:min-h-[320px] flex-col gap-3 p-7 md:p-8">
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
      <section className="py-24 md:py-36">
        <div className="wrap">
          <SectionHead n="04" label="How we build it" title={<>Built for <Serif>match-day traffic.</Serif></>} />
          <dl className="tile tile-light mt-14 px-6 md:px-9 hover:!translate-y-0">
            {p.tech.map((r, i) => (
              <div key={r.k} className={`grid gap-2 py-6 md:grid-cols-[300px_1fr] md:gap-8 md:py-7 ${i ? "border-t border-[#ECEBE6]" : ""}`}>
                <dt className="display text-[20px] md:text-[22px] font-semibold tracking-tight">{r.k}</dt>
                <dd className="text-[16px] leading-relaxed text-muted">{r.v}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-6 text-[13px] text-muted">
            {p.like} is a trademark of its owner. We are not affiliated with it; the name only describes the type of product we build for you.
          </p>
        </div>
      </section>

      <CostGuideBanner topic={`${p.short.toLowerCase()} app`} />
      <WorkCases n="05" />
      <FaqList items={p.faqs} n="06" title={<>{p.short} app <Serif>questions.</Serif></>} />
      <SportsAppsSection n="07" exclude={p.slug} />
      <RelatedBlogs keywords={p.blogKeywords} limit={3} heading="Guides from our team" />
      <LeadSection title={<>Let&apos;s build your <Serif className="text-accent-soft">{p.short.toLowerCase()} app.</Serif></>} />
    </>
  );
}
