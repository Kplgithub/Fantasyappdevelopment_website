import JsonLd from "@/components/seo/JsonLd";
import { organization, SITE_URL } from "@/data/organization";
import { PageHero, SectionHead, Serif } from "@/components/site/ui";
import { MarketsSection, ApproachSection, TestimonialsSection, LeadSection, SportCards } from "@/components/site/sections";

export const revalidate = 300;

const VALUES = [
  { t: "Fantasy only", d: "We don't build food apps or shops. Every person here works on fantasy sports platforms, so your project starts with years of lessons already learned." },
  { t: "Match-day performance", d: "Fantasy traffic arrives all at once, minutes before a deadline. We design and load-test for that moment." },
  { t: "Compliance first", d: "When India's Online Gaming Act banned real-money games, we reworked our builds so Indian clients could run free-to-play and sponsor-funded platforms. We bring the same care to every market." },
  { t: "Honest scope", d: "Clear written estimates, weekly builds you can test, and no surprises at the end." },
];

export default function AboutUsPage() {
  const aboutJsonLd = {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    url: `${SITE_URL}/about-us`,
    name: "About Fantasy App Development",
    about: { "@id": `${SITE_URL}/#organization` },
  };
  const a = organization.address;
  return (
    <>
      <JsonLd data={aboutJsonLd} />
      <PageHero
        compact
        eyebrow="About us"
        title={<>We build fantasy sports apps. <Serif className="text-accent-soft">Only that.</Serif></>}
        intro="Fantasy App Development is a 35-person team in Jaipur, India, building custom and white-label fantasy sports platforms for 400+ clients in the US, UK, UAE, Australia, India and beyond."
        image="/img/team.webp"
        imageAlt="Fantasy App Development developers reviewing an app together"
        stats={[
          { value: "400+", label: "Clients worldwide" },
          { value: "35", label: "In-house specialists" },
          { value: "6", label: "Sports covered" },
          { value: "Millions", label: "Of users on our apps" },
        ]}
      />

      <section className="py-24 md:py-32">
        <div className="wrap grid gap-10 lg:grid-cols-[240px_1fr] lg:gap-12">
          <p className="label text-muted">(01) Our story</p>
          <div className="flex max-w-4xl flex-col gap-8">
            <h2 className="display text-[30px] font-medium leading-[1.15] md:text-[44px]">
              We set up Fantasy App Development in Jaipur to do <Serif>one thing well:</Serif> build fantasy sports apps for businesses.
            </h2>
            <div className="grid gap-6 text-[17px] leading-relaxed text-[#3A3A42] md:grid-cols-2">
              <p>Our clients are founders, sports media brands, leagues and gaming operators. Some want a white-label app live in about 30 days to test a market. Others want a custom platform with their own scoring and formats.</p>
              <p>Our team has grown to 35 people, and we have worked with more than 400 clients across cricket, football, basketball, hockey, baseball and kabaddi. Apps we built have reached millions of users.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="pb-24 md:pb-32">
        <div className="wrap">
          <SectionHead n="02" label="How we work" title={<>What clients <Serif>can count on.</Serif></>} />
          <div className="mt-12 grid gap-px overflow-hidden rounded-3xl border border-line bg-line md:grid-cols-2">
            {VALUES.map((v, i) => (
              <div key={v.t} className="bg-paper p-8 md:p-10">
                <span className="text-[12px] text-[#71717A]">0{i + 1}</span>
                <h3 className="display mt-3 text-[24px] font-medium">{v.t}</h3>
                <p className="mt-3 text-[15px] leading-relaxed text-muted">{v.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <MarketsSection n="03" />

      <section className="py-24 md:py-32 border-t border-line">
        <div className="wrap">
          <SectionHead n="04" label="What we build" title={<>Fantasy apps for <Serif>every sport.</Serif></>} />
          <div className="mt-12"><SportCards /></div>
        </div>
      </section>

      <ApproachSection n="05" />
      <TestimonialsSection />

      <section className="py-20 border-t border-line">
        <div className="wrap grid gap-8 md:grid-cols-[240px_1fr]">
          <p className="label text-muted">Office</p>
          <address className="not-italic text-[17px] leading-relaxed text-[#3A3A42]">
            {organization.name}<br />
            {a.streetAddress}<br />
            {a.addressLocality}, {a.addressRegion} {a.postalCode}, India<br />
            <a href={`mailto:${organization.email}`} className="underline underline-offset-4">{organization.email}</a>
          </address>
        </div>
      </section>

      <LeadSection />
    </>
  );
}
