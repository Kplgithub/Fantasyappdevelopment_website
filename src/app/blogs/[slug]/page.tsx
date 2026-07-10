import BlogDetailClient from "./BlogDetailClient";
import { Metadata } from "next";

const getApiBase = () => {
  if (process.env.NEXT_PUBLIC_API_URL) {
    return process.env.NEXT_PUBLIC_API_URL;
  }
  if (process.env.NODE_ENV === "development") {
    return "http://localhost:7001";
  }
  return "https://api.fantasyappdevelopment.com";
};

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

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const resolvedParams = await params;
  const slug = resolvedParams.slug;

  // Specific override for "How to Build a Fantasy App That Users Love"
  if (
    slug === "how-to-build-a-fantasy-app-that-users-love.html" ||
    slug === "how-to-build-a-fantasy-app-that-users-love"
  ) {
    return {
      title: "How to Build a Fantasy App That Users Love",
      description: "Learn how to build a fantasy sports app users love with expert insights from Fantasy App Development. Explore features, technology, costs, and growth tips.",
      alternates: {
        canonical: `/blogs/${slug}`,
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
        return {
          title: blog.titleTag || blog.title,
          description: description,
          alternates: {
            canonical: `/blogs/${slug}`,
          },
        };
      }
    }
  } catch (err) {
    console.error("Error generating metadata for blog dynamic post:", err);
  }

  return {
    title: "Blog Detail",
    alternates: {
      canonical: `/blogs/${slug}`,
    },
  };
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
    console.error("Error generating static params for blogs:", err);
  }
  return [];
}

interface PageProps {
  params: Promise<{ slug: string }>;
}

export default async function BlogDetailPage({ params }: PageProps) {
  const resolvedParams = await params;
  return <BlogDetailClient slug={resolvedParams.slug} />;
}
