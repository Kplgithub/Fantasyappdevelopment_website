import BlogDetailClient from "./BlogDetailClient";
import { Metadata } from "next";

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
    const response = await fetch(`https://api.fantasyappdevelopment.com/blog/${slug}`);
    if (response.ok) {
      const resJson = await response.json();
      if (resJson.status && resJson.data) {
        const blog = resJson.data;
        return {
          title: blog.titleTag || blog.title,
          description: blog.description,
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
    title: "Blog Detail | FantasyApp Blogs",
    alternates: {
      canonical: `/blogs/${slug}`,
    },
  };
}

export async function generateStaticParams() {
  try {
    const response = await fetch("https://api.fantasyappdevelopment.com/blogs");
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
