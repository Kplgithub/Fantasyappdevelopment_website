import type { Metadata } from "next";
import Image from "next/image";
import JsonLd from "@/components/seo/JsonLd";
import RelatedBlogs from "@/components/RelatedBlogs";
import { serviceJsonLd, SITE_URL } from "@/data/organization";
import { SPORT_PAGES } from "@/data/sportPages";
import { MARKETS, type SportKey } from "@/data/site";
import { MARKET_PAGES } from "@/data/markets";
import Link from "next/link";
import { PageHero, SectionHead, Serif, FaqList, faqJsonLd } from "@/components/site/ui";
import {
  PlatformSection,
  WorkCases,
  ApproachSection,
  CtaBand,
  SportCards,
  LeadSection,
} from "@/components/site/sections";

export function sportMetadata(key: SportKey): Metadata {
  const c = SPORT_PAGES[key];
  return {
    title: { absolute: c.metaTitle },
    description: c.metaDesc,
    alternates: { canonical: `${SITE_URL}${c.path}` },
    openGraph: {
      title: c.metaTitle,
      description: c.metaDesc,
      url: `${SITE_URL}${c.path}`,
      type: "website",
      images: [{ url: c.hero, width: 1920, height: 1280, alt: c.heroAlt }],
    },
    twitter: { card: "summary_large_image", title: c.metaTitle, description: c.metaDesc, images: [c.hero] },
  };
}

export default function SportPage({ sport }: { sport: SportKey }) {
  const c = SPORT_PAGES[sport];
  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
      { "@type": "ListItem", position: 2, name: "Services", item: `${SITE_URL}/#services` },
      { "@type": "ListItem", position: 3, name: `${c.name} App Development`, item: `${SITE_URL}${c.path}` },
    ],
  };
  const marketName = (code: string) => MARKETS.find((m) => m.code === code)?.name ?? code;

  return (
    <>
      <JsonLd data={serviceJsonLd({ path: c.path, name: `${c.name} App Development`, description: c.answer })} />
      <JsonLd data={faqJsonLd(c.faqs)} />
      <JsonLd data={breadcrumb} />

      <PageHero
        eyebrow={`${c.name} app development`}
        title={
          <>
            {c.h1Lead} <Serif className="text-accent-soft">{c.h1Accent}</Serif>
          </>
        }
        intro={c.intro}
        image={c.hero}
        imageAlt={c.heroAlt}
        imagePos={c.heroPos}
        primary={{ label: "Get a free estimate", href: "#contact" }}
        secondary={{ label: "See game formats", href: "#formats" }}
        stats={[
          { value: "400+", label: "Clients worldwide" },
          { value: "~30 days", label: "White-label launch" },
          { value: "8–20 wks", label: "Custom platform" },
          { value: "3 apps", label: "Android, iOS and web" },
        ]}
      />

      <section className="py-24 md:py-32">
        <div className="wrap grid gap-12 lg:grid-cols-2 lg:items-center lg:gap-20">
          <div className="flex flex-col gap-7">
            <p className="label text-muted">(01) What we build</p>
            <h2 className="display text-[36px] leading-[1.05] md:text-[52px]">
              A complete {c.sport} fantasy platform, <Serif>under your brand.</Serif>
            </h2>
            <p className="text-[17px] leading-relaxed text-[#3A3A42]">{c.answer}</p>
            <div>
              <p className="label text-muted mb-4">Leagues & competitions we can cover</p>
              <ul className="flex flex-wrap gap-2">
                {c.leagues.map((l) => (
                  <li key={l} className="rounded-full border border-[#DDDCD6] px-3.5 py-1.5 text-[13px] text-[#3A3A42]">{l}</li>
                ))}
              </ul>
              <p className="mt-3 text-[12px] text-[#71717A]">League names are used only to describe data coverage. Official data rights are licensed per project.</p>
            </div>
          </div>
          <div className="tile relative aspect-[4/3]">
            <Image src={c.app} alt={c.appAlt} fill sizes="(min-width:1024px) 50vw, 100vw" className="zoom object-cover" />
          </div>
        </div>
      </section>

      <section id="formats" className="pb-24 md:pb-32 scroll-mt-20">
        <div className="wrap">
          <SectionHead n="02" label="Game formats" title={<>Every way fans <Serif>like to play.</Serif></>} intro={`Mix and match formats in one ${c.sport} app. Start with the ones your market loves and add more later.`} />
          <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {c.formats.map((f, i) => (
              <div key={f.t} className="tile tile-light p-8">
                <span className="text-[12px] text-[#71717A]">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="display mt-3 text-[22px] font-medium">{f.t}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-muted">{f.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <PlatformSection
        n="03"
        title={<>Built for {c.sport} fans, <Serif className="text-accent-soft">ready for match day.</Serif></>}
        intro="User app, admin console and backend, delivered together and tested on live fixtures before launch."
        shots={[]}
        features={c.features}
      />

      <section className="py-24 md:py-32">
        <div className="wrap">
          <SectionHead n="04" label="Markets" title={<>Launch where <Serif>your fans are.</Serif></>} intro="Rules, payments and formats are set up for the country you launch in." />
          <div className="mt-12 lg:ml-[288px] border-t border-line">
            {c.markets.map((m) => (
              <Link key={m.code} href={MARKET_PAGES.find((p) => p.code === m.code)?.path ?? "/#markets"} className="group grid gap-2 border-b border-line py-6 transition-colors hover:bg-[#F1F0EC] md:grid-cols-[90px_220px_1fr_40px] md:items-center md:px-3">
                <span className="display text-[28px] font-bold">{m.code}</span>
                <h3 className="text-[16px] font-semibold">{marketName(m.code)}</h3>
                <p className="text-[15px] leading-relaxed text-muted">{m.d}</p>
                <span aria-hidden="true" className="hidden text-[18px] transition-transform group-hover:translate-x-1 md:block">→</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="pb-24 md:pb-32">
        <div className="wrap">
          <SectionHead n="05" label="Revenue" title={<>Ways your app <Serif>makes money.</Serif></>} />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {c.revenue.map((r) => (
              <div key={r.t} className="tile tile-light p-7">
                <h3 className="display text-[20px] font-medium">{r.t}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-muted">{r.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <WorkCases n="06" />
      <ApproachSection n="07" />
      <CtaBand
        title={<>Get a free estimate for your {c.sport} app.</>}
        text="Tell us your market and launch date. We reply within one business day."
      />
      <FaqList items={c.faqs} n="08" title={<>{c.name} app <Serif>questions.</Serif></>} />

      <section className="pb-24 md:pb-32">
        <div className="wrap">
          <SectionHead n="09" label="Other sports" title={<>One platform, <Serif>more sports.</Serif></>} />
          <div className="mt-12">
            <SportCards exclude={sport} />
          </div>
        </div>
      </section>

      <RelatedBlogs keywords={c.blogKeywords} limit={3} heading={`${c.name} app guides`} />
      <LeadSection title={<>Let&apos;s build your <Serif className="text-accent-soft">{c.sport} app.</Serif></>} />
    </>
  );
}
