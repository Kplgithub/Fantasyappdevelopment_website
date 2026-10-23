import { Metadata } from "next";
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
import FaqJsonLd from "@/components/sports/FaqJsonLd";
import JsonLd from "@/components/seo/JsonLd";
import QuickAnswerCards from "@/components/seo/QuickAnswerCards";
import { sportQuickAnswers } from "@/data/quickAnswers";
import { serviceJsonLd } from "@/data/organization";
import RelatedBlogs from "@/components/RelatedBlogs";

export const metadata: Metadata = {
  title: "Fantasy Hockey App Development Company | Fantasy App Development",
  description:
    "Build AI-powered fantasy hockey apps with Fantasy App Development. Get custom & white-label solutions with live sports APIs, secure payments, and scalable platforms.",
  robots: {
    index: true,
    follow: true,
  },
};

export default function FantasyHockeyDevelopmentPage() {
  const cfg = hockeyConfig;

  return (
    <div className="bg-white min-h-screen overflow-x-hidden">
      <JsonLd
        data={serviceJsonLd({
          path: "/services/fantasy-hockey-app-development",
          name: "Fantasy Hockey App Development",
          description: sportQuickAnswers.hockey.answer,
        })}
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

      <QuickAnswerCards {...sportQuickAnswers.hockey} />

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

      <FaqJsonLd faqs={cfg.faqs} />

      <RelatedBlogs
        heading="Fantasy Hockey App Guides"
        keywords={["hockey"]}
      />
    </div>
  );
}
