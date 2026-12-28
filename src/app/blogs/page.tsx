import { getApiBase } from "@/utils/api";
import BlogsClient, { type Blog } from "./BlogsClient";
import { PageHero, Serif } from "@/components/site/ui";
import { LeadSection } from "@/components/site/sections";

// Serve cached HTML and refresh it in the background every 5 minutes.
export const revalidate = 300;

export default async function BlogsPage() {
  let blogs: Blog[] = [];

  // Fetch on the server so the blog links are in the initial HTML for search engines.
  try {
    const response = await fetch(`${getApiBase()}/blogs`, {
      next: { revalidate: 300 },
    });
    if (response.ok) {
      const resJson = await response.json();
      if (resJson.status && Array.isArray(resJson.data)) {
        // The list only needs a short excerpt; sending each post's full HTML made this page ~1 MB.
        blogs = resJson.data.map(({ faqs, meta, ...blog }: Blog & { faqs?: unknown; meta?: unknown }) => ({
          ...blog,
          additionalData: blog.description
            ? ""
            : (blog.additionalData || "").replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim().slice(0, 400),
        }));
      }
    }
  } catch (error) {
    console.error("Error pre-fetching blogs:", error);
  }

  return (
    <>
      <PageHero
        compact
        eyebrow="Insights & guides"
        // The line break keeps the title on two lines whether or not the web font has loaded yet (stops a layout shift).
        title={<>Guides for fantasy sports <br className="hidden md:inline" /><Serif className="text-accent-soft">founders.</Serif></>}
        intro="Costs, features, laws and growth playbooks for launching a fantasy sports app in the US, UK, UAE, Australia, India and beyond."
        image="/img/lights.webp"
        imageAlt="Stadium floodlights at night"
        primary={{ label: "Get a free estimate", href: "/contact" }}
      />
      <BlogsClient initialBlogs={blogs} />
      <LeadSection />
    </>
  );
}
