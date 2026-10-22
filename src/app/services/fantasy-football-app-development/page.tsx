import { Metadata } from "next";
import { footballConfig } from "@/data/sports/football";
import SportHero from "@/components/sports/SportHero";
import BenefitsSection from "@/components/sports/BenefitsSection";
import CloneAppSection from "@/components/sports/CloneAppSection";
import SportFeatures from "@/components/sports/SportFeatures";
import SolutionsSection from "@/components/sports/SolutionsSection";
import GameFormats from "@/components/sports/GameFormats";
import DevProcess from "@/components/sports/DevProcess";
import MonetizationModels from "@/components/sports/MonetizationModels";
import TechStack from "@/components/sports/TechStack";
import TournamentsSection from "@/components/sports/TournamentsSection";
import WhyChooseSection from "@/components/sports/WhyChooseSection";
import AiSection from "@/components/sports/AiSection";
import SportFAQs from "@/components/sports/SportFAQs";
import FaqJsonLd from "@/components/sports/FaqJsonLd";
import RelatedBlogs from "@/components/RelatedBlogs";

export const metadata: Metadata = {
  title: "Fantasy Football App Development Company | Build an App Like FPL",
  description:
    "Develop a feature-rich fantasy football app with AI, live football APIs, secure wallet integration, and scalable architecture. Get a free consultation today.",
  robots: {
    index: true,
    follow: true,
  },
};

export default function FantasyFootballDevelopmentPage() {
  const cfg = footballConfig;

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "LocalBusiness",
        "@id":
          "https://fantasyappdevelopment.com/services/fantasy-football-app-development/#localbusiness",
        name: "Fantasy App Development",
        image: "https://fantasyappdevelopment.com/hero-sports.webp",
        url: "https://fantasyappdevelopment.com/services/fantasy-football-app-development",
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
    ],
  };

  return (
    <div className="bg-white min-h-screen overflow-x-hidden">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <SportHero
        title={cfg.title}
        subtitle={cfg.subtitle}
        heroDescription={cfg.heroDescription}
        heroImage={cfg.heroImage}
        accentGradient={cfg.accentGradient}
        accentGlow={cfg.accentGlow}
        badgeBg={cfg.badgeBg}
        primaryBtnBg={cfg.primaryBtnBg}
        stats={cfg.stats}
      />

      <BenefitsSection
        accentGradient={cfg.accentGradient}
        badgeBg={cfg.badgeBg}
        benefits={cfg.benefits}
      />

      <CloneAppSection config={cfg.cloneApp} />

      <SportFeatures
        sportName={cfg.name}
        userFeatures={cfg.features.user}
        adminFeatures={cfg.features.admin}
        advancedFeatures={cfg.features.advanced}
        accentGradient={cfg.accentGradient}
        badgeBg={cfg.badgeBg}
        title={cfg.features.title}
        description={cfg.features.description}
        advancedTabLabel={cfg.features.advancedTabLabel}
      />

      <AiSection
        accentGradient={cfg.accentGradient}
        badgeBg={cfg.badgeBg}
        config={cfg.aiSection}
      />

      <SolutionsSection
        accentGradient={cfg.accentGradient}
        badgeBg={cfg.badgeBg}
        sportName={cfg.name}
        config={cfg.solutions}
      />

      {/* <GameFormats
        formats={cfg.formats}
        accentGradient={cfg.accentGradient}
        badgeBg={cfg.badgeBg}
      /> */}

      {/* <MonetizationModels
        monetization={cfg.monetization}
        accentGradient={cfg.accentGradient}
        badgeBg={cfg.badgeBg}
      /> */}

      <DevProcess
        process={cfg.process}
        accentGradient={cfg.accentGradient}
        badgeBg={cfg.badgeBg}
        sportName={cfg.name}
        description={cfg.processDescription}
        title={
          <>
            Fantasy Football App{" "}
            <span className="text-[#FF6B35]">Development Process</span>
          </>
        }
      />

      <TechStack
        techStack={cfg.techStack}
        accentGradient={cfg.accentGradient}
        badgeBg={cfg.badgeBg}
      />

      {/* <TournamentsSection
        accentGradient={cfg.accentGradient}
        badgeBg={cfg.badgeBg}
      /> */}

      <WhyChooseSection
        accentGradient={cfg.accentGradient}
        badgeBg={cfg.badgeBg}
        sportName={cfg.name}
        config={cfg.whyChoose}
      />

      <SportFAQs
        faqs={cfg.faqs}
        accentGradient={cfg.accentGradient}
        badgeBg={cfg.badgeBg}
      />

      <FaqJsonLd faqs={cfg.faqs} />

      <RelatedBlogs
        heading="Fantasy Football App Guides"
        keywords={["football", "fanduel", "draftkings", "underdog", "afl"]}
      />
    </div>
  );
}
