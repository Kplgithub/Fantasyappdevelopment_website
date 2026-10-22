import { getApiBase } from "@/utils/api";
import BlogsClient, { type Blog } from "./BlogsClient";

export const dynamic = "force-dynamic";

export default async function BlogsPage() {
  let blogs: Blog[] = [];

  // Fetch on the server so the blog links are in the initial HTML for search engines.
  try {
    const response = await fetch(`${getApiBase()}/blogs`, {
      cache: "no-store",
    });
    if (response.ok) {
      const resJson = await response.json();
      if (resJson.status && Array.isArray(resJson.data)) {
        blogs = resJson.data;
      }
    }
  } catch (error) {
    console.error("Error pre-fetching blogs:", error);
  }

  return <BlogsClient initialBlogs={blogs} />;
}
