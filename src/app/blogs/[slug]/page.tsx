export const dynamic = "force-dynamic";

import BlogDetailClient from "./BlogDetailClient";
import { Metadata } from "next";
import { notFound } from "next/navigation";
import { getApiBase } from "@/utils/api";
import { extractJsonLd, jsonLdString } from "@/utils/sanitizeHtml";

function getExcerpt(htmlContent?: string, maxLength = 160): string {
  if (!htmlContent) return "";
  // Strip HTML tags
  let cleanText = htmlContent.replace(/<[^>]*>/g, " ");
  // Decode common HTML entities
  cleanText = cleanText
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&ldquo;/g, "“")
    .replace(/&rdquo;/g, "”")
    .replace(/&lsquo;/g, "‘")
    .replace(/&rsquo;/g, "’");

  // Collapse whitespace
  cleanText = cleanText.replace(/\s+/g, " ").trim();

  if (cleanText.length <= maxLength) return cleanText;

  // Cut at maxLength and find last space to not break word
  const truncated = cleanText.slice(0, maxLength);
  const lastSpace = truncated.lastIndexOf(" ");
  return (lastSpace > 0 ? truncated.slice(0, lastSpace) : truncated) + "...";
}

function parseMetaTags(metaStr?: string): Record<string, string> {
  if (!metaStr) return {};
  const tags: Record<string, string> = {};

  // Regex to match <meta ...> tags
  const metaRegex = /<meta\s+([^>]+)\/?>/gi;
  // Regexes to extract name/property and content attributes separately
  const nameRegex = /(?:name|property|http-equiv)\s*=\s*["']([^"']+)["']/i;
  const contentRegex = /content\s*=\s*["']([^"']+)["']/i;

  let match;
  while ((match = metaRegex.exec(metaStr)) !== null) {
    const attrsStr = match[1];
    const nameMatch = attrsStr.match(nameRegex);
    const contentMatch = attrsStr.match(contentRegex);

    if (nameMatch && contentMatch) {
      const key = nameMatch[1];
      const value = contentMatch[1];
      tags[key] = value;
    }
  }
  return tags;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const resolvedParams = await params;
  const slug = resolvedParams.slug;

  const defaultMeta = {
    title: "Blog | Fantasy App Development",
    alternates: {
      canonical: `/blogs/${slug}`,
    },
  };

  // Specific override for "How to Build a Fantasy App That Users Love"
  if (
    slug === "how-to-build-a-fantasy-app-that-users-love.html" ||
    slug === "how-to-build-a-fantasy-app-that-users-love"
  ) {
    const title = "How to Build a Fantasy App That Users Love";
    const desc = "Learn how to build a fantasy sports app users love with expert insights from Fantasy App Development. Explore features, technology, costs, and growth tips.";
    const ogImg = "https://fantasyappdevelopment.com/og-image.jpg";

    return {
      title,
      description: desc,
      alternates: {
        canonical: `/blogs/${slug}`,
      },
      openGraph: {
        title,
        description: desc,
        url: `https://fantasyappdevelopment.com/blogs/${slug}`,
        type: "article",
        images: [{ url: ogImg, width: 1200, height: 630, alt: title }],
      },
      twitter: {
        card: "summary_large_image",
        title,
        description: desc,
        images: [ogImg],
      },
    };
  }

  try {
    const response = await fetch(`${getApiBase()}/blog/${slug}`);
    if (response.ok) {
      const resJson = await response.json();
      if (resJson.status && resJson.data) {
        const blog = resJson.data;
        const description = blog.description || getExcerpt(blog.additionalData, 160);

        // Resolve dynamic image URL correctly
        const imageUrl = blog.image
          ? (blog.image.startsWith("http")
            ? blog.image
            : `${getApiBase()}/${blog.image.startsWith("/") ? blog.image.slice(1) : blog.image}`)
          : "https://fantasyappdevelopment.com/og-image.jpg";

        const title = blog.titleTag || blog.title;

        return {
          title: title,
          description: description,
          alternates: {
            canonical: `/blogs/${slug}`,
          },
          openGraph: {
            title: title,
            description: description,
            url: `https://fantasyappdevelopment.com/blogs/${slug}`,
            type: "article",
            publishedTime: blog.createdAt,
            modifiedTime: blog.updatedAt,
            authors: [blog.author || "Charles Vincent"],
            images: [
              {
                url: imageUrl,
                width: 1200,
                height: 630,
                alt: blog.title,
              },
            ],
          },
          twitter: {
            card: "summary_large_image",
            title: title,
            description: description,
            images: [imageUrl],
          },
          other: {
            ...parseMetaTags(blog.meta),
          },
        };
      }
    }
  } catch (err) {
    console.error("Error generating metadata for blog dynamic post:", err);
  }

  return defaultMeta;
}

