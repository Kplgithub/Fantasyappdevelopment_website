import { SportConfig } from "@/types/sports";

export const baseballConfig: SportConfig = {
  id: "baseball",
  name: "Baseball",
  title: "Fantasy Baseball App Development",
  subtitle: "MLB-Ready Fantasy Platform",
  heroDescription:
    "We deliver full-scale fantasy baseball app development services to build custom platforms with live MLB feeds, snake and auction drafts, and advanced stats calculations. Keep users hooked with interactive features like daily fantasy lineups, season-long rotisserie contests, and secure payments.",
  heroImage: "/hero_section_img.webp",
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

  benefits: {
    title: "Why Invest in Fantasy Baseball App Development?",
    subtitle:
      "Baseball's long, game-every-day season gives fantasy platforms more contests, more user sessions, and more revenue days than almost any other sport.",
    items: [
      {
        num: "01",
        title: "A Long Season With Daily Engagement",
        desc: "The MLB regular season runs for about six months with games almost every day. That gives a fantasy baseball app a steady flow of daily contests, season-long leagues, and playoff specials. Users return every day to set lineups, follow probable pitchers, and track live box scores, which keeps engagement and retention high.",
        image: "/hero_section_img.webp",
      },
      {
        num: "02",
        title: "Multiple Revenue Streams",
        desc: "A fantasy baseball platform can earn from paid contests and entry fees, premium memberships, draft tools, sponsorships, advertising, referral programs, and in-app purchases. Head-to-head, rotisserie, points leagues, and daily fantasy formats each attract a different type of player, so one platform can serve casual fans and serious managers alike.",
      },
      {
        num: "03",
        title: "Custom & Scalable Platforms",
        desc: "At Fantasy App Development, we build custom fantasy baseball apps and white-label fantasy baseball software around your business rules. Our platforms support hitter and pitcher scoring categories, live stat feeds, secure wallets, and cloud infrastructure that scales for opening day, trade deadline, and postseason traffic.",
        image: "/platform-scale.webp",
      },
    ],
  },
  cloneApp: {
    title: "Build Apps Like Leading Fantasy Baseball Platforms",
    description:
      "Launch a fantasy baseball platform inspired by the formats fans already know, with your own branding, scoring rules, and monetization model.",
    clones: [
      {
        title: "MLB Fantasy-Style Platform",
        brand: "MLB Fantasy",
        desc: "A full fantasy baseball platform with player selection, roster management, live statistics, fantasy points, and league standings, built around official-style MLB data feeds.",
        badgeText: "Official Benchmark",
        features: [
          "Live MLB Statistics Feed",
          "Hitter & Pitcher Scoring",
          "Dynamic Leaderboards",
          "Branded Contests",
        ],
      },
      {
        title: "ESPN Fantasy Baseball-Style App",
        brand: "ESPN Fantasy Baseball",
        desc: "Season-long leagues with live draft rooms, waiver wire, trades, head-to-head matchups, rankings, and notifications.",
        badgeText: "Season-Long Standard",
        features: [
          "Snake & Auction Drafts",
          "Waiver Wire & Trade Engine",
          "Head-to-Head Matchups",
          "Push Notifications",
        ],
      },
      {
        title: "Yahoo Fantasy Baseball-Style App",
        brand: "Yahoo Fantasy Baseball",
        desc: "Public and private leagues with rotisserie and points scoring, player rankings, live updates, and deep stat categories.",
        badgeText: "Highly Versatile",
        features: [
          "Rotisserie & Points Leagues",
          "Custom Stat Categories",
          "Player Rankings",
          "Multi-Platform Support",
        ],
      },
      {
        title: "Daily Fantasy Baseball App",
        brand: "Daily Fantasy",
        desc: "Fast daily contests with salary caps, late swap, probable-pitcher data, and instant prize settlement.",
        badgeText: "Daily Format",
        features: [
          "Salary-Cap Lineups",
          "Late Swap Support",
          "Instant Settlement",
          "Contest Lobby & Filters",
        ],
      },
    ],
  },
  solutions: {
    badgeText: "Tailored Engineering",
    title: "Fantasy Baseball App Development Solutions",
    description:
      "From a first launch to an enterprise platform, we build fantasy baseball products for startups, sports media companies, and gaming businesses.",
    items: [
      {
        title: "Custom Fantasy Baseball App Development",
        desc: "A platform built around your ideas: your scoring rules, contest types, branding, and payment flows, with full control over the product roadmap.",
        iconName: "Sliders",
        highlights: ["Custom Branding & UI", "Tailored Scoring Rules", "Secure Wallets", "Advanced Analytics"],
      },
      {
        title: "White Label Fantasy Baseball Software",
        desc: "A ready-to-customize fantasy baseball product with registration, contests, live data, wallets, and an admin panel, so you can launch quickly.",
        iconName: "Zap",
        highlights: ["Rapid Market Launch", "Turnkey Admin Panel", "Live Sports Data API", "Custom Business Rules"],
      },
      {
        title: "Fantasy Baseball Website Development",
        desc: "Responsive fantasy baseball websites with live box scores, player stats, draft tools, and league management that work on desktop and mobile.",
        iconName: "Globe",
        highlights: ["Responsive Design", "Fast Page Loading", "SEO-Ready Architecture", "Live Box Scores"],
      },
      {
        title: "Android & iOS Fantasy Baseball Apps",
        desc: "Native mobile apps with lineup alerts, live scoring, probable-pitcher updates, and secure in-app payments.",
        iconName: "Smartphone",
        highlights: ["Native Android & iOS", "Live Scores & Alerts", "Secure Payments", "Smooth Navigation"],
      },
      {
        title: "Cross-Platform Fantasy Baseball Apps",
        desc: "One shared codebase in Flutter or React Native for Android and iOS, for faster releases and lower maintenance cost.",
        iconName: "Shuffle",
        highlights: ["Single Codebase", "Flutter & React Native", "Faster Time-to-Market", "Lower Maintenance"],
      },
      {
        title: "Enterprise Fantasy Baseball Solutions",
        desc: "High-concurrency platforms for large user bases, many simultaneous contests, and heavy transaction volume.",
        iconName: "Building2",
        highlights: ["High Concurrency", "Cloud-Native Architecture", "Automated Contests", "Multi-Tier Security"],
      },
    ],
  },
  tournaments: {
    description:
      "Our fantasy baseball apps cover the major professional and international competitions, with live stats and scoring for every game on the schedule.",
    groups: [
      {
        category: "Major League Baseball",
        items: [
          { name: "MLB Regular Season", popular: true },
          { name: "MLB Postseason", popular: true },
          { name: "World Series", popular: true },
          { name: "MLB All-Star Game", popular: false },
        ],
      },
      {
        category: "International Competitions",
        items: [
          { name: "World Baseball Classic", popular: true },
          { name: "WBSC Premier12", popular: false },
        ],
      },
      {
        category: "Professional Leagues Worldwide",
        items: [
          { name: "Nippon Professional Baseball (NPB)", popular: true },
          { name: "KBO League", popular: true },
          { name: "Chinese Professional Baseball League (CPBL)", popular: false },
          { name: "Caribbean Series", popular: false },
        ],
      },
    ],
  },
};
