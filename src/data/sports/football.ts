import { SportConfig } from "@/types/sports";

export const footballConfig: SportConfig = {
  id: "football",
  name: "Football",
  title: "Fantasy Football App Development",
  subtitle: "Enterprise-Grade Soccer Platform",
  heroDescription:
    "Building fantasy football apps means making lively, adaptable, and interesting fantasy game platforms where people pick virtual football teams, enter games, and compete using how real players do. As a top fantasy football app development company, Fantasy App Development offers made-to-order, smart AI, and ready-to-brand services with live data, safe payment methods, and easy-to-use designs. If you want to start a new business or grow your current sports site, our fantasy football app building services will help turn your idea into a money-making online business.",
  heroImage: "/hero-sports.png",
  accentGradient: "from-emerald-600 via-teal-500 to-indigo-600",
  accentGlow: "from-emerald-500/10 via-teal-500/5 to-indigo-600/10",
  badgeBg: "bg-emerald-50 border-emerald-100 text-emerald-700",
  primaryBtnBg:
    "bg-emerald-600 hover:bg-emerald-700 shadow-[0_10px_25px_rgba(16,185,129,0.2)]",
  stats: [
    { label: "Active Users", value: "8M+" },
    { label: "Leagues Covered", value: "50+" },
    { label: "Engine Latency", value: "<100ms" },
  ],
  features: {
    title: "Key Features of a Fantasy Football App",
    description:
      "A good fantasy football platform needs to be fun for users and have smart tools for running it, plus up-to-date technology. At Fantasy App Development, we make fantasy football apps full of useful things that make it easy to start a team, join games, manage money, and watch games live, while also giving those in charge full control of the platform. Our apps also include AI features, live football information, safe ways to pay, and cloud systems that can grow to provide a quick, safe, and smooth experience on Android, iOS, and the web.",
    advancedTabLabel: "AI & Smart Features",
    user: [
      {
        title: "Easy Registration & Login",
        description:
          "Allow users to register quickly using their email, mobile number, or social login while ensuring secure authentication and account verification.",
        iconName: "Users",
      },
      {
        title: "Create Fantasy Teams",
        description:
          "Let users build and manage fantasy football teams with real player data, budgets, formations, and transfer options.",
        iconName: "RefreshCw",
      },
      {
        title: "Join Public & Private Leagues",
        description:
          "Give users the chance to join public contests, invite friends to private leagues, and compete in customized tournaments.",
        iconName: "BarChart3",
      },
      {
        title: "Live Match Updates & Fantasy Points",
        description:
          "Show real-time football scores, player stats, live rankings, and automatically updated fantasy points during each match.",
        iconName: "Trophy",
      },
      {
        title: "Secure Wallet Management",
        description:
          "Enable deposits, withdrawals, bonuses, promotional rewards, and various payment methods through a secure in-app wallet.",
        iconName: "CreditCard",
      },
      {
        title: "Leaderboards & Match History",
        description:
          "Offer live rankings, contest history, winnings, performance reports, and detailed statistics to keep users engaged all season long.",
        iconName: "History",
      },
    ],
    admin: [
      {
        title: "User Management",
        description:
          "Manage user accounts, verify identities, track activity, set permissions, and handle support requests from a single admin dashboard.",
        iconName: "UserCheck",
      },
      {
        title: "Contest and League Management",
        description:
          "Create, edit, schedule, and manage both public and private contests with full control over the rules and prizes.",
        iconName: "Sliders",
      },
      {
        title: "Match and Player Management",
        description:
          "Keep player information, match schedules, live scores, team updates, and football statistics in sync using integrated sports APIs.",
        iconName: "Coins",
      },
      {
        title: "Wallet and Transaction Management",
        description:
          "Oversee payments, withdrawals, bonuses, commissions, refunds, and financial reports while ensuring secure transactions.",
        iconName: "Calendar",
      },
      {
        title: "Reports and Business Analytics",
        description:
          "Monitor user growth, contest participation, revenue, retention, and overall performance through detailed dashboards.",
        iconName: "TrendingUp",
      },
      {
        title: "Security and Access Control",
        description:
          "Safeguard the platform with role-based permissions, tools to prevent fraud, data encryption, and multi-layered authentication.",
        iconName: "ShieldCheck",
      },
    ],
    advanced: [
      {
        title: "AI Team Builder",
        description:
          "Suggest the best fantasy teams by using player stats, recent games, injuries, scheduled games, and computer learning programs.",
        iconName: "Cpu",
      },
      {
        title: "AI Match Predictions",
        description:
          "Create smart match predictions by using past performance, strategy study, player condition, and advanced AI programs.",
        iconName: "Globe",
      },
      {
        title: "AI Contest Recommendations",
        description:
          "Suggest contests based on what users like, how much money they want to spend, their past games, and how they play to get them more involved.",
        iconName: "Bell",
      },
      {
        title: "AI Chat Assistant ",
        description:
          "Give quick support, game advice, player details, and answers to common questions through a smart AI chatbot ready all day.",
        iconName: "Gift",
      },
      {
        title: "AI User Data Analysis",
        description:
          "Study how players act, how they use the app, how long they stay, and how they spend money to make ads and the app work better.",
        iconName: "Languages",
      },
      {
        title: "AI Fraud Detection",
        description:
          "Find strange actions, using many accounts, odd money transfers, and unfair play by using AI security systems.",
        iconName: "Server",
      },
    ],
  },
  formats: [
    {
      title: "Classic Fantasy League",
      description:
        "Build a 15-player squad (11 starters, 4 bench players) within a strict 100M budget, managing weekly free transfers.",
      badge: "Traditional",
    },
    {
      title: "Daily Fantasy Sports (DFS)",
      description:
        "Single-day or single-match contests with fast matchups, direct draft models, and quick payouts.",
    },
    {
      title: "Showdown / Captain Mode",
      description:
        "Create an 11-player lineup for a single game with a 1.5x points multiplier on the captain and no positional restrictions.",
      badge: "Highly Popular",
    },
    {
      title: "Ultimate Draft League",
      description:
        "Participate in head-to-head draft systems where each player is owned by only one manager in the league.",
    },
  ],
  monetization: [
    {
      title: "Contest Platform Fee",
      description:
        "Collect a fixed rake percentage (e.g. 12% to 18%) from the total cash prize pool of cash contests.",
      iconName: "Percent",
    },
    {
      title: "Native Banner & Event Ads",
      description:
        "Monetize screen spaces with sponsored contest names, dynamic displays, and custom sponsor matches.",
      iconName: "Megaphone",
    },
    {
      title: "Scout Advisor Premium Pass",
      description:
        "Offer monthly subscriptions for detailed analytical insights, AI recommendation services, and transfer planners.",
      iconName: "Crown",
    },
  ],
  process: [
    {
      title: "Requirement Scoping",
      description:
        "Establish project parameters, analyze target audiences, decide on features list, and draft development timelines.",
    },
    {
      title: "Stunning UI/UX Wireframing",
      description:
        "Formulate user journeys, screen wireframes, custom visual styles, and responsive layouts for draft rooms.",
    },
    {
      title: "Robust Core Development",
      description:
        "Design modular code logic, reliable database tables, robust transaction engines, and secure login modules.",
    },
    {
      title: "Sports Feed Integration",
      description:
        "Embed live statistics API webhooks, dynamic SMS services, secure payment processors, and push notification modules.",
    },
    {
      title: "Exhaustive Quality Checks",
      description:
        "Execute unit tests, vulnerability checks, load testing, and edge case simulations for flawless execution.",
    },
    {
      title: "Launch & Store Submission",
      description:
        "Publish your customized, responsive fantasy football platform on the Google Play Store, iOS App Store, and web hosting.",
    },
    {
      title: "Continuous Support & Upgrades",
      description:
        "Deliver system patches, database optimizations, visual adjustments, and security standard updates.",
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
        "Opta / Sportradar Football Feed API",
        "Docker Containers",
        "Nginx Load Balancers",
      ],
    },
  ],
  faqs: [
    {
      question: "What is the cost of developing a Fantasy Football app?",
      answer:
        "The development cost typically ranges between $15,000 and $55,000 depending on features (like live draft rooms, AI assistants, and coverage of global leagues). Contact our sales specialists for a detailed cost breakdown.",
    },
    {
      question: "Which football leagues can be covered in the app?",
      answer:
        "We support integrations for any professional football tournament worldwide, including the English Premier League (EPL), UEFA Champions League, La Liga, Serie A, Major League Soccer (MLS), Indian Super League (ISL), and FIFA tournaments.",
    },
    {
      question: "How do you handle real-time soccer stats and scoring?",
      answer:
        "We integrate professional sports API feeds like Opta, Sportradar, or EntitySport. These APIs feed raw match details directly into our point calculation module to update manager scores within seconds.",
    },
    {
      question: "Can we configure custom scoring matrices?",
      answer:
        "Absolutely. You can customize points assigned for goals, assists, clean sheets, yellow cards, shots on target, key passes, blocks, or penalty saves from the admin panel.",
    },
    {
      question: "Is the application scalable during high-traffic matchdays?",
      answer:
        "Yes. Our platforms utilize containerized AWS microservices and Redis caching. This structure allows the database to easily support millions of concurrent connections at match kick-off.",
    },
  ],
  benefits: {
    title: "Why Invest in Fantasy Football App Development?",
    subtitle:
      "Learn how starting a fantasy football app can create a highly profitable business model with multiple monetization channels and massive user engagement.",
    items: [
      {
        num: "01",
        title: "Fast-Growing Market",
        desc: "Fantasy football has become one of the world's fastest-growing digital sports businesses, drawing millions of dedicated players who join groups, contests, and year-long challenges. As big international football events like the FIFA World Cup, UEFA Champions League, Premier League, La Liga, and other important matches become more popular, companies have a big chance to join a fast-growing market by creating Fantasy Football Apps.",
        image: "/cricket-revenue.png",
      },
      {
        num: "02",
        title: "Diverse Monetization Channels",
        desc: "A well-made fantasy football service makes money in many ways, like from paid games, regular payments, special member access, ads, sponsorships, and buying things inside the app. Besides making money, fantasy football apps keep users coming back by offering unique experiences, live player numbers, instant scores, ways to connect with others, and exciting games.",
        image: "/cricket-ecosystem.png",
      },
      {
        num: "03",
        title: "Scalable Infrastructure & Support",
        desc: "At Fantasy App Development, we use our knowledge of the industry and new technologies to create safe, expandable, and AI-ready fantasy football services that can handle millions of users without slowing down. If you need a Fantasy Football App built just for you, a ready-made Fantasy Football Program, or high-quality Fantasy Football Software Development, our services are made to boost user involvement, smooth operations, and lasting company growth in the busy fantasy sports market.",
        image: "/cricket-scale.png",
      },
    ],
  },
  cloneApp: {
    title: "Build Apps Like Leading Fantasy Football Platforms",
    description:
      "Whether you are getting ready to start a fantasy football service that lasts all season or a daily fantasy sports app, our group helps you make something that can rival the best products out there. As a reliable Fantasy Football App Building Company, we make platforms that have many features, can grow, and use AI, all made to fit your business, your audience, and how you plan to make money. From special contest types and safe money storage to live player stats, AI tips, and smart controls for managers, we provide full Fantasy Football App Building Services that help companies start exciting and profitable fantasy game platforms.",
    clones: [
      {
        title: "Fantasy Premier League Clone",
        brand: "Fantasy Premier League (FPL)",
        desc: "Make a fantasy football platform with lots of features, based on Fantasy Premier League, with your own look, ways to manage leagues, player selection, live scoring, safe money storage, AI suggestions for teams, and deep analysis. Our solution gives users a smooth experience while letting you change scoring rules, contests, and ways to make money completely.",
        badgeText: "Season-Long Leader",
        features: [
          "Season-Long & Classic Leagues",
          "Live Point Scoring",
          "AI Lineup Assistant",
          "Custom Scoring Rules",
        ],
      },
      {
        title: "Sorare-like Fantasy App",
        brand: "Sorare",
        desc: "Make a new fantasy football game like Sorare that mixes playing the game with digital items, player cards, prizes, and talking with others. We make apps that can grow with safe payments, a place to trade players, smart advice about players, and fun ways for people to keep playing.",
        badgeText: "Digital Collectibles",
        features: [
          "Player Card Trading",
          "Digital Collectibles & Rewards",
          "Player Marketplace Hub",
          "Gamified Engagement",
        ],
      },
      {
        title: "Sleeper Fantasy App",
        brand: "Sleeper",
        desc: "Make a lively fantasy football app like Sleeper with talking in real-time, private games, special draft choices, player numbers, instant alerts, smart ideas, and good game running. Our answers aim to get people to play more and have an easy time on computers and phones.",
        badgeText: "Social Drafts",
        features: [
          "Real-Time Social Chat",
          "Custom Draft Modes",
          "Instant Push Alerts",
          "Private League Hubs",
        ],
      },
      {
        title: "FanTeam-style Platform",
        brand: "FanTeam",
        desc: "Create a fast fantasy football platform like FanTeam with daily games, games that last a season, safe ways to pay, scores that change live, programs to get friends to join, lists of top players, and expert tools for running things. We make fantasy sports games that can handle lots of people during big soccer events.",
        badgeText: "High-Pacing DFS",
        features: [
          "Daily Fantasy Contests",
          "Live Match Analytics",
          "Referral & Reward Engine",
          "High-Traffic Architecture",
        ],
      },
    ],
  },
  solutions: {
    title: "Fantasy Football App Development Solutions",
    description:
      "At Fantasy App Development, we provide complete Fantasy Football App Building Services for new businesses, sports groups, gaming companies, and large companies. If you need a fantasy football platform made just for you, a ready-made option, or a fantasy sports system using AI, our skilled builders create apps that can grow, are safe, and work very well, giving users great experiences.",
    items: [
      {
        title: "Custom Fantasy Football App Building",
        desc: "Our Custom Fantasy Football App Building services are for companies that need a special platform made to fit their ideas and business goals. We build apps full of features like custom game types, player selection, real-time scores, safe money handling, AI-driven suggestions, and detailed insights. Every solution is made to be able to grow, be safe, and work well, making sure your fantasy football platform can manage more users over time while offering a smooth gaming experience.",
        iconName: "Cpu",
        highlights: [
          "Custom Features",
          "Intuitive UX Design",
          "Real-Time Stats API",
          "Unlimited Scaling",
        ],
      },
      {
        title: "White Label Fantasy Football Software",
        desc: "Start your fantasy football business more quickly with our white label fantasy football software. Our solution, which you can change, has important parts like sign-up, contest handling, payment setup, live football details, leaderboards, friend programs, and manager tools. We change the system with your name, business rules, scoring method, and how you will make money, helping you use less time building and get to market fast.",
        iconName: "Layers",
        highlights: [
          "Plug-and-Play Launch",
          "Branded Logo & Colors",
          "Pre-Integrated API",
          "Cost-Efficient Setup",
        ],
      },
      {
        title: "Fantasy Football Website Development",
        desc: "Create a fast and adaptable fantasy football website that gives a good experience on computers, tablets, and phones. Our website solutions have live football numbers, smart player suggestions, safe logins, contest handling, payment system setup, and easy-to-use control panels. Every website is made to be fast, growable, good for search engines, and keep users interested to help your business grow over time.",
        iconName: "Globe",
        highlights: [
          "SEO Optimization",
          "Fast Page Loading",
          "Fully Responsive UI",
          "Secure Gateways",
        ],
      },
      {
        title: "Android & iOS Fantasy Football App Development",
        desc: "Expand your audience with mobile apps for both Android and iOS. We create user-friendly apps that include live match updates, fantasy point calculations, wallet management, push notifications, AI suggestions, and secure payment options. Our apps are fast, easy to use, and can handle many users, ensuring a good experience on all devices.",
        iconName: "Smartphone",
        highlights: [
          "Native iOS & Android",
          "Real-Time Push Alerts",
          "Highest Security",
          "Zero Latency Scores",
        ],
      },
      {
        title: "Cross-Platform Fantasy Football Apps",
        desc: "Save on development costs without losing quality by using our cross-platform services. We use modern tools like Flutter and React Native to build apps that work on different devices while performing like native apps. This method helps businesses launch quickly, makes maintenance easier, and provides a uniform experience on Android, iOS, and the web.",
        iconName: "Shuffle",
        highlights: [
          "Single Shared Codebase",
          "Fast Multi-Platform Launch",
          "Lower Development Cost",
          "Consistent UX/UI",
        ],
      },
      {
        title: "Enterprise Fantasy Football Solutions",
        desc: "Our advanced Fantasy Football software is designed for businesses that expect many users and large operations. We create cloud-based platforms that include AI analytics, strong security, real-time football data, automated contest management, scalable services, and business intelligence tools. These solutions can support millions of users and ensure excellent performance during major football events.",
        iconName: "Server",
        highlights: [
          "Enterprise AI Analytics",
          "Auto-Scalable Cloud",
          "High Traffic Ready",
          "Business Intelligence",
        ],
      },
    ],
  },
};
