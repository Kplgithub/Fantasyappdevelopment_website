import type { Metadata } from "next";
import JsonLd from "@/components/seo/JsonLd";
import RelatedBlogs from "@/components/RelatedBlogs";
import { SITE_URL, serviceJsonLd } from "@/data/organization";
import { AI_PAGE_BY_SLUG, type AiSlug } from "@/data/aiPages";
import { PageHero, SectionHead, Serif, FaqList, faqJsonLd, Glow } from "@/components/site/ui";
import { WorkCases, LeadSection } from "@/components/site/sections";
import AiBuilder from "@/components/site/AiBuilder";
import { AiConsole, AiCore, AiStrip, AiPipeline, AiServicesSection, NeuralNet } from "@/components/site/ai";

export function aiPageMetadata(slug: AiSlug): Metadata {
  const p = AI_PAGE_BY_SLUG[slug];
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

export default function AiPage({ slug }: { slug: AiSlug }) {
  const p = AI_PAGE_BY_SLUG[slug];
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
        crumbs={[{ label: "Home", href: "/" }, { label: "AI development", href: "/#ai" }, { label: p.name }]}
        eyebrow={p.eyebrow}
        title={
          <>
            {p.h1Lead} <Serif className="ai-grad font-normal">{p.h1Accent}</Serif>
          </>
        }
        intro={p.intro}
        image={p.hero}
        imageAlt={p.heroAlt}
        imagePos={p.heroPos}
        primary={{ label: "Get a free estimate", href: "#contact" }}
        secondary={{ label: "See launch options", href: "#pricing" }}
        aside={<AiConsole p={p} />}
        stats={[
          { value: "400+", label: "Clients worldwide" },
          { value: "35", label: "In-house specialists" },
          { value: "Free", label: "Call and written estimate" },
          { value: "5", label: "Markets: US, UK, UAE, AU, IN" },
        ]}
      />
      <AiStrip items={p.capabilities} />

      {/* Quick answer for search and AI engines */}
      <section className="pt-24 md:pt-32">
        <div className="wrap">
          <div className="tile tile-light grid gap-6 p-8 md:grid-cols-[220px_1fr] md:p-10 hover:!translate-y-0">
            <p className="label text-accent">Quick answer</p>
            <p className="text-[18px] md:text-[21px] leading-relaxed text-ink">{p.answer}</p>
          </div>
        </div>
      </section>

      {/* Live "AI builds it" demo */}
      <section id="ai-demo" className="relative mt-24 overflow-hidden bg-night py-24 text-white md:mt-32 md:py-32 scroll-mt-20">
        <div aria-hidden="true" className="orb -left-40 top-0 h-[560px] w-[560px] bg-[rgba(139,92,246,.25)]" />
        <div aria-hidden="true" className="orb -right-40 bottom-0 h-[560px] w-[560px] bg-[rgba(16,120,248,.32)]" style={{ animationDelay: "-6s" }} />
        <div aria-hidden="true" className="grid-bg absolute inset-0" />
        <div className="wrap relative">
          <SectionHead dark n="01" label="Built by AI, live" title={<>Watch AI <Serif className="ai-grad">build it live.</Serif></>} intro={`${p.build.heading} This is the kind of AI we put inside your app. Press Generate again to replay it.`} />
          <div className="mt-14">
            <AiBuilder build={p.build} />
          </div>
        </div>
      </section>

      {/* AI features bento */}
      <section className="py-24 md:py-32">
        <div className="wrap">
          <SectionHead n="02" label="AI features" title={<>What the AI <Serif>does for you.</Serif></>} />
          <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-12">
            <div className="tile relative flex min-h-[380px] flex-col gap-4 overflow-hidden bg-night p-8 text-white sm:col-span-2 md:p-10 lg:col-span-6 lg:row-span-2">
              <Glow variant="corner" />
              <div aria-hidden="true" className="grid-bg absolute inset-0" />
              <p className="label relative text-accent-soft">{p.highlight.label}</p>
              <h3 className="display relative max-w-md text-[34px] md:text-[48px] font-bold leading-none tracking-[-0.045em]">{p.highlight.t}</h3>
              <AiCore className="relative mx-auto my-4 scale-90 md:scale-100" />
              <p className="relative mt-auto max-w-lg text-[16px] leading-relaxed text-white/65">{p.highlight.d}</p>
            </div>
            {p.features.map((f, i) => (
              <div key={f.t} className={`tile tile-light group flex min-h-[200px] flex-col gap-2 p-7 ${i >= 4 ? "lg:col-span-6" : "lg:col-span-3"}`}>
                <div className="flex items-center justify-between">
                  <span className="text-[13px] font-semibold text-accent">0{i + 1}</span>
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[linear-gradient(135deg,#1078F8,#8B5CF6)] text-[13px] text-white transition-transform duration-500 group-hover:rotate-12" aria-hidden="true">✦</span>
                </div>
                <h3 className="display mt-auto text-[22px] md:text-[24px] font-bold tracking-[-0.03em]">{f.t}</h3>
                <p className="text-[14px] leading-relaxed text-muted">{f.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <AiPipeline n="03" steps={p.pipeline} title={<>From data to <Serif className="ai-grad">smart decisions.</Serif></>} />

      {/* Use cases */}
      <section className="py-24 md:py-36">
        <div className="wrap">
          <SectionHead n="04" label="Where it fits" title={<>Built for <Serif>your kind of game.</Serif></>} />
          <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {p.useCases.map((t, i) => (
              <div key={t.t} className="tile tile-light relative flex min-h-[240px] flex-col gap-3 overflow-hidden p-7">
                <NeuralNet className="pointer-events-none absolute -right-10 -top-2 h-[80px] w-[180px] opacity-25" height={90} />
                <span className="display relative text-[40px] font-bold leading-none tracking-[-0.04em] text-ink/15">0{i + 1}</span>
                <h3 className="display relative mt-auto text-[24px] font-bold tracking-[-0.03em]">{t.t}</h3>
                <p className="relative text-[14px] leading-relaxed text-muted">{t.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Launch options (no prices on the website) */}
      <section id="pricing" className="relative overflow-hidden bg-[#07080C] py-24 text-white md:py-36 scroll-mt-20">
        <Glow variant="center" />
        <div className="wrap relative">
          <SectionHead dark n="05" label={`${p.short} launch options`} title={<>Pick how you want <Serif className="text-accent-soft">to launch.</Serif></>} />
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
          <SectionHead n="06" label="AI tech stack" title={<>Models, engines <Serif>and guardrails.</Serif></>} />
          <dl className="tile tile-light mt-14 px-6 md:px-9 hover:!translate-y-0">
            {p.tech.map((r, i) => (
              <div key={r.k} className={`grid gap-2 py-6 md:grid-cols-[300px_1fr] md:gap-8 md:py-7 ${i ? "border-t border-[#ECEBE6]" : ""}`}>
                <dt className="display text-[20px] md:text-[22px] font-semibold tracking-tight">{r.k}</dt>
                <dd className="text-[16px] leading-relaxed text-muted">{r.v}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-6 text-[13px] text-muted">
            Model and engine names are trademarks of their owners. We pick the model per project for quality, cost and data rules in your market.
          </p>
        </div>
      </section>

      <WorkCases n="07" />
      <FaqList items={p.faqs} n="08" title={<>{p.short} <Serif>questions.</Serif></>} />
      <AiServicesSection n="09" exclude={p.slug} />
      <RelatedBlogs keywords={p.blogKeywords} limit={3} heading="Guides from our team" />
      <LeadSection title={<>Let&apos;s build your <Serif className="text-accent-soft">AI-powered app.</Serif></>} />
    </>
  );
}
