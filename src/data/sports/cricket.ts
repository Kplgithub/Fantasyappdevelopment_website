import { SportConfig } from "@/types/sports";

export const cricketConfig: SportConfig = {
  id: "cricket",
  name: "Cricket",
  title: "Fantasy Cricket App Development",
  subtitle: "World-Class Cricket Platform",
  heroDescription: "Capitalize on the global cricket fever with a highly secure, scalable, and custom-branded fantasy cricket app. Fully equipped to host IPL, BBL, ICC World Cups, and domestic leagues with instant real-time data integration.",
  heroImage: "/cricket-showcase.png",
  accentGradient: "from-emerald-600 via-teal-500 to-indigo-600",
  accentGlow: "from-emerald-500/15 via-teal-500/5 to-brand-indigo/10",
  badgeBg: "bg-emerald-50 border-emerald-100 text-emerald-700",
  primaryBtnBg: "bg-emerald-600 hover:bg-emerald-700 shadow-[0_10px_25px_rgba(16,185,129,0.2)]",
  stats: [
    { label: "Active Players", value: "5M+" },
    { label: "Matches Supported", value: "10,000+" },
    { label: "API Uptime", value: "99.99%" }
  ],
  features: {
    user: [
      {
        title: "Live Points Calculator",
        description: "Real-time ball-by-ball updates that automatically adjust user points as the live match progresses.",
        iconName: "Zap"
      },
      {
        title: "Custom Roster Builder",
        description: "Intelligent team creation screens with detailed player stats, credits constraints, and captain modifiers.",
        iconName: "Users"
      },
      {
        title: "Private & Public Contests",
        description: "Allow users to join public lobbies or create private contests to play with their friends via invitation codes.",
        iconName: "Trophy"
      },
      {
        title: "Multi-League Lobby",
        description: "Enable users to browse and participate in international tournaments (IPL, BBL, ICC World Cup, T20s, Test matches).",
        iconName: "Globe"
      },
      {
        title: "Secure Payment Gateway",
        description: "Integrate top regional payment systems for instant deposits, cash withdrawals, and secure transactions.",
        iconName: "CreditCard"
      }
    ],
    admin: [
      {
        title: "Real-Time Feed Manager",
        description: "Live API management console to track, override, or verify player stats, match schedules, and active rosters.",
        iconName: "Sliders"
      },
      {
        title: "Dynamic Prize Controller",
        description: "Distribute winnings automatically based on preset configurations, and manage entry fees and platform commission.",
        iconName: "Coins"
      },
      {
        title: "User & KYC Verification",
        description: "Perform manual or automated identity checks to ensure compliance with geographic regulations.",
        iconName: "ShieldCheck"
      },
      {
        title: "Analytics & Profit Reports",
        description: "Visual tracking of active contests, total deposits, active users, system logs, and profit margins.",
        iconName: "TrendingUp"
      }
    ]
  },
  formats: [
    {
      title: "Classic Fantasy League",
      description: "Build a 11-player dream team including Batsmen, Bowlers, Wicket-keepers, and All-rounders before the match begins.",
      badge: "Most Popular"
    },
    {
      title: "Daily Fantasy Sports (DFS)",
      description: "Fast-paced daily contests focusing on single matches or double-headers with immediate payouts upon match completion."
    },
    {
      title: "Live Prediction Fantasy",
      description: "Interactive over-by-over or ball-by-ball predictions where players forecast runs, wickets, or boundaries in real-time.",
      badge: "Engagement Driver"
    },
    {
      title: "Draft Leagues",
      description: "Turn-based selection system where players take turns picking unique cricketers, creating an exclusive season-long roster."
    }
  ],
  monetization: [
    {
      title: "Platform Fee (Rake)",
      description: "Charge a default platform commission percentage (ranging from 10% to 20%) from every contest cash pool.",
      iconName: "Percent"
    },
    {
      title: "Sponsorships & Ads",
      description: "Display non-intrusive native ads, branded contests, and banner sponsorships from regional corporate partners.",
      iconName: "Megaphone"
    },
    {
      title: "VIP Passes & Subscriptions",
      description: "Introduce monthly VIP tickets that grant free entry into selected cash leagues and unlock premium player statistics.",
      iconName: "Crown"
    }
  ],
  process: [
    {
      title: "Requirement Gathering & Analysis",
      description: "Collaborate with you to outline your cricket app goals, targeted leagues, geographic rules, and unique features."
    },
    {
      title: "UI/UX Prototype Design",
      description: "Design wireframes and clickable high-fidelity screens optimized for quick-action roster building and live-score viewing."
    },
    {
      title: "Development & Data Integration",
      description: "Write clean, robust code for the frontend client and high-performance backend, integrated with live sports APIs."
    },
    {
      title: "Quality Assurance & Testing",
      description: "Rigorous functional, stress, and security audits ensuring smooth handling of high traffic volumes during major tournaments."
    },
    {
      title: "Deployment & Play Store Launch",
      description: "Deploy backend instances and guide you through the process of publishing your Android/iOS app on Play Store and App Store."
    },
    {
      title: "Post-Launch Support & Updates",
      description: "Ongoing technical updates, feature additions, and scaling support as your active user base grows."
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
      items: ["AWS EC2 / ECS", "Sportradar / EntitySport API", "Docker Containers", "Nginx Load Balancers"]
    }
  ],
  faqs: [
    {
      question: "How does the points calculation system work in your fantasy cricket app?",
      answer: "Points are calculated dynamically based on player performance (runs scored, wickets taken, strike rates, economy rates, catches, run-outs, etc.). The system receives ball-by-ball data feeds from integrated sports API providers and updates user ranks in real-time."
    },
    {
      question: "Which live sports data APIs do you integrate?",
      answer: "We support integrations with industry-leading sports data API providers such as EntitySport, Sportradar, Roanuz, and CricketAPI. We can also integrate any custom API feed that you provide."
    },
    {
      question: "Can the platform handle high traffic spikes during major cricket matches like the IPL final?",
      answer: "Yes, our backend is architected using horizontal auto-scaling nodes, Redis caching layers, and database load balancing. This ensures the app can handle tens of thousands of concurrent requests and database operations per second during high-traffic matches."
    },
    {
      question: "What geographical laws and regulations apply to fantasy cricket apps?",
      answer: "In many countries (including India), fantasy sports are classified as 'Games of Skill', making them legally distinct from gambling. However, certain states have restrictions. We integrate geofencing APIs to block access from restricted regions, helping you remain compliant with local regulations."
    }
  ]
};
