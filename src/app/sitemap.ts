import { MetadataRoute } from "next";
import { readFileSync } from "node:fs";
import path from "node:path";
import { getApiBase } from "@/utils/api";
import { STATIC_ROUTES } from "../../scripts/site-routes.mjs";

export const dynamic = "force-dynamic";

// Last commit date per static page, written by scripts/gen-lastmod.mjs
// before each build. Falls back to a fixed date if the file is missing.
const FALLBACK_LASTMOD = new Date("2026-07-10");
function readLastmods(): Record<string, string> {
  try {
    return JSON.parse(
      readFileSync(path.join(process.cwd(), "lastmod.generated.json"), "utf8"),
    );
  } catch {
    return {};
  }
}
const lastmods = readLastmods();

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = "https://fantasyappdevelopment.com";

  // Static routes
  const staticRoutes: MetadataRoute.Sitemap = STATIC_ROUTES.map(
    ({ route }) => ({
      url: `${baseUrl}${route}`,
      lastModified: lastmods[route] ? new Date(lastmods[route]) : FALLBACK_LASTMOD,
      changeFrequency: "weekly",
      priority: route === "" ? 1.0 : 0.8,
    }),
  );

  // Fetch dynamic blog routes from the API
  let blogRoutes: MetadataRoute.Sitemap = [];
  try {
    const response = await fetch(`${getApiBase()}/blogs`);
    if (response.ok) {
      const resJson = await response.json();
      if (resJson.status && Array.isArray(resJson.data)) {
        // Filter out drafts (status != 'checked') and entries without a valid pageTitle to prevent 404s
        const activeBlogs = resJson.data.filter(
          (blog: any) => blog && blog.pageTitle && blog.status === "checked",
        );

        blogRoutes = activeBlogs.map((blog: any) => ({
          url: `${baseUrl}/blogs/${blog.pageTitle}`,
          lastModified: new Date(
            blog.updatedAt || blog.createdAt || new Date(),
          ),
          changeFrequency: "weekly",
          priority: 0.6,
        }));

        // The blog index changes whenever a post is added or edited.
        const newest = Math.max(
          ...blogRoutes.map((b) => new Date(b.lastModified!).getTime()),
        );
        const index = staticRoutes.find((r) => r.url === `${baseUrl}/blogs`);
        if (index && Number.isFinite(newest) && newest > new Date(index.lastModified!).getTime()) {
          index.lastModified = new Date(newest);
        }
      }
    }
  } catch (error) {
    console.error("Sitemap generation error fetching blogs:", error);
  }

  return [...staticRoutes, ...blogRoutes];
}