export async function generateStaticParams() {
  try {
    const response = await fetch(`${getApiBase()}/blogs`);
    if (!response.ok) return [];
    const resJson = await response.json();
    if (resJson.status && Array.isArray(resJson.data)) {
      return resJson.data.map((blog: { pageTitle?: string }) => ({
        slug: String(blog.pageTitle),
      }));
    }
  } catch (err) {
    console.error("Error static params generation for blogs:", err);
  }
  return [];
}

interface PageProps {
  params: Promise<{ slug: string }>;
}

export default async function BlogDetailPage({ params }: PageProps) {
  const resolvedParams = await params;
  const slug = resolvedParams.slug;

  let jsonLd = null;
  let faqJsonLd = null;
  let metaJsonLd: unknown[] = [];
  let blogData = null;
  let isMissing = false;

  try {
    const response = await fetch(`${getApiBase()}/blog/${slug}`);
    if (response.status === 404) {
      isMissing = true;
    }
    if (response.ok) {
      const resJson = await response.json();
      if (resJson.status && resJson.data) {
        const blog = resJson.data;
        blogData = blog;
        metaJsonLd = extractJsonLd(blog.meta);
        const description = blog.description || getExcerpt(blog.additionalData, 160);

        const imageUrl = blog.image
          ? (blog.image.startsWith("http")
            ? blog.image
            : `${getApiBase()}/${blog.image.startsWith("/") ? blog.image.slice(1) : blog.image}`)
          : "https://fantasyappdevelopment.com/og-image.jpg";

        jsonLd = {
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          "mainEntityOfPage": {
            "@type": "WebPage",
            "@id": `https://fantasyappdevelopment.com/blogs/${slug}`
          },
          "headline": blog.title,
          "description": description,
          "image": imageUrl,
          "author": {
            "@type": "Person",
            "name": blog.author || "Charles Vincent"
          },
          "publisher": {
            "@type": "Organization",
            "name": "Fantasy App Development",
            "logo": {
              "@type": "ImageObject",
              "url": "https://fantasyappdevelopment.com/fantasy-logo.webp"
            }
          },
          "datePublished": blog.createdAt ? new Date(blog.createdAt).toISOString() : new Date().toISOString(),
          "dateModified": blog.updatedAt ? new Date(blog.updatedAt).toISOString() : new Date().toISOString()
        };

        if (blog.faqs && Array.isArray(blog.faqs) && blog.faqs.length > 0) {
          const validFaqs = blog.faqs
            .map((faq: Record<string, string | undefined>) => {
              const question = (faq.question || faq.q || faq.title || "").trim();
              const answer = (faq.answer || faq.a || faq.description || faq.content || "").trim();
              return { question, answer };
            })
            .filter((faq: { question: string; answer: string }) => faq.question && faq.answer);

          if (validFaqs.length > 0) {
            faqJsonLd = {
              "@context": "https://schema.org",
              "@type": "FAQPage",
              "mainEntity": validFaqs.map((faq: { question: string; answer: string }) => ({
                "@type": "Question",
                "name": faq.question,
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": faq.answer,
                },
              })),
            };
          }
        }
      }
    }
  } catch (err) {
    console.error("Error pre-fetching blog schema for structured data:", err);
  }

  // Return a real 404 status for unknown slugs instead of a 200 "not found" page.
  if (isMissing) {
    notFound();
  }

  return (
    <>
      {jsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: jsonLdString(jsonLd) }}
        />
      )}
      {faqJsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: jsonLdString(faqJsonLd) }}
        />
      )}
      {metaJsonLd.map((data, idx) => (
        <script
          key={idx}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: jsonLdString(data) }}
        />
      ))}
      <BlogDetailClient key={slug} slug={slug} initialBlog={blogData} />
    </>
  );
}

