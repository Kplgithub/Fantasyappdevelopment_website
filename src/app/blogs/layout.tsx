import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Fantasy Sports App Development Blogs & Insights",
  description: "Explore the latest insights, development cost updates, monetization ideas, and trends in the fantasy sports app development industry.",
  alternates: {
    canonical: "/blogs",
  },
  openGraph: {
    title: "Fantasy Sports App Development Blogs & Insights",
    description: "Explore the latest insights, development cost updates, monetization ideas, and trends in the fantasy sports app development industry.",
    url: "https://fantasyappdevelopment.com/blogs",
    type: "website",
    images: [
      {
        url: "/fantasy-logo.webp",
        width: 1200,
        height: 499,
        alt: "Fantasy App Development Blog Insights",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Fantasy Sports App Development Blogs & Insights",
    description: "Explore the latest insights, development cost updates, monetization ideas, and trends in the fantasy sports app development industry.",
    images: ["/fantasy-logo.webp"],
  },
};

export default function BlogsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
