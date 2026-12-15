// Content for the six sport service pages (2026 redesign).
// Only use company figures confirmed elsewhere on the site
// (400+ clients, 35-person team, ~30 day white-label launch, 8–20 week custom builds).

import type { SportKey } from "@/data/site";

export interface SportPageContent {
  key: SportKey;
  path: string;
  name: string; // "Fantasy Cricket"
  sport: string; // "cricket"
  metaTitle: string;
  metaDesc: string;
  h1Lead: string;
  h1Accent: string;
  intro: string;
  hero: string;
  heroPos?: string;
  heroAlt: string;
  app: string;
  appAlt: string;
  answer: string; // answer-first summary for search and AI engines
  leagues: string[];
  formats: { t: string; d: string }[];
  features: { t: string; d: string }[];
  markets: { code: string; d: string }[];
  revenue: { t: string; d: string }[];
  faqs: { q: string; a: string }[];
  blogKeywords: string[];
}

const commonFaqs = (sport: string): { q: string; a: string }[] => [
  {
    q: `How much does it cost to build a fantasy ${sport} app?`,
    a: `It depends on the formats, platforms, markets and integrations you need. A white-label fantasy ${sport} app is the lowest-cost route because the core is ready; a custom platform costs more. Send us your brief and we reply with a written estimate within one business day.`,
  },
  {
    q: `How long does fantasy ${sport} app development take?`,
    a: `A white-label fantasy ${sport} app can go live in about 30 days. A custom platform usually takes 8 to 20 weeks, depending on scope.`,
  },
];

