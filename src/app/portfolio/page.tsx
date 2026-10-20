import { Metadata } from "next";
import { buildPageMetadata } from "@/utils/seo";
import { getApiBase } from "@/utils/api";
import PortfolioClient from "./PortfolioClient";

export const metadata: Metadata = buildPageMetadata({
  title: "Fantasy Sports App Portfolio | Fantasy App Development",
  description: "Explore fantasy sports apps, websites and platforms built by Fantasy App Development for startups and sports businesses worldwide.",
  path: "/portfolio",
});

export const dynamic = "force-dynamic";

export default async function PortfolioPage() {
  let projects = [];

  try {
    const response = await fetch(`${getApiBase()}/portfolio`, {
      cache: "no-store",
    });
    if (response.ok) {
      const resJson = await response.json();
      if (resJson.status && Array.isArray(resJson.data)) {
        projects = resJson.data;
      }
    }
  } catch (error) {
    console.error("Error pre-fetching portfolio projects:", error);
  }

  // Schema for search engine indexing of our portfolio works
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "name": "Our Work Portfolio",
    "description": "Browse our portfolio of custom-built web design, e-commerce platforms, and mobile applications engineered with modern technologies.",
    "url": "https://fantasyappdevelopment.com/portfolio",
    "publisher": {
      "@type": "Organization",
      "name": "Fantasy App Development",
      "logo": {
        "@type": "ImageObject",
        "url": "https://fantasyappdevelopment.com/fantasy-logo.webp"
      }
    }
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <PortfolioClient initialProjects={projects} />
    </>
  );
}
