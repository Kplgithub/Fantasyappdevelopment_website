import { SportConfig } from "@/types/sports";

export const kabaddiConfig: SportConfig = {
  id: "kabaddi",
  name: "Kabaddi",
  title: "Fantasy Kabaddi App Development",
  subtitle: "PKL-Ready Fantasy Platform",
  heroDescription:
    "Our custom fantasy kabaddi app development services enable businesses and sports entrepreneurs to launch feature-packed fantasy gaming platforms. Equipped with live Pro Kabaddi League (PKL) feeds, raiding & tackling scoring engines, secure digital wallets, and user-friendly mobile interfaces, we deliver top-tier fantasy kabaddi app solutions for maximum user engagement and business growth.",
  heroImage: "/kabaddi_hero_section.webp",
  accentGradient: "from-amber-500 via-orange-600 to-red-600",
  accentGlow: "from-amber-500/15 via-orange-600/5 to-red-600/10",
  badgeBg: "bg-amber-50 border-amber-100 text-amber-700",
  primaryBtnBg:
    "bg-amber-600 hover:bg-amber-700 shadow-[0_10px_25px_rgba(217,119,6,0.2)]",
  stats: [
    { label: "Active Players", value: "4M+" },
    { label: "Matches Supported", value: "5,000+" },
    { label: "API Uptime", value: "99.9%" },
  ],
  features: {
    user: [
      {
        title: "Easy Registration & Profile Creation",
        description:
          "Allow users to register quickly using mobile OTP, social accounts, or email with verified profile setup.",
        iconName: "UserPlus",
      },
      {
        title: "Build 7-Player Kabaddi Squads",
        description:
          "Select Raiders, Defenders, and All-Rounders within budget limits while selecting Captain & Vice-Captain for point multipliers.",
        iconName: "Users",
      },
      {
        title: "Multi-Contest Participation",
        description:
          "Join head-to-head matches, public leagues, private friends contests, and mega cash prize pools.",
        iconName: "Trophy",
      },
      {
        title: "Live Raid & Tackle Tracking",
        description:
          "Track real-time touch points, bonus points, Super Raids, Super Tackles, High 5s, and Super 10s live on the scoreboard.",
        iconName: "Zap",
      },
      {
        title: "Integrated Secure Wallet",
        description:
          "Instant deposit and withdrawal capabilities with multi-payment gateway support, referral bonus balances, and transaction history.",
        iconName: "CreditCard",
      },
      {
        title: "Leaderboards & Stats Log",
        description:
          "Review live match standings, historical contest rankings, points distribution, and player career logs.",
        iconName: "History",
      },
    ],
    admin: [
      {
        title: "User & KYC Management",
        description:
          "Comprehensive admin controls for user verification, account status monitoring, withdrawal approvals, and role permissions.",
        iconName: "UserCheck",
      },
      {
        title: "Contest & Prize Controller",
        description:
          "Easily create, customize, and manage contest entry fees, prize breakdowns, platform commission rakes, and contest dynamic scaling.",
        iconName: "Sliders",
      },
      {
        title: "Player & Squad Manager",
        description:
          "Configure player roles (Raiders, Right/Left Corner Defenders, All-Rounders), credits, starting 7 status, and injury updates.",
        iconName: "Coins",
      },
      {
        title: "Live Match Feed Engine",
        description:
          "Manage real-time PKL data feeds, monitor scoring rules validation, and override match point adjustments if needed.",
        iconName: "Calendar",
      },
      {
        title: "Financial Analytics & Reports",
        description:
          "Detailed dashboards showcasing total rake revenue, daily active user counts, contest fill rates, and transaction velocity.",
        iconName: "TrendingUp",
      },
      {
        title: "Anti-Fraud & Security System",
        description:
          "Advanced collusion prevention algorithms, duplicate account detection, SSL encryption, and secure database safeguards.",
        iconName: "ShieldCheck",
      },
    ],
    advanced: [
      {
        title: "AI-Powered Lineup Recommendations",
        description:
          "Intelligent algorithm providing player selection suggestions based on recent raid success rate, tackle accuracy, and match conditions.",
        iconName: "Cpu",
      },
      {
        title: "Real-Time PKL API Feeds",
        description:
          "Seamless integration with top sports data provider APIs for ultra-low latency score updates and instant play-by-play events.",
        iconName: "Globe",
      },
      {
        title: "Smart Push Notifications",
        description:
          "Instant alerts for Starting 7 announcements, toss results, contest reminders, score updates, and payout confirmations.",
        iconName: "Bell",
      },
      {
        title: "Referral & Loyalty Program",
        description:
          "Drive user acquisition with instant referral cash bonuses, level milestone rewards, and seasonal promotional vouchers.",
        iconName: "Gift",
      },
      {
        title: "Multi-Language Support",
        description:
          "Localize your platform in multiple regional languages (Hindi, English, Tamil, Telugu, Kannada, Marathi) to reach a wider fan base.",
        iconName: "Languages",
      },
      {
        title: "High-Concurrency Cloud Architecture",
        description:
          "Scalable cloud infrastructure designed to easily handle massive traffic surges during PKL playoffs and final matches.",
        iconName: "Server",
      },
    ],
  },
  formats: [
    {
      title: "Classic 7-Player Fantasy League",
      description:
        "Draft a balanced 7-player squad consisting of 1-3 Raiders, 2-4 Defenders, and 1-2 All-Rounders with Captain (2x) and Vice-Captain (1.5x) multipliers.",
      badge: "Most Popular",
    },
    {
      title: "Daily Fantasy Contests (DFS)",
      description:
        "Single-match fast contests for individual Pro Kabaddi League matches with instant payouts right after the final whistle.",
    },
    {
      title: "Live Raid-by-Raid Prediction",
      description:
        "Interactive real-time prediction mode where users guess outcomes of upcoming raids (Touch, Bonus, Super Raid, Empty Raid, Tackle).",
      badge: "High Engagement",
    },
    {
      title: "Private League Contests",
      description:
        "Custom private contests created by users to compete exclusively with friends, family, or co-workers using private entry codes.",
    },
  ],
  monetization: [
    {
      title: "Platform Rake Fee",
      description:
        "Earn consistent revenue by taking a fixed platform fee (typically 10% to 20%) from every contest entry cash pool.",
      iconName: "Percent",
    },
    {
      title: "Brand Sponsorships & Ads",
      description:
        "Partner with brands to host sponsored contests, custom team jerseys, banner advertisements, and video promotions.",
      iconName: "Megaphone",
    },
    {
      title: "VIP Membership Pass",
      description:
        "Offer monthly subscription passes granting zero entry fee access to select contests, advanced player analytics, and priority withdrawals.",
      iconName: "Crown",
    },
  ],
  process: [
    {
      title: "Requirement Gathering & Consultation",
      description:
        "We discuss your business objectives, target audience, preferred monetization models, and features to build a clear project roadmap.",
    },
    {
      title: "UI/UX & Wireframing",
      description:
        "Our design team creates responsive, user-friendly mobile and web interface prototypes tailored for seamless kabaddi fan navigation.",
    },
    {
      title: "Core Platform Development",
      description:
        "Our engineers build robust backend services, scoring engine modules, contest management tools, and secure transactional databases.",
    },
    {
      title: "API & Payment Gateway Integration",
      description:
        "Integration of live Pro Kabaddi League APIs, trusted payment gateways (Razorpay, Paytm, Cashfree, UPI), push notifications, and SMS.",
    },
    {
      title: "Rigorous QA & Security Testing",
      description:
        "Thorough functional, load, performance, and security penetration testing to guarantee smooth execution under heavy user traffic.",
    },
    {
      title: "Deployment & App Store Submission",
      description:
        "Publishing your fantasy kabaddi application on Google Play Store, Apple App Store, and configuring web server deployment.",
    },
    {
      title: "Ongoing Maintenance & Upgrades",
      description:
        "Continuous platform updates, server performance optimization, security monitoring, and feature enhancements after launch.",
    },
  ],
  techStack: [
    {
      category: "Frontend Mobile & Web",
      items: ["React Native", "Next.js", "Tailwind CSS", "Redux Toolkit", "Framer Motion"],
    },
    {
      category: "Backend Microservices",
      items: ["Node.js (NestJS)", "TypeScript", "Express.js", "WebSockets"],
    },
    {
      category: "Database & Caching",
      items: ["PostgreSQL", "Redis Cache", "MongoDB (Stats History)"],
    },
    {
      category: "Cloud & Sports Data Feeds",
      items: [
        "AWS EC2 / Lambda",
        "EntitySport / Sportradar PKL API",
        "Docker & Kubernetes",
        "Nginx Load Balancers",
      ],
    },
  ],
  faqs: [
    {
      question: "How much does Fantasy Kabaddi App Development cost?",
      answer:
        "The cost to develop a custom fantasy kabaddi app typically ranges between $10,000 and $45,000 depending on features, real-time API integrations, UI/UX complexity, and platform support (Android, iOS, Web). Contact us for a detailed custom estimate.",
    },
    {
      question: "Which Kabaddi leagues are supported?",
      answer:
        "We support the Pro Kabaddi League (PKL), the Kabaddi World Cup, Asian Games kabaddi, the Asian Kabaddi Championship, and domestic tournaments.",
    },
    {
      question: "How does the Fantasy Kabaddi scoring engine work?",
      answer:
        "Points are calculated in real time for raid touch points, bonus points, successful tackles, super raids, super tackles, Super 10s, High 5s and all-outs, with deductions for unsuccessful raids and green, yellow or red cards. Every point value can be changed from the admin panel.",
    },
    {
      question: "Can you build a Dream11 / Vision11 clone app for Kabaddi?",
      answer:
        "Yes! We build feature-rich fantasy kabaddi platforms similar to Dream11, Vision11, or My11Circle with full customization for your brand identity and business rules.",
    },
    {
      question: "Which payment gateways are supported?",
      answer:
        "We integrate leading payment systems including Razorpay, Paytm, Cashfree, PhonePe, UPI, Stripe, PayPal, and multi-currency digital wallets.",
    },
    {
      question: "Do you provide maintenance and technical support after launch?",
      answer:
        "Yes, we offer ongoing maintenance packages including 24/7 server uptime monitoring, bug fixes, security updates, and new feature additions.",
    },
  ],

  benefits: {
    title: "Why Invest in Fantasy Kabaddi App Development?",
    subtitle:
      "Kabaddi has a large and fast-growing fan base in India and South Asia, and fantasy kabaddi is still far less crowded than fantasy cricket.",
    items: [
      {
        num: "01",
        title: "A Growing, Less Crowded Market",
        desc: "The Pro Kabaddi League has turned kabaddi into one of India's most-watched sports leagues. Fantasy kabaddi has fewer dedicated platforms than cricket, which gives new businesses room to build a loyal user base around PKL seasons, international events, and domestic tournaments.",
        image: "/kabaddi_hero_section.webp",
      },
      {
        num: "02",
        title: "Fast Matches, High Engagement",
        desc: "A kabaddi match lasts about 40 minutes, and leagues often schedule several matches a day. Short matches mean quick contest results, frequent re-entry, and more sessions per user. Raid and tackle points change every few seconds, which keeps live scoring exciting.",
        image: "/hero_section_img.webp",
      },
      {
        num: "03",
        title: "Custom & Scalable Platforms",
        desc: "We build custom fantasy kabaddi apps and white-label fantasy kabaddi software with configurable raid and tackle scoring, live data feeds, secure wallets, and cloud infrastructure that handles peak traffic during big matches.",
        image: "/platform-scale.webp",
      },
    ],
  },
  cloneApp: {
    title: "Build Apps Like Leading Fantasy Kabaddi Platforms",
    description:
      "Most popular fantasy apps in India offer kabaddi alongside cricket. We help you launch a platform with the same proven formats, built under your own brand.",
    clones: [
      {
        title: "App Like Dream11 for Kabaddi",
        brand: "Dream11",
        desc: "A fantasy kabaddi platform with team creation, raider/defender/all-rounder roles, captain and vice-captain multipliers, contests, and instant winnings.",
        badgeText: "Market Leader",
        features: [
          "Raider, Defender & All-Rounder Roles",
          "Captain & Vice-Captain Points",
          "Mega & Private Contests",
          "Instant Withdrawals",
        ],
      },
      {
        title: "App Like My11Circle for Kabaddi",
        brand: "My11Circle",
        desc: "A kabaddi fantasy app with live scorecards, contest lobbies, referral rewards, and an easy team builder for new users.",
        badgeText: "Fast Growing",
        features: [
          "Live Match Scorecards",
          "Referral & Bonus System",
          "Simple Team Builder",
          "Secure Wallet",
        ],
      },
      {
        title: "App Like Vision11 for Kabaddi",
        brand: "Vision11",
        desc: "A multi-sport fantasy platform where kabaddi sits next to cricket and football, with shared wallets and cross-sport promotions.",
        badgeText: "Multi-Sport",
        features: [
          "Multi-Sport Wallet",
          "Cross-Sport Contests",
          "Promotions Engine",
          "Leaderboards",
        ],
      },
    ],
  },
  solutions: {
    badgeText: "Tailored Engineering",
    title: "Fantasy Kabaddi App Development Solutions",
    description:
      "We build fantasy kabaddi products for startups, sports businesses, and existing fantasy platforms that want to add kabaddi.",
    items: [
      {
        title: "Custom Fantasy Kabaddi App Development",
        desc: "A platform built around your business rules, with your own scoring, contest types, branding, and payment flows.",
        iconName: "Sliders",
        highlights: ["Custom Branding & UI", "Raid & Tackle Scoring", "Secure Wallets", "Advanced Analytics"],
      },
      {
        title: "White Label Fantasy Kabaddi Software",
        desc: "A ready-to-customize kabaddi fantasy product with contests, live data, wallets, KYC, and an admin panel for a quick launch.",
        iconName: "Zap",
        highlights: ["Rapid Market Launch", "Turnkey Admin Panel", "Live Sports Data API", "KYC & Compliance"],
      },
      {
        title: "Fantasy Kabaddi Website Development",
        desc: "Responsive fantasy kabaddi websites with live scores, player stats, team creation, and contest management.",
        iconName: "Globe",
        highlights: ["Responsive Design", "Fast Page Loading", "SEO-Ready Architecture", "Live Scores"],
      },
      {
        title: "Android & iOS Fantasy Kabaddi Apps",
        desc: "Native mobile apps with lineup alerts, live raid-by-raid scoring, and UPI-ready payments.",
        iconName: "Smartphone",
        highlights: ["Native Android & iOS", "Live Alerts", "UPI Payments", "Smooth Navigation"],
      },
      {
        title: "Cross-Platform Fantasy Kabaddi Apps",
        desc: "One Flutter or React Native codebase for Android and iOS, for faster releases and lower maintenance cost.",
        iconName: "Shuffle",
        highlights: ["Single Codebase", "Flutter & React Native", "Faster Time-to-Market", "Lower Maintenance"],
      },
      {
        title: "Add Kabaddi to Your Existing Platform",
        desc: "Already run a fantasy cricket or football app? We add kabaddi as a new sport with its own scoring engine, data feed, and contests.",
        iconName: "Building2",
        highlights: ["Plug-In Sport Module", "Shared Wallet & Users", "Kabaddi Data Feed", "Admin Controls"],
      },
    ],
  },
  tournaments: {
    description:
      "Our fantasy kabaddi apps cover the main professional, international, and domestic kabaddi competitions, with live scoring for every raid and tackle.",
    groups: [
      {
        category: "Professional Leagues",
        items: [{ name: "Pro Kabaddi League (PKL)", popular: true }],
      },
      {
        category: "International Events",
        items: [
          { name: "Kabaddi World Cup", popular: true },
          { name: "Asian Games Kabaddi", popular: true },
          { name: "Asian Kabaddi Championship", popular: false },
        ],
      },
      {
        category: "Domestic Tournaments",
        items: [
          { name: "Senior National Kabaddi Championship", popular: false },
          { name: "State & University Tournaments", popular: false },
        ],
      },
    ],
  },
};
