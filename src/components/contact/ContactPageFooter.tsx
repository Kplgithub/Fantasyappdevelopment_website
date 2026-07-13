// src/components/contact/ContactPageFooter.tsx
"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import {
  Mail,
  Phone,
  MapPin,
  ArrowUpRight,
  Heart,
  Shield,
  Sparkles,
  Globe,
  ChevronRight,
} from "lucide-react";

const quickLinks = [
  { label: "Fantasy App Solutions", href: "/solutions" },
  { label: "White-Label Platforms", href: "/white-label" },
  { label: "Cricket Fantasy", href: "/sports/cricket" },
  { label: "Football Fantasy", href: "/sports/football" },
  { label: "Custom Development", href: "/custom" },
  { label: "Pricing & Packages", href: "/pricing" },
];

const companyLinks = [
  { label: "About Us", href: "/about" },
  { label: "Our Portfolio", href: "/portfolio" },
  { label: "Case Studies", href: "/case-studies" },
  { label: "Blog & Insights", href: "/blog" },
  { label: "Careers", href: "/careers" },
];

const legalLinks = [
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Terms of Service", href: "/terms" },
  { label: "Cookie Policy", href: "/cookies" },
  { label: "Refund Policy", href: "/refund" },
];

// All social icons as raw SVGs — no lucide dependency
const socialLinks = [
  {
    label: "Twitter / X",
    href: "https://twitter.com",
    icon: (
      <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 fill-current">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.746l7.73-8.835L1.254 2.25H8.08l4.259 5.631 5.905-5.631zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    ),
  },
  {
    label: "LinkedIn",
    href: "https://linkedin.com",
    icon: (
      <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 fill-current">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
      </svg>
    ),
  },
  {
    label: "Instagram",
    href: "https://instagram.com",
    icon: (
      <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 fill-current">
        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
      </svg>
    ),
  },
  {
    label: "YouTube",
    href: "https://youtube.com",
    icon: (
      <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 fill-current">
        <path d="M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
      </svg>
    ),
  },
];

export default function ContactPageFooter() {
  return (
    <footer className="relative bg-[#0a0e1a] overflow-hidden">
      {/* ── Single color accent: Blue-400 ── */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff04_1px,transparent_1px),linear-gradient(to_bottom,#ffffff04_1px,transparent_1px)] bg-[size:4rem_4rem] pointer-events-none" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[1px] bg-gradient-to-r from-transparent via-blue-400/30 to-transparent" />

      {/* ── Main Footer Content ── */}
      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">

          {/* ── Brand Column ── */}
          <motion.div
            className="space-y-3"
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ type: "spring", stiffness: 80, damping: 18 }}
          >
            {/* Logo */}
            <div className="flex items-center gap-2.5">
              <div className="h-8 w-8 rounded-lg bg-blue-400 flex items-center justify-center shadow-lg shadow-blue-400/30 shrink-0">
                <Sparkles className="h-4 w-4 text-[#0a0e1a]" />
              </div>
              <div>
                <p className="font-outfit text-xs font-bold text-white leading-tight">
                  FANTASY APP
                </p>
                <p className="font-outfit text-xs font-bold text-blue-400 leading-tight">
                  DEVELOPMENT
                </p>
              </div>
            </div>

            <p className="text-xs text-slate-400 leading-relaxed">
              We craft world-class fantasy sports platforms — from ideation to launch. Your vision, powered by our technology.
            </p>

            <div className="space-y-1.5">
              <a
                href="mailto:info@fantasyappdevelopment.com"
                className="flex items-center gap-2 text-xs text-slate-400 hover:text-blue-400 transition-colors duration-200"
              >
                <Mail className="h-3.5 w-3.5 text-blue-400 shrink-0" />
                <span>info@fantasyappdevelopment.com</span>
              </a>

              <a
                href="https://api.whatsapp.com/send?phone=919571999427"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-xs text-slate-400 hover:text-blue-400 transition-colors duration-200"
              >
                <Phone className="h-3.5 w-3.5 text-blue-400 shrink-0" />
                <span>+91 9571999427</span>
              </a>

              <div className="flex items-start gap-2 text-xs text-slate-400">
                <MapPin className="h-3.5 w-3.5 text-blue-400 shrink-0 mt-0.5" />
                <span>
                  RV Tower, Khatipura,
                  <br />
                  Jaipur, Rajasthan 302021
                </span>
              </div>
            </div>

            {/* Social Links */}
            <div className="flex items-center gap-1.5 pt-1">
              {socialLinks.map(({ icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="h-8 w-8 rounded-lg bg-white/5 border border-white/5 flex items-center justify-center text-slate-400 hover:text-white hover:bg-blue-400 hover:border-transparent transition-all duration-200"
                >
                  {icon}
                </a>
              ))}
            </div>
          </motion.div>

          {/* ── Our Solutions ── */}
          <motion.div
            className="space-y-3"
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{
              type: "spring",
              stiffness: 80,
              damping: 18,
              delay: 0.06,
            }}
          >
            <h4 className="font-outfit text-[10px] font-bold text-white/40 uppercase tracking-widest">
              Our Solutions
            </h4>
            <ul className="space-y-1.5">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="flex items-center gap-1.5 text-xs text-slate-400 hover:text-white transition-colors duration-200 group"
                  >
                    <ChevronRight className="h-3 w-3 text-blue-400/50 group-hover:text-blue-400 group-hover:translate-x-0.5 transition-all duration-200" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* ── Company ── */}
          <motion.div
            className="space-y-3"
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{
              type: "spring",
              stiffness: 80,
              damping: 18,
              delay: 0.10,
            }}
          >
            <h4 className="font-outfit text-[10px] font-bold text-white/40 uppercase tracking-widest">
              Company
            </h4>
            <ul className="space-y-1.5">
              {companyLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="flex items-center gap-1.5 text-xs text-slate-400 hover:text-white transition-colors duration-200 group"
                  >
                    <ChevronRight className="h-3 w-3 text-blue-400/50 group-hover:text-blue-400 group-hover:translate-x-0.5 transition-all duration-200" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* ── Stats ── */}
          <motion.div
            className="space-y-3"
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{
              type: "spring",
              stiffness: 80,
              damping: 18,
              delay: 0.14,
            }}
          >
            <h4 className="font-outfit text-[10px] font-bold text-white/40 uppercase tracking-widest">
              Achievements
            </h4>
            <div className="space-y-2">
              <div>
                <p className="font-outfit text-xl font-extrabold text-blue-400">500+</p>
                <p className="text-[10px] text-slate-500">Projects Delivered</p>
              </div>
              <div>
                <p className="font-outfit text-xl font-extrabold text-blue-400">98%</p>
                <p className="text-[10px] text-slate-500">Client Satisfaction</p>
              </div>
              <div>
                <p className="font-outfit text-xl font-extrabold text-blue-400">50+</p>
                <p className="text-[10px] text-slate-500">Countries Served</p>
              </div>
            </div>

            {/* CTA Button */}
            <a
              href="#contact"
              className="inline-flex items-center justify-center gap-1.5 text-xs font-bold text-[#0a0e1a] bg-blue-400 px-4 py-2 rounded-lg hover:bg-blue-500 transition-colors duration-200 w-full mt-2"
            >
              Get Free Quote
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>

            {/* Trust Badges */}
            <div className="flex flex-col space-y-1.5 pt-1">
              <div className="flex items-center gap-1.5 text-[10px] text-slate-500">
                <Shield className="h-2.5 w-2.5 text-blue-400 shrink-0" />
                <span>NDA &amp; IP protection guaranteed</span>
              </div>
              <div className="flex items-center gap-1.5 text-[10px] text-slate-500">
                <Globe className="h-2.5 w-2.5 text-blue-400 shrink-0" />
                <span>Serving clients in 50+ countries</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* ── Bottom Bar ── */}
      <div className="relative border-t border-white/5">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
          <div className="flex flex-col md:flex-row items-center justify-between gap-2">
            {/* Copyright */}
            <motion.p
              className="text-[10px] text-slate-500 flex items-center gap-1.5"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
            >
              © {new Date().getFullYear()} Fantasy App Development. Made with
              <Heart className="h-2.5 w-2.5 text-blue-400 fill-blue-400 mx-0.5" />
              in Jaipur, India.
            </motion.p>

            {/* Legal Links */}
            <motion.div
              className="flex items-center gap-3 flex-wrap justify-center"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.25 }}
            >
              {legalLinks.map((link, i) => (
                <span key={link.label} className="flex items-center gap-3">
                  <Link
                    href={link.href}
                    className="text-[10px] text-slate-500 hover:text-slate-300 transition-colors duration-200"
                  >
                    {link.label}
                  </Link>
                  {i < legalLinks.length - 1 && (
                    <span className="text-white/10">|</span>
                  )}
                </span>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </footer>
  );
}