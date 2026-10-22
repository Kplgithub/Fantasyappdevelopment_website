import { SportConfig } from "@/types/sports";

export const kabaddiConfig: SportConfig = {
  id: "kabaddi",
  name: "Kabaddi",
  title: "Fantasy Kabaddi App Development",
  subtitle: "PKL-Ready Fantasy Platform",
  heroDescription:
    "We build fantasy kabaddi apps around how the sport is actually scored: raid points, bonus points, tackles, Super Raids, Super Tackles, and all-outs, fed live from Pro Kabaddi League (PKL) data. You get Android, iOS, and web apps plus an admin panel, set up as free-to-play for Indian users.",
  heroImage: "/kabaddi_hero_section.webp",
  accentGradient: "from-amber-500 via-orange-600 to-red-600",
  accentGlow: "from-amber-500/15 via-orange-600/5 to-red-600/10",
  badgeBg: "bg-amber-50 border-amber-100 text-amber-700",
  primaryBtnBg:
    "bg-amber-600 hover:bg-amber-700 shadow-[0_10px_25px_rgba(217,119,6,0.2)]",
  stats: [
    { label: "Active Players", value: "4M+" },
    { label: "Matches Supported", value: "5,000+" },
    { label: "API Uptime", value: "99.99%" },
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
          "Join head-to-head matches, public leagues, private contests with friends, and sponsored mega contests.",
        iconName: "Trophy",
      },
      {
        title: "Live Raid & Tackle Tracking",
        description:
          "Track real-time touch points, bonus points, Super Raids, Super Tackles, High 5s, and Super 10s live on the scoreboard.",
        iconName: "Zap",
      },
      {
        title: "Rewards & Points Wallet",
        description:
          "Track reward points, referral bonuses, subscription payments, and redemption history in one place. Paid entry and withdrawals are only enabled in markets where they are legal.",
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
          "Admin controls for user verification, account status, age checks, and role permissions.",
        iconName: "UserCheck",
      },
      {
        title: "Contest & Prize Controller",
        description:
          "Create and schedule contests, set team sizes and rules, define sponsor rewards, and scale contest sizes up or down.",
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
          "Dashboards for daily active users, contest fill rates, ad and subscription revenue, and retention by match.",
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
          "Integration with licensed sports data providers so raid-by-raid score updates reach users within seconds.",
        iconName: "Globe",
      },
      {
        title: "Smart Push Notifications",
        description:
          "Instant alerts for Starting 7 announcements, toss results, contest reminders, score updates, and reward notifications.",
        iconName: "Bell",
      },
      {
        title: "Referral & Loyalty Program",
        description:
          "Grow your user base with referral rewards, level milestones, and seasonal promotional vouchers.",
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
        "Short contests for a single Pro Kabaddi League match, with points and rankings settled right after the final whistle.",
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
      title: "Platform Fee (Where Paid Contests Are Legal)",
      description:
        "Outside India, in markets that permit paid fantasy contests, operators usually keep a 10% to 20% platform fee from each contest pool. In India, real-money contests are banned, so this model is switched off.",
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
        "Offer a monthly pass with ad-free play, advanced player analytics, and access to members-only tournaments.",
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
        "Our designers create clickable mobile and web prototypes so you can test the team builder and live scoring screens before any code is written.",
    },
    {
      title: "Core Platform Development",
      description:
        "Our engineers build the backend, the kabaddi scoring engine, contest management tools, and the database.",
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
        "We support Pro Kabaddi League (PKL), Super Kabaddi League, World Kabaddi Cup, Asian Games Kabaddi, and domestic tournament fixtures.",
    },
    {
      question: "How does the Fantasy Kabaddi scoring engine work?",
      answer:
        "Points are calculated in real-time for Touch Points (+8), Bonus Points (+2), Super Raids (+4 extra), Super Tackles (+8), High 5s (+10), Super 10s (+10), and deductions for Unsuccessful Raids (-2) or Yellow/Red Cards.",
    },
    {
      question: "Can you build a Dream11 / Vision11 clone app for Kabaddi?",
      answer:
        "Yes! We build feature-rich fantasy kabaddi platforms similar to Dream11, Vision11, or My11Circle with full customization for your brand identity and business rules.",
    },
    {
      question: "Can a fantasy kabaddi app run real-money contests in India?",
      answer:
        "No. Since the Promotion and Regulation of Online Gaming Act, 2025, paid fantasy contests are banned in India. We build kabaddi apps for Indian users as free-to-play, earning through sponsors, ads, and subscriptions. Paid contests can be enabled only for markets where they are legal, and you should confirm this with a local lawyer before launch.",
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
};
