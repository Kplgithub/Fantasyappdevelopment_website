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
import ContactCTA from "@/components/ContactCTA";

export const metadata: Metadata = {
  title: "Fantasy Cricket App Development Company | Build Live Cricket Platforms",
  description: "Launch your own highly scalable fantasy cricket platform. Support IPL, BBL, and World Cup games with real-time API stats integration, live drafting, and custom admin portals.",
};

export default function FantasyCricketDevelopmentPage() {
  const cfg = cricketConfig;

  return (
    <div className="bg-white min-h-screen overflow-x-hidden">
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
      />

      <TechStack
        techStack={cfg.techStack}
        accentGradient={cfg.accentGradient}
        badgeBg={cfg.badgeBg}
      />

      <TournamentsSection
        accentGradient={cfg.accentGradient}
        badgeBg={cfg.badgeBg}
      />

      <WhyChooseSection
        accentGradient={cfg.accentGradient}
        badgeBg={cfg.badgeBg}
      />
      
      <SportFAQs
        faqs={cfg.faqs}
        accentGradient={cfg.accentGradient}
        badgeBg={cfg.badgeBg}
      />

      <ContactCTA />
    </div>
  );
}
