import { MetadataRoute } from "next";

export const dynamic = "force-static";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = "https://fantasyappdevelopment.com";

  // Static routes
  const staticRoutes: MetadataRoute.Sitemap = [
    "",
    "/contact",
    "/blogs",
    "/services/fantasy-cricket-app-development",
    "/services/fantasy-football-app-development",
    "/services/fantasy-basketball-app-development",
    "/services/fantasy-hockey-app-development",
    "/services/fantasy-baseball-app-development",
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: "weekly",
    priority: route === "" ? 1.0 : 0.8,
  }));

  // Fetch dynamic blog routes from the API
  let blogRoutes: MetadataRoute.Sitemap = [];
  try {
    const response = await fetch("https://api.fantasyappdevelopment.com/blogs");
    if (response.ok) {
      const resJson = await response.json();
      if (resJson.status && Array.isArray(resJson.data)) {
        blogRoutes = resJson.data.map((blog: any) => ({
          url: `${baseUrl}/blogs/${blog.pageTitle}`,
          lastModified: new Date(blog.updatedAt || blog.createdAt || new Date()),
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
