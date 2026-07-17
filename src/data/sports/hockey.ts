import { SportConfig } from "@/types/sports";

export const hockeyConfig: SportConfig = {
  id: "hockey",
  name: "Hockey",
  title: "Fantasy Hockey App Development",
  subtitle: "NHL-Ready Fantasy Platform",
  heroDescription: "Our custom fantasy hockey app development services enable you to build immersive, feature-rich gaming systems. Equipped with live NHL scoreboards, customizable skater & goalie points, active transfer portals, and secure withdrawal options, we deliver a premium hockey experience for users worldwide.",
  heroImage: "/cricket-showcase.webp",
  accentGradient: "from-sky-500 via-blue-600 to-indigo-600",
  accentGlow: "from-sky-500/10 via-blue-600/5 to-indigo-600/10",
  badgeBg: "bg-sky-50 border-sky-100 text-sky-700",
  primaryBtnBg: "bg-sky-600 hover:bg-sky-700 shadow-[0_10px_25px_rgba(14,165,233,0.2)]",
  stats: [
    { label: "Active Players", value: "3M+" },
    { label: "Updates", value: "Real-time" },
    { label: "API Uptime", value: "99.9%" }
  ],
  features: {
    user: [
      {
        title: "Dynamic Draft Lobby",
        description: "Engaging draft systems including Snake drafts, Keeper picks, and custom auction bidding for NHL rosters.",
        iconName: "Users"
      },
      {
        title: "Waiver & Trade Portal",
        description: "Enables managers to make daily updates, pick free agents off the waiver wire, and propose fair player trades.",
        iconName: "RefreshCw"
      },
      {
        title: "Live Game Tracker",
        description: "Real-time scores, goals, assists, penalty minutes, powerplay time, shots, and goalie save percentage statistics.",
        iconName: "BarChart3"
      },
      {
        title: "Custom Leagues & Contests",
        description: "Create private or public contests. Customize matchup lengths, entry fees, and prize distribution metrics.",
        iconName: "Trophy"
      },
      {
        title: "Safe Payments & Wallet",
        description: "Secure, reliable, and swift payment processing for deposits, withdrawals, and promotional balances.",
        iconName: "CreditCard"
      },
      {
        title: "Leaderboard & Stats Log",
        description: "Track standing logs, historical points history, and head-to-head manager matchups.",
        iconName: "History"
      }
    ],
    admin: [
      {
        title: "User Management panel",
        description: "Track user signups, evaluate account status, verify identities, and manage account limits.",
        iconName: "UserCheck"
      },
      {
        title: "Contest Controller",
        description: "Design matches, configure cash prize payouts, define platform rake fees, and handle contest settings.",
        iconName: "Sliders"
      },
      {
        title: "Roster Position Engine",
        description: "Configure eligible player slots (Centers, Wingers, Defensemen, Goalies) and salary caps.",
        iconName: "Coins"
      },
      {
        title: "Live Data Feed Manager",
        description: "Oversee hockey API statistics feeds, check game status, and resolve point mismatches.",
        iconName: "Calendar"
      },
      {
        title: "Financial Analytics & Charts",
        description: "Review net revenue margins, user transaction velocity, active contests, and withdrawal rates.",
        iconName: "TrendingUp"
      },
      {
        title: "Anti-Fraud Safeguards",
        description: "Audit logins, flag collusion behavior in drafts, verify unique users, and shield transaction databases.",
        iconName: "ShieldCheck"
      }
    ],
    advanced: [
      {
        title: "AI Coaching Assistant",
        description: "Recommend starting goalies, suggest values on waivers, and optimize daily active skaters using AI algorithms.",
        iconName: "Cpu"
      },
      {
        title: "Sportradar Hockey API",
        description: "Deep integration with top-tier data APIs for low-latency live scores, lineups, and injury updates.",
        iconName: "Globe"
      },
      {
        title: "Goalie Confirmation Alerts",
        description: "Push notifications sent directly to users' phones confirming starting goalies before game time.",
        iconName: "Bell"
      },
      {
        title: "Referral & Loyalty Incentives",
        description: "Acquire users via direct bonuses, promotional points, and milestone badges.",
        iconName: "Gift"
      },
      {
        title: "Multi-Language Framework",
        description: "Localize language, currencies, and formats to capture North American and European hockey markets.",
        iconName: "Languages"
      },
      {
        title: "Auto-Scalable Servers",
        description: "Manage sudden traffic volume at the NHL season start or during Stanley Cup playoffs seamlessly.",
        iconName: "Server"
      }
    ]
  },
  formats: [
    {
      title: "Salary Cap Fantasy",
      description: "Draft a roster of skaters and goalies while staying within a predefined salary threshold.",
      badge: "Most Common"
    },
    {
      title: "Daily Matchups (DFS)",
      description: "Quick single-night contests with fast drafting options and instant prize payments."
    },
    {
      title: "Head-to-Head Points",
      description: "Weekly matchups where managers compete to score the highest points across designated matches.",
      badge: "Popular Format"
    },
    {
      title: "Keeper / Dynasty Leagues",
      description: "Retain a specific number of players from your squad to build long-term value over multiple seasons."
    }
  ],
  monetization: [
    {
      title: "Contest Service Fee",
      description: "Collect a fixed service rake (typically 10% to 15%) from total contest cash prize pools.",
      iconName: "Percent"
    },
    {
      title: "Branded Tournaments",
      description: "Host sponsored tournaments with customized icons, naming rights, and exclusive rewards.",
      iconName: "Megaphone"
    },
    {
      title: "Pro Analytics Scout Tier",
      description: "Provide monthly memberships for line-up optimizations, goalie trackers, and premium statistics.",
      iconName: "Crown"
    }
  ],
  process: [
    {
      title: "Scope Definition",
      description: "Map requirements, write down technical specifications, decide on APIs, and map timelines."
    },
    {
      title: "UX/UI Prototyping",
      description: "Develop responsive interfaces, draft dashboards, waiver logs, and scoreboards."
    },
    {
      title: "Development & Coding",
      description: "Implement core backend code, draft engine processes, secure transactional databases, and auth layers."
    },
    {
      title: "External API Links",
      description: "Integrate live hockey statistics APIs, payment gateways, push notifications, and SMS alerts."
    },
    {
      title: "QA & Integration Testing",
      description: "Simulate live draft volume, conduct code quality reviews, and test billing modules."
    },
    {
      title: "Deploy & Submit",
      description: "Submit mobile apps to Google Play Store and Apple App Store, and launch the web server."
    },
    {
      title: "Support & Maintenance",
      description: "Provide server maintenance, release security patches, and add new features regularly."
    }
  ],
  techStack: [
    {
      category: "Frontend Mobile Client",
      items: ["React Native", "Tailwind CSS", "Redux Toolkit", "Framer Motion"]
    },
    {
      category: "Backend Services",
      items: ["Node.js (NestJS)", "TypeScript", "Express.js", "WebSockets"]
    },
    {
      category: "Database & Cache",
      items: ["PostgreSQL", "Redis Cache", "MongoDB (Stats History)"]
    },
    {
      category: "Infrastructure & Feeds",
      items: ["AWS EC2 / ECS", "Sportradar Hockey Feed API", "Docker Containers", "Nginx Load Balancers"]
    }
  ],
  faqs: [
    {
      question: "How much does it cost to build a fantasy hockey app?",
      answer: "A custom fantasy hockey application ranges between $12,000 and $48,000 depending on real-time integrations, draft room functionalities, and supported platforms."
    },
    {
      question: "Which hockey leagues are supported?",
      answer: "We support integrations for the NHL, AHL, KHL, SHL, and Olympic/World Championships."
    },
    {
      question: "Can we track skater vs. goalie statistics separately?",
      answer: "Yes, our scoring matrix enables separate configuration of points for skaters (goals, assists, plus/minus, shots, blocks) and goalies (wins, saves, goals against, shutouts)."
    },
    {
      question: "Are payment systems secure?",
      answer: "Yes, our applications comply with PCI-DSS guidelines, using encrypted tokens for credit card and bank transactions via Stripe, Razorpay, or PayPal."
    },
    {
      question: "Do you offer post-launch maintenance?",
      answer: "Yes, we provide ongoing updates, bug patches, server scaling support, and compliance improvements as part of our support contracts."
    }
  ]
};
