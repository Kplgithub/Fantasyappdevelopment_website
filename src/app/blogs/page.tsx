"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Search, Calendar, User, ArrowRight, Loader2, Sparkles, BookOpen, Tag } from "lucide-react";
import { motion } from "framer-motion";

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
}

const getApiBase = () => {
  if (process.env.NEXT_PUBLIC_API_URL) {
    return process.env.NEXT_PUBLIC_API_URL;
  }
  if (typeof window !== "undefined") {
    if (window.location.hostname === "localhost" || window.location.hostname === "127.0.0.1") {
      return "http://localhost:7001";
    }
  }
  return "https://api.fantasyappdevelopment.com";
};

const getImageUrl = (imagePath?: string) => {
  if (!imagePath) return null;
  if (imagePath.startsWith("http://") || imagePath.startsWith("https://")) {
    return imagePath;
  }
  const cleanPath = imagePath.startsWith("/") ? imagePath.slice(1) : imagePath;
  return `${getApiBase()}/${cleanPath}`;
};

function getExcerpt(htmlContent?: string, maxLength = 160): string {
  if (!htmlContent) return "";
  // Strip HTML tags
  let cleanText = htmlContent.replace(/<[^>]*>/g, " ");
  // Decode common HTML entities
  cleanText = cleanText
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&ldquo;/g, "“")
    .replace(/&rdquo;/g, "”")
    .replace(/&lsquo;/g, "‘")
    .replace(/&rsquo;/g, "’");

  // Collapse whitespace
  cleanText = cleanText.replace(/\s+/g, " ").trim();

  if (cleanText.length <= maxLength) return cleanText;

  // Cut at maxLength and find last space to not break word
  const truncated = cleanText.slice(0, maxLength);
  const lastSpace = truncated.lastIndexOf(" ");
  return (lastSpace > 0 ? truncated.slice(0, lastSpace) : truncated) + "...";
}

