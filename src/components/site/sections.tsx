import Link from "next/link";
import Image from "next/image";
import type { ReactNode } from "react";
import LazyContactForm from "@/components/contact/LazyContactForm";
import { SectionHead, Serif } from "@/components/site/ui";
import { SPORTS, MARKETS, CONTACT, type SportKey } from "@/data/site";
import { getApiBase } from "@/utils/api";

/* ------------------------------------------------------------------ */
/* Lead capture: dark stadium section with the enquiry form.           */
/* ------------------------------------------------------------------ */
export function LeadSection({
  title,
  intro,
  id = "contact",
}: {
  title?: ReactNode;
  intro?: ReactNode;
  id?: string;
}) {
  return (
    <section id={id} className="relative overflow-hidden bg-ink text-white scroll-mt-20">
      <Image src="/img/stadium.webp" alt="" fill sizes="100vw" className="object-cover opacity-35" />
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(11,11,15,.6),rgba(11,11,15,.92))]" />
      <div className="wrap relative grid gap-14 py-24 md:py-32 lg:grid-cols-[1fr_520px] lg:gap-20">
        <div className="flex flex-col gap-8">
          <p className="label text-white/50">Start a project</p>
          <h2 className="display text-[44px] leading-[1] md:text-[72px]">
            {title ?? (
              <>
                Let&apos;s build your <Serif className="text-accent-soft">fantasy platform.</Serif>
              </>
            )}
          </h2>
          <p className="max-w-lg text-[17px] leading-relaxed text-white/70">
            {intro ??
              "Tell us your sport, market and launch date. A senior developer replies within one business day with a scope, timeline and cost estimate. No obligation."}
          </p>
          <ul className="grid gap-4 text-[15px] text-white/80 sm:grid-cols-2 max-w-xl">
            {[
              "Free scope and cost estimate",
              "White-label launch in about 30 days",
              "Clients in the US, UK, UAE, Australia, India",
              "Android, iOS, web and admin panel",
            ].map((t) => (
              <li key={t} className="flex gap-3">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent-soft" />
                {t}
              </li>
            ))}
          </ul>
          <div className="flex flex-wrap gap-x-10 gap-y-4 border-t border-white/10 pt-8 text-[15px]">
            <a href={CONTACT.whatsapp} target="_blank" rel="noopener" className="hover:text-accent-soft">
              <span className="block text-[12px] text-white/55 label">WhatsApp</span>
              {CONTACT.phoneDisplay}
            </a>
            <a href={`mailto:${CONTACT.email}`} className="hover:text-accent-soft">
              <span className="block text-[12px] text-white/55 label">Email</span>
              {CONTACT.email}
            </a>
          </div>
        </div>
        <div className="rounded-[28px] bg-white p-6 text-ink shadow-2xl md:p-9">
          <LazyContactForm placeholderClassName="min-h-[560px]" buttonClassName="bg-ink hover:bg-accent text-white rounded-full" />
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Sport photo cards.                                                  */
/* ------------------------------------------------------------------ */
export function SportCards({ exclude }: { exclude?: SportKey }) {
  const list = SPORTS.filter((s) => s.key !== exclude);
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {list.map((s, i) => (
        <Link
          key={s.key}
          href={s.href}
          className="group relative flex h-[380px] md:h-[440px] flex-col justify-end overflow-hidden rounded-3xl bg-night p-6 text-white"
        >
          <Image
            src={s.card}
            alt={`${s.name} app development`}
            fill
            sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw"
            className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
            style={{ objectPosition: s.pos }}
          />
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,0)_35%,rgba(0,0,0,.85)_100%)]" />
          <div className="relative flex items-end justify-between gap-4">
            <div>
              <span className="text-[12px] text-white/60">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="display mt-1 text-[26px]">{s.name}</h3>
              <p className="mt-2 max-w-[30ch] text-[14px] leading-snug text-white/70">{s.blurb}</p>
            </div>
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white text-ink transition-transform group-hover:rotate-45" aria-hidden="true">
              ↗
            </span>
          </div>
        </Link>
      ))}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Markets we serve.                                                    */
