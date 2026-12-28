import type { Metadata } from "next";
import LazyContactForm from "@/components/contact/LazyContactForm";
import { SITE_URL } from "@/data/organization";
import { CONTACT, MARKETS } from "@/data/site";
import { PageHero, Serif, FaqList, faqJsonLd } from "@/components/site/ui";
import JsonLd from "@/components/seo/JsonLd";

const TITLE = "Contact Us | Get a Free Fantasy App Development Estimate";
const DESC =
  "Tell us about your fantasy sports app. A senior developer replies within one business day with scope, timeline and cost. Clients in the US, UK, UAE, Australia, India.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESC,
  alternates: { canonical: `${SITE_URL}/contact` },
  openGraph: { title: TITLE, description: DESC, url: `${SITE_URL}/contact`, type: "website", images: [{ url: "/img/stadium.webp", width: 1920, height: 1367, alt: "Stadium under floodlights" }] },
};

const STEPS = [
  ["You share your idea", "Sport, market, formats and launch date. A few lines is enough."],
  ["We reply in one business day", "A senior developer asks the right questions, or sends a first estimate."],
  ["You get a written plan", "Scope, timeline, cost and the best launch route: white-label or custom."],
];

const FAQS = [
  { q: "Is the estimate free?", a: "Yes. The scope, timeline and cost estimate are free and there is no obligation to work with us." },
  { q: "Do you work with first-time founders?", a: "Yes. Many of our clients are launching their first fantasy app. A white-label build is usually the most affordable way to start." },
  { q: "Which time zones do you work with?", a: "We work with clients in the US, UK, UAE, Australia, India and Europe, and schedule calls at a time that suits you." },
];

export default function ContactPage() {
  return (
    <>
      <JsonLd data={faqJsonLd(FAQS)} />
      <PageHero
        compact
        eyebrow="Contact"
        title={<>Tell us about <Serif className="text-accent-soft">your fantasy app.</Serif></>}
        intro="Get a free scope, timeline and cost estimate. A senior developer replies within one business day."
        image="/img/stadium.webp"
        imageAlt="Stadium under floodlights"
        primary={null}
      />

      <section className="py-20 md:py-28">
        <div className="wrap grid gap-14 lg:grid-cols-[1fr_560px] lg:gap-20">
          <div className="flex flex-col gap-12">
            <div>
              <p className="label text-muted">What happens next</p>
              <ol className="mt-6 border-t border-line">
                {STEPS.map(([t, d], i) => (
                  <li key={t} className="grid grid-cols-[48px_1fr] gap-2 border-b border-line py-6">
                    <span className="text-[13px] text-[#71717A]">0{i + 1}</span>
                    <div>
                      <h2 className="display text-[22px] font-medium">{t}</h2>
                      <p className="mt-1 text-[15px] leading-relaxed text-muted">{d}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
            <div className="grid gap-6 sm:grid-cols-2">
              <a href={CONTACT.whatsapp} target="_blank" rel="noopener" className="rounded-3xl bg-ink p-7 text-white hover:bg-[#16161c]">
                <p className="label text-white/50">WhatsApp / call</p>
                <p className="display mt-3 text-[24px]">{CONTACT.phoneDisplay}</p>
                <p className="mt-2 text-[14px] text-white/60">Fastest way to reach us</p>
              </a>
              <a href={`mailto:${CONTACT.email}`} className="rounded-3xl border border-line bg-white p-7 hover:border-ink">
                <p className="label text-muted">Email</p>
                <p className="display mt-3 text-[20px] break-all">{CONTACT.email}</p>
                <p className="mt-2 text-[14px] text-muted">Mon–Sat, replies within one business day</p>
              </a>
            </div>
            <div>
              <p className="label text-muted">Clients in</p>
              <p className="mt-3 text-[17px] text-[#3A3A42]">{MARKETS.map((m) => m.name).join(" · ")}</p>
              <p className="mt-6 label text-muted">Office</p>
              <p className="mt-3 text-[17px] text-[#3A3A42]">RV Tower, Plot No-18-A, Nityanand Nagar, Khatipura, Jaipur, Rajasthan 302021, India</p>
            </div>
          </div>
          <div id="contact" className="h-fit rounded-[28px] border border-line bg-white p-6 shadow-[0_30px_80px_-40px_rgba(0,0,0,.25)] md:p-9 lg:sticky lg:top-24">
            <LazyContactForm placeholderClassName="min-h-[560px]" buttonClassName="bg-ink hover:bg-accent text-white rounded-full" />
          </div>
        </div>
      </section>

      <FaqList items={FAQS} n="" title={<>Before you <Serif>get in touch.</Serif></>} />
    </>
  );
}
