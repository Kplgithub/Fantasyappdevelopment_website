"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { getApiBase } from "@/utils/api";

export interface Blog {
  _id: string;
  pageTitle: string;
  status: string;
  title: string;
  description: string;
  titleTag?: string;
  author?: string;
  date?: string;
  additionalData?: string;
  image?: string;
  category?: string;
  createdAt: string;
  updatedAt: string;
}

const imageUrl = (p?: string) => {
  if (!p) return null;
  if (p.startsWith("http://") || p.startsWith("https://")) return p;
  return `${getApiBase()}/${p.replace(/^\//, "")}`;
};

const fmt = (d?: string) => {
  if (!d) return "";
  const t = new Date(d);
  return isNaN(t.getTime()) ? d : t.toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric" });
};

const TOPICS = ["All", "Cricket", "Football", "Basketball", "Baseball", "Hockey", "Cost", "Business", "Legal"];

export default function BlogsClient({ initialBlogs }: { initialBlogs: Blog[] }) {
  const [q, setQ] = useState("");
  const [topic, setTopic] = useState("All");

  const sorted = useMemo(
    () => [...initialBlogs].sort((a, b) => new Date(b.date || b.createdAt).getTime() - new Date(a.date || a.createdAt).getTime()),
    [initialBlogs]
  );

  const list = useMemo(() => {
    const needle = q.trim().toLowerCase();
    const t = topic === "All" ? "" : topic.toLowerCase();
    const words: Record<string, string[]> = {
      business: ["business", "money", "monetiz", "revenue", "retention", "start"],
      legal: ["legal", "law", "kyc", "compliance", "regulat"],
      cost: ["cost", "price", "budget"],
      football: ["football", "soccer", "nfl", "fpl"],
    };
    return sorted.filter((b) => {
      const hay = `${b.title} ${b.description} ${b.pageTitle}`.toLowerCase();
      if (needle && !hay.includes(needle)) return false;
      if (t && !(words[t] ?? [t]).some((w) => hay.includes(w))) return false;
      return true;
    });
  }, [sorted, q, topic]);

  const [featured, ...rest] = list;

  return (
    <section className="pb-24 md:pb-32">
      <div className="wrap">
        <div className="sticky top-[72px] z-20 -mx-5 flex flex-col gap-4 bg-paper/95 px-5 py-5 backdrop-blur md:mx-0 md:flex-row md:items-center md:justify-between md:px-0">
          <div className="flex gap-2 overflow-x-auto pb-1 md:pb-0" role="tablist" aria-label="Filter by topic">
            {TOPICS.map((t) => (
              <button
                key={t}
                type="button"
                role="tab"
                aria-selected={topic === t}
                onClick={() => setTopic(t)}
                className={`shrink-0 rounded-full px-4 py-2 text-[14px] transition-colors ${topic === t ? "bg-ink text-white" : "border border-[#DDDCD6] text-[#3A3A42] hover:border-ink"}`}
              >
                {t}
              </button>
            ))}
          </div>
          <label className="relative block md:w-72">
            <span className="sr-only">Search articles</span>
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search articles"
              className="w-full rounded-full border border-[#DDDCD6] bg-white px-5 py-2.5 text-[15px] outline-none focus:border-ink"
            />
          </label>
        </div>

        {!featured && <p className="py-24 text-center text-muted">No articles match your search.</p>}

        {featured && (
          <Link href={`/blogs/${featured.pageTitle}`} className="group mt-8 grid gap-8 lg:grid-cols-[1.3fr_1fr] lg:items-center lg:gap-14">
            <div className="relative aspect-[3/2] overflow-hidden rounded-3xl bg-[#ECEBE6]">
              {imageUrl(featured.image) && (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={imageUrl(featured.image)!} alt={featured.title} fetchPriority="high" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]" />
              )}
            </div>
            <div>
              <p className="label text-muted">Latest · {fmt(featured.date || featured.createdAt)}</p>
              <h2 className="display mt-4 text-[32px] leading-[1.08] md:text-[44px] group-hover:text-accent">{featured.title}</h2>
              {featured.description && <p className="mt-4 text-[17px] leading-relaxed text-muted line-clamp-3">{featured.description}</p>}
              {featured.author && <p className="mt-6 text-[14px] text-muted">By <span className="font-semibold text-ink">{featured.author}</span></p>}
            </div>
          </Link>
        )}

        <div className="mt-16 grid gap-x-6 gap-y-14 border-t border-line pt-14 sm:grid-cols-2 lg:grid-cols-3">
          {rest.map((b) => (
            <article key={b._id}>
              <Link href={`/blogs/${b.pageTitle}`} className="group flex flex-col gap-5">
                <div className="relative aspect-[3/2] overflow-hidden rounded-2xl bg-[#ECEBE6]">
                  {imageUrl(b.image) && (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={imageUrl(b.image)!} alt={b.title} loading="lazy" decoding="async" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]" />
                  )}
                </div>
                <div>
                  <p className="text-[13px] text-muted">{fmt(b.date || b.createdAt)}{b.author ? ` · ${b.author}` : ""}</p>
                  <h3 className="display mt-2 text-[21px] font-medium leading-snug group-hover:text-accent">{b.title}</h3>
                  {b.description && <p className="mt-2 text-[15px] leading-relaxed text-muted line-clamp-2">{b.description}</p>}
                </div>
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