/* ------------------------------------------------------------------ */
export function MarketsSection({ n = "05", sport }: { n?: string; sport?: string }) {
  return (
    <section className="py-24 md:py-32 border-t border-line">
      <div className="wrap">
        <SectionHead
          n={n}
          label="Markets"
          title={
            <>
              Built for <Serif>your</Serif> market.
            </>
          }
          intro={`Every market has its own rules, payment methods and fan habits. We set up your ${sport ? sport + " " : ""}app for the country you launch in, then add more as you grow.`}
        />
        <div className="mt-14 grid gap-px overflow-hidden rounded-3xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-5">
          {MARKETS.map((m) => (
            <div key={m.code} className="flex flex-col gap-4 bg-paper p-7">
              <span className="display text-[34px] text-ink">{m.code}</span>
              <h3 className="text-[16px] font-semibold">{m.name}</h3>
              <p className="text-[14px] leading-relaxed text-muted">{m.note}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Case studies: our live client platforms.                            */
/* ------------------------------------------------------------------ */
export const CASES = [
  {
    name: "Myfab11",
    cat: "Fantasy cricket",
    href: "https://www.myfab11.com/",
    img: "/img/work/myfab11.webp",
    alt: "Myfab11 fantasy cricket app open on a phone in a city street at night",
    desc: "A free-to-play fantasy cricket app where fans build teams for every match, talk cricket with the community and earn Fab Coins rewards. Built for iOS and Android.",
    built: ["Match-by-match team builder with live points", "Community discussion and live leaderboards", "Fab Coins rewards and referral loop"],
  },
  {
    name: "Battle11",
    cat: "Multi-sport fantasy",
    href: "https://battle11.com/",
    img: "/img/work/battle11.webp",
    alt: "Battle11 multi-sport fantasy app open on a phone held in hand",
    desc: "A multi-sport fantasy platform with a dual wallet for USDT and coins, instant cashouts and a referral programme that turns players into promoters.",
    built: ["Several sports in one app", "Dual USDT and coin wallet with instant cashouts", "Referral programme and Android app"],
  },
];

export function WorkCases({ n = "04", heading = true }: { n?: string; heading?: boolean }) {
  return (
    <section id="work" className="py-24 md:py-36">
      <div className="wrap flex flex-col gap-20 md:gap-28">
        {heading && (
          <SectionHead
            n={n}
            label="Selected work"
            title={
              <>
                Platforms live <Serif>today.</Serif>
              </>
            }
            action={
              <Link href="/portfolio" className="text-[15px] font-medium underline underline-offset-[6px]">
                View all projects
              </Link>
            }
          />
        )}
        {CASES.map((c, i) => (
          <article key={c.name} className={`flex flex-col gap-10 lg:gap-16 lg:items-center ${i % 2 ? "lg:flex-row-reverse" : "lg:flex-row"}`}>
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[28px] lg:w-[58%]">
              <Image src={c.img} alt={c.alt} fill sizes="(min-width:1024px) 58vw, 100vw" className="object-cover" />
              <span className="absolute left-5 top-5 rounded-full bg-black/55 px-3.5 py-2 text-[12px] uppercase tracking-[.08em] text-white backdrop-blur">
                Live · {c.cat}
              </span>
            </div>
            <div className="flex flex-1 flex-col gap-6">
              <p className="label text-muted">Case {String(i + 1).padStart(2, "0")}</p>
              <h3 className="display text-[44px] leading-none md:text-[52px]">{c.name}</h3>
              <p className="text-[17px] leading-relaxed text-[#4A4A52]">{c.desc}</p>
              <ul className="border-b border-line">
                {c.built.map((b, k) => (
                  <li key={b} className="flex gap-4 border-t border-line py-3.5 text-[15px] text-[#3A3A42]">
                    <span className="min-w-[22px] text-[13px] text-[#71717A]">0{k + 1}</span>
                    {b}
                  </li>
                ))}
              </ul>
              <div className="flex flex-wrap gap-3">
                <Link href="/contact" className="btn btn-dark">Build an app like {c.name} →</Link>
                <a href={c.href} target="_blank" rel="noopener" className="btn btn-ghost">Visit live site ↗</a>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Launch options + process.                                            */
/* ------------------------------------------------------------------ */
export function ApproachSection({ n = "05" }: { n?: string }) {
  const steps = [
    ["Discovery", "We study your market, sports and business model, then agree scope, timeline and budget in writing."],
    ["Design", "Clickable product design for the app and the admin console, refined with you before any code."],
    ["Engineering", "Weekly builds you can test, with sports data feeds, payments and compliance built in."],
    ["Launch & scale", "App Store, Play Store and web release, then monitoring through live match days and new features."],
  ];
  return (
    <section id="approach" className="py-24 md:py-32 border-t border-line">
      <div className="wrap">
        <SectionHead n={n} label="Approach" title={<>Two ways to launch. <Serif>One standard.</Serif></>} />
        <div className="mt-14 grid gap-5 lg:ml-[288px] md:grid-cols-2">
          <div className="rounded-3xl border border-line bg-white p-8 md:p-10">
            <p className="label text-muted">White-label</p>
            <p className="display mt-4 text-[44px]">~30 days</p>
            <p className="mt-3 text-[15px] leading-relaxed text-muted">A proven platform with your brand, sports and contest formats. The fastest and lowest-cost way to test a market.</p>
          </div>
          <div className="rounded-3xl bg-ink p-8 text-white md:p-10">
            <p className="label text-white/50">Custom build</p>
            <p className="display mt-4 text-[44px]">8–20 weeks</p>
            <p className="mt-3 text-[15px] leading-relaxed text-white/65">Your own scoring, formats, experience and integrations, built from the ground up for scale.</p>
          </div>
        </div>
        <ol className="mt-12 lg:ml-[288px] border-t border-line">
          {steps.map(([t, d], i) => (
            <li key={t} className="grid gap-2 border-b border-line py-7 md:grid-cols-[60px_1fr_1.3fr] md:items-center md:gap-6">
              <span className="text-[13px] text-[#71717A]">0{i + 1}</span>
              <h3 className="display text-[24px] font-medium">{t}</h3>
              <p className="text-[15px] leading-relaxed text-muted">{d}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Testimonials from the admin panel.                                   */
/* ------------------------------------------------------------------ */
type Testimonial = { _id: string; author: string; authorPost?: string; title?: string; description: string; image?: string };

export async function TestimonialsSection() {
  let items: Testimonial[] = [];
  try {
    const res = await fetch(`${getApiBase()}/testimonials`, { next: { revalidate: 300 } });
    if (res.ok) {
      const json = await res.json();
      if (json.status && Array.isArray(json.data)) items = json.data;
    }
  } catch {
    items = [];
  }
  if (!items.length) return null;
  return (
    <section className="py-24 md:py-32 border-t border-line">
      <div className="wrap">
        <p className="label text-muted">What clients say</p>
        <div className={`mt-10 grid gap-12 ${items.length > 1 ? "lg:grid-cols-2" : ""}`}>
          {items.slice(0, 4).map((t) => (
            <figure key={t._id} className="flex flex-col gap-6">
              <blockquote className="serif text-[28px] leading-[1.2] md:text-[34px]">“{t.description}”</blockquote>
              <figcaption className="text-[14px] text-muted">
                <span className="font-semibold text-ink">{t.author}</span>
                {t.authorPost ? ` · ${t.authorPost}` : ""}
                {t.title ? ` · ${t.title}` : ""}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Simple CTA band.                                                     */
/* ------------------------------------------------------------------ */
export function CtaBand({ title, text, label = "Get a free quote" }: { title: ReactNode; text?: string; label?: string }) {
  return (
    <section className="py-20 md:py-24">
      <div className="wrap">
        <div className="flex flex-col items-start justify-between gap-8 rounded-[32px] bg-ink p-10 text-white md:flex-row md:items-center md:p-14">
          <div className="max-w-2xl">
            <h2 className="display text-[32px] leading-[1.05] md:text-[44px]">{title}</h2>
            {text && <p className="mt-4 text-[16px] text-white/65">{text}</p>}
          </div>
          <div className="flex flex-wrap gap-3">
            <Link href="/contact" className="btn btn-light">{label} ↗</Link>
            <a href={CONTACT.whatsapp} target="_blank" rel="noopener" className="btn btn-ghost-dark">WhatsApp</a>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Platform: real phones + feature grid (dark).                         */
/* ------------------------------------------------------------------ */
export function PlatformSection({
  n = "03",
  title,
  intro,
  shots,
  features,
}: {
  n?: string;
  title?: ReactNode;
  intro?: string;
  shots: { img: string; alt: string; title: string; caption: string }[];
  features: { t: string; d: string }[];
}) {
  return (
    <section className="bg-ink py-24 text-white md:py-36">
      <div className="wrap">
        <SectionHead
          dark
          n={n}
          label="The platform"
          title={title ?? <>Everything a fantasy business needs, <Serif className="text-accent-soft">engineered for scale.</Serif></>}
          intro={intro}
        />
        {shots.length > 0 && (
        <div className={`mt-16 grid gap-6 ${shots.length > 1 ? "md:grid-cols-2" : ""}`}>
          {shots.map((s) => (
            <figure key={s.img} className="flex flex-col gap-4">
              <div className="relative aspect-[3/2] overflow-hidden rounded-3xl">
                <Image src={s.img} alt={s.alt} fill sizes="(min-width:768px) 50vw, 100vw" className="object-cover" />
              </div>
              <figcaption className="flex flex-wrap justify-between gap-2 text-[14px] text-white/55">
                <span className="text-white">{s.title}</span>
                <span>{s.caption}</span>
              </figcaption>
            </figure>
          ))}
        </div>
        )}
        <div className="mt-16 grid overflow-hidden rounded-3xl border border-white/10 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f, i) => (
            <div key={f.t} className="border-white/10 p-8 [&:not(:last-child)]:border-b sm:[&:nth-child(odd)]:border-r lg:[&:nth-child(odd)]:border-r-0 lg:[&:not(:nth-child(3n))]:border-r lg:[&:nth-last-child(-n+3)]:border-b-0">
              <span className="text-[12px] text-white/55">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="display mt-3 text-[21px] font-medium">{f.t}</h3>
              <p className="mt-2 text-[14px] leading-relaxed text-white/55">{f.d}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
