import { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Us | Fantasy Sports App Development Company",
  description:
    "Meet the 35-person team behind Fantasy App Development. We build fantasy sports apps for 400+ clients in the US, UK, UAE, Australia and India.",
  alternates: {
    canonical: "/about-us",
  },
  openGraph: {
    title: "About Us | Fantasy Sports App Development Company",
    description:
      "Meet the 35-person team behind Fantasy App Development. We build fantasy sports apps for 400+ clients in the US, UK, UAE, Australia and India.",
    url: "https://fantasyappdevelopment.com/about-us",
    type: "website",
    images: [
      {
        url: "/img/team.webp",
        width: 1400,
        height: 934,
        alt: "Fantasy App Development team at work",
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
