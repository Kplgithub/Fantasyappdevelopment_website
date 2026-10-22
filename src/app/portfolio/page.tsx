import { Metadata } from "next";
import { getApiBase } from "@/utils/api";
import PortfolioClient from "./PortfolioClient";

export const metadata: Metadata = {
  title: "Our Work Portfolio | Premium Web & Mobile Applications",
  description: "Browse our portfolio of custom-built web design, e-commerce platforms, and mobile applications engineered with modern technologies.",
  alternates: {
    canonical: "/portfolio",
  },
  openGraph: {
    title: "Our Work Portfolio | Premium Web & Mobile Applications",
    description: "Browse our portfolio of custom-built web design, e-commerce platforms, and mobile applications engineered with modern technologies.",
    url: "https://fantasyappdevelopment.com/portfolio",
    type: "website",
    images: [
      {
        url: "/fantasy-logo.webp",
        width: 800,
        height: 600,
        alt: "Fantasy App Development Portfolio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Our Work Portfolio | Premium Web & Mobile Applications",
    description: "Browse our portfolio of custom-built web design, e-commerce platforms, and mobile applications engineered with modern technologies.",
    images: ["/fantasy-logo.webp"],
  },
};

// Serve cached HTML and refresh it in the background every 5 minutes.
export const revalidate = 300;

export default async function PortfolioPage() {
  let projects = [];

  try {
    const response = await fetch(`${getApiBase()}/portfolio`, {
      next: { revalidate: 300 },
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
