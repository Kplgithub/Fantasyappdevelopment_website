import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Page Not Found | Fantasy App Development",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <section className="max-w-3xl mx-auto px-4 py-24 text-center">
      <p className="text-sm font-semibold text-brand-indigo">404</p>
      <h1 className="font-outfit text-4xl sm:text-5xl font-extrabold text-slate-900 mt-3">
        This page could not be found
      </h1>
      <p className="text-slate-600 mt-4">
        The page may have moved or no longer exists. Try one of these instead.
      </p>
      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        <Link
          href="/"
          className="px-6 py-3 rounded-full text-sm font-semibold text-white bg-brand-indigo hover:bg-indigo-700 transition-colors"
        >
          Go to homepage
        </Link>
        <Link
          href="/blogs"
          className="px-6 py-3 rounded-full text-sm font-semibold text-slate-700 border border-slate-200 hover:border-slate-300 transition-colors"
        >
          Read our blog
        </Link>
        <Link
          href="/contact"
          className="px-6 py-3 rounded-full text-sm font-semibold text-slate-700 border border-slate-200 hover:border-slate-300 transition-colors"
        >
          Contact us
        </Link>
      </div>
    </section>
  );
}
