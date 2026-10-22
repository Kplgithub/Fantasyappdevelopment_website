// Cache each post as static HTML and refresh it in the background every 5 minutes.
export const revalidate = 300;

import { notFound, permanentRedirect } from "next/navigation";
import BlogDetailClient from "./BlogDetailClient";
import { Metadata } from "next";
import { getApiBase } from "@/utils/api";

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
    title: "Blog Detail",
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
    const ogImg = "https://fantasyappdevelopment.com/fantasy-logo.webp";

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
        images: [{ url: ogImg, width: 800, height: 600, alt: title }],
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
          : "https://fantasyappdevelopment.com/fantasy-logo.webp";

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
      return resJson.data.map((blog: any) => ({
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
  let blogMeta = "";
  let blogData = null;

  let blogMissing = false;

  try {
    const response = await fetch(`${getApiBase()}/blog/${slug}`);
    // The API answers 404 for unknown slugs; serve a real 404 instead of an empty 200 page.
    if (response.status === 404) blogMissing = true;
    if (response.ok) {
      const resJson = await response.json();
      if (resJson.status && resJson.data) {
        const blog = resJson.data;
        blogData = blog;
        blogMeta = blog.meta || "";
        const description = blog.description || getExcerpt(blog.additionalData, 160);

        const imageUrl = blog.image
          ? (blog.image.startsWith("http")
            ? blog.image
            : `${getApiBase()}/${blog.image.startsWith("/") ? blog.image.slice(1) : blog.image}`)
          : "https://fantasyappdevelopment.com/fantasy-logo.webp";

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
          "author": blog.author
            ? { "@type": "Person", "name": blog.author }
            : { "@type": "Organization", "name": "Fantasy App Development" },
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

        // Skip the generated FAQ schema when the post's own meta already has one,
        // so the page doesn't carry two FAQPage blocks.
        const metaHasFaq = String(blog.meta || "").includes("FAQPage");
        if (!metaHasFaq && blog.faqs && Array.isArray(blog.faqs) && blog.faqs.length > 0) {
          const validFaqs = blog.faqs
            .map((faq: any) => {
              const question = (faq.question || faq.q || faq.title || "").trim();
              const answer = (faq.answer || faq.a || faq.description || faq.content || "").trim();
              return { question, answer };
            })
            .filter((faq: any) => faq.question && faq.answer);

          if (validFaqs.length > 0) {
            faqJsonLd = {
              "@context": "https://schema.org",
              "@type": "FAQPage",
              "mainEntity": validFaqs.map((faq: any) => ({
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

  if (blogMissing) notFound();

  // The API matches slugs case-insensitively, so /blogs/SOME-POST would otherwise be a
  // duplicate of /blogs/some-post. Send other spellings to the real URL.
  const realSlug = blogData?.pageTitle ? String(blogData.pageTitle) : "";
  if (realSlug && realSlug !== slug) {
    if (realSlug.toLowerCase() === slug.toLowerCase()) {
      permanentRedirect(`/blogs/${realSlug}`);
    }
    notFound();
  }

  return (
    <>
      {jsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      )}
      {faqJsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
        />
      )}
      {blogMeta && (
        <div
          dangerouslySetInnerHTML={{ __html: blogMeta }}
          style={{ display: "none" }}
        />
      )}
      <BlogDetailClient slug={slug} initialBlog={blogData} />
    </>
  );
}

