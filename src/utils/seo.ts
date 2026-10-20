import type { Metadata } from "next";

export const SITE_URL = "https://fantasyappdevelopment.com";
export const SITE_NAME = "Fantasy App Development";
export const DEFAULT_OG_IMAGE = "/og-image.jpg";

interface PageMetadataInput {
  title: string;
  description: string;
  /** Path starting with "/", e.g. "/about-us". Use "/" for the homepage. */
  path: string;
  /** Absolute URL or a path under /public. Defaults to the site logo. */
  image?: string;
  imageAlt?: string;
  type?: "website" | "article";
}

/**
 * Builds page metadata with a matching canonical URL, Open Graph and Twitter
 * card, so every page shares with its own title, description and URL instead
 * of inheriting the homepage values from the root layout.
 */
export function buildPageMetadata({
  title,
  description,
  path,
  image = DEFAULT_OG_IMAGE,
  imageAlt,
  type = "website",
}: PageMetadataInput): Metadata {
  const url = path === "/" ? `${SITE_URL}/` : `${SITE_URL}${path}`;

  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      siteName: SITE_NAME,
      locale: "en_US",
      type,
      images: [{ url: image, alt: imageAlt ?? title }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
    },
  };
}
