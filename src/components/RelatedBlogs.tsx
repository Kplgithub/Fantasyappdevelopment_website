import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getApiBase } from "@/utils/api";

interface BlogSummary {
  pageTitle: string;
  title: string;
  description?: string;
  createdAt?: string;
}

interface RelatedBlogsProps {
  // Posts whose title or slug contains any of these words are shown first.
  keywords?: string[];
  limit?: number;
  heading?: string;
  bgClass?: string;
  // Slug to leave out, e.g. the post the list is shown on.
  exclude?: string;
}

async function getBlogs(): Promise<BlogSummary[]> {
  try {
    const response = await fetch(`${getApiBase()}/blogs`, {
      next: { revalidate: 300 },
    });
    if (!response.ok) return [];
    const resJson = await response.json();
    if (!resJson.status || !Array.isArray(resJson.data)) return [];
    return resJson.data;
  } catch (error) {
    console.error("Error fetching blogs for related posts:", error);
    return [];
  }
}

// Server-rendered list of blog links so crawlers can reach posts from service pages and the homepage.
export default async function RelatedBlogs({
  keywords = [],
  limit = 3,
  heading = "Latest Guides from Our Blog",
  bgClass = "bg-white",
  exclude,
}: RelatedBlogsProps) {
  const blogs = (await getBlogs()).filter((b) => b.pageTitle !== exclude).sort(
    (a, b) => new Date(b.createdAt || 0).getTime() - new Date(a.createdAt || 0).getTime()
  );
  if (blogs.length === 0) return null;

  const words = keywords.map((k) => k.toLowerCase());
  const matches = (blog: BlogSummary) =>
    words.some((w) => `${blog.title} ${blog.pageTitle}`.toLowerCase().includes(w));
  const picked = [...blogs.filter(matches), ...blogs.filter((b) => !matches(b))].slice(0, limit);

  return (
    <section className={`py-14 md:py-20 ${bgClass}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-10">
          <h2 className="font-outfit text-3xl md:text-4xl font-bold text-slate-900">{heading}</h2>
          <Link
            href="/blogs"
            className="inline-flex items-center gap-1.5 text-sm font-bold text-brand-indigo hover:text-indigo-700"
          >
            View all blogs
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {picked.map((blog) => (
            <article
              key={blog.pageTitle}
              className="flex flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
            >
              <h3 className="font-outfit text-lg font-bold text-slate-900 leading-snug">
                <Link href={`/blogs/${blog.pageTitle}`} className="hover:text-brand-indigo">
                  {blog.title}
                </Link>
              </h3>
              {blog.description && (
                <p className="mt-3 text-sm text-slate-500 leading-relaxed line-clamp-3 flex-grow">
                  {blog.description}
                </p>
              )}
              <Link
                href={`/blogs/${blog.pageTitle}`}
                className="mt-5 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-brand-indigo"
              >
                Read article
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
