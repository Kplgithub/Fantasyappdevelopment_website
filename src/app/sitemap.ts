import { MetadataRoute } from "next";
import { getApiBase } from "@/utils/api";

export const dynamic = "force-dynamic";

interface SitemapBlog {
  pageTitle?: string;
  status?: string;
  createdAt?: string;
  updatedAt?: string;
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = "https://fantasyappdevelopment.com";

  // Static routes
  const staticRoutes: MetadataRoute.Sitemap = [
    "",
    "/contact",
    "/about-us",
    "/blogs",
    "/portfolio",
    "/services/fantasy-cricket-app-development",
    "/services/fantasy-football-app-development",
    "/services/fantasy-basketball-app-development",
    "/services/fantasy-hockey-app-development",
    "/services/fantasy-baseball-app-development",
    "/services/fantasy-kabaddi-app-development",
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    // Modern SEO standard: Use a fixed deployment date for static files, not the renovated request date.
    lastModified: new Date("2026-07-10"),
    changeFrequency: "weekly",
    priority: route === "" ? 1.0 : 0.8,
  }));

  // Fetch dynamic blog routes from the API
  let blogRoutes: MetadataRoute.Sitemap = [];
  try {
    const response = await fetch(`${getApiBase()}/blogs`);
    if (response.ok) {
      const resJson = await response.json();
      if (resJson.status && Array.isArray(resJson.data)) {
        // Filter out drafts (status != 'checked') and entries without a valid pageTitle to prevent 404s
        const activeBlogs = resJson.data.filter(
          (blog: SitemapBlog) => blog && blog.pageTitle && blog.status === "checked",
        );

        blogRoutes = activeBlogs.map((blog: SitemapBlog) => ({
          url: `${baseUrl}/blogs/${blog.pageTitle}`,
          lastModified: new Date(
            blog.updatedAt || blog.createdAt || new Date(),
          ),
          changeFrequency: "weekly",
          priority: 0.6,
        }));
      }
    }
  } catch (error) {
    console.error("Sitemap generation error fetching blogs:", error);
  }

  return [...staticRoutes, ...blogRoutes];
}
