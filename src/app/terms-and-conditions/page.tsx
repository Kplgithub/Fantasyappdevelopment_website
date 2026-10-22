import { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Terms & Conditions | Fantasy App Development",
  description:
    "The terms that apply when you use the Fantasy App Development website and its content.",
  alternates: {
    canonical: "/terms-and-conditions",
  },
};

const LAST_UPDATED = "October 22, 2026";

export default function TermsPage() {
  return (
    <main className="bg-white min-h-screen pt-32 pb-20">
      <article className="max-w-3xl mx-auto px-4 sm:px-6 text-slate-700 leading-relaxed space-y-6">
        <header className="space-y-2">
          <h1 className="font-outfit text-4xl font-extrabold text-slate-900">Terms &amp; Conditions</h1>
          <p className="text-sm text-slate-500">Last updated: {LAST_UPDATED}</p>
        </header>

        <p>
          These terms apply to your use of fantasyappdevelopment.com, run by Fantasy App Development,
          Jaipur, India. By using the site you agree to them. Development work for clients is covered
          by a separate written agreement, and that agreement takes priority over these terms.
        </p>

        <h2 className="font-outfit text-2xl font-bold text-slate-900 pt-4">What this website is</h2>
        <p>
          This site describes our software development services. We build fantasy sports apps for
          businesses. We do not operate fantasy contests, take entry fees, or pay out prizes, and
          nothing on this site is an offer to play a game.
        </p>

        <h2 className="font-outfit text-2xl font-bold text-slate-900 pt-4">Information on the site</h2>
        <p>
          We write our blog posts and service pages carefully, but they are general information, not
          legal, financial, or regulatory advice. Costs, timelines, and features we mention are
          typical ranges; your project will be quoted separately. Rules on fantasy sports and online
          gaming differ by country and change over time, so get local legal advice before launching
          a platform.
        </p>

        <h2 className="font-outfit text-2xl font-bold text-slate-900 pt-4">Intellectual property</h2>
        <p>
          The text, graphics, logos, and code on this website belong to Fantasy App Development unless
          stated otherwise. You may share links to our pages and quote short extracts with credit, but
          you may not copy or republish the content without our permission. Names of third-party apps
          and leagues mentioned on the site belong to their owners and are used only for reference;
          we are not affiliated with them unless we say so.
        </p>

        <h2 className="font-outfit text-2xl font-bold text-slate-900 pt-4">Acceptable use</h2>
        <p>
          Do not misuse the website, for example by sending spam through our forms, trying to break
          into the site or its API, or scraping it in a way that harms its performance.
        </p>

        <h2 className="font-outfit text-2xl font-bold text-slate-900 pt-4">Links to other sites</h2>
        <p>
          We may link to other websites. We are not responsible for their content or their privacy
          practices.
        </p>

        <h2 className="font-outfit text-2xl font-bold text-slate-900 pt-4">Liability</h2>
        <p>
          The website is provided &quot;as is&quot;. To the extent the law allows, we are not liable
          for losses that come from using it or relying on its content.
        </p>

        <h2 className="font-outfit text-2xl font-bold text-slate-900 pt-4">Governing law</h2>
        <p>
          These terms are governed by the laws of India, and the courts of Jaipur, Rajasthan have
          jurisdiction over any dispute about them.
        </p>

        <h2 className="font-outfit text-2xl font-bold text-slate-900 pt-4">Contact</h2>
        <p>
          Questions about these terms can be sent to{" "}
          <a href="mailto:info@fantasyappdevelopment.com" className="text-brand-indigo underline">
            info@fantasyappdevelopment.com
          </a>
          . See also our <Link href="/privacy-policy" className="text-brand-indigo underline">Privacy Policy</Link>.
        </p>
      </article>
    </main>
  );
}
