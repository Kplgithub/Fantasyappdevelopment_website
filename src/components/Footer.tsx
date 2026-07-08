"use client";

import { useState, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { Mail, MapPin, Loader2, CheckCircle2 } from "lucide-react";
import ReCAPTCHA from "react-google-recaptcha";
import { countriesList } from "@/data/countries";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  // Lead Form States
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [country, setCountry] = useState("");
  const [phoneCode, setPhoneCode] = useState("+1");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [subject, setSubject] = useState("General Inquiry");
  const [message, setMessage] = useState("");
  const [recaptchaToken, setRecaptchaToken] = useState<string | null>(null);

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const recaptchaRef = useRef<ReCAPTCHA>(null);

  const validateForm = () => {
    const tempErrors: Record<string, string> = {};
    if (!name.trim()) tempErrors.name = "Name is required";
    if (!email.trim()) {
      tempErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      tempErrors.email = "Invalid email";
    }
    if (!country) tempErrors.country = "Select country";
    if (!phoneNumber.trim()) tempErrors.number = "Phone is required";
    if (!message.trim()) tempErrors.message = "Message is required";
    if (!recaptchaToken) tempErrors.captcha = "Complete CAPTCHA";

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsSubmitting(true);

    try {
      const response = await fetch("https://api.fantasyappdevelopment.com/get-form-data", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name,
          email,
          country,
          number: `${phoneCode} ${phoneNumber.trim()}`,
          subject,
          message,
          "g-recaptcha-response": recaptchaToken,
          pagefrom: typeof window !== "undefined" ? window.location.href : "https://dinoustech.com/footer",
        }),
      });

      if (response.ok) {
        setIsSuccess(true);
      } else {
        const errorData = await response.json();
        setErrors({ submit: errorData.error || "Submission failed. Try again." });
        setRecaptchaToken(null);
        recaptchaRef.current?.reset();
      }
    } catch (err) {
      setErrors({ submit: "Failed to submit. Check connection." });
      setRecaptchaToken(null);
      recaptchaRef.current?.reset();
    } finally {
      setIsSubmitting(false);
    }
  };

  const socialLinks = [
    {
      name: "Facebook",
      href: "https://facebook.com",
      icon: (
        <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24">
          <path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1v2h3v3h-3v6.95c4.56-.93 8-4.96 8-9.75z" />
        </svg>
      ),
    },
    {
      name: "Twitter",
      href: "https://twitter.com",
      icon: (
        <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24">
          <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z" />
        </svg>
      ),
    },
    {
      name: "Instagram",
      href: "https://instagram.com",
      icon: (
        <svg className="h-4 w-4 fill-none stroke-current" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
          <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
          <path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z" />
          <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
        </svg>
      ),
    },
    {
      name: "LinkedIn",
      href: "https://linkedin.com",
      icon: (
        <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24">
          <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
        </svg>
      ),
    },
  ];

  return (
    <footer id="contact" className="bg-slate-50 border-t border-slate-200/80 pt-16 pb-10 relative overflow-hidden">
      {/* Background soft lighting accents */}
      <div className="absolute top-0 left-1/4 -translate-x-1/2 w-[350px] h-[350px] bg-indigo-500/[0.03] rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute top-0 right-1/4 translate-x-1/2 w-[300px] h-[300px] bg-cyan-500/[0.02] rounded-full blur-[80px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* Main Grid: Info/Links Left, Form Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start mb-16">

          {/* Left Column (Logo, Links & Channels) */}
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-4">
              <Link href="/" className="-ml-3 inline-block hover:scale-[1.02] transition-transform duration-300">
                <Image
                  src="/fantasy-logo.webp"
                  alt="FantasyApp Logo"
                  width={612}
                  height={408}
                  className="h-20 w-auto object-contain"
                />
              </Link>
              <p className="text-sm text-slate-600 leading-relaxed font-normal">
                Our software supports integration of live cricket APIs, payment gateways, SMS services, push notifications, analytics platforms, and wallet services for smooth functioning.
              </p>
            </div>

            {/* Quick Links inside Left Column */}
            <div className="grid grid-cols-2 gap-8 pt-2">
              <div className="space-y-4">
                <h3 className="font-outfit text-[11px] font-black uppercase tracking-[0.2em] text-slate-900">
                  Explore Services
                </h3>
                <ul className="space-y-3">
                  {[
                    { label: "Cricket App Development", href: "/services/fantasy-cricket-app-development" },
                    { label: "Football App Development", href: "/services/fantasy-football-app-development" },
                    { label: "Basketball App Development", href: "/services/fantasy-basketball-app-development" },
                    { label: "Platform Features", href: "#features" },
                  ].map((link, idx) => (
                    <li key={idx}>
                      <Link
                        href={link.href}
                        className="text-xs font-semibold text-slate-600 hover:text-indigo-600 hover:translate-x-0.5 transition-all duration-300 inline-block"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="space-y-4">
                <h3 className="font-outfit text-[11px] font-black uppercase tracking-[0.2em] text-slate-900">
                  Legal & Policies
                </h3>
                <ul className="space-y-3">
                  {[
                    { label: "Privacy Policy", href: "/privacy-policy" },
                    { label: "Terms & Conditions", href: "/terms-and-conditions" },
                    { label: "Responsible Gaming", href: "/responsible-gaming" },
                    { label: "Fair Play Policy", href: "/fair-play" },
                  ].map((link, idx) => (
                    <li key={idx}>
                      <Link
                        href={link.href}
                        className="text-xs font-semibold text-slate-600 hover:text-indigo-600 hover:translate-x-0.5 transition-all duration-300 inline-block"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Direct Channels inside Left Column */}
            <div className="space-y-4 pt-4 border-t border-slate-200/60">
              <h3 className="font-outfit text-[11px] font-black uppercase tracking-[0.2em] text-slate-900">
                Connect With Us
              </h3>
              <ul className="space-y-3.5">
                <li className="flex items-center gap-3">
                  <Mail className="h-4.5 w-4.5 text-indigo-500 shrink-0" />
                  <a href="mailto:info@fantasyappdevelopment.com" className="text-sm text-slate-600 hover:text-indigo-600 transition-colors break-all font-semibold">
                    info@fantasyappdevelopment.com
                  </a>
                </li>
                <li className="flex items-start gap-3">
                  <MapPin className="h-4.5 w-4.5 text-indigo-500 shrink-0 mt-0.5" />
                  <a
                    href="https://maps.app.goo.gl/gpMUiuaNH6CVSr8x8"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-slate-600 hover:text-indigo-600 leading-relaxed font-semibold transition-colors"
                  >
                    RV Tower, Plot No-18-A, Nityanand Nagar, Khatipura, Jaipur, Rajasthan 302021
                  </a>
                </li>
              </ul>

              <div className="pt-2">
                <a
                  href="https://api.whatsapp.com/send?phone=919571999427"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4.5 py-2.5 rounded-full bg-emerald-50 border border-emerald-200 text-xs font-bold text-emerald-600 hover:bg-emerald-600 hover:text-white hover:border-transparent shadow-sm hover:shadow-emerald-500/10 transition-all duration-300 group"
                >
                  <svg className="h-4.5 w-4.5 fill-current group-hover:scale-105 transition-transform duration-200" viewBox="0 0 24 24">
                    <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.717-1.456L0 24zm6.59-4.846c1.6.95 3.498 1.452 5.42 1.453 5.485 0 9.948-4.467 9.952-9.953.002-2.657-1.03-5.155-2.905-7.03C17.24 1.747 14.74 .713 12.083.713c-5.489 0-9.952 4.467-9.956 9.953-.001 1.996.52 3.949 1.512 5.671l-.991 3.616 3.702-.97L6.647 19.15zM17.433 14.33c-.29-.146-1.722-.85-1.988-.948-.266-.097-.46-.146-.653.146-.193.29-.748.948-.917 1.14-.169.193-.339.219-.63.073-.29-.147-1.222-.45-2.328-1.437-.86-.767-1.442-1.716-1.61-2.007-.17-.29-.018-.447.127-.592.13-.13.29-.339.435-.509.145-.17.194-.29.29-.485.097-.194.048-.364-.024-.509-.073-.146-.653-1.577-.894-2.16-.236-.569-.475-.492-.653-.501-.17-.008-.364-.01-.557-.01-.193 0-.508.073-.773.364-.266.29-1.015.992-1.015 2.418 0 1.425 1.038 2.802 1.183 2.996.145.194 2.041 3.117 4.945 4.37.69.298 1.23.476 1.65.61.693.22 1.324.19 1.823.11.557-.089 1.722-.703 1.964-1.383.242-.68.242-1.262.169-1.383-.072-.12-.266-.193-.556-.339z" />
                  </svg>
                  <span>Chat on WhatsApp</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right Column (Lead Form Card) */}
          <div className="lg:col-span-7 bg-white border border-slate-200/80 rounded-[32px] p-8 md:p-10 shadow-[0_15px_35px_-15px_rgba(16,120,248,0.04)] relative overflow-hidden">
            {isSuccess ? (
              <div className="text-center py-12 space-y-5">
                <div className="h-14 w-14 bg-emerald-50 border border-emerald-100 rounded-2xl flex items-center justify-center mx-auto text-emerald-600 shadow-sm">
                  <CheckCircle2 className="h-7 w-7" />
                </div>
                <div className="space-y-2">
                  <h3 className="font-outfit text-xl font-bold text-slate-800">
                    Consultation Request Received
                  </h3>
                  <p className="text-slate-500 text-xs leading-relaxed max-w-sm mx-auto">
                    Hi <span className="text-indigo-600 font-bold">{name}</span>, thank you for reaching out. A software architect will follow up with you within 24 hours.
                  </p>
                </div>
                <button
                  onClick={() => {
                    setIsSuccess(false);
                    setName("");
                    setEmail("");
                    setCountry("");
                    setPhoneCode("+1");
                    setPhoneNumber("");
                    setMessage("");
                    setRecaptchaToken(null);
                    recaptchaRef.current?.reset();
                  }}
                  className="px-5 py-2.5 rounded-full text-xs font-bold text-slate-600 border border-slate-200 hover:bg-slate-50 transition-colors"
                >
                  Send Another Inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-1">
                  <h3 className="font-outfit text-xl font-black text-slate-900">
                    Launch Your Custom Platform
                  </h3>
                  <p className="text-xs text-slate-500 font-normal">
                    Submit your scoping parameters below for custom blueprints and pricing plans.
                  </p>
                </div>

                {errors.submit && (
                  <div className="p-3 rounded-lg bg-rose-50 border border-rose-100 text-[11px] font-semibold text-rose-600">
                    {errors.submit}
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Name */}
                  <div className="space-y-1.5">
                    <label htmlFor="footer-name" className="text-[10px] font-black uppercase tracking-wider text-slate-500">
                      Full Name
                    </label>
                    <input
                      id="footer-name"
                      type="text"
                      value={name}
                      onChange={(e) => {
                        setName(e.target.value);
                        if (errors.name) setErrors({ ...errors, name: "" });
                      }}
                      placeholder="John Doe"
                      className={`w-full px-3 py-2.5 rounded-xl border bg-slate-50/50 hover:bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-indigo/10 transition-all text-xs font-semibold ${errors.name ? "border-rose-400 focus:border-rose-500" : "border-slate-200 focus:border-brand-indigo"}`}
                    />
                    {errors.name && <p className="text-[10px] text-rose-500 font-semibold">{errors.name}</p>}
                  </div>

                  {/* Email */}
                  <div className="space-y-1.5">
                    <label htmlFor="footer-email" className="text-[10px] font-black uppercase tracking-wider text-slate-500">
                      Email Address
                    </label>
                    <input
                      id="footer-email"
                      type="email"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (errors.email) setErrors({ ...errors, email: "" });
                      }}
                      placeholder="john@example.com"
                      className={`w-full px-3 py-2.5 rounded-xl border bg-slate-50/50 hover:bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-indigo/10 transition-all text-xs font-semibold ${errors.email ? "border-rose-400 focus:border-rose-500" : "border-slate-200 focus:border-brand-indigo"}`}
                    />
                    {errors.email && <p className="text-[10px] text-rose-500 font-semibold">{errors.email}</p>}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Country Selection */}
                  <div className="space-y-1.5">
                    <label htmlFor="footer-country" className="text-[10px] font-black uppercase tracking-wider text-slate-500">
                      Country
                    </label>
                    <select
                      id="footer-country"
                      value={country}
                      onChange={(e) => {
                        const selectedCountry = e.target.value;
                        setCountry(selectedCountry);
                        const matched = countriesList.find(c => c.name === selectedCountry);
                        if (matched) {
                          setPhoneCode(matched.code);
                        }
                        if (errors.country) setErrors({ ...errors, country: "" });
                      }}
                      className={`w-full px-3 py-2.5 rounded-xl border bg-slate-50/50 hover:bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-indigo/10 transition-all text-xs font-semibold text-slate-700 cursor-pointer ${errors.country ? "border-rose-400 focus:border-rose-500" : "border-slate-200 focus:border-brand-indigo"}`}
                    >
                      <option value="" disabled>Select Country</option>
                      {countriesList.map((c) => (
                        <option key={c.name} value={c.name}>{c.name}</option>
                      ))}
                    </select>
                    {errors.country && <p className="text-[10px] text-rose-500 font-semibold">{errors.country}</p>}
                  </div>

                  {/* Phone Number */}
                  <div className="space-y-1.5">
                    <label htmlFor="footer-phone" className="text-[10px] font-black uppercase tracking-wider text-slate-500">
                      Phone Number
                    </label>
                    <div className="flex gap-2">
                      <select
                        value={phoneCode}
                        onChange={(e) => setPhoneCode(e.target.value)}
                        className="w-20 px-2 py-2.5 rounded-xl border border-slate-200 bg-slate-50/50 hover:bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-indigo/10 focus:border-brand-indigo transition-all text-[10px] font-semibold text-slate-700 cursor-pointer"
                      >
                        {countriesList.map((c) => (
                          <option key={`${c.iso}-${c.code}`} value={c.code}>
                            {c.code} ({c.iso})
                          </option>
                        ))}
                      </select>
                      <input
                        id="footer-phone"
                        type="tel"
                        value={phoneNumber}
                        onChange={(e) => {
                          setPhoneNumber(e.target.value);
                          if (errors.number) setErrors({ ...errors, number: "" });
                        }}
                        placeholder="234 567 890"
                        className={`flex-grow px-3 py-2.5 rounded-xl border bg-slate-50/50 hover:bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-indigo/10 transition-all text-xs font-semibold ${errors.number ? "border-rose-400 focus:border-rose-500" : "border-slate-200 focus:border-brand-indigo"}`}
                      />
                    </div>
                    {errors.number && <p className="text-[10px] text-rose-500 font-semibold">{errors.number}</p>}
                  </div>
                </div>

                {/* Message */}
                <div className="space-y-1.5">
                  <label htmlFor="footer-message" className="text-[10px] font-black uppercase tracking-wider text-slate-500">
                    Project Requirements
                  </label>
                  <textarea
                    id="footer-message"
                    rows={2}
                    value={message}
                    onChange={(e) => {
                      setMessage(e.target.value);
                      if (errors.message) setErrors({ ...errors, message: "" });
                    }}
                    placeholder="Describe your project, required sports, or target features..."
                    className={`w-full px-3 py-2.5 rounded-xl border bg-slate-50/50 hover:bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-indigo/10 transition-all text-xs font-semibold resize-none leading-relaxed ${errors.message ? "border-rose-400 focus:border-rose-500" : "border-slate-200 focus:border-brand-indigo"}`}
                  />
                  {errors.message && <p className="text-[10px] text-rose-500 font-semibold">{errors.message}</p>}
                </div>

                {/* Captcha */}
                <div className="flex flex-col items-center justify-center py-1">
                  <ReCAPTCHA
                    ref={recaptchaRef}
                    sitekey="6LfKLDwtAAAAAKmVJuQS3E8dYEMl7zKBAdf7CnLZ"
                    onChange={(token) => {
                      setRecaptchaToken(token);
                      if (errors.captcha) setErrors({ ...errors, captcha: "" });
                    }}
                    onExpired={() => setRecaptchaToken(null)}
                    size="compact"
                  />
                  {errors.captcha && <p className="text-[10px] text-rose-500 font-semibold mt-1">{errors.captcha}</p>}
                </div>

                {/* Submit button */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-3 rounded-xl text-xs font-extrabold text-white bg-brand-indigo hover:bg-indigo-700 shadow-[0_5px_15px_rgba(16,120,248,0.12)] hover:scale-[1.01] active:scale-[0.99] transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer disabled:opacity-85 disabled:pointer-events-none"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="h-3.5 w-3.5 animate-spin" /> Submitting...
                    </>
                  ) : (
                    "Submit Inquiry & Get Scoped"
                  )}
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="border-t border-slate-200/60 pt-8 text-center md:text-left">
          <div className="flex flex-col md:flex-row items-center justify-between text-xs text-slate-500 gap-6">
            <p className="font-semibold text-slate-500 leading-normal">
              &copy; {currentYear} Fantasy App Development. All rights reserved.
            </p>
            <p className="text-[10px] text-slate-500 max-w-xl md:text-right font-medium leading-relaxed">
              Disclaimer: Fantasy sports platforms are games of skill. Users must be 18+ to play. Participation is subject to local laws, geographical restrictions, and platform terms.
            </p>
          </div>
        </div>

      </div>
    </footer>
  );
}
