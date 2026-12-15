import Link from "next/link";
import Image from "next/image";
import { SPORTS, CONTACT, MARKETS } from "@/data/site";

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-[#050507] text-white">
      <div className="wrap pt-24 pb-10">
        <div className="grid gap-16 lg:grid-cols-[1.3fr_1fr_1fr_1.2fr]">
          <div className="flex flex-col gap-6 max-w-sm">
            <Image src="/img/logo.webp" alt="Fantasy App Development" width={1109} height={186} className="h-9 w-auto self-start" />
            <p className="text-[15px] leading-relaxed text-white/60">
              A fantasy sports app development company. We design, build and launch custom and white-label fantasy platforms for clients in the US, UK, UAE, Australia and India.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link href="/contact" className="btn btn-light !py-3 !px-5 text-[14px]">Start a project</Link>
              <a href={CONTACT.whatsapp} target="_blank" rel="noopener" className="btn btn-ghost-dark !py-3 !px-5 text-[14px]">WhatsApp us</a>
            </div>
          </div>

          <div>
            <p className="label text-white/55 mb-5">Services</p>
            <ul className="flex flex-col gap-3 text-[15px] text-white/75">
              {SPORTS.map((s) => (
                <li key={s.key}><Link href={s.href} className="hover:text-white">{s.name} App</Link></li>
              ))}
            </ul>
          </div>

          <div>
            <p className="label text-white/55 mb-5">Company</p>
            <ul className="flex flex-col gap-3 text-[15px] text-white/75">
              <li><Link href="/about-us" className="hover:text-white">About us</Link></li>
              <li><Link href="/portfolio" className="hover:text-white">Our work</Link></li>
              <li><Link href="/blogs" className="hover:text-white">Insights &amp; guides</Link></li>
              <li><Link href="/contact" className="hover:text-white">Contact</Link></li>
            </ul>
          </div>

          <div>
            <p className="label text-white/55 mb-5">Get in touch</p>
            <ul className="flex flex-col gap-3 text-[15px] text-white/75">
              <li><a href={`mailto:${CONTACT.email}`} className="hover:text-white">{CONTACT.email}</a></li>
              <li><a href={CONTACT.phoneHref} className="hover:text-white">{CONTACT.phoneDisplay}</a> <span className="text-white/55">(call / WhatsApp)</span></li>
              <li className="text-white/60">{CONTACT.city}</li>
              <li className="text-white/60">Mon–Sat · replies within one business day</li>
            </ul>
          </div>
        </div>

        <div className="mt-16 flex flex-wrap gap-x-6 gap-y-2 border-t border-white/10 pt-8 text-[13px] text-white/50">
          <span className="text-white/70">Serving clients in</span>
          {MARKETS.map((m) => (
            <span key={m.code}>{m.name}</span>
          ))}
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 text-[13px] text-white/55">
          <span>© {new Date().getFullYear()} Fantasy App Development. All rights reserved.</span>
          <div className="flex gap-6">
            <Link href="/privacy-policy" className="hover:text-white">Privacy policy</Link>
            <Link href="/terms-and-conditions" className="hover:text-white">Terms</Link>
            <a href="#top" className="hover:text-white">Back to top ↑</a>
          </div>
        </div>
      </div>
      <div aria-hidden="true" className="display pointer-events-none select-none whitespace-nowrap text-center leading-[0.8] text-[#111116] text-[15vw] -mb-[2vw]">
        Fantasy App
      </div>
    </footer>
  );
}
