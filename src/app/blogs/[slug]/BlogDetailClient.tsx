"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Calendar, ArrowLeft, Loader2, Clock, AlertTriangle, RefreshCw } from "lucide-react";
import { getApiBase } from "@/utils/api";
import BlogFAQs from "@/components/BlogFAQs";
import BlogReadTracker from "@/components/BlogReadTracker";

interface FAQ {
  question: string;
  answer: string;
}

interface Blog {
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
  faqs?: FAQ[];
}

const getImageUrl = (imagePath?: string) => {
  if (!imagePath) return null;
  if (imagePath.startsWith("http://") || imagePath.startsWith("https://")) {
    return imagePath;
  }
  const cleanPath = imagePath.startsWith("/") ? imagePath.slice(1) : imagePath;
  return `${getApiBase()}/${cleanPath}`;
};

export default function BlogDetailClient({
  slug,
  initialBlog,
}: {
  slug: string;
  initialBlog?: Blog | null;
}) {
  const [blog, setBlog] = useState<Blog | null>(initialBlog || null);
  const [loading, setLoading] = useState(!initialBlog);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!slug) return;

    if (initialBlog && initialBlog.pageTitle === slug) {
      setBlog(initialBlog);
      setLoading(false);
      return;
    }

    async function fetchBlogDetail() {
      try {
        setLoading(true);
        setError(null);

        // Single blog endpoint is /blog/:name
        const response = await fetch(`${getApiBase()}/blog/${slug}`);
        if (!response.ok) {
          if (response.status === 404) {
            throw new Error("Article not found");
          }
          throw new Error("Failed to load article detail");
        }

        const resJson = await response.json();
        if (resJson.status && resJson.data) {
          setBlog(resJson.data);
        } else {
          setError("Article not found");
        }
      } catch (err: any) {
        console.error(err);
        setError(err.message || "An error occurred while fetching the article.");
      } finally {
        setLoading(false);
      }
    }

    fetchBlogDetail();
  }, [slug, initialBlog]);

  // Format Dates
  const formatDate = (dateStr?: string) => {
    if (!dateStr) return "";
    try {
      const parts = dateStr.split("-");
      if (parts.length === 3) {
        const dateObj = new Date(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2]));
        return dateObj.toLocaleDateString("en-US", {
          year: "numeric",
          month: "long",
          day: "numeric",
        });
      }
      return new Date(dateStr).toLocaleDateString("en-US", {
        year: "numeric",
        month: "long",
        day: "numeric",
      });
    } catch {
      return dateStr;
    }
  };

  // Estimate Read Time based on characters
  const getReadTime = (content?: string) => {
    if (!content) return "1 min read";
    const words = content.replace(/<[^>]*>/g, "").split(/\s+/).length;
    const time = Math.ceil(words / 200); // 200 words per minute average reading speed
    return `${time} min read`;
  };

  return (
    <div className="bg-paper pt-12 pb-20 md:pt-20">
      <div className="wrap">
        <Link href="/blogs" className="inline-flex items-center gap-2 text-[14px] text-muted hover:text-ink">
          <ArrowLeft className="h-4 w-4" /> All articles
        </Link>

        {loading && (
          <div className="flex flex-col items-center justify-center py-32 gap-4">
            <Loader2 className="h-8 w-8 animate-spin text-ink" />
            <p className="label text-muted">Loading article</p>
          </div>
        )}

        {error && !loading && (
          <div className="mx-auto my-24 max-w-xl rounded-3xl border border-line bg-white p-12 text-center">
            <AlertTriangle className="mx-auto mb-4 h-10 w-10 text-rose-500" />
            <h2 className="display text-2xl">Article not available</h2>
            <p className="mt-2 mb-6 text-muted">{error}</p>
            <Link href="/blogs" className="btn btn-dark">Back to all articles</Link>
          </div>
        )}

        {!loading && !error && blog && (
          <article>
            <header className="mx-auto mt-10 max-w-4xl text-center">
              <p className="label text-muted">{blog.category || "Guide"}</p>
              <h1 className="display mt-5 text-[36px] leading-[1.05] md:text-[60px]">{blog.title}</h1>
              <div className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-[14px] text-muted">
                {blog.author && <span>By <span className="font-semibold text-ink">{blog.author}</span></span>}
                {blog.date && <span className="inline-flex items-center gap-1.5"><Calendar className="h-4 w-4" />{formatDate(blog.date)}</span>}
                {blog.updatedAt && (
                  <span className="inline-flex items-center gap-1.5">
                    <RefreshCw className="h-4 w-4" />
                    Last updated <time dateTime={blog.updatedAt}>{formatDate(blog.updatedAt.slice(0, 10))}</time>
                  </span>
                )}
                <span className="inline-flex items-center gap-1.5"><Clock className="h-4 w-4" />{getReadTime(blog.additionalData)}</span>
              </div>
            </header>

            {getImageUrl(blog.image) && (
              <div className="mx-auto mt-12 max-w-5xl overflow-hidden rounded-3xl bg-[#ECEBE6]">
                <img src={getImageUrl(blog.image) || ""} alt={blog.title} width={1200} height={800} className="h-auto w-full object-cover" fetchPriority="high" />
              </div>
            )}

            <div className="mx-auto mt-14 max-w-[740px]">
              <BlogReadTracker slug={blog.pageTitle || slug} targetId="blog-article-body" />
              <div
                id="blog-article-body"
                className="rich-text-content max-w-none"
                dangerouslySetInnerHTML={{ __html: blog.additionalData || "" }}
              />

              <aside className="my-14 rounded-3xl bg-ink p-8 text-white md:p-10">
                <p className="label text-white/60">Free estimate</p>
                <p className="display mt-3 text-[28px] leading-tight md:text-[34px]">
                  Planning a fantasy sports app? <span className="serif text-accent-soft">Let&apos;s talk.</span>
                </p>
                <p className="mt-3 text-[15px] text-white/65">Tell us your sport and market. We reply within one business day with scope, timeline and cost.</p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <Link href="/contact" className="btn btn-light">Get a free estimate ↗</Link>
                  <a href="https://wa.me/919571999427" target="_blank" rel="noopener" className="btn btn-ghost-dark">WhatsApp</a>
                </div>
              </aside>

              {blog.faqs && blog.faqs.length > 0 && (
                <div className="border-t border-line pt-10">
                  <BlogFAQs faqs={blog.faqs} />
                </div>
              )}
            </div>
          </article>
        )}
      </div>
    </div>
  );
}
