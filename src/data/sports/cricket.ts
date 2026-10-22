import { SportConfig } from "@/types/sports";

export const cricketConfig: SportConfig = {
  id: "cricket",
  name: "Cricket",
  title: "Fantasy Cricket App Development",
  subtitle: "Custom & White-Label Cricket Platform",
  heroDescription:
    "We build fantasy cricket apps for Android, iOS, and web, either as a custom build or on top of our white-label base. Every app ships with a live ball-by-ball scoring engine, contest and leaderboard management, an admin panel, and optional AI player insights. For India, we set the app up as free-to-play or sponsor-funded so it stays within the Online Gaming Act, 2025.",
  heroImage: "/cricket-showcase.webp",
  accentGradient: "from-brand-indigo via-blue-600 to-brand-cyan",
  accentGlow: "from-brand-indigo/15 via-blue-600/5 to-brand-cyan/10",
  badgeBg: "bg-blue-50 border-blue-100 text-blue-700",
  primaryBtnBg:
    "bg-brand-indigo hover:bg-indigo-700 shadow-[0_10px_25px_rgba(16,120,248,0.2)]",
  stats: [
    { label: "Active Players", value: "5M+" },
    { label: "Matches Supported", value: "10,000+" },
    { label: "API Uptime", value: "99.99%" },
  ],
  features: {
    user: [
      {
        title: "Easy Registration & Login",
        description:
          "Provide users the option to sign up fast by means of email address, mobile number, or through social media with the help of secure registration and profile management.",
        iconName: "UserPlus",
      },
      {
        title: "Create Fantasy Teams",
        description:
          "Give users the ability to form balanced fantasy teams through the use of player credits and performance statistics.",
        iconName: "Users",
      },
      {
        title: "Join Multiple Contests",
        description:
          "Users will be able to play in public, private, head-to-head, and mega games depending on their preference and budget.",
        iconName: "Trophy",
      },
      {
        title: "Live Scores & Fantasy Points",
        description:
          "Provide real-time updates of matches, performances, and fantasy points calculations for exciting gaming experiences.",
        iconName: "Zap",
      },
      {
        title: "Secure Wallet Management",
        description:
          "Offer features like deposits, withdrawals, bonuses, and transaction history within an integrated, secure digital wallet that is secure.",
        iconName: "CreditCard",
      },
      {
        title: "Leaderboards & Match History",
        description:
          "Provide contest rankings, win history, and performance statistics for user motivation.",
        iconName: "History",
      },
    ],
    admin: [
      {
        title: "User Management",
        description:
          "Maintain user accounts, profile verification, activity monitoring, and management of account-related tasks from the central dashboard.",
        iconName: "UserCheck",
      },
      {
        title: "Contest Management",
        description:
          "Manage contests by creating, editing, scheduling, and setting entry fees and prize limits.",
        iconName: "Sliders",
      },
      {
        title: "Match & Player Management",
        description:
          "Easily and accurately update match scheduling, player data, scoring regulations, and contest settings.",
        iconName: "Calendar",
      },
      {
        title: "Wallet & Transaction Control",
        description:
          "Track deposits, withdrawal transactions, bonuses, commissions, and payments via a financial management module.",
        iconName: "Coins",
      },
      {
        title: "Reports & Business Analytics",
        description:
          "Get comprehensive reports of user base, income, contests, and overall system performance for making well-informed business decisions.",
        iconName: "TrendingUp",
      },
      {
        title: "Security & Access Control",
        description:
          "Secure your data through role-based authentication, fraud detection, user validation, and enhanced administrative security.",
        iconName: "ShieldCheck",
      },
    ],
    advanced: [
      {
        title: "Real-Time API Integration",
        description:
          "Embed trusted sports API services to provide live scores, players’ stats, schedules, and fantasy point updates instantly.",
        iconName: "Globe",
      },
      {
        title: "AI-Based Team Recommendations",
        description:
          "Provide intelligent recommendations for the players depending on their performance in recent matches and current match conditions.",
        iconName: "Cpu",
      },
      {
        title: "Push Notifications",
        description:
          "Instant notifications on match scheduling, contests, wins, promotions, and other important information from the platform.",
        iconName: "Bell",
      },
      {
        title: "Referral & Reward Program",
        description:
          "Grow your user base through rewards for referrals, loyalty programs, bonuses, and promotions for active users.",
        iconName: "Gift",
      },
      {
        title: "Multi-Language Support",
        description:
          "Provide the app in multiple languages to make it accessible to people from diverse regions.",
        iconName: "Languages",
      },
      {
        title: "Scalable Cloud Infrastructure",
        description:
          "Provide cloud-based infrastructure with scalability and uptime for optimal performance during high-traffic tournaments.",
        iconName: "Server",
      },
    ],
  },
  formats: [
    {
      title: "Classic Fantasy League",
      description:
        "Build a 11-player dream team including Batsmen, Bowlers, Wicket-keepers, and All-rounders before the match begins.",
      badge: "Most Popular",
    },
    {
      title: "Daily Fantasy Sports (DFS)",
      description:
        "Short contests built around a single match or a double-header, with points and rankings settled as soon as the match ends.",
    },
    {
      title: "Live Prediction Fantasy",
      description:
        "Interactive over-by-over or ball-by-ball predictions where players forecast runs, wickets, or boundaries in real-time.",
      badge: "Engagement Driver",
    },
    {
      title: "Draft Leagues",
      description:
        "Turn-based selection system where players take turns picking unique cricketers, creating an exclusive season-long roster.",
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
      title: "Sponsorships & Ads",
      description:
        "Display non-intrusive native ads, branded contests, and banner sponsorships from regional corporate partners.",
      iconName: "Megaphone",
    },
    {
      title: "VIP Passes & Subscriptions",
      description:
        "Offer a monthly subscription for ad-free play, premium player statistics, private league tools, and exclusive free-to-play tournaments.",
      iconName: "Crown",
    },
  ],
  process: [
    {
      title: "Requirement Analysis",
      description:
        "With an understanding of what your company needs, we will ensure the development of the best roadmap for your success.",
    },
    {
      title: "UI/UX Design",
      description:
        "Our design team develops intuitive and engaging interfaces to help make navigation easier and enhance usability for sustained engagement.",
    },
    {
      title: "App Architecture & Development",
      description:
        "Our developers develop an application for fantasy cricket with the latest technology and best practices of software development in mind.",
    },
    {
      title: "API & Third-Party Integration",
      description:
        "Our team includes live cricket API integration, payment gateway, SMS services, push notifications, analytics software, and wallet services for smooth functioning.",
    },
    {
      title: "Quality Assurance & Testing",
      description:
        "All functionalities are tested rigorously through functional tests, security tests, compatibility tests, and performance tests to make sure that there is no bug left in the app.",
    },
    {
      title: "Deployment & Launch",
      description:
        "After the testing phase, our team will launch your fantasy cricket application on Android, iOS, and web-based platforms.",
    },
    {
      title: "Ongoing Support & Maintenance",
      description:
        "The dedicated team keeps on updating, enhancing security, optimizing performance, fixing bugs, and implementing new features in the platform.",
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
        "Sportradar / EntitySport API",
        "Docker Containers",
        "Nginx Load Balancers",
      ],
    },
  ],
  faqs: [
    {
      question: "How much does Fantasy Cricket App Development cost?",
      answer:
        "Fantasy cricket app development cost falls in the range between about $10,000 to $50,000, considering all your requirements for your application. The price of a basic application is lower than that of an enterprise-level platform with additional capabilities. Please feel free to contact us for a personalized quote for your business needs.",
    },
    {
      question: "How long does Fantasy Cricket App Development take?",
      answer:
        "Development time varies depending on the complexity of the project and typically takes between 8 and 20 weeks. The time to develop the white-label solution is less compared to the customized fantasy cricket app that offers more complex functions.",
    },
    {
      question: "Can you build a Dream11-like app?",
      answer:
        "Yes. We can build an app with the same core flow as Dream11: match list, team builder with credits and roles, captain and vice-captain multipliers, live points, and leaderboards. It is your own brand and code, not a copy of Dream11, and we are not affiliated with Dream11.",
    },
    {
      question: "Do you provide white-label software?",
      answer:
        "Yes. We provide completely customizable White Label fantasy cricket software that allows you to set up your own platform within no time with your own branding and revenue model.",
    },
    {
      question: "Which payment gateways are supported?",
      answer:
        "We provide integration of payment gateways like Razorpay, PayU, Stripe, PayPal, Cashfree, PhonePe, Google Pay, UPI, and many more, depending upon your business needs.",
    },
    {
      question: "Do you provide maintenance and support?",
      answer:
        "Yes. Our team provides regular maintenance services, performance improvements, security enhancements, bug fixes, feature additions, and much more to keep your platform secured and updated.",
    },
    {
      question: "Can you build Android and iOS apps?",
      answer:
        "Yes. We build high-performance fantasy cricket apps for Android, iOS, and web platforms.",
    },
    {
      question: "Can I launch a real-money fantasy cricket app in India?",
      answer:
        "No. The Promotion and Regulation of Online Gaming Act, 2025 bans online money games in India, including paid fantasy contests, and big platforms like Dream11 have moved to free-to-play. For Indian users we build free-to-play apps that earn through ads, sponsorships, and subscriptions. Paid contest features are only enabled for markets where they are legal, and we recommend getting local legal advice before launch.",
    },
    {
      question: "Can I customize the scoring system?",
      answer:
        "Absolutely. We design custom fantasy cricket websites where you get to set the rules on how players earn points and compete against each other, depending on the model that suits your business needs.",
    },
  ],
};