export default function BlogsPage() {
  const [blogs, setBlogs] = useState<Blog[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Search & Filter State
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  useEffect(() => {
    async function fetchBlogs() {
      try {
        setLoading(true);
        setError(null);
        const response = await fetch(`${getApiBase()}/blogs`);
        if (!response.ok) {
          throw new Error("Failed to fetch blog list");
        }
        const resJson = await response.json();
        if (resJson.status && Array.isArray(resJson.data)) {
          setBlogs(resJson.data);
        } else {
          setBlogs([]);
        }
      } catch (err: any) {
        console.error(err);
        setError("Unable to load blogs. Please check your connection or try again later.");
      } finally {
        setLoading(false);
      }
    }
    fetchBlogs();
  }, []);

  // Format Dates Nicely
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

  // Get unique categories from blogs
  const categories = ["All", ...Array.from(new Set(blogs.map((b) => b.category || "General").filter(Boolean)))];

  // Filtering blogs
  const filteredBlogs = blogs.filter((blog) => {
    const matchesSearch =
      blog.title?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      blog.description?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      blog.author?.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesCategory =
      selectedCategory === "All" || (blog.category || "General") === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  const featuredBlog = filteredBlogs[0];
  const listBlogs = filteredBlogs.slice(1);

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 via-white to-slate-50 relative overflow-hidden">
      {/* Decorative Background Patterns */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#0f172a03_1px,transparent_1px),linear-gradient(to_bottom,#0f172a03_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none" />
      <div className="absolute top-[-10%] left-[-10%] w-[600px] h-[600px] bg-gradient-to-tr from-brand-indigo/10 to-transparent rounded-full blur-[130px] pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[500px] h-[500px] bg-gradient-to-bl from-brand-violet/10 via-brand-cyan/5 to-transparent rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-24 relative z-10">

        {/* Header Hero Area */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-50 border border-indigo-100/80 text-xs font-bold text-brand-indigo mb-6"
          >
            <Sparkles className="h-3.5 w-3.5" /> Industry Insights & Trends
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="font-outfit text-4xl sm:text-5xl font-extrabold tracking-tight text-slate-900 leading-[1.15]"
          >
            Our Latest <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-indigo via-brand-violet to-brand-cyan">Blogs</span> & News
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-slate-600 mt-4 text-base sm:text-lg leading-relaxed"
          >
            Discover scoping blueprints, white-label product launches, real-time score feed configurations, and scalability strategies for modern fantasy sports app deployment.
          </motion.p>
        </div>

        {/* Search and Filters Controls */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.3 }}
          className="bg-white border border-slate-200/60 rounded-3xl p-6 shadow-[0_8px_30px_rgb(0,0,0,0.02)] backdrop-blur-sm mb-12 flex flex-col md:flex-row gap-6 justify-between items-center"
        >
          {/* Categories Tab selector */}
          <div className="flex flex-wrap gap-2 w-full md:w-auto">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-full text-xs font-bold transition-all cursor-pointer ${selectedCategory === cat
                  ? "bg-brand-indigo text-white shadow-sm"
                  : "bg-slate-50 border border-slate-200/80 text-slate-600 hover:bg-slate-100 hover:text-slate-800"
                  }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Search box input */}
          <div className="relative w-full md:w-80">
            <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
              <Search className="h-4 w-4" />
            </span>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search blogs, authors..."
              className="w-full pl-10 pr-4 py-2.5 rounded-2xl border border-slate-200 bg-slate-50/50 hover:bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-indigo/20 focus:border-brand-indigo transition-all text-xs font-medium"
            />
          </div>
        </motion.div>

        {/* Loading Spinner / Skeletons */}
        {loading && (
          <div className="space-y-12">
            {/* Featured Post Skeleton */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 bg-white border border-slate-200/40 rounded-3xl p-6 animate-pulse">
              <div className="lg:col-span-7 h-[300px] lg:h-[400px] bg-slate-200 rounded-2xl" />
              <div className="lg:col-span-5 flex flex-col justify-center space-y-4 py-4">
                <div className="h-4 w-24 bg-slate-200 rounded" />
                <div className="h-8 w-3/4 bg-slate-200 rounded" />
                <div className="h-16 w-full bg-slate-200 rounded" />
                <div className="h-6 w-32 bg-slate-200 rounded" />
              </div>
            </div>
            {/* Card Grid Skeletons */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[1, 2, 3].map((n) => (
                <div key={n} className="bg-white border border-slate-200/40 rounded-3xl p-6 space-y-4 animate-pulse">
                  <div className="h-48 bg-slate-200 rounded-2xl" />
                  <div className="h-4 w-20 bg-slate-200 rounded" />
                  <div className="h-6 w-5/6 bg-slate-200 rounded" />
                  <div className="h-12 w-full bg-slate-200 rounded" />
                  <div className="h-4 w-32 bg-slate-200 rounded" />
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Error State */}
        {error && !loading && (
          <div className="bg-red-50 border border-red-200/60 rounded-3xl p-8 text-center max-w-xl mx-auto">
            <p className="text-red-700 font-medium mb-4">{error}</p>
            <button
              onClick={() => window.location.reload()}
              className="px-6 py-2 rounded-full text-xs font-bold text-white bg-red-600 hover:bg-red-700 transition-colors cursor-pointer"
            >
              Retry Loading
            </button>
          </div>
        )}

        {/* Empty Search / No Data State */}
        {!loading && !error && filteredBlogs.length === 0 && (
          <div className="text-center py-16 bg-white border border-slate-200/50 rounded-3xl max-w-xl mx-auto shadow-sm">
            <BookOpen className="h-12 w-12 text-slate-300 mx-auto mb-4" />
            <h3 className="font-outfit text-lg font-bold text-slate-800">No Articles Found</h3>
            <p className="text-slate-500 text-sm mt-2 px-6">
              We couldn&apos;t find any articles matching your search tags or filters. Try adjusting your search query.
            </p>
          </div>
        )}

        {/* Articles List Content */}
        {!loading && !error && filteredBlogs.length > 0 && (
          <div className="space-y-12">

            {/* Featured Post Card */}
            {featuredBlog && (
              <motion.div
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4 }}
                className="group relative bg-white border border-slate-200/60 rounded-[32px] overflow-hidden shadow-sm hover:shadow-[0_15px_40px_-15px_rgba(0,0,0,0.06)] hover:border-brand-indigo/30 transition-all duration-300 grid grid-cols-1 lg:grid-cols-12 gap-8 p-6"
              >
                {/* Featured Thumbnail */}
                <div className="lg:col-span-7 h-[280px] lg:h-[400px] w-full rounded-2xl overflow-hidden relative bg-gradient-to-tr from-brand-indigo/10 via-brand-violet/5 to-brand-cyan/20 flex items-center justify-center shrink-0">
                  {getImageUrl(featuredBlog.image) ? (
                    <img
                      src={getImageUrl(featuredBlog.image) || ""}
                      alt={featuredBlog.title}
                      className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                    />
                  ) : (
                    <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center select-none bg-[radial-gradient(ellipse_at_top_right,var(--tw-gradient-stops))] from-indigo-50/70 via-white to-cyan-50/40">
                      <div className="w-16 h-16 rounded-2xl bg-indigo-50 flex items-center justify-center text-brand-indigo border border-indigo-100 shadow-sm mb-4">
                        <BookOpen className="w-8 h-8" />
                      </div>
                      <span className="text-sm font-semibold text-slate-400 tracking-wide uppercase">Fantasy Sports Insights</span>
                    </div>
                  )}

                  {/* Badge */}
                  <span className="absolute top-4 left-4 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-slate-900/90 backdrop-blur-sm text-[10px] font-bold text-white uppercase tracking-wider">
                    <Tag className="h-3 w-3 text-brand-cyan" /> {featuredBlog.category || "General"}
                  </span>
                </div>

                {/* Featured Text Description */}
                <div className="lg:col-span-5 flex flex-col justify-center py-4 pr-4">
                  <div className="flex items-center gap-4 text-xs font-medium text-slate-400 mb-4">
                    <span className="flex items-center gap-1.5">
                      <Calendar className="h-3.5 w-3.5" />
                      {formatDate(featuredBlog.date)}
                    </span>
                    {featuredBlog.author && (
                      <span className="flex items-center gap-1.5">
                        <User className="h-3.5 w-3.5" />
                        {featuredBlog.author}
                      </span>
                    )}
                  </div>

                  <h2 className="font-outfit text-2xl lg:text-3xl font-extrabold text-slate-900 group-hover:text-brand-indigo transition-colors duration-200 leading-[1.2]">
                    <Link href={`/blogs/${featuredBlog.pageTitle}`}>
                      {featuredBlog.title}
                    </Link>
                  </h2>

                  <p className="text-slate-600 text-sm mt-4 leading-relaxed line-clamp-3">
                    {featuredBlog.description || getExcerpt(featuredBlog.additionalData, 160)}
                  </p>

                  <div className="mt-8">
                    <Link
                      href={`/blogs/${featuredBlog.pageTitle}`}
                      className="inline-flex items-center gap-2 text-xs font-bold text-brand-indigo hover:text-indigo-700 transition-colors uppercase tracking-wider group/link"
                    >
                      Read Featured Article
                      <ArrowRight className="h-4 w-4 group-hover/link:translate-x-1.5 transition-transform duration-200" />
                    </Link>
                  </div>
                </div>
              </motion.div>
            )}

            {/* Standard Blogs Cards Grid */}
            {listBlogs.length > 0 && (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 pt-4">
                {listBlogs.map((blog, idx) => (
                  <motion.article
                    key={blog._id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: 0.1 * (idx % 3) }}
                    className="group bg-white border border-slate-200/50 rounded-3xl overflow-hidden shadow-sm hover:shadow-[0_12px_30px_rgba(0,0,0,0.04)] hover:border-brand-indigo/25 transition-all duration-300 flex flex-col h-full"
                  >
                    {/* Card Thumbnail Image */}
                    <div className="h-48 w-full bg-gradient-to-tr from-brand-indigo/10 to-brand-cyan/20 overflow-hidden relative flex items-center justify-center shrink-0">
                      {getImageUrl(blog.image) ? (
                        <img
                          src={getImageUrl(blog.image) || ""}
                          alt={blog.title}
                          className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                        />
                      ) : (
                        <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center select-none bg-[radial-gradient(ellipse_at_top_right,var(--tw-gradient-stops))] from-indigo-50/70 via-white to-cyan-50/40">
                          <div className="w-12 h-12 rounded-xl bg-indigo-50 flex items-center justify-center text-brand-indigo border border-indigo-100 shadow-sm mb-3">
                            <BookOpen className="w-6 h-6" />
                          </div>
                          <span className="text-[10px] font-bold text-slate-400 tracking-wide uppercase">Fantasy Sports Insights</span>
                        </div>
                      )}

                      {/* Badge */}
                      <span className="absolute top-3 left-3 inline-flex items-center gap-1 px-2.5 py-1.5 rounded-full bg-slate-900/95 backdrop-blur-sm text-[9px] font-extrabold text-white uppercase tracking-wider">
                        {blog.category || "General"}
                      </span>
                    </div>

                    {/* Card Body */}
                    <div className="p-6 flex flex-col flex-grow">
                      <div className="flex items-center gap-3.5 text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-3">
                        <span className="flex items-center gap-1">
                          <Calendar className="h-3 w-3" />
                          {formatDate(blog.date)}
                        </span>
                        {blog.author && (
                          <span className="flex items-center gap-1">
                            <User className="h-3 w-3" />
                            {blog.author.split(" ")[0]}
                          </span>
                        )}
                      </div>

                      <h3 className="font-outfit text-lg font-bold text-slate-900 group-hover:text-brand-indigo transition-colors duration-200 leading-[1.3] line-clamp-2">
                        <Link href={`/blogs/${blog.pageTitle}`}>
                          {blog.title}
                        </Link>
                      </h3>

                      <p className="text-slate-500 text-xs mt-3 leading-relaxed line-clamp-3 flex-grow">
                        {blog.description || getExcerpt(blog.additionalData, 160)}
                      </p>

                      <div className="mt-6 pt-4 border-t border-slate-100 shrink-0">
                        <Link
                          href={`/blogs/${blog.pageTitle}`}
                          className="inline-flex items-center gap-1.5 text-xs font-bold text-brand-indigo hover:text-indigo-700 transition-colors uppercase tracking-wider group/link"
                        >
                          Read Article
                          <ArrowRight className="h-3.5 w-3.5 group-hover/link:translate-x-1 transition-transform duration-200" />
                        </Link>
                      </div>
                    </div>
                  </motion.article>
                ))}
              </div>
            )}

          </div>
        )}

      </div>
    </div>
  );
}
