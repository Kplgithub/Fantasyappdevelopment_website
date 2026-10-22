import { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Us | Fantasy App Development",
  description:
    "Meet the Jaipur-based team behind Fantasy App Development. We design, build, and maintain fantasy sports apps for cricket, football, basketball, and more.",
  alternates: {
    canonical: "/about-us",
  },
  openGraph: {
    title: "About Us | Fantasy App Development",
    description:
      "Meet the Jaipur-based team behind Fantasy App Development. We design, build, and maintain fantasy sports apps for cricket, football, basketball, and more.",
    url: "https://fantasyappdevelopment.com/about-us",
    type: "website",
    images: [
      {
        url: "/fantasy-logo.webp",
        width: 800,
        height: 600,
        alt: "Fantasy App Development logo",
      },
    ],
  },
};

export default function AboutUsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
