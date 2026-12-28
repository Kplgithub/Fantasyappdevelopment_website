import type { Metadata } from "next";
import JsonLd from "@/components/seo/JsonLd";
import { getApiBase } from "@/utils/api";
import { SITE_URL } from "@/data/organization";
import { PageHero, SectionHead, Serif } from "@/components/site/ui";
import { WorkCases, ScreensSection, CASES, CtaBand, LeadSection } from "@/components/site/sections";

const TITLE = "Fantasy Sports App Portfolio | Live Apps We Built";
const DESC =
  "See live fantasy sports apps we built, including Myfab11 and Battle11. Real platforms for cricket and multi-sport fantasy. Get a free estimate for yours.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESC,
  alternates: { canonical: `${SITE_URL}/portfolio` },
  openGraph: {
    title: TITLE,
    description: DESC,
    url: `${SITE_URL}/portfolio`,
    type: "website",
    images: [{ url: "/img/work/myfab11.webp", width: 1400, height: 875, alt: "Myfab11 fantasy cricket app on a phone" }],
  },
  twitter: { card: "summary_large_image", title: TITLE, description: DESC, images: ["/img/work/myfab11.webp"] },
};

// Serve cached HTML and refresh it in the background every 5 minutes.
export const revalidate = 300;

interface Project {
  _id: string;
  domain: string;
  title: string;
  description: string;
  technology?: string;
  image?: string;
  category?: { name?: string };
}

const projectImage = (p?: string) =>
  !p ? null : p.startsWith("http") ? p : `${getApiBase()}/portfolio/${p.replace(/^\//, "")}`;

export default async function PortfolioPage() {
  let projects: Project[] = [];
  try {
    const res = await fetch(`${getApiBase()}/portfolio`, { next: { revalidate: 300 } });
    if (res.ok) {
      const json = await res.json();
      if (json.status && Array.isArray(json.data)) projects = json.data;
    }
  } catch {
    projects = [];
  }
  const caseDomains = CASES.map((c) => new URL(c.href).hostname.replace(/^www\./, ""));
  const more = projects.filter(
    (p) =>
      /fantasy/i.test(p.category?.name || "") &&
      !caseDomains.some((d) => (p.domain || "").includes(d))
  );

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Fantasy sports app portfolio",
    url: `${SITE_URL}/portfolio`,
    hasPart: [...CASES.map((c) => ({ "@type": "CreativeWork", name: c.name, url: c.href, description: c.desc })),
      ...more.map((p) => ({ "@type": "CreativeWork", name: p.title, url: p.domain, description: p.description }))],
  };

  return (
    <>
      <JsonLd data={jsonLd} />
      <PageHero
        compact
        eyebrow="Our work"
        title={<>Fantasy platforms, <Serif className="text-accent-soft">live today.</Serif></>}
        intro="Real apps with real players. Open them, try them, and then tell us what you want to build."
        image="/img/work/battle11.webp"
        imageAlt="Battle11 fantasy app on a phone held in hand"
        imagePos="60% center"
        secondary={{ label: "See case studies", href: "#work" }}
      />
      <WorkCases heading={false} />
      <ScreensSection />

      {more.length > 0 && (
        <section className="pb-24 md:pb-32">
          <div className="wrap">
            <SectionHead label="More projects" title={<>More fantasy <Serif>platforms.</Serif></>} />
            <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {more.map((p) => {
                const img = projectImage(p.image);
                return (
                  <a key={p._id} href={p.domain} target="_blank" rel="noopener" className="group flex flex-col gap-5">
                    <div className="relative aspect-[3/2] overflow-hidden rounded-2xl bg-[#ECEBE6]">
                      {img && (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img src={img} alt={p.title} loading="lazy" decoding="async" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]" />
                      )}
                    </div>
                    <div>
                      <h3 className="display text-[22px] font-medium group-hover:text-accent">{p.title} ↗</h3>
                      <p className="mt-2 text-[15px] leading-relaxed text-muted line-clamp-3">{p.description}</p>
                    </div>
                  </a>
                );
              })}
            </div>
          </div>
        </section>
      )}

      <CtaBand title={<>Want an app like these? Let&apos;s talk.</>} text="Free scope, timeline and cost estimate within one business day." />
      <LeadSection />
    </>
  );
}
