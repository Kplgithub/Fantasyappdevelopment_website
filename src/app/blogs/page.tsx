import { getApiBase } from "@/utils/api";
import BlogsClient, { type Blog } from "./BlogsClient";

export const dynamic = "force-dynamic";

/**
 * Server-rendered blog listing: posts are fetched on the server so the
 * article titles and links are in the initial HTML for search engines.
 */
export default async function BlogsPage() {
  let blogs: Blog[] = [];

  try {
    const response = await fetch(`${getApiBase()}/blogs`, { cache: "no-store" });
    if (response.ok) {
      const resJson = await response.json();
      if (resJson.status && Array.isArray(resJson.data)) {
        // The listing only needs a short excerpt, not each article's full HTML.
        blogs = resJson.data.map((blog: Blog) => ({
          ...blog,
          additionalData: blog.additionalData?.slice(0, 2000),
        }));
      }
    }
  } catch (error) {
    console.error("Error fetching blogs for listing page:", error);
  }

  return <BlogsClient initialBlogs={blogs} />;
}
