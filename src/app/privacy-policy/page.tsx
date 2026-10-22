import { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Privacy Policy | Fantasy App Development",
  description:
    "How Fantasy App Development collects, uses, and protects the information you share through our website and contact forms.",
  alternates: {
    canonical: "/privacy-policy",
  },
};

const LAST_UPDATED = "October 22, 2026";

export default function PrivacyPolicyPage() {
  return (
    <main className="bg-white min-h-screen pt-32 pb-20">
      <article className="max-w-3xl mx-auto px-4 sm:px-6 text-slate-700 leading-relaxed space-y-6">
        <header className="space-y-2">
          <h1 className="font-outfit text-4xl font-extrabold text-slate-900">Privacy Policy</h1>
          <p className="text-sm text-slate-500">Last updated: {LAST_UPDATED}</p>
        </header>

        <p>
          This policy explains what information Fantasy App Development (&quot;we&quot;, &quot;us&quot;)
          collects when you visit fantasyappdevelopment.com, why we collect it, and what choices you
          have. We are a software development company based in Jaipur, India. We build fantasy sports
          apps for businesses; we do not run fantasy contests ourselves.
        </p>

        <h2 className="font-outfit text-2xl font-bold text-slate-900 pt-4">Information we collect</h2>
        <p>
          <strong>Information you give us.</strong> When you fill in our contact form or enquiry
          popup, we collect your name, email address, country, phone number, the subject and message
          you write, and the page you sent it from. If you contact us by email or WhatsApp, we receive
          whatever you include in that message.
        </p>
        <p>
          <strong>Information collected automatically.</strong> We use Google Analytics to understand
          how visitors use the site, such as which pages are viewed and roughly where visitors come
          from. Google Analytics uses cookies and similar technologies. Our forms use Google reCAPTCHA
          to block spam, which sends some device and browsing information to Google.
        </p>

        <h2 className="font-outfit text-2xl font-bold text-slate-900 pt-4">How we use it</h2>
        <ul className="list-disc pl-6 space-y-1">
          <li>To reply to your enquiry and prepare a project proposal or estimate.</li>
          <li>To follow up about a project you asked us about.</li>
          <li>To improve the website and understand which content is useful.</li>
          <li>To protect the site and our forms from spam and abuse.</li>
        </ul>
        <p>We do not sell your personal information.</p>

        <h2 className="font-outfit text-2xl font-bold text-slate-900 pt-4">Who we share it with</h2>
        <p>
          We share information only with service providers that help us run the website and our
          business, such as our hosting provider, Google (Analytics and reCAPTCHA), and email or
          messaging tools we use to reply to you. We may also disclose information if the law requires
          it.
        </p>

        <h2 className="font-outfit text-2xl font-bold text-slate-900 pt-4">How long we keep it</h2>
        <p>
          We keep enquiry details for as long as we need them to respond to you and manage any project
          that follows, and then for as long as required for legal or accounting reasons.
        </p>

        <h2 className="font-outfit text-2xl font-bold text-slate-900 pt-4">Your choices and rights</h2>
        <p>
          You can ask us to show, correct, or delete the personal information we hold about you by
          emailing{" "}
          <a href="mailto:info@fantasyappdevelopment.com" className="text-brand-indigo underline">
            info@fantasyappdevelopment.com
          </a>
          . You can block or delete cookies in your browser settings, and you can opt out of Google
          Analytics with Google&apos;s browser add-on.
        </p>

        <h2 className="font-outfit text-2xl font-bold text-slate-900 pt-4">Children</h2>
        <p>This website is meant for businesses and is not directed at children under 18.</p>

        <h2 className="font-outfit text-2xl font-bold text-slate-900 pt-4">Changes to this policy</h2>
        <p>
          If we change this policy, we will update the date at the top of this page.
        </p>

        <h2 className="font-outfit text-2xl font-bold text-slate-900 pt-4">Contact</h2>
        <p>
          Fantasy App Development, RV Tower, Plot No-18-A, Nityanand Nagar, Khatipura, Jaipur,
          Rajasthan 302021, India. Email:{" "}
          <a href="mailto:info@fantasyappdevelopment.com" className="text-brand-indigo underline">
            info@fantasyappdevelopment.com
          </a>
          . See also our <Link href="/terms-and-conditions" className="text-brand-indigo underline">Terms &amp; Conditions</Link>.
        </p>
      </article>
    </main>
  );
}