export const SPORT_PAGES: Record<SportKey, SportPageContent> = {
  cricket: {
    key: "cricket",
    path: "/services/fantasy-cricket-app-development",
    name: "Fantasy Cricket",
    sport: "cricket",
    metaTitle: "Fantasy Cricket App Development Company | Like Dream11",
    metaDesc:
      "Build a fantasy cricket app like Dream11 for India, the UK, Australia, the UAE and the US. T20, ODI and Test formats, live ball-by-ball scoring. Free estimate.",
    h1Lead: "Fantasy cricket apps,",
    h1Accent: "scored ball by ball.",
    intro:
      "We build fantasy cricket platforms for T20 leagues, international series and Test cricket, with live points that update every delivery. Launch a white-label app in about 30 days or a custom platform built around your brand.",
    hero: "/img/sports/cricket.webp",
    heroPos: "60% center",
    heroAlt: "Batter playing a shot during a cricket match",
    app: "/img/app/cricket.webp",
    appAlt: "Fan following live fantasy cricket points on a phone",
    answer:
      "Fantasy App Development builds custom and white-label fantasy cricket apps for Android, iOS and web. Our apps cover T20, ODI and Test formats with ball-by-ball scoring, team builders, contests, wallets and an admin panel, and can launch in about 30 days for clients in India, the UK, Australia, the UAE and the US.",
    leagues: ["International T20, ODI & Test", "IPL", "The Hundred", "Big Bash League", "ILT20", "SA20", "Caribbean Premier League", "Major League Cricket", "Domestic leagues"],
    formats: [
      { t: "Daily match contests", d: "Pick 11 players for a single match with captain and vice-captain multipliers." },
      { t: "Season-long leagues", d: "Season trades, transfers and standings across a full tournament." },
      { t: "Second-innings contests", d: "A fresh contest after the first innings, built for in-match engagement." },
      { t: "Head-to-head & private", d: "Friends, office and community leagues with invite codes." },
      { t: "Prediction & pick'em", d: "Toss, top scorer and result predictions for casual fans." },
      { t: "Free-to-play with rewards", d: "Sponsor-funded prizes and coins for markets where paid contests are not allowed." },
    ],
    features: [
      { t: "Ball-by-ball live points", d: "Scoring engine for runs, wickets, catches, strike rate and economy, from licensed data feeds." },
      { t: "Team builder", d: "Credit-based picks, role limits and lineup announcements with push alerts." },
      { t: "Contests & leaderboards", d: "Mega contests, small leagues, live ranks and instant winner calculation." },
      { t: "Wallet & payouts", d: "Multi-currency wallet, payment gateways and KYC where paid play is legal." },
      { t: "Community", d: "Chat, discussion and referrals that keep fans coming back every match." },
      { t: "Admin panel", d: "Manage matches, contests, users, payouts, fraud checks and reports in one console." },
    ],
    markets: [
      { code: "IN", d: "Free-to-play and rewards apps, compliant with the Online Gaming Act, 2025." },
      { code: "UK", d: "The Hundred, county cricket and international series for UK fans." },
      { code: "AU", d: "Big Bash and international summer schedules with local rules." },
      { code: "UAE", d: "ILT20 and Asia Cup audiences across the Gulf." },
      { code: "US", d: "Major League Cricket and the growing diaspora fan base." },
    ],
    revenue: [
      { t: "Contest entry fees", d: "Where paid fantasy is legal, a platform fee on each contest." },
      { t: "Sponsorship", d: "Brand-sponsored free contests and prize pools." },
      { t: "In-app ads", d: "Rewarded video and native placements for free-to-play apps." },
      { t: "Subscriptions", d: "Premium stats, AI team suggestions and ad-free play." },
    ],
    faqs: [
      ...commonFaqs("cricket"),
      { q: "Can you build a fantasy cricket app like Dream11?", a: "Yes. We build fantasy cricket apps with Dream11-style features, including team creation, contests, live scoring, wallets and an admin panel, under your own brand and design." },
      { q: "Is fantasy cricket legal in India?", a: "Real-money online games are banned in India under the Online Gaming Act, 2025. Fantasy cricket apps for Indian users are built as free-to-play or rewards-based games. Paid contests can be enabled in other markets where they are legal." },
      { q: "Which cricket data feed do you use?", a: "We integrate licensed cricket data providers for live scores and player stats, and choose the provider based on the leagues and budget you need." },
    ],
    blogKeywords: ["cricket", "dream11"],
  },

  football: {
    key: "football",
    path: "/services/fantasy-football-app-development",
    name: "Fantasy Football",
    sport: "football",
    metaTitle: "Fantasy Football App Development Company | Soccer & NFL",
    metaDesc:
      "Build a fantasy football app for soccer or NFL fans in the US, UK, UAE, Australia and India. FPL-style and DFS formats, live scoring, wallets. Free estimate.",
    h1Lead: "Fantasy football apps",
    h1Accent: "fans play every week.",
    intro:
      "Soccer or American football, season-long or daily, free-to-play or paid where legal. We build fantasy football platforms with live points, transfers and leagues that keep fans engaged from kick-off to the final whistle.",
    hero: "/img/sports/football.webp",
    heroAlt: "Football player holding a ball in a stadium",
    app: "/img/app/football.webp",
    appAlt: "Fan checking live fantasy football points on a phone at home",
    answer:
      "Fantasy App Development builds fantasy football apps for both soccer and NFL-style American football, on Android, iOS and web. Apps include FPL-style season leagues, daily fantasy contests, live scoring, transfers, wallets and an admin panel, for clients in the US, UK, UAE, Australia and India.",
    leagues: ["Premier League", "La Liga", "Serie A", "Bundesliga", "UEFA competitions", "MLS", "Saudi Pro League", "A-League", "NFL-style American football", "College football"],
    formats: [
      { t: "Season-long (FPL-style)", d: "Budget squads, weekly transfers, chips and gameweek deadlines." },
      { t: "Daily fantasy (DFS)", d: "Single-slate contests with salary caps for US-style players." },
      { t: "Draft & dynasty leagues", d: "Snake drafts, keepers and trades for NFL-style leagues." },
      { t: "Best ball", d: "Draft once and let the scoring engine pick the best lineup each week." },
      { t: "Pick'em & predictor", d: "Score predictions and survivor pools for casual fans." },
      { t: "Head-to-head & private", d: "Weekly matchups and private leagues with friends." },
    ],
    features: [
      { t: "Live match scoring", d: "Goals, assists, clean sheets, yards and touchdowns, scored from licensed data in real time." },
      { t: "Transfers & waivers", d: "Transfer windows, waiver wire and trade approvals built in." },
      { t: "Leagues & cups", d: "Classic, head-to-head and cup formats with automated standings." },
      { t: "Wallet & payments", d: "Global payment gateways and payouts where paid contests are allowed." },
      { t: "Compliance", d: "Age checks, geolocation and responsible-gaming tools per market." },
      { t: "Admin & analytics", d: "Fixtures, contests, users, payouts and engagement reports in one console." },
    ],
    markets: [
      { code: "US", d: "NFL-style DFS, season-long and best ball with state geofencing." },
      { code: "UK", d: "FPL-style soccer leagues and free-to-play prize games." },
      { code: "UAE", d: "Premier League and Saudi Pro League fans across the Gulf." },
      { code: "AU", d: "A-League and European soccer leagues, plus footy tipping." },
      { code: "IN", d: "Free-to-play soccer fantasy with rewards and sponsors." },
    ],
    revenue: [
      { t: "Contest fees", d: "Platform fee on paid contests where legal." },
      { t: "Premium membership", d: "Advanced stats, projections and ad-free play." },
      { t: "Sponsorship", d: "Branded leagues and sponsored prize pools." },
      { t: "Advertising", d: "Native and rewarded ads for free-to-play apps." },
    ],
    faqs: [
      ...commonFaqs("football"),
      { q: "Do you build fantasy apps for soccer and the NFL?", a: "Yes. We build both soccer (association football) and American football fantasy apps, with scoring rules and formats set up for each sport." },
      { q: "Can you build an app like Fantasy Premier League or Sleeper?", a: "Yes. We build season-long leagues with transfers and gameweeks like FPL, and draft, dynasty and best ball leagues like Sleeper, under your own brand." },
      { q: "Is paid fantasy football legal in the US?", a: "Daily fantasy sports is legal in many US states but restricted or regulated in others. We add geolocation and age checks so paid contests only run where they are allowed." },
    ],
    blogKeywords: ["football", "fpl", "nfl", "soccer"],
  },

  basketball: {
    key: "basketball",
    path: "/services/fantasy-basketball-app-development",
    name: "Fantasy Basketball",
    sport: "basketball",
    metaTitle: "Fantasy Basketball App Development Company | NBA-Style",
    metaDesc:
      "Build an NBA-style fantasy basketball app for the US, UK, UAE, Australia and India. Daily fantasy, best ball, pick'em and live stat scoring. Free estimate.",
    h1Lead: "Fantasy basketball apps,",
    h1Accent: "fast as the game.",
    intro:
      "Basketball moves fast, so your app has to keep up. We build NBA-style fantasy basketball platforms with live stat scoring, nightly slates, best ball and pick'em, ready for a full season of games.",
    hero: "/img/sports/basketball.webp",
    heroAlt: "Basketball hoop under arena lights",
    app: "/img/app/basketball.webp",
    appAlt: "User holding a phone showing live fantasy basketball points",
    answer:
      "Fantasy App Development builds fantasy basketball apps for NBA-style and international leagues on Android, iOS and web. Apps include daily fantasy slates, season-long and best ball leagues, player pick'em, live stat scoring, wallets and an admin panel, for clients in the US, UK, UAE, Australia and India.",
    leagues: ["NBA-style pro basketball", "WNBA-style leagues", "EuroLeague", "NBL Australia", "College basketball", "FIBA tournaments", "Local and corporate leagues"],
    formats: [
      { t: "Nightly daily fantasy", d: "Salary-cap contests on each night's slate of games." },
      { t: "Season-long H2H & roto", d: "Categories, points and rotisserie scoring over a full season." },
      { t: "Best ball", d: "Draft a roster and let the engine score the best lineup." },
      { t: "Player pick'em", d: "More or less picks on player stats for quick games." },
      { t: "Tournament brackets", d: "Bracket challenges for playoffs and college tournaments." },
      { t: "Private leagues", d: "Friends and office leagues with custom scoring." },
    ],
    features: [
      { t: "Live stat scoring", d: "Points, rebounds, assists, steals, blocks and turnovers scored in real time." },
      { t: "Injury & lineup alerts", d: "Push alerts for late scratches and starting lineups." },
      { t: "Player projections", d: "Stats and AI insights to help users set lineups." },
      { t: "Contests & leaderboards", d: "Large-field tournaments, 50/50s and head-to-head." },
      { t: "Compliance", d: "State geolocation, KYC and age checks where required." },
      { t: "Admin & analytics", d: "Slates, contests, users and payouts in one console." },
    ],
    markets: [
      { code: "US", d: "NBA-style DFS, pick'em and season leagues with state compliance." },
      { code: "UK", d: "Free-to-play basketball contests and EuroLeague coverage." },
      { code: "UAE", d: "Growing basketball audiences, free-to-play and sponsored." },
      { code: "AU", d: "NBL and NBA-style fantasy for Australian fans." },
      { code: "IN", d: "Free-to-play basketball fantasy with rewards." },
    ],
    revenue: [
      { t: "Contest fees", d: "Platform fees on paid slates where legal." },
      { t: "Premium tools", d: "Projections, optimizers and research subscriptions." },
      { t: "Sponsorship", d: "Sponsored contests and branded leagues." },
      { t: "Advertising", d: "Native and rewarded ads for free play." },
    ],
    faqs: [
      ...commonFaqs("basketball"),
      { q: "Can you build an NBA-style fantasy basketball app?", a: "Yes. We build NBA-style fantasy basketball apps with daily slates, season-long leagues, best ball and pick'em, scored from licensed basketball data feeds." },
      { q: "Do you support pick'em games?", a: "Yes. We build more-or-less player pick'em games, with geolocation and compliance checks for markets where they are regulated." },
      { q: "Can users play on web and mobile?", a: "Yes. We build native Android and iOS apps plus a web app, all running on the same accounts, contests and wallet." },
    ],
    blogKeywords: ["basketball", "nba"],
  },

  baseball: {
    key: "baseball",
    path: "/services/fantasy-baseball-app-development",
    name: "Fantasy Baseball",
    sport: "baseball",
    metaTitle: "Fantasy Baseball App Development Company | MLB-Style",
    metaDesc:
      "Build an MLB-style fantasy baseball app with daily fantasy, rotisserie and season leagues. Live pitch-by-pitch scoring for the US and global fans. Free estimate.",
    h1Lead: "Fantasy baseball apps,",
    h1Accent: "every pitch counts.",
    intro:
      "A 162-game season needs an app fans open every day. We build MLB-style fantasy baseball platforms with daily slates, rotisserie and points leagues, and live scoring that updates with every at-bat.",
    hero: "/img/sports/baseball.webp",
    heroPos: "45% center",
    heroAlt: "Baseball batter ready at the plate",
    app: "/img/app/baseball.webp",
    appAlt: "Phone showing live fantasy baseball scores held in hand",
    answer:
      "Fantasy App Development builds MLB-style fantasy baseball apps for Android, iOS and web. Apps include daily fantasy slates, rotisserie, points and head-to-head season leagues, live at-bat scoring, waivers, wallets and an admin panel, mainly for US clients and fans worldwide.",
    leagues: ["MLB-style pro baseball", "Minor league baseball", "Nippon Professional Baseball", "KBO League", "College baseball", "World Baseball Classic"],
    formats: [
      { t: "Daily fantasy slates", d: "Salary-cap lineups for each day's games." },
      { t: "Rotisserie (roto)", d: "Classic 5x5 categories over the full season." },
      { t: "Points leagues", d: "Custom points for hitters and pitchers." },
      { t: "Head-to-head", d: "Weekly matchups by category or points." },
      { t: "Best ball", d: "Draft-only leagues with automatic lineups." },
      { t: "Pick'em", d: "Strikeout, hit and home run picks for quick play." },
    ],
    features: [
      { t: "Live at-bat scoring", d: "Hits, runs, RBIs, home runs, strikeouts and saves scored live." },
      { t: "Probable pitchers", d: "Starting pitchers, lineups and weather alerts." },
      { t: "Waivers & trades", d: "FAAB bidding, waivers and trade review." },
      { t: "Contests & leaderboards", d: "Daily tournaments, 50/50s and season standings." },
      { t: "Compliance", d: "Geolocation and age checks for US state rules." },
      { t: "Admin & analytics", d: "Slates, contests, users and payouts in one console." },
    ],
    markets: [
      { code: "US", d: "MLB-style DFS and season-long leagues with state compliance." },
      { code: "UK", d: "Free-to-play baseball games for international fans." },
      { code: "UAE", d: "Sponsored and free-to-play contests." },
      { code: "AU", d: "Fans following US and Asian leagues." },
      { code: "IN", d: "Free-to-play formats for new audiences." },
    ],
    revenue: [
      { t: "Contest fees", d: "Platform fees on paid daily slates where legal." },
      { t: "League dues tools", d: "Commissioner tools and premium league features." },
      { t: "Subscriptions", d: "Projections, rankings and research content." },
      { t: "Advertising", d: "Sponsorship and native ads for free play." },
    ],
    faqs: [
      ...commonFaqs("baseball"),
      { q: "Can you build an MLB-style fantasy baseball app?", a: "Yes. We build MLB-style fantasy baseball apps with daily fantasy, rotisserie, points and head-to-head leagues, scored from licensed baseball data feeds." },
      { q: "Do you support rotisserie scoring?", a: "Yes. Our scoring engine supports 5x5 and custom rotisserie categories, points leagues and head-to-head formats." },
      { q: "Can you add other baseball leagues?", a: "Yes. Besides US pro baseball we can add leagues such as NPB and KBO where licensed data is available." },
    ],
    blogKeywords: ["baseball", "mlb"],
  },

  hockey: {
    key: "hockey",
    path: "/services/fantasy-hockey-app-development",
    name: "Fantasy Hockey",
    sport: "hockey",
    metaTitle: "Fantasy Hockey App Development Company | NHL-Style Apps",
    metaDesc:
      "Build an NHL-style fantasy hockey app for the US, Canada, UK and beyond. Daily slates, season leagues and live goal alerts. White-label or custom. Free estimate.",
    h1Lead: "Fantasy hockey apps,",
    h1Accent: "live on every shift.",
    intro:
      "Goals come fast in hockey, and fans want to know right away. We build NHL-style fantasy hockey platforms with nightly slates, season leagues and live goal alerts that keep players glued to every period.",
    hero: "/img/sports/hockey.webp",
    heroAlt: "Ice hockey players battling for the puck",
    app: "/img/app/hockey.webp",
    appAlt: "Phone showing live fantasy hockey scores on a city street at night",
    answer:
      "Fantasy App Development builds NHL-style fantasy hockey apps for Android, iOS and web. Apps include nightly daily fantasy slates, season-long and head-to-head leagues, live goal and assist scoring, goalie stats, wallets and an admin panel, for clients in the US, Canada, the UK and worldwide.",
    leagues: ["NHL-style pro hockey", "AHL", "KHL", "SHL & Liiga", "IIHF World Championship", "College hockey", "Field hockey leagues on request"],
    formats: [
      { t: "Nightly daily fantasy", d: "Salary-cap contests on each night's games." },
      { t: "Season-long leagues", d: "Categories or points across the full season." },
      { t: "Head-to-head", d: "Weekly matchups with live score tracking." },
      { t: "Best ball", d: "Draft once, automatic best lineups." },
      { t: "Pick'em", d: "Goal scorer and shots-on-goal picks." },
      { t: "Private leagues", d: "Friends and office leagues with custom rules." },
    ],
    features: [
      { t: "Live goal alerts", d: "Goals, assists, shots, hits, blocks and saves scored in real time." },
      { t: "Goalie tracking", d: "Starting goalie confirmations and save stats." },
      { t: "Line combinations", d: "Power-play units and line changes for smarter picks." },
      { t: "Contests & leaderboards", d: "Tournaments, 50/50s and season standings." },
      { t: "Compliance", d: "Geolocation and age checks for each state and province." },
      { t: "Admin & analytics", d: "Slates, contests, users and payouts in one console." },
    ],
    markets: [
      { code: "US", d: "NHL-style DFS and season leagues with state compliance." },
      { code: "UK", d: "Elite League and international hockey fans." },
      { code: "UAE", d: "Free-to-play and sponsored contests." },
      { code: "AU", d: "Ice and field hockey fantasy games." },
      { code: "IN", d: "Field hockey free-to-play fantasy." },
    ],
    revenue: [
      { t: "Contest fees", d: "Platform fees on paid contests where legal." },
      { t: "Subscriptions", d: "Projections, line data and premium tools." },
      { t: "Sponsorship", d: "Team and brand sponsored leagues." },
      { t: "Advertising", d: "Native and rewarded ads for free play." },
    ],
    faqs: [
      ...commonFaqs("hockey"),
      { q: "Can you build an NHL-style fantasy hockey app?", a: "Yes. We build NHL-style fantasy hockey apps with daily slates, season-long leagues and live goal alerts, scored from licensed hockey data feeds." },
      { q: "Do you build fantasy apps for field hockey?", a: "Yes. The same platform can be set up for field hockey leagues and tournaments with their own scoring rules." },
      { q: "Can you launch in Canada?", a: "Yes. We add province-level geolocation and age checks so contests only run where they are allowed." },
    ],
    blogKeywords: ["hockey", "nhl"],
  },

  kabaddi: {
    key: "kabaddi",
    path: "/services/fantasy-kabaddi-app-development",
    name: "Fantasy Kabaddi",
    sport: "kabaddi",
    metaTitle: "Fantasy Kabaddi App Development Company | Pro Kabaddi Ready",
    metaDesc:
      "Build a fantasy kabaddi app with raid and tackle scoring for Pro Kabaddi-style leagues. Free-to-play for India, ready for global fans. Get a free estimate.",
    h1Lead: "Fantasy kabaddi apps,",
    h1Accent: "raid by raid.",
    intro:
      "Kabaddi has one of the most loyal fan bases in sport. We build fantasy kabaddi platforms with raid and tackle scoring, live match centres and free-to-play rewards for Pro Kabaddi-style leagues and international events.",
    hero: "/img/sports/kabaddi.webp",
    heroPos: "30% center",
    heroAlt: "Indoor arena floodlights before a kabaddi match",
    app: "/img/app/kabaddi.webp",
    appAlt: "Fan checking live fantasy kabaddi points on a phone",
    answer:
      "Fantasy App Development builds fantasy kabaddi apps for Android, iOS and web, with raid points, tackle points, bonus and all-out scoring, match contests, leaderboards and an admin panel. Apps for India are free-to-play or rewards-based under the Online Gaming Act, 2025.",
    leagues: ["Pro Kabaddi-style leagues", "Kabaddi World Cup", "Asian Games", "National championships", "Circle style kabaddi", "Women's kabaddi leagues"],
    formats: [
      { t: "Match contests", d: "Pick 7 players per match with captain multipliers." },
      { t: "Season leagues", d: "Season-long standings across a full league." },
      { t: "Head-to-head", d: "One-on-one contests between friends." },
      { t: "Prediction games", d: "Top raider and match result predictions." },
      { t: "Free-to-play rewards", d: "Coins, badges and sponsor prizes." },
      { t: "Private leagues", d: "Community and village leagues with invite codes." },
    ],
    features: [
      { t: "Raid & tackle scoring", d: "Raid points, bonus, super tackles and all-outs scored live." },
      { t: "Live match centre", d: "Score, raid count and player points updated in real time." },
      { t: "Regional languages", d: "Hindi and regional language support for wider reach." },
      { t: "Contests & leaderboards", d: "Mega contests, small leagues and instant results." },
      { t: "Rewards", d: "Coins, referrals and sponsor-funded prizes." },
      { t: "Admin & analytics", d: "Matches, contests, users and reports in one console." },
    ],
    markets: [
      { code: "IN", d: "Free-to-play and rewards apps, compliant with the Online Gaming Act, 2025." },
      { code: "UK", d: "Kabaddi fans in the UK diaspora community." },
      { code: "UAE", d: "Large South Asian fan base across the Gulf." },
      { code: "AU", d: "Growing circle style kabaddi community." },
      { code: "US", d: "Diaspora leagues and international events." },
    ],
    revenue: [
      { t: "Sponsorship", d: "Brand-sponsored contests and prize pools." },
      { t: "Advertising", d: "Rewarded video and native ads." },
      { t: "Premium membership", d: "Stats, insights and ad-free play." },
      { t: "Merchandise & tie-ins", d: "Team and league partnerships." },
    ],
    faqs: [
      ...commonFaqs("kabaddi"),
      { q: "How is fantasy kabaddi scored?", a: "Players earn points for successful raids, bonus points, tackles, super tackles and all-outs, and lose points for being caught. We set up the scoring rules to match the league you cover." },
      { q: "Is fantasy kabaddi legal in India?", a: "Real-money games are banned in India under the Online Gaming Act, 2025, so fantasy kabaddi apps for Indian users are built as free-to-play or rewards-based games." },
      { q: "Can the app support Hindi and regional languages?", a: "Yes. We add Hindi and regional language support so the app reaches fans across India and the diaspora." },
    ],
    blogKeywords: ["kabaddi"],
  },
};
