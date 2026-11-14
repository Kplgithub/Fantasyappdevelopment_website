"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Calendar, User, ArrowLeft, Loader2, Sparkles, BookOpen, Clock, AlertTriangle } from "lucide-react";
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
    <div className="min-h-screen bg-slate-50/50 py-12 md:py-20 relative overflow-hidden">
      {/* Decorative Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#0f172a02_1px,transparent_1px),linear-gradient(to_bottom,#0f172a02_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* Navigation back button */}
        <div className="mb-8">
          <Link
            href="/blogs"
            className="inline-flex items-center gap-2 text-xs font-bold text-slate-500 hover:text-brand-indigo transition-colors uppercase tracking-wider group"
          >
            <ArrowLeft className="h-4 w-4 group-hover:-translate-x-1 transition-transform duration-200" />
            Back to Articles
          </Link>
        </div>

        {/* Loading Spinner */}
        {loading && (
          <div className="flex flex-col items-center justify-center py-32 space-y-4">
            <Loader2 className="h-10 w-10 text-brand-indigo animate-spin" />
            <p className="text-slate-400 text-xs font-bold uppercase tracking-wider">Loading Article Details...</p>
          </div>
        )}

        {/* Error Handling State */}
        {error && !loading && (
          <div className="bg-white border border-slate-200 rounded-3xl p-12 text-center shadow-sm max-w-xl mx-auto">
            <AlertTriangle className="h-12 w-12 text-rose-500 mx-auto mb-4" />
            <h3 className="font-outfit text-lg font-bold text-slate-800">Article Error</h3>
            <p className="text-slate-500 text-sm mt-2 mb-6">
              {error}
            </p>
            <Link
              href="/blogs"
              className="px-6 py-2.5 rounded-full text-xs font-bold text-white bg-brand-indigo hover:bg-indigo-700 transition-colors"
            >
              Return to Blogs
            </Link>
          </div>
        )}

        {/* Article Details Content */}
        {!loading && !error && blog && (
          <article className="bg-white border border-slate-200/60 rounded-[32px] overflow-hidden shadow-[0_15px_50px_-25px_rgba(0,0,0,0.05)]">

            {/* Header info / Meta Area */}
            <div className="p-8 md:p-12 pb-6">
              {/* Category */}
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-indigo-50 border border-indigo-100/50 text-[10px] font-bold text-brand-indigo uppercase tracking-wider mb-6">
                <Sparkles className="h-3.5 w-3.5 text-brand-indigo" /> {blog.category || "General"}
              </span>

              {/* Title */}
              <h1 className="font-outfit text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-900 leading-[1.15] tracking-tight">
                {blog.title}
              </h1>

              {/* Author, Date, Readtime metadata */}
              <div className="flex flex-wrap items-center gap-6 mt-8 pt-6 border-t border-slate-100 text-xs font-medium text-slate-400">
                {blog.author && (
                  <div className="flex items-center gap-2.5">
                    <div className="h-8 w-8 rounded-full bg-indigo-50 border border-indigo-100 flex items-center justify-center text-[11px] font-bold text-brand-indigo uppercase select-none">
                      {blog.author.substring(0, 2)}
                    </div>
                    <div>
                      <p className="font-bold text-slate-700 text-[11px] uppercase tracking-wider">{blog.author}</p>
                      <p className="text-[10px] text-slate-400">Author</p>
                    </div>
                  </div>
                )}

                <div className="flex items-center gap-1.5">
                  <Calendar className="h-4 w-4 text-slate-300" />
                  <span>Published on {formatDate(blog.date)}</span>
                </div>

                <div className="flex items-center gap-1.5">
                  <Clock className="h-4 w-4 text-slate-300" />
                  <span>{getReadTime(blog.additionalData)}</span>
                </div>
              </div>
            </div>

            {/* Featured Image */}
            <div className="w-full max-h-[480px] overflow-hidden bg-slate-50 flex items-center justify-center border-y border-slate-100">
              {getImageUrl(blog.image) ? (
                <img
                  src={getImageUrl(blog.image) || ""}
                  alt={blog.title}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full py-20 flex flex-col items-center justify-center bg-[radial-gradient(ellipse_at_top_right,var(--tw-gradient-stops))] from-indigo-50/50 via-white to-cyan-50/20">
                  <BookOpen className="h-16 w-16 text-slate-300 mb-2" />
                  <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Industry Knowledge Base</span>
                </div>
              )}
            </div>

            {/* Rich Text Body Content */}
            <div className="p-8 md:p-12 pt-10 space-y-12">
              <BlogReadTracker slug={blog.pageTitle || slug} targetId="blog-article-body" />
              <div
                id="blog-article-body"
                className="rich-text-content max-w-none"
                dangerouslySetInnerHTML={{ __html: blog.additionalData || "" }}
              />

              {blog.faqs && blog.faqs.length > 0 && (
                <div className="border-t border-slate-100 pt-10">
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
