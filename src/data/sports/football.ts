import { SportConfig } from "@/types/sports";

export const footballConfig: SportConfig = {
  id: "football",
  name: "Football",
  title: "Fantasy Football App Development",
  subtitle: "Enterprise-Grade Soccer Platform",
  heroDescription: "We specialize in developing cutting-edge fantasy football application development services to build customized platforms, featuring live football feeds, complex player drafting systems, secure payout mechanisms, and interactive community features. Deliver seamless season-long and daily fantasy experiences for leagues like EPL, La Liga, MLS, and FIFA tournaments.",
  heroImage: "/hero-sports.png",
  accentGradient: "from-emerald-600 via-teal-500 to-indigo-600",
  accentGlow: "from-emerald-500/10 via-teal-500/5 to-indigo-600/10",
  badgeBg: "bg-emerald-50 border-emerald-100 text-emerald-700",
  primaryBtnBg: "bg-emerald-600 hover:bg-emerald-700 shadow-[0_10px_25px_rgba(16,185,129,0.2)]",
  stats: [
    { label: "Active Users", value: "8M+" },
    { label: "Leagues Covered", value: "50+" },
    { label: "Engine Latency", value: "<100ms" }
  ],
  features: {
    user: [
      {
        title: "Dynamic Draft Room",
        description: "Engage users with live draft systems, including snake drafts, auction drafts, and auto-picks for assembling football squads.",
        iconName: "Users"
      },
      {
        title: "Real-time Substitution Window",
        description: "Allow managers to make quick mid-gameweek substitutions or tactical shifts using automated transfer mechanics.",
        iconName: "RefreshCw"
      },
      {
        title: "Live Match Statistics",
        description: "Detailed dashboard displaying passes, tackles, assists, goals, shots on target, and real-time points accumulation.",
        iconName: "BarChart3"
      },
      {
        title: "Private League Creation",
        description: "Enable users to create private mini-leagues with customized rules, entry points, and prize structures to play with friends.",
        iconName: "Trophy"
      },
      {
        title: "Comprehensive Wallet",
        description: "Support multiple deposit options, instant withdrawals, sign-up bonuses, and comprehensive billing records.",
        iconName: "CreditCard"
      },
      {
        title: "Interactive Leaderboards",
        description: "Interactive rankings, performance tracking over gameweeks, and comparison charts between managers.",
        iconName: "History"
      }
    ],
    admin: [
      {
        title: "User Management Dashboard",
        description: "Oversee player records, perform profile validation, handle bans, and review access levels.",
        iconName: "UserCheck"
      },
      {
        title: "Automated Contest Creator",
        description: "Schedule contests across global fixtures, define custom prize pools, rake commissions, and set player caps.",
        iconName: "Sliders"
      },
      {
        title: "Player Value & Roster Engine",
        description: "Dynamically adjust player credit values based on real-time form, demand, and injury reports.",
        iconName: "Coins"
      },
      {
        title: "API Data Feed Monitor",
        description: "Supervise live statistics feeds, sync scorecards, and resolve discrepancies quickly.",
        iconName: "Calendar"
      },
      {
        title: "Reports & Financial Analysis",
        description: "Generate deep analytical charts showing revenue, contest engagement, withdrawal velocities, and platform ROI.",
        iconName: "TrendingUp"
      },
      {
        title: "Fraud Prevention Module",
        description: "Monitor logins, track dual-account setups, detect collision strategies, and secure database parameters.",
        iconName: "ShieldCheck"
      }
    ],
    advanced: [
      {
        title: "Scout Assistant (AI Recommendations)",
        description: "Deploy an AI chatbot or smart recommender to advise users on captain picks, value transfers, and optimal lineups.",
        iconName: "Cpu"
      },
      {
        title: "Opta/Sportradar API Sync",
        description: "Deep integration with gold-standard sports data engines to ensure accurate, zero-latency statistics for global football.",
        iconName: "Globe"
      },
      {
        title: "Rich Push Notifications",
        description: "Send automated updates for goal alerts, lineup confirmations, transfer deadlines, and contest winners.",
        iconName: "Bell"
      },
      {
        title: "Gamified Referral Systems",
        description: "Boost active user signups using referral code rewards, achievement badges, and seasonal rewards.",
        iconName: "Gift"
      },
      {
        title: "Global Multi-Language Engine",
        description: "Support major football-loving countries with localized languages and currencies.",
        iconName: "Languages"
      },
      {
        title: "Elastic Cloud Infrastructure",
        description: "Auto-scalable microservices that handle sudden traffic spikes during major match times like the Champions League.",
        iconName: "Server"
      }
    ]
  },
  formats: [
    {
      title: "Classic Fantasy League",
      description: "Build a 15-player squad (11 starters, 4 bench players) within a strict 100M budget, managing weekly free transfers.",
      badge: "Traditional"
    },
    {
      title: "Daily Fantasy Sports (DFS)",
      description: "Single-day or single-match contests with fast matchups, direct draft models, and quick payouts."
    },
    {
      title: "Showdown / Captain Mode",
      description: "Create an 11-player lineup for a single game with a 1.5x points multiplier on the captain and no positional restrictions.",
      badge: "Highly Popular"
    },
    {
      title: "Ultimate Draft League",
      description: "Participate in head-to-head draft systems where each player is owned by only one manager in the league."
    }
  ],
  monetization: [
    {
      title: "Contest Platform Fee",
      description: "Collect a fixed rake percentage (e.g. 12% to 18%) from the total cash prize pool of cash contests.",
      iconName: "Percent"
    },
    {
      title: "Native Banner & Event Ads",
      description: "Monetize screen spaces with sponsored contest names, dynamic displays, and custom sponsor matches.",
      iconName: "Megaphone"
    },
    {
      title: "Scout Advisor Premium Pass",
      description: "Offer monthly subscriptions for detailed analytical insights, AI recommendation services, and transfer planners.",
      iconName: "Crown"
    }
  ],
  process: [
    {
      title: "Requirement Scoping",
      description: "Establish project parameters, analyze target audiences, decide on features list, and draft development timelines."
    },
    {
      title: "Stunning UI/UX Wireframing",
      description: "Formulate user journeys, screen wireframes, custom visual styles, and responsive layouts for draft rooms."
    },
    {
      title: "Robust Core Development",
      description: "Design modular code logic, reliable database tables, robust transaction engines, and secure login modules."
    },
    {
      title: "Sports Feed Integration",
      description: "Embed live statistics API webhooks, dynamic SMS services, secure payment processors, and push notification modules."
    },
    {
      title: "Exhaustive Quality Checks",
      description: "Execute unit tests, vulnerability checks, load testing, and edge case simulations for flawless execution."
    },
    {
      title: "Launch & Store Submission",
      description: "Publish your customized, responsive fantasy football platform on the Google Play Store, iOS App Store, and web hosting."
    },
    {
      title: "Continuous Support & Upgrades",
      description: "Deliver system patches, database optimizations, visual adjustments, and security standard updates."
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
      items: ["AWS EC2 / ECS", "Opta / Sportradar Football Feed API", "Docker Containers", "Nginx Load Balancers"]
    }
  ],
  faqs: [
    {
      question: "What is the cost of developing a Fantasy Football app?",
      answer: "The development cost typically ranges between $15,000 and $55,000 depending on features (like live draft rooms, AI assistants, and coverage of global leagues). Contact our sales specialists for a detailed cost breakdown."
    },
    {
      question: "Which football leagues can be covered in the app?",
      answer: "We support integrations for any professional football tournament worldwide, including the English Premier League (EPL), UEFA Champions League, La Liga, Serie A, Major League Soccer (MLS), Indian Super League (ISL), and FIFA tournaments."
    },
    {
      question: "How do you handle real-time soccer stats and scoring?",
      answer: "We integrate professional sports API feeds like Opta, Sportradar, or EntitySport. These APIs feed raw match details directly into our point calculation module to update manager scores within seconds."
    },
    {
      question: "Can we configure custom scoring matrices?",
      answer: "Absolutely. You can customize points assigned for goals, assists, clean sheets, yellow cards, shots on target, key passes, blocks, or penalty saves from the admin panel."
    },
    {
      question: "Is the application scalable during high-traffic matchdays?",
      answer: "Yes. Our platforms utilize containerized AWS microservices and Redis caching. This structure allows the database to easily support millions of concurrent connections at match kick-off."
    }
  ]
};
