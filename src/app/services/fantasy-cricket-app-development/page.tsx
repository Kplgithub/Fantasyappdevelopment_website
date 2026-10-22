import { Metadata } from "next";
import { cricketConfig } from "@/data/sports/cricket";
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
import SportFAQs from "@/components/sports/SportFAQs";
import FaqJsonLd from "@/components/sports/FaqJsonLd";
import JsonLd from "@/components/seo/JsonLd";
import QuickAnswer from "@/components/seo/QuickAnswer";
import { sportQuickAnswers } from "@/data/quickAnswers";
import { serviceJsonLd } from "@/data/organization";
import RelatedBlogs from "@/components/RelatedBlogs";

export const metadata: Metadata = {
  title: "Fantasy Cricket App Development | Fantasy Cricket App Developer",
  description: "Develop a scalable fantasy cricket application with Fantasy App Development. We provide custom and Dream11-like fantasy cricket app development services.",
};

export default function FantasyCricketDevelopmentPage() {
  const cfg = cricketConfig;

  return (
    <div className="bg-white min-h-screen overflow-x-hidden">
      <JsonLd
        data={serviceJsonLd({
          path: "/services/fantasy-cricket-app-development",
          name: "Fantasy Cricket App Development",
          description: sportQuickAnswers.cricket.answer,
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

      <QuickAnswer {...sportQuickAnswers.cricket} />

      <BenefitsSection
        accentGradient={cfg.accentGradient}
        badgeBg={cfg.badgeBg}
      />

      <CloneAppSection />

      <SportFeatures
        sportName={cfg.name}
        userFeatures={cfg.features.user}
        adminFeatures={cfg.features.admin}
        advancedFeatures={cfg.features.advanced}
        accentGradient={cfg.accentGradient}
        badgeBg={cfg.badgeBg}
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
      />

      <DevProcess
        process={cfg.process}
        accentGradient={cfg.accentGradient}
        badgeBg={cfg.badgeBg}
        sportName={cfg.name}
        description={cfg.processDescription}
        title={
          <>
            Fantasy Cricket App{" "}
            <span className="text-[#FF6B35]">
              Development Process
            </span>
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
        heading="Fantasy Cricket App Guides"
        keywords={["cricket", "dream11", "howzat", "vision11", "calc11"]}
      />
    </div>
  );
}
