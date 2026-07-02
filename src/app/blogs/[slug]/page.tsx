import BlogDetailClient from "./BlogDetailClient";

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
