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
import { getApiBase } from "@/utils/api";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Fantasy Sports App Development Company | Fantasy App Developer",
  description: "Want to build a fantasy sports app? Hire Fantasy App Development to develop the best fantasy sports app at a reasonable price. Call now on 95719 99427.",
  alternates: {
    canonical: "https://fantasyappdevelopment.com/",
  },
  openGraph: {
    title: "Fantasy Sports App Development Company | Fantasy App Developer",
    description: "Want to build a fantasy sports app? Hire Fantasy App Development to develop the best fantasy sports app at a reasonable price. Call now on 95719 99427.",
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
    description: "Want to build a fantasy sports app? Hire Fantasy App Development to develop the best fantasy sports app at a reasonable price. Call now on 95719 99427.",
    images: ["/fantasy-logo.webp"],
  },
};

export default async function Home() {
  let testimonials = [];
  try {
    const response = await fetch(`${getApiBase()}/testimonials`, {
      cache: "no-store",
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
        "@type": "Organization",
        "@id": "https://fantasyappdevelopment.com/#organization",
        "name": "Fantasy App Development",
        "url": "https://fantasyappdevelopment.com",
        "logo": {
          "@type": "ImageObject",
          "url": "https://fantasyappdevelopment.com/fantasy-logo.webp",
          "caption": "Fantasy App Development Logo"
        },
        "contactPoint": {
          "@type": "ContactPoint",
          "telephone": "+91-9571999427",
          "contactType": "sales",
          "areaServed": "Worldwide",
          "availableLanguage": ["en", "Hindi"]
        }
      },
      {
        "@type": "WebSite",
        "@id": "https://fantasyappdevelopment.com/#website",
        "url": "https://fantasyappdevelopment.com",
        "name": "Fantasy App Development",
        "publisher": {
          "@id": "https://fantasyappdevelopment.com/#organization"
        }
      }
    ]
  };

  const processSteps = [
    {
      title: "Business Analysis",
      description: "We understand your target audience, sports categories, monetization strategy, and project goals."
    },
    {
      title: "Product Planning",
      description: "Our team creates a detailed roadmap including features, user journeys, and platform architecture."
    },
    {
      title: "UI/UX Design",
      description: "We design intuitive user experiences that encourage participation and improve retention."
    },
    {
      title: "Development",
      description: "Our developers build secure, scalable, and high-performance applications for web and mobile platforms."
    },
    {
      title: "API Integration",
      description: "We integrate reliable sports data providers for real-time match updates and scoring."
    },
    {
      title: "Testing",
      description: "Every feature undergoes extensive testing to ensure smooth performance and security."
    },
    {
      title: "Launch",
      description: "We deploy your platform and ensure everything runs seamlessly."
    },
    {
      title: "Ongoing Support",
      description: "Our team provides maintenance, updates, and feature enhancements after launch."
    }
  ];

  const faqItems = [
    {
      question: "How much does fantasy sports app development cost?",
      answer: "The cost depends on the features, the sports it supports, how complicated the platform is, any integrations needed, and how much customization is required. Projects can vary from simple MVP solutions to complex fantasy sports systems for large businesses."
    },
    {
      question: "How long does development take?",
      answer: "Most fantasy sports applications require between 8 and 20 weeks, depending on the project scope."
    },
    {
      question: "Do you provide white label fantasy sports solutions?",
      answer: "Yes. We offer ready-to-launch white label solutions that can be customized according to your brand requirements."
    },
    {
      question: "Can you build a platform similar to leading fantasy sports apps?",
      answer: "Yes. We develop custom fantasy sports apps with unique branding, advanced functionality, and scalable architecture tailored to your business goals."
    },
    {
      question: "Do you provide post-launch support?",
      answer: "Yes. We offer maintenance, updates, security monitoring, and technical support after launch."
    }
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
            <span className="text-[#FF6B35]">
              Development Process
            </span>
          </>
        }
      />
      <Features />
      <ServicesSection />
      <HowItWorks />
      
      
      <CaseStudies />
      <Testimonials initialTestimonials={testimonials} />
      <SportFAQs
        faqs={faqItems}
        accentGradient="from-brand-indigo via-brand-violet to-brand-cyan"
        badgeBg="bg-indigo-50 border-indigo-100/80 text-brand-indigo"
        bgClass="bg-brand-light border-y border-slate-200/50"
      />
    </div>
  );
}
