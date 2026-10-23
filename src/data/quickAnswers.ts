// Answer-first summaries for the homepage and sport pages.
// Every number here must already be stated elsewhere on the site
// (FAQs, About Us). Don't add new figures without confirming them.

export interface QuickAnswerConfig {
  question: string;
  answer: string;
  facts: { label: string; value: string }[];
  includes?: string[];
  comparison?: {
    title: string;
    columns: string[];
    rows: string[][];
  };
}

const indiaNote =
  "Real-money contests are banned in India under the Online Gaming Act, 2025, so apps for Indian users are set up as free-to-play or sponsor-funded. Paid contests are only enabled in markets where they are legal.";

const company =
  "Fantasy App Development, Jaipur, India. Founded 2024, 35-person team, 400+ clients worldwide.";

const customVsWhiteLabel = {
  title: "Custom build vs white-label: which one fits?",
  columns: ["", "White-label app", "Custom app"],
  rows: [
    [
      "Time to launch",
      "Fastest launches go live in about 30 days",
      "Usually 8 to 20 weeks, depending on scope",
    ],
    [
      "Branding",
      "Your name, logo, colours, and app store listing",
      "Fully your own design and user flows",
    ],
    [
      "Features",
      "Proven core: contests, team builder, live scoring, wallet, admin panel",
      "Anything you need on top, such as AI insights or new game formats",
    ],
    [
      "Best for",
      "Testing a market or launching before a season starts",
      "A long-term product with features competitors don't have",
    ],
  ],
};

function sportFacts(sport: string, cost: string, timeline: string) {
  return [
    { label: "What it is", value: `A ${sport} fantasy app where users pick a virtual team of real players, join contests, and score points from live match performance.` },
    { label: "Platforms", value: "Android, iOS, and web, plus an admin panel" },
    { label: "Typical cost", value: cost },
    { label: "Typical timeline", value: timeline },
    { label: "India", value: indiaNote },
    { label: "Built by", value: company },
  ];
}

export const homeQuickAnswer: QuickAnswerConfig = {
  question: "What is fantasy sports app development?",
  answer:
    "Fantasy sports app development is building a mobile or web app where users create virtual teams of real players, join contests, and earn points based on how those players perform in live matches. Fantasy App Development is a Jaipur-based company that builds these apps, custom or white-label, for cricket, football, basketball, hockey, baseball, and kabaddi.",
  facts: [
    { label: "Company", value: company },
    { label: "Sports", value: "Cricket, football, basketball, hockey, baseball, kabaddi, and multi-sport platforms" },
    { label: "Platforms", value: "Android, iOS, and web, with an admin panel" },
    { label: "Core features", value: "Team builder, contests and leaderboards, live scoring from sports data APIs, wallet and payments, push notifications, optional AI player insights" },
    { label: "Timeline", value: "Most apps take 8 to 20 weeks; the fastest white-label launches go live in about 30 days" },
    { label: "Cost", value: "Depends on features, sports, platforms, and integrations; contact us for a quote" },
    { label: "India", value: indiaNote },
  ],
  comparison: customVsWhiteLabel,
};

export const sportQuickAnswers: Record<string, QuickAnswerConfig> = {
  cricket: {
    question: "What does fantasy cricket app development include?",
    answer:
      "Fantasy cricket app development is building an app like Dream11 where users pick 11 real cricketers within a credit budget, choose a captain and vice-captain, and earn points ball by ball during live matches. We build it for Android, iOS, and web, custom or on our white-label base, with a live scoring engine, contests, leaderboards, and an admin panel.",
    facts: sportFacts("cricket", "About $10,000 to $50,000, depending on features and platforms", "8 to 20 weeks; white-label is faster"),
    comparison: customVsWhiteLabel,
  },
  football: {
    question: "What does fantasy football app development include?",
    answer:
      "Fantasy football app development is building a platform where users draft real football players, join daily or season-long contests, and score points from live match stats. We build it for Android, iOS, and web, custom or white-label, with live data feeds, contest management, secure payments where legal, and optional AI team suggestions.",
    facts: sportFacts("football", "About $10,000 to $50,000, depending on features, AI, and integrations", "About 8 to 20 weeks"),
    comparison: customVsWhiteLabel,
  },
  basketball: {
    question: "What does fantasy basketball app development include?",
    answer:
      "Fantasy basketball app development is building an app where users pick real basketball players, join contests or draft leagues, and score points from live stats such as points, rebounds, and assists. We build it for Android, iOS, and web with live data integration, custom scoring rules, leaderboards, and an admin panel.",
    facts: sportFacts("basketball", "About $10,000 to $50,000, depending on features and platforms", "8 to 20 weeks"),
    comparison: customVsWhiteLabel,
  },
  hockey: {
    question: "What does fantasy hockey app development include?",
    answer:
      "Fantasy hockey app development is building an app where users pick real hockey players, enter contests, and score points from live stats such as goals, assists, shots, and saves. We build it for Android, iOS, and web, custom or white-label, with live data, custom scoring, contest management, and an admin panel.",
    facts: sportFacts("hockey", "Depends on features, platforms, and integrations; contact us for a quote", "About 8 to 20 weeks"),
    includes: [
      "Lineup builder with C, W, D, and G positions",
      "Live scoring from goals, assists, shots, and saves",
      "Daily contests, private leagues, and season-long play",
      "Wallet and payments where paid contests are legal",
      "Admin panel for matches, contests, users, and payouts",
      "Optional AI player insights and lineup suggestions",
    ],
    comparison: customVsWhiteLabel,
  },
  baseball: {
    question: "What does fantasy baseball app development include?",
    answer:
      "Fantasy baseball app development is building an app where users draft real MLB players through snake or auction drafts, set daily lineups or play season-long rotisserie leagues, and score from live stats. We build it for Android, iOS, and web with live MLB data feeds, draft rooms, stat calculations, and an admin panel.",
    facts: sportFacts("baseball", "About $14,000 to $52,000, depending on live integrations, draft rooms, and platforms", "Most fantasy sports apps take 8 to 20 weeks"),
    comparison: customVsWhiteLabel,
  },
  kabaddi: {
    question: "What does fantasy kabaddi app development include?",
    answer:
      "Fantasy kabaddi app development is building an app where users pick real kabaddi players and score from raid points, bonus points, tackles, Super Raids, Super Tackles, and all-outs, using live Pro Kabaddi League data. We build it for Android, iOS, and web with an admin panel, set up as free-to-play for Indian users.",
    facts: sportFacts("kabaddi", "About $10,000 to $45,000, depending on features, live APIs, and platforms", "Most fantasy sports apps take 8 to 20 weeks"),
    comparison: customVsWhiteLabel,
  },
};
