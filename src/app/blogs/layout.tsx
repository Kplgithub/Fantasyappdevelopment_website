import { Metadata } from "next";
import { buildPageMetadata } from "@/utils/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Fantasy Sports App Development Blogs & Insights",
  description: "Explore the latest insights, development cost updates, monetization ideas, and trends in the fantasy sports app development industry.",
  path: "/blogs",
});

export default function BlogsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
