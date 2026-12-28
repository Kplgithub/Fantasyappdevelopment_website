import type { Metadata } from "next";
import Script from "next/script";
import localFont from "next/font/local";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ScrollToTop from "@/components/ScrollToTop";
import LeadPopup from "@/components/LeadPopup";
import JsonLd from "@/components/seo/JsonLd";
import { organizationJsonLd } from "@/data/organization";

// Fonts are self-hosted so the production build doesn't depend on fetching Google Fonts.
const outfit = localFont({
  src: "./fonts/outfit-latin-variable.woff2",
  variable: "--font-outfit",
  weight: "100 900",
  display: "swap",
});

const interTight = localFont({
  src: "./fonts/inter-tight-latin-variable.woff2",
  variable: "--font-display",
  weight: "100 900",
  display: "swap",
});

const instrumentSerif = localFont({
  src: "./fonts/instrument-serif-latin-italic.woff2",
  variable: "--font-serif",
  weight: "400",
  style: "italic",
  display: "swap",
});

const inter = localFont({
  src: "./fonts/inter-latin-variable.woff2",
  variable: "--font-inter",
  weight: "100 900",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://fantasyappdevelopment.com"),
  alternates: {
    canonical: "./",
  },
  title: "Fantasy Sports App Development Company | Fantasy App Development",
  description:
    "Fantasy App Development builds custom and white-label fantasy sports apps for cricket, football, basketball, hockey, baseball, and kabaddi.",
  icons: {
    icon: "/fantasy-icon.webp",
    shortcut: "/fantasy-icon.webp",
    apple: "/fantasy-icon.webp",
  },
  openGraph: {
    title: "Fantasy Sports App Development Company | Fantasy App Development",
    description:
      "Fantasy App Development builds custom and white-label fantasy sports apps for cricket, football, basketball, hockey, baseball, and kabaddi.",
    siteName: "Fantasy App Development",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/fantasy-logo.webp",
        width: 1200,
        height: 499,
        alt: "Fantasy App Development logo",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Fantasy Sports App Development Company | Fantasy App Development",
    description:
      "Fantasy App Development builds custom and white-label fantasy sports apps for cricket, football, basketball, hockey, baseball, and kabaddi.",
    images: ["/fantasy-logo.webp"],
  },
  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      noimageindex: false,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    other: {
      "msvalidate.01": "EFF75432DC8C9540B8ED40391E7A7F73",
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${outfit.variable} ${inter.variable} ${interTight.variable} ${instrumentSerif.variable} h-full antialiased`}
    >
      <head>
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-3XB9G0RMLF"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());

            gtag('config', 'G-3XB9G0RMLF');
          `}
        </Script>
      </head>
      <body className="min-h-full flex flex-col bg-paper text-ink font-inter">
        <JsonLd data={organizationJsonLd} />
        <Header />
        <main className="flex-grow">
          <ScrollToTop />
          <LeadPopup />
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
