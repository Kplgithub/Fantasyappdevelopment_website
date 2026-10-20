import { Metadata } from "next";
import { buildPageMetadata } from "@/utils/seo";
import { hockeyConfig } from "@/data/sports/hockey";
import SportHero from "@/components/sports/SportHero";
import BenefitsSection from "@/components/sports/BenefitsSection";
import CloneAppSection from "@/components/sports/CloneAppSection";
import SportFeatures from "@/components/sports/SportFeatures";
import SolutionsSection from "@/components/sports/SolutionsSection";
import GameFormats from "@/components/sports/GameFormats";
import DevProcess from "@/components/sports/DevProcess";
import MonetizationModels from "@/components/sports/MonetizationModels";
import TechStack from "@/components/sports/TechStack";
import WhyChooseSection from "@/components/sports/WhyChooseSection";
import AiSection from "@/components/sports/AiSection";
import SportFAQs from "@/components/sports/SportFAQs";

export const metadata: Metadata = buildPageMetadata({
  title: "Fantasy Hockey App Development Company | Fantasy App Development",
  description: "Build AI-powered fantasy hockey apps with Fantasy App Development. Get custom & white-label solutions with live sports APIs, secure payments, and scalable platforms.",
  path: "/services/fantasy-hockey-app-development",
  image: "/hero_section_img.webp",
});

export default function FantasyHockeyDevelopmentPage() {
  const cfg = hockeyConfig;

  const productJsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    "@id":
      "https://fantasyappdevelopment.com/services/fantasy-hockey-app-development#product",
    url: "https://fantasyappdevelopment.com/services/fantasy-hockey-app-development",
    name: "Fantasy Hockey App Development Company | Fantasy App Development",
    description:
      "Fantasy App Development provides custom fantasy hockey app development services, including fantasy hockey mobile apps, fantasy hockey websites, white label fantasy hockey software, AI-powered fantasy team builders, real-time sports data integration, contest management, secure payment integration, player statistics, leaderboards, and scalable fantasy hockey platforms.",
    brand: {
      "@type": "Organization",
      name: "Fantasy App Development",
    },
    manufacturer: {
      "@type": "Organization",
      name: "Fantasy App Development",
      url: "https://fantasyappdevelopment.com/",
    },
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "4.8",
      bestRating: "5",
      worstRating: "1",
      reviewCount: "112",
    },
  };

  const organizationJsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": "https://fantasyappdevelopment.com/#organization",
    url: "https://fantasyappdevelopment.com/",
    logo: "https://fantasyappdevelopment.com/fantasy-logo.webp",
    name: "Fantasy App Development",
    image: "https://fantasyappdevelopment.com/fantasy-logo.webp",
    address: {
      "@type": "PostalAddress",
      postalCode: "302021",
      addressRegion: "Rajasthan",
      streetAddress: "RV Tower, Plot No-18-A, Nityanand Nagar, Khatipura",
      addressCountry: {
        "@type": "Country",
        name: "IN",
      },
      addressLocality: "Jaipur",
    },
    keywords: [
      "Fantasy Sports App Development",
      "Fantasy Sports App Development Company",
      "Fantasy App Development Company",
      "Custom Fantasy Sports App Development",
      "Fantasy Sports Software Development",
      "White Label Fantasy Sports Software",
      "Fantasy Cricket App Development",
      "Fantasy Football App Development",
      "Fantasy Basketball App Development",
      "Fantasy Hockey App Development",
      "Fantasy Kabaddi App Development",
      "AI Fantasy Sports App Development",
      "Fantasy Sports Platform Development",
    ],
    location: {
      "@type": "Place",
      name: "Jaipur, Rajasthan, India",
    },
    legalName: "Fantasy App Development",
    areaServed: "Worldwide",
    description:
      "Fantasy App Development is a fantasy sports app development company specializing in custom and white-label fantasy sports solutions. We build scalable fantasy sports apps, websites, and software with real-time sports data, secure payment integration, AI-powered features, player statistics, contests, leaderboards, and advanced admin dashboards for businesses worldwide.",
    alternateName: "Fantasy App Development",
    knowsLanguage: ["Hindi", "English"],
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": "https://fantasyappdevelopment.com/",
    },
  };

  return (
    <div className="bg-white min-h-screen overflow-x-hidden">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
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

      <GameFormats
        formats={cfg.formats}
        accentGradient={cfg.accentGradient}
        badgeBg={cfg.badgeBg}
      />

      <MonetizationModels
        monetization={cfg.monetization}
        accentGradient={cfg.accentGradient}
        badgeBg={cfg.badgeBg}
        title={cfg.monetizationTitle}
        description={cfg.monetizationDescription}
      />

      <DevProcess
        process={cfg.process}
        accentGradient={cfg.accentGradient}
        badgeBg={cfg.badgeBg}
        sportName={cfg.name}
        title={cfg.processTitle}
        description={cfg.processDescription}
      />

      <TechStack
        techStack={cfg.techStack}
        accentGradient={cfg.accentGradient}
        badgeBg={cfg.badgeBg}
      />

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
    </div>
  );
}
