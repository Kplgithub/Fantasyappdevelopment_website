import { SportConfig } from "@/types/sports";

export const baseballConfig: SportConfig = {
  id: "baseball",
  name: "Baseball",
  title: "Fantasy Baseball App Development",
  subtitle: "MLB-Ready Fantasy Platform",
  heroDescription:
    "We deliver full-scale fantasy baseball app development services to build custom platforms with live MLB feeds, snake and auction drafts, and advanced stats calculations. Keep users hooked with interactive features like daily fantasy lineups, season-long rotisserie contests, and secure payments.",
  heroImage: "/hero-sports.webp",
  accentGradient: "from-blue-700 via-indigo-600 to-red-500",
  accentGlow: "from-blue-700/10 via-indigo-600/5 to-red-500/10",
  badgeBg: "bg-blue-50 border-blue-100 text-blue-700",
  primaryBtnBg:
    "bg-blue-700 hover:bg-blue-800 shadow-[0_10px_25px_rgba(29,78,216,0.2)]",
  stats: [
    { label: "Active Players", value: "3.5M+" },
    { label: "Data Updates", value: "Instant" },
    { label: "Secure Wallets", value: "100%" },
  ],
  features: {
    user: [
      {
        title: "Advanced Draft Room",
        description:
          "Offers Snake, Auction, and Autopick draft interfaces for users to carefully construct their baseball teams.",
        iconName: "Users",
      },
      {
        title: "Waiver & Transaction Hub",
        description:
          "Enables managers to make daily updates, add players from the waiver wire, and propose fair player trades.",
        iconName: "RefreshCw",
      },
      {
        title: "Live Box Scoreboard",
        description:
          "Real-time inning updates, player stats (batting average, home runs, RBIs, ERA, WHIP, strikeouts), and score history.",
        iconName: "BarChart3",
      },
      {
        title: "Custom Contests & Leagues",
        description:
          "Allows users to launch public or private leagues, set entry fees, write custom rules, and manage payouts.",
        iconName: "Trophy",
      },
      {
        title: "Protected Digital Wallet",
        description:
          "Integrated secure wallet for deposits, rewards, referral bonuses, and instant withdrawals.",
        iconName: "CreditCard",
      },
      {
        title: "Leaderboard & Standings",
        description:
          "Review manager rankings, historical points, head-to-head match outcomes, and season statistics.",
        iconName: "History",
      },
    ],
    admin: [
      {
        title: "User Audit Panel",
        description:
          "Track user signups, evaluate account status, verify identities, and manage account limits.",
        iconName: "UserCheck",
      },
      {
        title: "Contest Creator & Scheduler",
        description:
          "Design contests, configure cash payouts, define platform rake fees, and handle contest settings.",
        iconName: "Sliders",
      },
      {
        title: "Roster Position Controls",
        description:
          "Configure eligible player slots (Pitchers, Catchers, Infielders, Outfielders) and salary caps.",
        iconName: "Coins",
      },
      {
        title: "Live Data Feed Manager",
        description:
          "Monitor baseball API statistics feeds, check game status, and resolve point mismatches.",
        iconName: "Calendar",
      },
      {
        title: "Financial Analytics panel",
        description:
          "Review net revenue margins, user transaction velocity, active contests, and withdrawal rates.",
        iconName: "TrendingUp",
      },
      {
        title: "Security & Fraud Systems",
        description:
          "Audit logins, flag collusion behavior in drafts, verify unique users, and shield transaction databases.",
        iconName: "ShieldCheck",
      },
    ],
    advanced: [
      {
        title: "AI Projected Point Estimator",
        description:
          "Provide users with predictive points suggestions, optimal daily lineups, and player health warnings.",
        iconName: "Cpu",
      },
      {
        title: "Sportradar / MLB API Sync",
        description:
          "Deep integration with gold-standard sports data engines to ensure accurate, zero-latency statistics for global baseball.",
        iconName: "Globe",
      },
      {
        title: "Live Inning Push Alerts",
        description:
          "Push notifications sent directly to users' phones confirming lineups, injuries, home runs, or score updates.",
        iconName: "Bell",
      },
      {
        title: "Referral & Loyalty Program",
        description:
          "Boost active user signups using referral code rewards, achievement badges, and seasonal rewards.",
        iconName: "Gift",
      },
      {
        title: "Global Multi-Language Engine",
        description:
          "Support international markets with global currencies, languages, and local payment methods.",
        iconName: "Languages",
      },
      {
        title: "Auto-Scalable Servers",
        description:
          "Ensure the platform performs smoothly when thousands of matchups lock simultaneously before game lock.",
        iconName: "Server",
      },
    ],
  },
  formats: [
    {
      title: "Rotisserie (Roto)",
      description:
        "Compete across multiple statistical categories. Teams are ranked from first to last in each category to compile points.",
      badge: "Classic Format",
    },
    {
      title: "Daily Matchups (DFS)",
      description:
        "Fast-paced contests focusing on single matches or double-headers with immediate payouts upon match completion.",
    },
    {
      title: "Head-to-Head Points",
      description:
        "Compete against one manager each week. Win is decided by the total fantasy points of players.",
      badge: "Highly Competitive",
    },
    {
      title: "Dynasty/Keeper Leagues",
      description:
        "Retain a specific number of players from your squad to build long-term value over multiple seasons.",
    },
  ],
  monetization: [
    {
      title: "Contest Entry Rake",
      description:
        "Collect a fixed rake percentage (e.g. 10% to 15%) from the total cash prize pool of cash contests.",
      iconName: "Percent",
    },
    {
      title: "Sponsored Leagues & Ads",
      description:
        "Allow corporate sponsors to host dedicated public leagues, with custom branding and prizes.",
      iconName: "Megaphone",
    },
    {
      title: "VIP Pro Analytics",
      description:
        "Charge a premium monthly tier to unlock advanced player data, line-up optimizers, and injury alerts.",
      iconName: "Crown",
    },
  ],
  process: [
    {
      title: "Scope Definition",
      description:
        "Map requirements, write down technical specifications, decide on APIs, and map timelines.",
    },
    {
      title: "UX/UI Prototyping",
      description:
        "Develop responsive interfaces, draft dashboards, waiver logs, and scoreboards.",
    },
    {
      title: "Development & Coding",
      description:
        "Implement core backend code, draft engine processes, secure transactional databases, and auth layers.",
    },
    {
      title: "External API Links",
      description:
        "Integrate live baseball statistics APIs, payment gateways, push notifications, and SMS alerts.",
    },
    {
      title: "QA & Integration Testing",
      description:
        "Simulate live draft volume, conduct code quality reviews, and test billing modules.",
    },
    {
      title: "Deploy & Submit",
      description:
        "Submit mobile apps to Google Play Store and Apple App Store, and launch the web server.",
    },
    {
      title: "Support & Maintenance",
      description:
        "Provide server maintenance, release security patches, and add new features regularly.",
    },
  ],
  techStack: [
    {
      category: "Frontend Mobile Client",
      items: ["React Native", "Tailwind CSS", "Redux Toolkit", "Framer Motion"],
    },
    {
      category: "Backend Services",
      items: ["Node.js (NestJS)", "TypeScript", "Express.js", "WebSockets"],
    },
    {
      category: "Database & Cache",
      items: ["PostgreSQL", "Redis Cache", "MongoDB (Stats History)"],
    },
    {
      category: "Infrastructure & Feeds",
      items: [
        "AWS EC2 / ECS",
        "Sportradar / MLB Feed API",
        "Docker Containers",
        "Nginx Load Balancers",
      ],
    },
  ],
  faqs: [
    {
      question: "How much does it cost to build a fantasy baseball app?",
      answer:
        "A custom fantasy baseball app ranges from $14,000 to $52,000 depending on real-time integrations, draft room configurations, and launch platforms.",
    },
    {
      question: "Which baseball leagues are supported?",
      answer:
        "We support the Major League Baseball (MLB), Nippon Professional Baseball (NPB), Korean Baseball Organization (KBO), and international championships.",
    },
    {
      question: "Can we track pitcher vs. hitter statistics separately?",
      answer:
        "Yes. Point rules can be customized for hitters (runs, home runs, RBIs, walks, stolen bases) and pitchers (innings pitched, strikeouts, earned runs, wins, saves).",
    },
    {
      question: "How are baseball stats updated in real-time?",
      answer:
        "We connect to trusted sports APIs like Sportradar, Stats Perform, or XMLTeam to process scores instantly.",
    },
    {
      question: "Is your baseball software secure against hacking and fraud?",
      answer:
        "Yes, we implement modern encryption standards, secure checkout integrations, and advanced bot prevention layers.",
    },
  ],
};
