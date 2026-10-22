import { Metadata } from "next";
import Hero from "@/components/Hero";
import SportsSelector from "@/components/SportsSelector";
import Features from "@/components/Features";
import ServicesSection from "@/components/ServicesSection";
import HowItWorks from "@/components/HowItWorks";
import DevProcess from "@/components/sports/DevProcess";
import SportFAQs from "@/components/sports/SportFAQs";
import Testimonials from "@/components/Testimonials";
import CaseStudies from "@/components/CaseStudies";
import RelatedBlogs from "@/components/RelatedBlogs";
import { getApiBase } from "@/utils/api";

// Serve cached HTML and refresh it in the background every 5 minutes.
export const revalidate = 300;

export const metadata: Metadata = {
  title: "Fantasy Sports App Development Company | Fantasy App Development",
  description:
    "Want to build a fantasy sports app? Hire Fantasy App Development to develop the best fantasy sports app at a reasonable price. Call now on 95719 99427.",
  alternates: {
    canonical: "https://fantasyappdevelopment.com/",
  },
  openGraph: {
    title: "Fantasy Sports App Development Company | Fantasy App Development",
    description:
      "Want to build a fantasy sports app? Hire Fantasy App Development to develop the best fantasy sports app at a reasonable price. Call now on 95719 99427.",
    url: "https://fantasyappdevelopment.com/",
    type: "website",
    images: [
      {
        url: "/fantasy-logo.webp",
        width: 800,
        height: 600,
        alt: "Fantasy App Development Logo",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Fantasy Sports App Development Company | Fantasy App Developer",
    description:
      "Want to build a fantasy sports app? Hire Fantasy App Development to develop the best fantasy sports app at a reasonable price. Call now on 95719 99427.",
    images: ["/fantasy-logo.webp"],
  },
};

export default async function Home() {
  let testimonials = [];
  try {
    const response = await fetch(`${getApiBase()}/testimonials`, {
      next: { revalidate: 300 },
    });
    if (response.ok) {
      const resJson = await response.json();
      if (resJson.status && Array.isArray(resJson.data)) {
        testimonials = resJson.data;
      }
    }
  } catch (error) {
    console.error("Error fetching testimonials on home page:", error);
  }

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "LocalBusiness",
        "@id": "https://fantasyappdevelopment.com/#localbusiness",
        name: "Fantasy App Development",
        image: "https://fantasyappdevelopment.com/hero_section_img.webp",
        url: "https://fantasyappdevelopment.com/",
        telephone: "+91-9571999427",
        areaServed: "Worldwide",
        availableLanguage: ["en", "hi"],
        priceRange: "0",
        address: {
          "@type": "PostalAddress",
          streetAddress: "RV Tower, Plot No-18-A, Nityanand Nagar, Khatipura",
          addressLocality: "Jaipur",
          postalCode: "302021",
          addressCountry: "IN",
        },
        geo: {
          "@type": "GeoCoordinates",
          latitude: 26.902983,
          longitude: 75.752905,
        },
        openingHoursSpecification: {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: [
            "Monday",
            "Tuesday",
            "Wednesday",
            "Thursday",
            "Friday",
            "Saturday",
            "Sunday",
          ],
          opens: "00:00",
          closes: "23:59",
        },
      },
      {
        "@type": "FAQPage",
        mainEntity: [
          {
            "@type": "Question",
            name: "How much does fantasy sports app development cost?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "The cost depends on the features, the sports it supports, how complicated the platform is, any integrations needed, and how much customization is required. Projects can vary from simple MVP solutions to complex fantasy sports systems for large businesses.",
            },
          },
          {
            "@type": "Question",
            name: "How long does development take?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Most fantasy sports applications require between 8 and 20 weeks, depending on the project scope.",
            },
          },
          {
            "@type": "Question",
            name: "Do you provide white label fantasy sports solutions?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Yes. We offer ready-to-launch white label solutions that can be customized according to your brand requirements.",
            },
          },
          {
            "@type": "Question",
            name: "Can you build a platform similar to leading fantasy sports apps?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Yes. We develop custom fantasy sports apps with unique branding, advanced functionality, and scalable architecture tailored to your business goals.",
            },
          },
          {
            "@type": "Question",
            name: "Do you provide post-launch support?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Yes. We offer maintenance, updates, security monitoring, and technical support after launch.",
            },
          },
        ],
      },
    ],
  };

  const processSteps = [
    {
      title: "Business Analysis",
      description:
        "We understand your target audience, sports categories, monetization strategy, and project goals.",
    },
    {
      title: "Product Planning",
      description:
        "Our team creates a detailed roadmap including features, user journeys, and platform architecture.",
    },
    {
      title: "UI/UX Design",
      description:
        "We design intuitive user experiences that encourage participation and improve retention.",
    },
    {
      title: "Development",
      description:
        "Our developers build secure, scalable, and high-performance applications for web and mobile platforms.",
    },
    {
      title: "API Integration",
      description:
        "We integrate reliable sports data providers for real-time match updates and scoring.",
    },
    {
      title: "Testing",
      description:
        "Every feature undergoes extensive testing to ensure smooth performance and security.",
    },
    {
      title: "Launch",
      description:
        "We deploy your platform, monitor it through the first live matches, and fix issues as they come up.",
    },
    {
      title: "Ongoing Support",
      description:
        "Our team provides maintenance, updates, and feature enhancements after launch.",
    },
  ];

  const faqItems = [
    {
      question: "How much does fantasy sports app development cost?",
      answer:
        "The cost depends on the features, the sports it supports, how complicated the platform is, any integrations needed, and how much customization is required. Projects can vary from simple MVP solutions to complex fantasy sports systems for large businesses.",
    },
    {
      question: "How long does development take?",
      answer:
        "Most fantasy sports applications require between 8 and 20 weeks, depending on the project scope.",
    },
    {
      question: "Do you provide white label fantasy sports solutions?",
      answer:
        "Yes. We offer ready-to-launch white label solutions that can be customized according to your brand requirements.",
    },
    {
      question:
        "Can you build a platform similar to leading fantasy sports apps?",
      answer:
        "Yes. We develop custom fantasy sports apps with unique branding, advanced functionality, and scalable architecture tailored to your business goals.",
    },
    {
      question: "Do you provide post-launch support?",
      answer:
        "Yes. We offer maintenance, updates, security monitoring, and technical support after launch.",
    },
  ];

  return (
    <div className="flex flex-col bg-brand-dark min-h-screen text-zinc-100 overflow-x-hidden">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Hero />
      <SportsSelector />
      <DevProcess
        process={processSteps}
        accentGradient="from-brand-indigo via-brand-violet to-brand-cyan"
        badgeBg="bg-indigo-50 border-indigo-100/80 text-brand-indigo"
        title={
          <>
            Fantasy Sports App{" "}
            <span className="text-[#FF6B35]">Development Process</span>
          </>
        }
      />
      <Features />
      <ServicesSection />
      <HowItWorks />

      <CaseStudies />
      <Testimonials initialTestimonials={testimonials} />
      <RelatedBlogs limit={6} bgClass="bg-white" />
      <SportFAQs
        faqs={faqItems}
        accentGradient="from-brand-indigo via-brand-violet to-brand-cyan"
        badgeBg="bg-indigo-50 border-indigo-100/80 text-brand-indigo"
        bgClass="bg-brand-light border-y border-slate-200/50"
      />
    </div>
  );
}
