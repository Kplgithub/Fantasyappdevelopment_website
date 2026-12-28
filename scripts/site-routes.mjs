// Static pages in the sitemap and the source paths whose changes count as a
// content change for that page. Used to compute sitemap <lastmod> at build
// time and to decide which URLs to ping IndexNow with after a deploy.
// Shared chrome (layout, header, footer) is left out on purpose: a footer
// tweak is not a reason to tell search engines every page changed.
export const SITE_URL = "https://fantasyappdevelopment.com";

const sport = (name) => ({
  route: `/services/fantasy-${name}-app-development`,
  paths: [
    `src/app/services/fantasy-${name}-app-development`,
    `src/data/sports/${name}.ts`,
    "src/components/sports",
    "src/data/quickAnswers.ts",
  ],
});

export const STATIC_ROUTES = [
  {
    route: "",
    paths: [
      "src/app/page.tsx",
      "src/components/Hero.tsx",
      "src/components/SportsSelector.tsx",
      "src/components/Features.tsx",
      "src/components/ServicesSection.tsx",
      "src/components/HowItWorks.tsx",
      "src/components/Testimonials.tsx",
      "src/components/CaseStudies.tsx",
      "src/data/quickAnswers.ts",
    ],
  },
  { route: "/contact", paths: ["src/app/contact", "src/components/contact"] },
  { route: "/about-us", paths: ["src/app/about-us"] },
  { route: "/blogs", paths: ["src/app/blogs/page.tsx", "src/app/blogs/BlogsClient.tsx"] },
  { route: "/portfolio", paths: ["src/app/portfolio"] },
  { route: "/fantasy-app-development-cost", paths: ["src/app/fantasy-app-development-cost", "src/components/site/CostEstimator.tsx"] },
  ...["usa", "uae", "australia", "uk", "india"].map((m) => ({
    route: `/fantasy-app-development-${m}`,
    paths: [`src/app/fantasy-app-development-${m}`, "src/data/markets.ts", "src/components/site/MarketPage.tsx"],
  })),
  ...["live-score-app-development", "sports-news-app-development", "sports-stats-website-development", "tournament-management-app-development"].map((d) => ({
    route: `/services/${d}`,
    paths: [`src/app/services/${d}`, "src/data/sportsApps.ts", "src/components/site/SportsAppPage.tsx"],
  })),
  ...["ai-game-app-development", "ai-game-chatbot-development", "game-ai-development", "ai-fantasy-sports-app-development", "ai-sports-analytics-development"].map((d) => ({
    route: `/services/${d}`,
    paths: [`src/app/services/${d}`, "src/data/aiPages.ts", "src/components/site/AiPage.tsx", "src/components/site/ai.tsx", "src/components/site/aiShowcase.tsx"],
  })),
  sport("cricket"),
  sport("football"),
  sport("basketball"),
  sport("hockey"),
  sport("baseball"),
  sport("kabaddi"),
  { route: "/privacy-policy", paths: ["src/app/privacy-policy"] },
  { route: "/terms-and-conditions", paths: ["src/app/terms-and-conditions"] },
];
