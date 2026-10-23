import { SportConfig } from "@/types/sports";

export const hockeyConfig: SportConfig = {
  id: "hockey",
  name: "Hockey",
  title: "Fantasy Hockey App Development Company",
  subtitle: "NHL-Ready Fantasy Platform",
  heroDescription:
    "Fantasy hockey is becoming a fun part of fantasy sports, allowing sports fans to create virtual teams, choose players, enter contests, and compete based on how real players perform. At Fantasy App Development, we focus on creating fantasy hockey apps. We build safe and scalable platforms with many features for startups, sports groups, gaming companies, and large enterprises. Our services include real-time sports data, fantasy scoring systems, secure payment options, custom contests, easy-to-use designs, strong admin tools, and AI features to enhance the fantasy experience. Whether you want a custom fantasy hockey app, a fantasy hockey website, or a ready-to-use solution, our Fantasy Hockey App Development Services are designed for your needs.",
  heroImage: "/hockey-hero.webp",
  accentGradient: "from-sky-500 via-blue-600 to-indigo-600",
  accentGlow: "from-sky-500/10 via-blue-600/5 to-indigo-600/10",
  badgeBg: "bg-sky-50 border-sky-100 text-sky-700",
  primaryBtnBg:
    "bg-sky-600 hover:bg-sky-700 shadow-[0_10px_25px_rgba(14,165,233,0.2)]",
  stats: [
    { label: "Active Players", value: "3M+" },
    { label: "Updates", value: "Real-time" },
    { label: "API Uptime", value: "99.9%" },
  ],
  features: {
    title: "Key Features of a Fantasy Hockey App",
    description:
      "A successful Fantasy Hockey App needs more than just basic team creation and scoring. Users want real-time information, easy navigation, secure payments, fun contests, and accurate fantasy points. At the same time, administrators need full control over users, matches, contests, payments, and analytics. At Fantasy App Development, we combine these features with AI tools and technology that can grow to create complete Fantasy Hockey Software Development solutions for both web and mobile.",
    advancedTabLabel: "AI & Smart Features",
    user: [
      {
        title: "Easy Registration & Login",
        description:
          "Users can create accounts with their mobile numbers, email addresses, OTP verification, or social login. Safe authentication makes it easy to start using the service while keeping user accounts and personal information secure.",
        iconName: "UserCheck",
      },
      {
        title: "Create Fantasy Hockey Teams",
        description:
          "Users can select players, create multiple fantasy teams, manage their lineups, and make strategic decisions according to your customized scoring system and contest rules.",
        iconName: "Users",
      },
      {
        title: "Public & Private Contests",
        description:
          "Allow users to join public contests or set up private leagues with friends, teams, and communities. You can adjust the entry fees, prize amounts, and competition formats based on your business model.",
        iconName: "Trophy",
      },
      {
        title: "Live Scores & Fantasy Points",
        description:
          "Give real-time updates on the match, player stats, scoring events, and fantasy points that refresh automatically, so users can track how their team is doing during live games.",
        iconName: "BarChart3",
      },
      {
        title: "Secure Wallet Management",
        description:
          "Provide users with a secure wallet for managing deposits, withdrawals, contest entries, bonuses, rewards, and transaction history, using payment solutions that fit your target market.",
        iconName: "CreditCard",
      },
      {
        title: "Leaderboards & Match History",
        description:
          "Show live rankings, contest results, past performances, winnings, team history, and detailed player statistics to encourage users to join more contests.",
        iconName: "History",
      },
    ],
    admin: [
      {
        title: "User Management",
        description:
          "Manage user registrations, profiles, account verification, activity, permissions, support requests, and other user-related tasks from a central admin dashboard.",
        iconName: "UserCheck",
      },
      {
        title: "Contest Management",
        description:
          "Create and run contests with personalized entry fees, prize amounts, player limits, schedules, scoring rules, and participation requirements.",
        iconName: "Sliders",
      },
      {
        title: "Match & Player Management",
        description:
          "Manage teams, players, match schedules, player statistics, scoring events, and other sports information using hockey and sports APIs.",
        iconName: "Calendar",
      },
      {
        title: "Wallet & Transaction Management",
        description:
          "Track deposits, withdrawals, contest entries, bonuses, commissions, refunds, and transaction history using a centralized financial management system.",
        iconName: "Coins",
      },
      {
        title: "Reports & Business Analytics",
        description:
          "Monitor registrations, active users, contest participation, revenue, retention, transactions, and other important business metrics using clear analytics dashboards.",
        iconName: "TrendingUp",
      },
      {
        title: "Security & Access Control",
        description:
          "Make sure your platform is safe by using role-based permissions, secure logins, data encryption, monitoring for suspicious activities, and other security measures made for fantasy sports platforms.",
        iconName: "ShieldCheck",
      },
    ],
    advanced: [
      {
        title: "AI Fantasy Team Builder",
        description:
          "Look at player data and suggest possible fantasy team combinations based on how players perform, their current form, statistics, match conditions, and what users like.",
        iconName: "Cpu",
      },
      {
        title: "AI Player Performance Prediction",
        description:
          "Use machine learning and past data to give insights into player performance and find trends that can help users choose their fantasy players.",
        iconName: "TrendingUp",
      },
      {
        title: "AI Contest Recommendations",
        description:
          "Suggest suitable contests based on what users like, their past participation, budget for entering, and gameplay habits to make the experience more personal.",
        iconName: "Sparkles",
      },
      {
        title: "AI Chat Assistant",
        description:
          "Help users right away with questions about contests, platform features, player information, account issues, and general fantasy hockey questions using an AI chatbot.",
        iconName: "Bot",
      },
      {
        title: "AI User Analytics",
        description:
          "Examine user behavior, such as activity on the platform, participation in contests, engagement habits, how often they return, and other data to help businesses enhance their platform and marketing strategies.",
        iconName: "BarChart3",
      },
      {
        title: "AI Fraud Detection",
        description:
          "Detect unusual account behavior, suspicious transactions, misuse of bonuses, multiple accounts, and other possible fraud patterns using AI-based security systems.",
        iconName: "ShieldAlert",
      },
    ],
  },
  formats: [
    {
      title: "Salary Cap Fantasy",
      description:
        "Draft a roster of skaters and goalies while staying within a predefined salary threshold.",
      badge: "Most Common",
    },
    {
      title: "Daily Matchups (DFS)",
      description:
        "Quick single-night contests with fast drafting options and instant prize payments.",
    },
    {
      title: "Head-to-Head Points",
      description:
        "Weekly matchups where managers compete to score the highest points across designated matches.",
      badge: "Popular Format",
    },
    {
      title: "Keeper / Dynasty Leagues",
      description:
        "Retain a specific number of players from your squad to build long-term value over multiple seasons.",
    },
  ],
  monetization: [
    {
      title: "Paid Fantasy Contests",
      description:
        "Paid contests let users join by paying an entry fee, and the platform makes money through a set commission or service fee. Businesses can provide various contest types based on the entry fee, number of players, and prize options.",
      iconName: "Percent",
    },
    {
      title: "Premium Memberships",
      description:
        "Provide monthly or yearly membership options that include benefits like detailed player statistics, AI suggestions, special contests, personalized insights, an ad-free experience, and extra fantasy tools.",
      iconName: "Crown",
    },
    {
      title: "In-App Advertising",
      description:
        "Earn money from free users by using banner ads, sponsored content, rewarded videos, and other ad formats. This advertising can bring in extra income while still allowing users to access essential features.",
      iconName: "Tv",
    },
    {
      title: "Sponsorships & Brand Partnerships",
      description:
        "Work with sports brands, clothing companies, fitness businesses, sports groups, and event organizers to create sponsored contests, branded leagues, promotional campaigns, and other ways to team up.",
      iconName: "Megaphone",
    },
    {
      title: "Subscription-Based Fantasy Features",
      description:
        "Businesses can provide subscriptions that allow access to special analytics, in-depth player research, AI-generated information, lineup tools, historical statistics, and other unique fantasy features.",
      iconName: "Sparkles",
    },
    {
      title: "Referral & Loyalty Programs",
      description:
        "Reward users for bringing in new people, joining regularly, participating in contests, and staying engaged over time. A well-organized loyalty program can encourage users to keep coming back and help attract new users.",
      iconName: "Gift",
    },
    {
      title: "Merchandise & Fan Products",
      description:
        "A fantasy hockey platform can add a merchandise section for hockey jerseys, accessories, fan items, and branded products. This provides another way to make money and strengthens the relationship between the platform and its sports fans.",
      iconName: "ShoppingBag",
    },
  ],
  monetizationTitle: "Revenue Models of Fantasy Hockey Apps",
  monetizationDescription:
    "A fantasy hockey platform can make money in different ways, depending on its audience, competition style, and business plans. At Fantasy App Development, we assist businesses in creating flexible Fantasy Hockey Software that includes features for making money while keeping users engaged.",
  process: [
    {
      title: "Requirement Analysis & Planning",
      description:
        "We start by learning about your business model, target audience, preferred fantasy format, scoring rules, monetization strategy, necessary features, and technical needs. With this information, we create a development plan and outline the technology setup.",
    },
    {
      title: "UI/UX Design",
      description:
        "Our designers make wireframes, user journeys, and interactive interfaces for team creation, contest entry, player selection, wallet management, leaderboards, and live match tracking. The design aims for easy navigation and a fun fantasy sports experience.",
    },
    {
      title: "Fantasy Hockey App Development",
      description:
        "Our developers create the main platform that includes secure login, player management, team creation, contest management, fantasy scoring, wallets, notifications, leaderboards, and admin controls. We use flexible technologies to allow for future growth and new features.",
    },
    {
      title: "Sports API Integration",
      description:
        "We connect reliable sports data APIs to deliver live scores, player stats, team details, match schedules, game events, rankings, and other important information. We can also connect payment systems, SMS services, email systems, analytics tools, and notification services.",
    },
    {
      title: "AI Integration",
      description:
        "Our team can add AI features like an AI Fantasy Team Builder, player performance analysis, contest suggestions, predictive analytics, personalized notifications, AI chatbot help, and fraud detection. This will make the fantasy hockey experience smarter.",
    },
    {
      title: "Quality Assurance & Testing",
      description:
        "Before launching the application, we thoroughly test it for functionality, usability, security, API performance, payment processing, device compatibility, and load performance. This ensures a stable and reliable experience on all supported platforms.",
    },
    {
      title: "Deployment & Launch",
      description:
        "After we successfully test it, we launch the fantasy hockey application to the needed cloud setup, web environment, Google Play Store, and Apple App Store. Our team also helps with setting up and improving performance.",
    },
    {
      title: "Post-Launch Support & Maintenance",
      description:
        "Our support continues after the launch with technical monitoring, fixing bugs, updating security, improving performance, adding new features, maintaining APIs, and enhancing AI models. This keeps your Fantasy Hockey App reliable and adaptable as your business grows.",
    },
  ],
  processTitle: "Fantasy Hockey App Development Process",
  processDescription:
    "Our process for developing the Fantasy Hockey App includes business planning, modern technology, agile development, quality checks, and ongoing support. We use a clear method to make sure each app is safe, can grow easily, is easy to use, and meets the client's business goals.",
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
        "Sportradar Hockey Feed API",
        "Docker Containers",
        "Nginx Load Balancers",
      ],
    },
  ],
  faqs: [
    {
      question: "How much does Fantasy Hockey App Development cost?",
      answer:
        "The cost to develop a Fantasy Hockey App depends on its features, design complexity, number of platforms it supports, API integrations, AI capabilities, payment systems, and customization needs. A simple fantasy hockey app usually costs less than a highly customized app with advanced AI and analytics features. Contact us for a specific estimate for your project.",
    },
    {
      question: "How long does it take to develop a Fantasy Hockey App?",
      answer:
        "A typical Fantasy Hockey App can take about 8 to 20 weeks to develop. How long it takes depends on the number of features, the design needs, the integration of sports APIs, artificial intelligence functions, testing, and the deployment process.",
    },
    {
      question:
        "Can you build a Fantasy Hockey App for different hockey formats?",
      answer:
        "Yes. We can create fantasy platforms that match your specific hockey format, competition, audience, and the sports data you have. We can customize the scoring system, player categories, contests, and features to fit your business needs.",
    },
    {
      question: "Can you build an NHL Fantasy Hockey App?",
      answer:
        "Yes. We can build a fantasy hockey platform focused on the NHL that includes player selection, team management, live statistics, fantasy scoring, contests, leaderboards, notifications, and other features based on your needs and the data you can access.",
    },
    {
      question: "Can AI be integrated into a Fantasy Hockey App?",
      answer:
        "Yes. We can add AI features like an AI Fantasy Team Builder, player performance analysis, personalized recommendations, predictive analytics, intelligent chat support, contest suggestions, and AI tools to help detect fraud.",
    },
    {
      question: "Can you develop Android, iOS, and Web Fantasy Hockey Apps?",
      answer:
        "Yes. We create fantasy hockey applications for Android, iOS, and the web. Depending on what you need, we can use either native or cross-platform technologies to ensure a smooth experience on different devices.",
    },
    {
      question: "Can I customize the fantasy scoring system?",
      answer:
        "Yes. You can change the fantasy scoring system to match your favorite hockey style. You can set points for different player actions and statistics, as well as the contest rules, bonuses, penalties, and other scoring details.",
    },
    {
      question: "Do you provide post-launch support and maintenance?",
      answer:
        "Yes. Our ongoing support includes fixing bugs, updating security, maintaining the API, improving performance, adding new features, monitoring servers, providing technical help, and enhancing the AI model to keep your fantasy hockey platform current.",
    },
    {
      question: "Why should I choose Fantasy App Development?",
      answer:
        "Fantasy App Development offers complete services for creating Fantasy Hockey Apps. This includes custom development, ready-made solutions, AI integration, sports API integration, secure payment systems, scalable design, deployment, and ongoing support. We create flexible fantasy hockey platforms tailored to your business needs and future growth.",
    },
  ],
  benefits: {
    title: "Why Invest in Fantasy Hockey App Development?",
    subtitle:
      "Explore how launching a fantasy hockey app creates a profitable business model with multiple revenue streams and high fan engagement.",
    items: [
      {
        num: "01",
        title: "Growing Market & Fan Engagement",
        desc: "The increasing popularity of hockey and fantasy sports has opened up new chances for businesses to create their own fantasy hockey platforms. Fans can join daily contests, private leagues, long-season competitions, and personalized tournaments while keeping track of their favorite players and teams. A well-made Fantasy Hockey App can combine these experiences through live scores, player stats, fantasy points, leaderboards, notifications, and interactive contests.",
        image: "/hockey-fan-engagement.webp",
      },
      {
        num: "02",
        title: "Diverse Monetization Channels",
        desc: "Investing in Fantasy Hockey App Development also offers several ways to make money. Businesses can earn revenue from paid contests, entry fees, premium memberships, subscriptions, advertising, sponsorships, referral programs, and in-app purchases. With engaging features and flexible ways to make money, a fantasy hockey platform can appeal to both casual users and serious fantasy sports players.",
        image: "/hockey-monetization.webp",
      },
      {
        num: "03",
        title: "Custom & Scalable Solutions",
        desc: "At Fantasy App Development, we create Custom Fantasy Hockey Apps, Fantasy Hockey Software, and White Label Fantasy Hockey Software based on your business needs. Our platforms can support different hockey formats, customizable scoring rules, various contest types, real-time match data, secure wallets, payment options, and advanced analytics. We focus on building solutions that can grow with your user base and adapt to changing market demands.",
        image: "/hockey-custom-scalable.webp",
      },
    ],
  },
  cloneApp: {
    title: "Build Apps Like Leading Fantasy Hockey Platforms",
    description:
      "Businesses can make fun fantasy hockey platforms based on popular fantasy sports apps while using their own branding, features, scoring rules, and ways to make money. At Fantasy App Development, we create customized fantasy hockey solutions for businesses that want to provide daily contests, private leagues, season-long competitions, player drafts, live scoring, and interactive experiences. Our Fantasy Hockey App Development Services use modern technology, real-time sports data, AI, and adaptable designs to create platforms for various hockey fans and business needs.",
    clones: [
      {
        title: "NHL Fantasy Hockey Clone",
        brand: "NHL Fantasy",
        desc: "Create a detailed fantasy hockey platform inspired by NHL fantasy games. This platform will include player selection, team management, live statistics, fantasy points, league management, leaderboards, and real-time notifications. We can also adjust scoring rules, player categories, contests, branding, and monetization features to fit your needs.",
        badgeText: "Official Benchmark",
        features: [
          "Live NHL Statistics Feed",
          "Custom Scoring & Positions",
          "Dynamic Leaderboards",
          "Monetization & Branded Contests",
        ],
      },
      {
        title: "ESPN Fantasy Hockey Clone",
        brand: "ESPN Fantasy Hockey",
        desc: "Create a fantasy hockey platform similar to ESPN Fantasy that includes season-long leagues, player drafts, team management, rankings, trades, matchups, player statistics, notifications, and customizable league settings. Our solutions can be made for both web and mobile platforms with the ability to grow as needed.",
        badgeText: "Season-Long Standard",
        features: [
          "Live Player Draft Rooms",
          "Waiver Wire & Trade Engine",
          "Matchup Head-to-Head Scoring",
          "Scalable Cloud Architecture",
        ],
      },
      {
        title: "Yahoo Fantasy Hockey Clone",
        brand: "Yahoo Fantasy Hockey",
        desc: "Create a fantasy hockey platform inspired by Yahoo Fantasy that includes many features like public and private leagues, player rankings, live updates, customizable scoring, team management, contest options, and detailed performance analytics. We will tailor the platform to match your brand and business goals.",
        badgeText: "Highly Versatile",
        features: [
          "Public & Private Leagues",
          "Goalie vs Skater Scoring",
          "Performance Analytics",
          "Multi-Platform Support",
        ],
      },
      {
        title: "Sleeper Fantasy Hockey Clone",
        brand: "Sleeper Fantasy",
        desc: "Create a fun fantasy hockey app like Sleeper that allows private leagues, social interactions, live drafts, notifications, player insights, customizable competitions, and AI recommendations. We aim to build a community-focused fantasy experience.",
        badgeText: "Community-Focused",
        features: [
          "Interactive Social Chat",
          "AI Lineup Recommendations",
          "Fast-Paced Live Drafting",
          "Custom Contests & Alerts",
        ],
      },
    ],
  },
  aiSection: {
    badgeText: "AI Innovation",
    title: "AI-Powered Fantasy Hockey App Development",
    paragraphs: [
      "Artificial Intelligence is helping fantasy sports platforms by improving team selection, player analysis, recommendations, and platform management. Our AI Fantasy Hockey App Development solutions use technology like machine learning, predictive analytics, real-time sports data, and recommendation systems to create personalized fantasy experiences.",
      "AI can look at player performance, recent form, scoring records, assists, defensive contributions, match stats, team performance, injuries, schedules, and other important data to offer smart player insights and fantasy team suggestions. An AI Fantasy Team Builder can help users find the right players based on their contest format, budget, and past performance.",
      "AI can also enhance the business aspects of a fantasy hockey platform. Smart systems can examine user actions, suggest suitable contests, identify unusual activities, tailor notifications, automate customer support, and offer business insights. These abilities can help platform managers learn about user engagement and create more personalized experiences.",
      "With AI-powered fantasy hockey app development, companies can merge fantasy games with modern artificial intelligence to build large and engaging platforms. Whether you want to create a fantasy hockey app, a fantasy hockey website, a mobile application, or a full fantasy hockey software solution, we can include AI features based on your specific business needs.",
    ],
    image: "/ai-fantasy-hockey.webp",
    imageAlt:
      "AI lineup assistant for a fantasy hockey app showing player projections, goalie start risk alerts and projection vs actual points",
  },
  solutions: {
    badgeText: "Tailored Engineering",
    title: "Fantasy Hockey App Development Solutions",
    description:
      "At Fantasy App Development, we offer full services for creating Fantasy Hockey Apps for startups, sports businesses, gaming companies, and large enterprises. Whether you want a custom fantasy hockey platform, a ready-made solution, or AI features, our team builds secure and high-performing apps that fit your business needs. Our solutions can handle various formats, contest types, scoring systems, and ways to make money on both mobile and web platforms.",
    items: [
      {
        title: "Custom Fantasy Hockey App Development",
        desc: "Our Custom Fantasy Hockey App Development services are made for businesses that want full control over their fantasy platform. We create tailored apps with features like player selection, team management, live scores, fantasy points, contests, leaderboards, secure wallets, payment options, notifications, and advanced analytics. The platform can be adjusted to fit your branding, scoring rules, audience, contest types, and money-making strategy, while still being able to grow and perform well.",
        iconName: "Sliders",
        highlights: [
          "Custom Branding & UI",
          "Tailored Scoring Rules",
          "Secure Wallets & Gateways",
          "Advanced Analytics",
        ],
      },
      {
        title: "White Label Fantasy Hockey Software",
        desc: "Start your fantasy hockey business quickly with our White Label Fantasy Hockey Software. Our software is ready for you to customize and includes features like user registration, fantasy team management, contest creation, wallet management, payment integration, live sports data, leaderboards, notifications, and an advanced admin panel. We can customize the branding, appearance, scoring system, contest structure, and business rules to help you launch a professional fantasy hockey platform faster.",
        iconName: "Zap",
        highlights: [
          "Rapid Market Launch",
          "Turnkey Admin Control",
          "Live Sports Data API",
          "Custom Business Rules",
        ],
      },
      {
        title: "Fantasy Hockey Website Development",
        desc: "Create a Fantasy Hockey Website that is easy to use on computers, tablets, and mobile phones. Our web development services include live match updates, player statistics, managing fantasy teams, joining contests, secure login, payment options, leaderboards, and AI suggestions. We also emphasize website speed, the ability to grow, responsive design, and being friendly for search engines to help with long-term growth.",
        iconName: "Globe",
        highlights: [
          "Responsive Design",
          "Fast Page Loading",
          "SEO Optimized Architecture",
          "AI Recommendations",
        ],
      },
      {
        title: "Android & iOS Fantasy Hockey App Development",
        desc: "Connect with hockey fans on their mobile devices using our special Android and iOS apps. We create easy-to-use fantasy hockey apps that offer live scores, player updates, fantasy point calculations, team management, secure wallet systems, push notifications, and AI insights. Our apps are built for quick performance, easy navigation, and a smooth experience on various devices and screen sizes.",
        iconName: "Smartphone",
        highlights: [
          "Native Android & iOS",
          "Live Scores & Alerts",
          "Biometric Wallets",
          "Smooth Navigation",
        ],
      },
      {
        title: "Cross-Platform Fantasy Hockey Apps",
        desc: "Make it quicker to develop and easier to maintain with cross-platform Fantasy Hockey Mobile App Development. Using tools like Flutter and React Native, we can build apps that work on both Android and iOS, providing a similar user experience. Cross-platform development allows businesses to launch their fantasy hockey products effectively and keeps the design flexible for future updates.",
        iconName: "Shuffle",
        highlights: [
          "Single Shared Codebase",
          "Flutter & React Native",
          "Faster Time-to-Market",
          "Cost-Efficient Maintenance",
        ],
      },
      {
        title: "Enterprise Fantasy Hockey Solutions",
        desc: "Our high-quality Fantasy Hockey Software Development solutions are made for businesses that handle many users, different contests, and a lot of transactions. We create flexible platforms with real-time sports information, automatic contest management, AI-driven analytics, secure payment systems, advanced admin controls, and cloud-based design. These solutions are prepared to handle more activity during important hockey leagues, tournaments, and big matches.",
        iconName: "Building2",
        highlights: [
          "High-Volume Concurrency",
          "Cloud-Native Architecture",
          "Automated Contests",
          "Multi-Tier Security",
        ],
      },
    ],
  },
  whyChoose: {
    badgeText: "Why Choose Us",
    title: "Why Choose Fantasy App Development?",
    paragraphs: [
      "Choosing the right company to develop your Fantasy Hockey App is important for creating a safe, scalable, and interesting fantasy sports platform. At Fantasy App Development, we use modern technology, sports data, AI features, and industry-specific practices to make tailored fantasy hockey solutions for startups, sports businesses, gaming companies, and larger enterprises.",
      "Our team focuses on Custom Fantasy Hockey App Development, Fantasy Hockey Software Development, and White Label Fantasy Hockey Software. We create platforms with many features, including real-time sports data, adjustable scoring systems, contest management, secure wallet options, payment integration, player statistics, leaderboards, notifications, and advanced admin dashboards.",
      "We also include AI features like smart team suggestions, player performance reviews, personalized game ideas, predicting trends, analyzing user actions, and spotting fraud. These tools help businesses make fantasy experiences more engaging and tailored while gaining valuable insights into how their platform is doing.",
      "We offer complete Fantasy Hockey App Development Services, covering everything from business analysis and design to development, API integration, testing, launching, and maintenance. Our flexible architecture allows your platform to grow with your users and adjust to new leagues, competitions, features, and business needs.",
    ],
  },
};
