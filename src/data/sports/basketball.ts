import { SportConfig } from "@/types/sports";

export const basketballConfig: SportConfig = {
  id: "basketball",
  name: "Basketball",
  title: "Fantasy Basketball App Development",
  subtitle: "NBA-Ready Fantasy Platform",
  heroDescription: "We provide comprehensive fantasy basketball app development services to engineer responsive, robust platforms. Equipped with live feeds from the NBA and international leagues, snake & auction drafts, custom scoring matrices, and highly secure wallet services, we help you launch your premium basketball gaming application.",
  heroImage: "/hero_section_img.png",
  accentGradient: "from-orange-600 via-amber-500 to-red-600",
  accentGlow: "from-orange-500/10 via-amber-500/5 to-red-600/10",
  badgeBg: "bg-orange-50 border-orange-100 text-orange-700",
  primaryBtnBg: "bg-orange-600 hover:bg-orange-700 shadow-[0_10px_25px_rgba(249,115,22,0.2)]",
  stats: [
    { label: "Active Players", value: "4M+" },
    { label: "Data Latency", value: "<150ms" },
    { label: "Conversions", value: "22%" }
  ],
  features: {
    user: [
      {
        title: "Live Draft Interface",
        description: "Equip players with advanced tools for Snake, Auction, and Autopick drafts to compile their dream basketball squads.",
        iconName: "Users"
      },
      {
        title: "Real-time Roster Edits",
        description: "Allow users to make daily roster changes, place players on IR, and execute waivers instantly.",
        iconName: "RefreshCw"
      },
      {
        title: "Live Box Scores & Stats",
        description: "Detailed dashboard with real-time stats including points, rebounds, assists, blocks, steals, and turnovers.",
        iconName: "BarChart3"
      },
      {
        title: "Custom Matchups & Leagues",
        description: "Create private leagues, set custom matchups, schedule playoffs, and set unique entry fees.",
        iconName: "Trophy"
      },
      {
        title: "Secure Integrated Wallet",
        description: "Facilitate smooth payments, deposits, and bank withdrawals with secure and reliable checkout integrations.",
        iconName: "CreditCard"
      },
      {
        title: "Interactive Standing Tables",
        description: "Track division rankings, seasonal standings, playoff brackets, and manager win ratios.",
        iconName: "History"
      }
    ],
    admin: [
      {
        title: "Comprehensive User Control",
        description: "Monitor user activity, manage signups, verify profiles, and manage client balances.",
        iconName: "UserCheck"
      },
      {
        title: "Contest Setup & Scheduling",
        description: "Plan dynamic contests, organize head-to-head categories, define prize pools, and configure commission rates.",
        iconName: "Sliders"
      },
      {
        title: "Dynamic Salary Engine",
        description: "Automate calculation of player draft points/salaries based on historical performance data.",
        iconName: "Coins"
      },
      {
        title: "Match & Roster Operations",
        description: "Maintain accurate list of active, injured, or inactive players and update team matches.",
        iconName: "Calendar"
      },
      {
        title: "Business Reports & ROI",
        description: "Visualize platform revenue trends, active contest count, user cash distributions, and commission margins.",
        iconName: "TrendingUp"
      },
      {
        title: "Access Control & Security",
        description: "Define multi-level admin roles, set security limits, track unusual logins, and secure data storage.",
        iconName: "ShieldCheck"
      }
    ],
    advanced: [
      {
        title: "AI Projected Point Estimator",
        description: "Provide users with predictive points suggestions, optimal daily lineups, and player health warnings.",
        iconName: "Cpu"
      },
      {
        title: "Sportradar / Stats Perform API",
        description: "Direct hookups with premium sports databases for zero-delay live scores and stats updates.",
        iconName: "Globe"
      },
      {
        title: "Instant Push Notifications",
        description: "Alert users immediately when games kick off, when a player gets injured, or when a waiver request clears.",
        iconName: "Bell"
      },
      {
        title: "Referral & Bonus Program",
        description: "Incentivize signups using a secure bonus wallet, reward codes, and tier-based achievements.",
        iconName: "Gift"
      },
      {
        title: "Multi-Currency & Multi-Lingual",
        description: "Support international markets with global currencies, languages, and local payment methods.",
        iconName: "Languages"
      },
      {
        title: "High-Throughput Autoscaling",
        description: "Ensure the platform performs smoothly when thousands of matchups lock simultaneously before tip-off.",
        iconName: "Server"
      }
    ]
  },
  formats: [
    {
      title: "Salary Cap Fantasy",
      description: "Build a lineup of 8-10 players while staying below the salary cap threshold using player values.",
      badge: "Classic Standard"
    },
    {
      title: "Daily Matchups (DFS)",
      description: "Participate in quick single-day contests, pick the highest performing players, and win rewards."
    },
    {
      title: "Head-to-Head Points (H2H)",
      description: "Compete against one manager each week. Win is decided by the total fantasy points of players.",
      badge: "Highly Competitive"
    },
    {
      title: "Category/Rotisserie (Roto)",
      description: "Rank teams across major statistical categories (points, blocks, etc.) to compile cumulative season points."
    }
  ],
  monetization: [
    {
      title: "Platform Rake Fee",
      description: "Receive a fixed platform commission (usually 10% to 15%) from total contest cash prize pools.",
      iconName: "Percent"
    },
    {
      title: "Sponsored Leagues & Contests",
      description: "Allow corporate sponsors to host dedicated public leagues, with custom branding and prizes.",
      iconName: "Megaphone"
    },
    {
      title: "VIP Pro Analytics",
      description: "Charge a premium monthly tier to unlock advanced player data, line-up optimizers, and injury alerts.",
      iconName: "Crown"
    }
  ],
  process: [
    {
      title: "Scope Definition",
      description: "Define the core requirements, outline feature list, select sports API, and plan milestones."
    },
    {
      title: "Interactive Wireframes",
      description: "Design mockups, fluid UX flows, mobile draft layouts, and clean manager dashboards."
    },
    {
      title: "Core System Engineering",
      description: "Create scalable backend logic, secure payment systems, data processing systems, and draft engines."
    },
    {
      title: "API & Webhook Setups",
      description: "Integrate live basketball data feeds, SMS, push notifications, and payment gateways."
    },
    {
      title: "Rigorous QA & Testing",
      description: "Simulate concurrent drafts, execute load tests, perform security code audits, and eliminate bugs."
    },
    {
      title: "Deployment & Launch",
      description: "Deploy client apps to stores (Android and iOS) and host the web version on optimized clouds."
    },
    {
      title: "Updates & Support",
      description: "Ensure server stability, push performance updates, and deliver routine software improvements."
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
      items: ["AWS EC2 / ECS", "Sportradar / Stats Perform API", "Docker Containers", "Nginx Load Balancers"]
    }
  ],
  faqs: [
    {
      question: "How long does it take to build a fantasy basketball app?",
      answer: "A standard fantasy basketball application takes between 10 and 22 weeks depending on features like draft complexity, head-to-head categories, and API setups."
    },
    {
      question: "What leagues are supported by your basketball software?",
      answer: "We support the NBA, NCAA, EuroLeague, WNBA, and various national basketball leagues globally depending on your desired market."
    },
    {
      question: "Can we set up a custom scoring matrix for category-based leagues?",
      answer: "Yes, our admin panel allows complete customization of points for 3-pointers, points, assists, blocks, rebounds, steals, and negative points for turnovers."
    },
    {
      question: "What payment gateways are supported?",
      answer: "We integrate Razorpay, Stripe, PayPal, Authorize.Net, and local wallets/crypto options depending on your operational location."
    },
    {
      question: "Is your platform secure against hacking and collusive play?",
      answer: "Yes. Our platform uses JWT authentication, encrypted databases, and a fraud detection system that flags accounts sharing the same IPs, device IDs, or drafting behaviors."
    }
  ]
};
