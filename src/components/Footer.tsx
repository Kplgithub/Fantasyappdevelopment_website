// src/components/Footer.tsx
"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Mail, MapPin, Phone, Briefcase, HeadphonesIcon } from "lucide-react";
import ContactFormContent from "@/components/contact/ContactFormContent";

// Add the company's real profile URLs here. A network with an empty URL is not
// shown, so the footer never links to a bare facebook.com / twitter.com homepage.
const SOCIAL_PROFILE_URLS = {
  facebook: "",
  twitter: "",
  instagram: "",
  linkedin: "",
};

export default function Footer() {
  const pathname = usePathname();
  const isContactPage = pathname === "/contact";
  const currentYear = new Date().getFullYear();

  const allSocialLinks = [
    {
      name: "Facebook",
      href: SOCIAL_PROFILE_URLS.facebook,
      icon: (
        <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24">
          <path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1v2h3v3h-3v6.95c4.56-.93 8-4.96 8-9.75z" />
        </svg>
      ),
    },
    {
      name: "Twitter",
      href: SOCIAL_PROFILE_URLS.twitter,
      icon: (
        <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24">
          <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z" />
        </svg>
      ),
    },
    {
      name: "Instagram",
      href: SOCIAL_PROFILE_URLS.instagram,
      icon: (
        <svg
          className="h-4 w-4 fill-none stroke-current"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          viewBox="0 0 24 24"
        >
          <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
          <path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z" />
          <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
        </svg>
      ),
    },
    {
      name: "LinkedIn",
      href: SOCIAL_PROFILE_URLS.linkedin,
      icon: (
        <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24">
          <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
        </svg>
      ),
    },
  ];
  const socialLinks = allSocialLinks.filter((link) => link.href);


  const linkColumns = [
    {
      title: "Explore Services",
      links: [
        {
          label: "Cricket App Development",
          href: "/services/fantasy-cricket-app-development",
        },
        {
          label: "Football App Development",
          href: "/services/fantasy-football-app-development",
        },
        {
          label: "Basketball App Development",
          href: "/services/fantasy-basketball-app-development",
        },
        {
          label: "Hockey App Development",
          href: "/services/fantasy-hockey-app-development",
        },
        {
          label: "Baseball App Development",
          href: "/services/fantasy-baseball-app-development",
        },
        {
          label: "Kabaddi App Development",
          href: "/services/fantasy-kabaddi-app-development",
        },
      ],
    },
    {
      // The previous "Legal & Policies" links pointed to pages that do not exist
      // (404). Add them back here once the policy pages are published.
      title: "Company",
      links: [
        { label: "About Us", href: "/about-us" },
        { label: "Portfolio", href: "/portfolio" },
        { label: "Blog", href: "/blogs" },
        { label: "Contact Us", href: "/contact" },
      ],
    },
  ];

  return (
    <footer
      id="contact"
      className="bg-gradient-to-b from-indigo-50/90 via-blue-50/80 to-indigo-100/70 border-t border-indigo-200/40 pt-16 pb-10 relative overflow-hidden"
    >
      {/* Enhanced blueish background accents */}
      <div className="absolute top-0 left-1/4 -translate-x-1/2 w-[400px] h-[400px] bg-indigo-400/20 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute top-0 right-1/4 translate-x-1/2 w-[350px] h-[350px] bg-blue-400/15 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 left-1/3 w-[300px] h-[300px] bg-indigo-300/10 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-0 right-1/3 w-[250px] h-[250px] bg-blue-300/10 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Contact Section: colored form panel (left) + office/enquiry info panel (right) */}
        {!isContactPage && (
          <div className="grid grid-cols-1 lg:grid-cols-12 rounded-[32px] overflow-hidden shadow-[0_25px_50px_-20px_rgba(79,70,229,0.35)] mb-16">
            {/* Left: Lead form using reusable component */}
            <div className="lg:col-span-6 bg-gradient-to-br from-brand-indigo to-indigo-800 p-8 md:p-10">
              <div className="space-y-1 mb-5">
                <h3 className="font-outfit text-xl md:text-2xl font-black text-white">
                  Launch Your Custom Platform
                </h3>
                <p className="text-xs text-indigo-100/90 font-normal">
                  Submit your scoping parameters below for custom blueprints and
                  pricing plans.
                </p>
              </div>

              {/* Use the reusable contact form component with footer variant */}
              <ContactFormContent variant="footer" />
            </div>

            {/* Right: Office + Enquiry info panel */}
            <div className="lg:col-span-6 bg-white/50 backdrop-blur-sm p-8 md:p-10 flex flex-col gap-6 border-l border-indigo-200/30">
              {/* Office card */}
              <div className="border border-indigo-200/40 rounded-2xl p-6 text-center space-y-3 bg-white/70 backdrop-blur-sm shadow-sm">
                <div className="h-12 w-12 rounded-xl bg-indigo-100 flex items-center justify-center mx-auto text-brand-indigo">
                  <MapPin className="h-6 w-6" />
                </div>
                <h4 className="font-outfit text-sm font-black text-slate-800 uppercase tracking-wide">
                  Office
                </h4>
                <p className="text-xs text-slate-600 leading-relaxed font-medium">
                  RV Tower, Plot No-18-A, Nityanand Nagar, Khatipura, Jaipur,
                  Rajasthan 302021
                </p>
                <a
                  href="https://api.whatsapp.com/send?phone=919571999427"
                  className="flex items-center justify-center gap-2 text-xs font-bold text-slate-700 hover:text-brand-indigo transition-colors"
                >
                  <Phone className="h-3.5 w-3.5" /> +91 95719 99427
                </a>
              </div>

              {/* Sales / Support enquiry cards */}
              <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
                <div className="border border-indigo-200/40 rounded-2xl p-4 text-center space-y-2 bg-white/70 backdrop-blur-sm shadow-sm">
                  <div className="h-9 w-9 rounded-lg bg-indigo-100 flex items-center justify-center mx-auto text-brand-indigo">
                    <Briefcase className="h-4.5 w-4.5" />
                  </div>
                  <h5 className="text-[11px] font-black text-slate-800 uppercase tracking-wide">
                    Sales Enquiry
                  </h5>
                  <a
                    href="mailto:info@fantasyappdevelopment.com"
                    className="block text-[11px] font-semibold text-slate-600 hover:text-brand-indigo whitespace-nowrap transition-colors"
                  >
                    info@fantasyappdevelopment.com
                  </a>
                  <a
                    href="https://api.whatsapp.com/send?phone=919571999427"
                    className="block text-[11px] font-semibold text-slate-600 hover:text-brand-indigo transition-colors"
                  >
                    +91 95719 99427
                  </a>
                </div>

                <div className="border border-indigo-200/40 rounded-2xl p-4 text-center space-y-2 bg-white/70 backdrop-blur-sm shadow-sm">
                  <div className="h-9 w-9 rounded-lg bg-indigo-100 flex items-center justify-center mx-auto text-brand-indigo">
                    <HeadphonesIcon className="h-4.5 w-4.5" />
                  </div>
                  <h5 className="text-[11px] font-black text-slate-800 uppercase tracking-wide">
                    Support
                  </h5>
                  <a
                    href="mailto:info@fantasyappdevelopment.com"
                    className="block text-[11px] font-semibold text-slate-600 hover:text-brand-indigo whitespace-nowrap transition-colors"
                  >
                    info@fantasyappdevelopment.com
                  </a>
                  <a
                    href="https://api.whatsapp.com/send?phone=919571999427"
                    className="block text-[11px] font-semibold text-slate-600 hover:text-brand-indigo transition-colors"
                  >
                    +91 95719 99427
                  </a>
                </div>
              </div>

              {/* Social icons */}
              {socialLinks.length > 0 && (
              <div className="flex items-center justify-center gap-2.5 pt-1">
                {socialLinks.map((social) => (
                  <a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.name}
                    className="h-10 w-10 flex items-center justify-center rounded-full border border-indigo-200/40 text-slate-500 hover:text-brand-indigo hover:border-indigo-300 hover:bg-indigo-100 transition-colors bg-white/70 backdrop-blur-sm shadow-sm"
                  >
                    {social.icon}
                  </a>
                ))}
              </div>
              )}
            </div>
          </div>
        )}

        {/* Standard Footer Link Grid: Brand | Services | Legal | Contact */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 pb-12 border-b border-indigo-200/30">
          {/* Brand column */}
          <div className="col-span-2 md:col-span-1 space-y-4">
            <Link
              href="/"
              className="-ml-3 inline-block hover:scale-[1.02] transition-transform duration-300"
            >
              <Image
                src="/fantasy-logo.webp"
                alt="Fantasy App Development"
                width={612}
                height={408}
                className="h-16 w-auto object-contain"
              />
            </Link>
            <p className="text-sm text-slate-700 leading-relaxed font-normal">
              Our software supports integration of live cricket APIs, payment
              gateways, SMS services, push notifications, analytics platforms,
              and wallet services for smooth functioning.
            </p>
          </div>

          {/* Link columns */}
          {linkColumns.map((col) => (
            <div key={col.title} className="space-y-4">
              <h3 className="font-outfit text-[11px] font-black uppercase tracking-[0.2em] text-slate-800">
                {col.title}
              </h3>
              <ul className="space-y-3">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-xs font-semibold text-slate-700 hover:text-indigo-600 hover:translate-x-0.5 transition-all duration-300 inline-block"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Contact column */}
          <div className="col-span-2 md:col-span-1 space-y-4">
            <h3 className="font-outfit text-[11px] font-black uppercase tracking-[0.2em] text-slate-800">
              Connect With Us
            </h3>
            <ul className="space-y-3.5">
              <li className="flex items-center gap-3">
                <Mail className="h-4.5 w-4.5 text-indigo-500 shrink-0" />
                <a
                  href="mailto:info@fantasyappdevelopment.com"
                  className="text-sm text-slate-700 hover:text-indigo-600 transition-colors break-all font-semibold"
                >
                  info@fantasyappdevelopment.com
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="h-4.5 w-4.5 text-indigo-500 shrink-0 mt-0.5" />
                <a
                  href="https://maps.app.goo.gl/gpMUiuaNH6CVSr8x8"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-slate-700 hover:text-indigo-600 leading-relaxed font-semibold transition-colors"
                >
                  RV Tower, Plot No-18-A, Nityanand Nagar, Khatipura, Jaipur,
                  Rajasthan 302021
                </a>
              </li>
            </ul>

            <a
              href="https://api.whatsapp.com/send?phone=919571999427"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4.5 py-2.5 rounded-full bg-emerald-50 border border-emerald-200 text-xs font-bold text-emerald-600 hover:bg-emerald-600 hover:text-white hover:border-transparent shadow-sm hover:shadow-emerald-500/10 transition-all duration-300 group"
            >
              <svg
                className="h-4.5 w-4.5 fill-current group-hover:scale-105 transition-transform duration-200"
                viewBox="0 0 24 24"
              >
                <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.717-1.456L0 24zm6.59-4.846c1.6.95 3.498 1.452 5.42 1.453 5.485 0 9.948-4.467 9.952-9.953.002-2.657-1.03-5.155-2.905-7.03C17.24 1.747 14.74 .713 12.083.713c-5.489 0-9.952 4.467-9.956 9.953-.001 1.996.52 3.949 1.512 5.671l-.991 3.616 3.702-.97L6.647 19.15zM17.433 14.33c-.29-.146-1.722-.85-1.988-.948-.266-.097-.46-.146-.653.146-.193.29-.748.948-.917 1.14-.169.193-.339.219-.63.073-.29-.147-1.222-.45-2.328-1.437-.86-.767-1.442-1.716-1.61-2.007-.17-.29-.018-.447.127-.592.13-.13.29-.339.435-.509.145-.17.194-.29.29-.485.097-.194.048-.364-.024-.509-.073-.146-.653-1.577-.894-2.16-.236-.569-.475-.492-.653-.501-.17-.008-.364-.01-.557-.01-.193 0-.508.073-.773.364-.266.29-1.015.992-1.015 2.418 0 1.425 1.038 2.802 1.183 2.996.145.194 2.041 3.117 4.945 4.37.69.298 1.23.476 1.65.61.693.22 1.324.19 1.823.11.557-.089 1.722-.703 1.964-1.383.242-.68.242-1.262.169-1.383-.072-.12-.266-.193-.556-.339z" />
              </svg>
              <span>Chat on WhatsApp</span>
            </a>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="pt-8 text-center md:text-left">
          <div className="flex flex-col md:flex-row items-center justify-between text-xs text-slate-500 gap-6">
            <p className="font-semibold text-slate-600 leading-normal">
              &copy; {currentYear} Fantasy App Development. All rights reserved.
            </p>
            <p className="text-[10px] text-slate-500 max-w-xl md:text-right font-medium leading-relaxed">
              Disclaimer: Fantasy sports platforms are games of skill. Users
              must be 18+ to play. Participation is subject to local laws,
              geographical restrictions, and platform terms.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
