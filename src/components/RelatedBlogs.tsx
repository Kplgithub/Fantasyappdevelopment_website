import Link from "next/link";
import { getApiBase } from "@/utils/api";

interface BlogSummary {
  pageTitle: string;
  title: string;
  description?: string;
  createdAt?: string;
  image?: string;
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
  heading = "Guides for fantasy sports founders",
  bgClass = "",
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
    <section className={`py-24 md:py-32 border-t border-line ${bgClass}`}>
      <div className="wrap">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between mb-12">
          <div>
            <p className="label text-muted mb-4">Insights</p>
            <h2 className="display text-[36px] md:text-[52px] leading-[1.05] max-w-2xl">{heading}</h2>
          </div>
          <Link href="/blogs" className="text-[15px] font-medium underline underline-offset-[6px]">
            View all articles
          </Link>
        </div>
        <div className="grid gap-x-6 gap-y-12 md:grid-cols-3">
          {picked.map((blog) => {
            const img = blog.image
              ? blog.image.startsWith("http")
                ? blog.image
                : `${getApiBase()}/${blog.image.replace(/^\//, "")}`
              : null;
            return (
              <article key={blog.pageTitle} className="group flex flex-col">
                <Link href={`/blogs/${blog.pageTitle}`} className="flex flex-col gap-5">
                  <div className="relative aspect-[3/2] overflow-hidden rounded-2xl bg-[#ECEBE6]">
                    {img && (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={img}
                        alt={blog.title}
                        loading="lazy"
                        decoding="async"
                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                      />
                    )}
                  </div>
                  <h3 className="display text-[21px] font-medium leading-snug group-hover:text-accent">{blog.title}</h3>
                </Link>
                {blog.description && (
                  <p className="mt-3 text-[15px] leading-relaxed text-muted line-clamp-2">{blog.description}</p>
                )}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
