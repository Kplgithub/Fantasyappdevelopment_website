import { SportConfig } from "@/types/sports";

export const cricketConfig: SportConfig = {
  id: "cricket",
  name: "Cricket",
  title: "Fantasy Cricket App Development",
  subtitle: "World-Class Cricket Platform",
  heroDescription: "The fantasy cricket app development service helps organizations to create feature-filled fantasy gaming applications equipped with live game feeds, secure payment gateway, user-friendly interface, and efficient technology solutions. We build top-performing fantasy cricket apps for increasing user engagement and driving growth through a white-label application or a custom-built one.",
  heroImage: "/cricket-showcase.png",
  accentGradient: "from-brand-indigo via-blue-600 to-brand-cyan",
  accentGlow: "from-brand-indigo/15 via-blue-600/5 to-brand-cyan/10",
  badgeBg: "bg-blue-50 border-blue-100 text-blue-700",
  primaryBtnBg: "bg-brand-indigo hover:bg-indigo-700 shadow-[0_10px_25px_rgba(16,120,248,0.2)]",
  stats: [
    { label: "Active Players", value: "5M+" },
    { label: "Matches Supported", value: "10,000+" },
    { label: "API Uptime", value: "99.99%" }
  ],
  features: {
    user: [
      {
        title: "Easy Registration & Login",
        description: "Provide users the option to sign up fast by means of email address, mobile number, or through social media with the help of secure registration and profile management.",
        iconName: "UserPlus"
      },
      {
        title: "Create Fantasy Teams",
        description: "Give users the ability to form balanced fantasy teams through the use of player credits and performance statistics.",
        iconName: "Users"
      },
      {
        title: "Join Multiple Contests",
        description: "Users will be able to play in public, private, head-to-head, and mega games depending on their preference and budget.",
        iconName: "Trophy"
      },
      {
        title: "Live Scores & Fantasy Points",
        description: "Provide real-time updates of matches, performances, and fantasy points calculations for exciting gaming experiences.",
        iconName: "Zap"
      },
      {
        title: "Secure Wallet Management",
        description: "Offer features like deposits, withdrawals, bonuses, and transaction history within an integrated, secure digital wallet that is secure.",
        iconName: "CreditCard"
      },
      {
        title: "Leaderboards & Match History",
        description: "Provide contest rankings, win history, and performance statistics for user motivation.",
        iconName: "History"
      }
    ],
    admin: [
      {
        title: "User Management",
        description: "Maintain user accounts, profile verification, activity monitoring, and management of account-related tasks from the central dashboard.",
        iconName: "UserCheck"
      },
      {
        title: "Contest Management",
        description: "Manage contests by creating, editing, scheduling, and setting entry fees and prize limits.",
        iconName: "Sliders"
      },
      {
        title: "Match & Player Management",
        description: "Easily and accurately update match scheduling, player data, scoring regulations, and contest settings.",
        iconName: "Calendar"
      },
      {
        title: "Wallet & Transaction Control",
        description: "Track deposits, withdrawal transactions, bonuses, commissions, and payments via a financial management module.",
        iconName: "Coins"
      },
      {
        title: "Reports & Business Analytics",
        description: "Get comprehensive reports of user base, income, contests, and overall system performance for making well-informed business decisions.",
        iconName: "TrendingUp"
      },
      {
        title: "Security & Access Control",
        description: "Secure your data through role-based authentication, fraud detection, user validation, and enhanced administrative security.",
        iconName: "ShieldCheck"
      }
    ],
    advanced: [
      {
        title: "Real-Time API Integration",
        description: "Embed trusted sports API services to provide live scores, players’ stats, schedules, and fantasy point updates instantly.",
        iconName: "Globe"
      },
      {
        title: "AI-Based Team Recommendations",
        description: "Provide intelligent recommendations for the players depending on their performance in recent matches and current match conditions.",
        iconName: "Cpu"
      },
      {
        title: "Push Notifications",
        description: "Instant notifications on match scheduling, contests, wins, promotions, and other important information from the platform.",
        iconName: "Bell"
      },
      {
        title: "Referral & Reward Program",
        description: "Grow your user base through rewards for referrals, loyalty programs, bonuses, and promotions for active users.",
        iconName: "Gift"
      },
      {
        title: "Multi-Language Support",
        description: "Provide the app in multiple languages to make it accessible to people from diverse regions.",
        iconName: "Languages"
      },
      {
        title: "Scalable Cloud Infrastructure",
        description: "Provide cloud-based infrastructure with scalability and uptime for optimal performance during high-traffic tournaments.",
        iconName: "Server"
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
      title: "Requirement Analysis",
      description: "With an understanding of what your company needs, we will ensure the development of the best roadmap for your success."
    },
    {
      title: "UI/UX Design",
      description: "Our design team develops intuitive and engaging interfaces to help make navigation easier and enhance usability for sustained engagement."
    },
    {
      title: "App Architecture & Development",
      description: "Our developers develop an application for fantasy cricket with the latest technology and best practices of software development in mind."
    },
    {
      title: "API & Third-Party Integration",
      description: "We integrate live cricket APIs, payment gateways, SMS services, push notifications, analytics tools, and secure wallet functionality for seamless operations."
    },
    {
      title: "Quality Assurance & Testing",
      description: "Every feature undergoes comprehensive functional, security, compatibility, and performance testing to ensure a bug-free and reliable gaming experience."
    },
    {
      title: "Deployment & Launch",
      description: "After successful testing, we deploy your fantasy cricket application on Android, iOS, and web platforms with complete launch assistance."
    },
    {
      title: "Ongoing Support & Maintenance",
      description: "Our team continuously provides updates, security enhancements, performance optimization, bug fixes, and new feature implementations to keep your platform competitive."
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
      question: "How much does Fantasy Cricket App Development cost?",
      answer: "The Fantasy Cricket App Development Cost depends on your project requirements, features, supported platforms, third-party integrations, design complexity, and customization level. A basic application costs less than an enterprise-grade platform with advanced features. Contact us for a customized estimate based on your business goals."
    },
    {
      question: "How long does Fantasy Cricket App Development take?",
      answer: "The development timeline generally ranges from 8 to 20 weeks, depending on the project's complexity. A white-label solution can be launched much faster, while a custom fantasy cricket application with advanced functionality requires additional development and testing."
    },
    {
      question: "Can you build a Dream11-like app?",
      answer: "Yes. We develop feature-rich fantasy cricket platforms inspired by popular applications like Dream11 while creating a unique product with your own branding, features, user experience, and business model."
    },
    {
      question: "Do you provide white-label software?",
      answer: "Yes. We offer fully customizable White Label Fantasy Cricket Software that enables businesses to launch quickly with their own branding, features, and monetization strategy while reducing development time and overall investment."
    },
    {
      question: "Which payment gateways are supported?",
      answer: "We integrate secure payment gateways such as Razorpay, PayU, Stripe, PayPal, Cashfree, PhonePe, Google Pay, UPI, and other payment solutions based on your business requirements and target market."
    },
    {
      question: "Do you provide maintenance and support?",
      answer: "Yes. Our team offers ongoing maintenance, performance optimization, security updates, bug fixes, feature enhancements, and technical support to ensure your fantasy cricket platform remains secure, stable, and up to date."
    },
    {
      question: "Can you build Android and iOS apps?",
      answer: "Yes. We develop high-performance fantasy cricket applications for Android, iOS, and the web. We also provide cross-platform solutions that deliver a consistent user experience across multiple devices."
    },
    {
      question: "Can I customize the scoring system?",
      answer: "Yes. We develop fully customizable fantasy cricket platforms where you can define your own scoring rules, contest formats, bonus points, player credits, league settings, and reward structures according to your business model."
    }
  ]
};
