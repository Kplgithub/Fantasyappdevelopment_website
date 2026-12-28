// Country landing pages (US, UAE, Australia, UK, India).
// Facts here are kept in line with the matching country guides on the blog.
// Costs are planning ranges in USD, not quotes.

export type MarketSlug = "usa" | "uae" | "australia" | "uk" | "india";

type Tile = { name: string; season: string; formats: string; img?: string; href?: string; pos?: string };
type Item = { t: string; d: string };

export type MarketPageContent = {
  slug: MarketSlug;
  path: string;
  code: string;
  short: string;
  name: string;
  /** "in the USA", "in the UAE" ... used in headings. */
  inName: string;
  note: string;
  metaTitle: string;
  metaDesc: string;
  eyebrow: string;
  h1Lead: string;
  h1Accent: string;
  intro: string;
  hero: string;
  heroAlt: string;
  heroPos?: string;
  answer: string;
  fact: { value: string; label: string };
  currency: string;
  sportsTitle: [string, string];
  sports: Tile[];
  alsoPopular: { title: string; d: string };
  tiers: { name: string; price: string; time: string; d: string }[];
  rulesTitle: [string, string];
  rulesIntro: string;
  rules: { k: string; v: string }[];
  highlight: Item & { label: string };
  features: Item[];
  seasons: Item[];
  faqs: { q: string; a: string }[];
  blogKeywords: string[];
  guide: { href: string; label: string };
};

const S = {
  football: { img: "/img/sports/football-card.webp", href: "/services/fantasy-football-app-development" },
  cricket: { img: "/img/sports/cricket-card.webp", href: "/services/fantasy-cricket-app-development", pos: "60% center" },
  basketball: { img: "/img/sports/basketball-card.webp", href: "/services/fantasy-basketball-app-development" },
  baseball: { img: "/img/sports/baseball-card.webp", href: "/services/fantasy-baseball-app-development", pos: "45% center" },
  hockey: { img: "/img/sports/hockey-card.webp", href: "/services/fantasy-hockey-app-development" },
  kabaddi: { img: "/img/sports/kabaddi-card.webp", href: "/services/fantasy-kabaddi-app-development", pos: "30% center" },
  stadium: { img: "/img/stadium.webp" },
};

export const MARKET_PAGES: MarketPageContent[] = [
  {
    slug: "usa",
    path: "/fantasy-app-development-usa",
    code: "US",
    short: "US",
    name: "United States",
    inName: "in the USA",
    note: "DFS, season-long and pick'em apps with state-by-state geofencing and age checks.",
    metaTitle: "Fantasy Sports App Development Company in the USA | NFL, NBA, MLB",
    metaDesc:
      "Fantasy sports app development for the US: season-long, DFS, best ball and pick'em apps for NFL, NBA, MLB and NHL. USD pricing from $10k, state-by-state compliance. Free estimate.",
    eyebrow: "NFL · NBA · MLB · NHL · College",
    h1Lead: "Fantasy sports app development",
    h1Accent: "in the USA.",
    intro:
      "Season-long leagues, DFS, best ball and pick'em apps for American fans, with snake drafts, live scoring and state-by-state compliance planned from day one. Priced in USD.",
    hero: "/img/sports/basketball.webp",
    heroAlt: "Basketball arena under lights",
    answer:
      "A US fantasy sports app usually costs $10,000 to $20,000 for a free-to-play MVP, $20,000 to $50,000 for a full season-long or pick'em app, and $50,000+ for a paid DFS platform with wallet, KYC and geolocation.",
    fact: { value: "~73M", label: "US adults play fantasy sports (FSGA)" },
    currency: "USD",
    sportsTitle: ["Built for the leagues", "Americans play."],
    sports: [
      { name: "NFL fantasy", season: "September to February", formats: "Redraft, keeper, dynasty, best ball, DFS and pick'em.", ...S.stadium },
      { name: "NBA fantasy", season: "October to June", formats: "H2H categories, points leagues, DFS", ...S.basketball },
      { name: "MLB fantasy", season: "March to October", formats: "Rotisserie, head-to-head, DFS", ...S.baseball },
      { name: "NHL fantasy", season: "October to June", formats: "Points and categories leagues, DFS", ...S.hockey },
    ],
    alsoPopular: { title: "College football, golf, MMA, F1, esports and cricket.", d: "One-and-done, tournament picks and DFS for event-based sports." },
    tiers: [
      { name: "Free-to-play MVP", price: "$10k–$20k", time: "6 to 10 weeks", d: "One sport, one format, leagues, live scoring and admin panel. Launch nationwide." },
      { name: "White label", price: "$15k–$25k", time: "2 to 6 weeks", d: "Our proven platform with your brand, sports and contest formats." },
      { name: "Full platform", price: "$20k–$50k", time: "2 to 5 months", d: "Season-long, best ball or pick'em, drafts, chat, referrals and push alerts." },
      { name: "Paid DFS", price: "$50k+", time: "6 to 9+ months", d: "Wallet, KYC, geolocation, responsible gaming and per-state compliance." },
    ],
    rulesTitle: ["Is a fantasy app", "legal in the US?"],
    rulesIntro:
      "Free-to-play leagues can launch nationwide. Paid contests are regulated state by state, so we plan your states, KYC and geofencing before we write code. This is a summary, not legal advice.",
    rules: [
      { k: "Federal law (UIGEA 2006)", v: "Carves out fantasy contests where prizes are set in advance and results reflect skill across several real-world events. It does not make paid fantasy legal in every state." },
      { k: "States that regulate paid fantasy", v: "Many states require registration or a licence, fees, audits, age limits and protection of player funds. We build the geofence and KYC around your target states." },
      { k: "States that restrict it", v: "Some states do not allow paid fantasy. In July 2025 California's Attorney General said DFS and pick'em break state law. Free-to-play still works there." },
      { k: "App Store and Google Play", v: "Real-money apps must be licensed, geo-restricted and free to download (Apple Guideline 5.3.4). Free-to-play apps follow normal store rules." },
    ],
    highlight: { label: "Draft room", t: "Live snake & auction drafts", d: "Real-time pick clock, queues, auto-draft and mock drafts, the feature US players judge an app on first." },
    features: [
      { t: "Waivers & trades", d: "FAAB bidding, trade review and commissioner tools." },
      { t: "Best ball & pick'em", d: "Set-and-forget drafts and over/under style picks." },
      { t: "KYC & geolocation", d: "Age, identity and state checks for paid contests." },
      { t: "Live stats & alerts", d: "Licensed US data feeds with push alerts on every score." },
    ],
    seasons: [
      { t: "NFL", d: "Season starts September. Start building by May." },
      { t: "NBA", d: "Season starts October. Start building by June." },
      { t: "NHL", d: "Season starts October. Start building by June." },
      { t: "MLB", d: "Season starts late March. Start building by November." },
    ],
    faqs: [
      { q: "How much does it cost to build a fantasy sports app in the USA?", a: "Usually $10,000 to $20,000 for a free-to-play MVP, $20,000 to $50,000 for a full season-long or pick'em app, and $50,000+ for a paid DFS platform with wallet, KYC and geolocation." },
      { q: "Is daily fantasy sports legal in every US state?", a: "No. Paid fantasy is regulated state by state, and some states restrict it. Free-to-play leagues can run nationwide. Always take US legal advice before launching paid contests." },
      { q: "Can you build an app like Sleeper, DraftKings or Underdog?", a: "Yes. We build custom apps with comparable features, such as live drafts, best ball, pick'em and DFS, under your own brand." },
      { q: "Which sports data feeds do you use for US leagues?", a: "We integrate licensed providers for NFL, NBA, MLB and NHL stats, chosen to fit your budget and the formats you need." },
      { q: "How long does a US fantasy app take to launch?", a: "A white-label app can launch in about 30 days. A custom MVP takes 6 to 10 weeks, and a paid DFS platform with compliance takes 6 to 9 months or more." },
    ],
    blogKeywords: ["usa", "nfl", "draftkings", "fanduel", "sleeper", "best ball", "pick"],
    guide: { href: "/blogs/fantasy-sports-app-development-usa", label: "Read our full US guide" },
  },
  {
    slug: "uae",
    path: "/fantasy-app-development-uae",
    code: "UAE",
    short: "UAE",
    name: "UAE & Middle East",
    inName: "in the UAE",
    note: "Free-to-play and sponsor-funded fantasy for football and cricket fans, with Arabic on request.",
    metaTitle: "Fantasy Sports App Development Company in the UAE & Saudi Arabia",
    metaDesc:
      "Fantasy football and cricket app development for the UAE, Saudi Arabia and the Gulf: Arabic and English, free-to-play with sponsor prizes, USD pricing from $10k. Free estimate.",
    eyebrow: "Football · Cricket · Esports · Arabic & English",
    h1Lead: "Fantasy sports app development",
    h1Accent: "in the UAE.",
    intro:
      "Bilingual fantasy football, cricket and esports apps for Gulf fans and brands, built on the free-to-play, sponsor-funded model the region's own leagues use. Priced in USD, with AED wallets on request.",
    hero: "/img/lights.webp",
    heroAlt: "Stadium floodlights at night",
    answer:
      "A UAE or Gulf fantasy app usually costs $10,000 to $20,000 for a free-to-play MVP and $30,000 to $50,000+ for a full bilingual platform with leagues, live scoring and sponsor tools. Free entry with sponsor-funded prizes is the safe, proven model.",
    fact: { value: "AED 62k", label: "Prize pool of ADNOC Pro League Fantasy 2024-25" },
    currency: "USD / AED",
    sportsTitle: ["Built for the sports", "the Gulf follows."],
    sports: [
      { name: "Football fantasy", season: "August to May", formats: "ADNOC Pro League, Roshn Saudi League and European leagues: salary cap, mini-leagues, predictors.", ...S.football },
      { name: "Cricket fantasy", season: "ILT20, IPL and internationals", formats: "Match and tournament fantasy for big expat fan bases.", ...S.cricket },
      { name: "Basketball fantasy", season: "Event-based", formats: "Daily contests and pick'em for NBA and regional events.", ...S.basketball },
      { name: "Brand & sponsor games", season: "Year-round", formats: "Prediction games and branded leagues for clubs, telcos and banks.", ...S.stadium },
    ],
    alsoPopular: { title: "Esports, F1, padel and Champions League predictors.", d: "Short, event-led games that fit sponsor campaigns." },
    tiers: [
      { name: "Free-to-play MVP", price: "$10k–$20k", time: "6 to 10 weeks", d: "One sport, Arabic or English, leagues, live scoring and admin panel." },
      { name: "White label", price: "$15k–$25k", time: "2 to 6 weeks", d: "Our platform with your brand, sponsors and contest formats." },
      { name: "Bilingual platform", price: "$30k–$50k", time: "3 to 5 months", d: "Full Arabic RTL and English, several leagues, prizes, sponsor tools." },
      { name: "Enterprise / brand", price: "$50k+", time: "4 to 9 months", d: "Club or telco-scale games with SSO, loyalty points and campaign analytics." },
    ],
    rulesTitle: ["Is a fantasy app", "legal in the UAE?"],
    rulesIntro:
      "Free-to-play fantasy with sponsor-funded prizes is the model the region's top leagues use. Paid-entry contests are high risk in the UAE and not an option in Saudi Arabia. This is a summary, not legal advice: take a local legal opinion before launch.",
    rules: [
      { k: "UAE", v: "Gambling is restricted and commercial gaming falls under the federal GCGRA regulator. Build free-to-play and check GCGRA rules before adding any paid element." },
      { k: "Saudi Arabia", v: "Gambling is prohibited. Free entry only, with sponsor or league-funded prizes and no cash deposits for contests." },
      { k: "Qatar, Kuwait, Bahrain, Oman", v: "Gambling is restricted, so the same free-to-play, Arabic-first model applies." },
      { k: "Data protection", v: "Plan for the UAE PDPL and Saudi PDPL from day one: consent, data storage and user rights." },
    ],
    highlight: { label: "Arabic-first", t: "Full Arabic RTL & English", d: "Mirrored layouts, Arabic numerals option and bilingual push, built in from the first screen, not bolted on." },
    features: [
      { t: "Sponsor prize engine", d: "Weekly and season prizes funded by brands, with clear terms." },
      { t: "Local leagues data", d: "UAE and Saudi league data plus European football." },
      { t: "Loyalty & rewards", d: "Points, badges and partner rewards instead of cash." },
      { t: "Brand dashboards", d: "Reach, engagement and campaign reports for sponsors." },
    ],
    seasons: [
      { t: "Football", d: "UAE and Saudi leagues start in August. Start building by April." },
      { t: "ILT20", d: "Starts in January. Start building by September." },
      { t: "IPL", d: "Starts in March. Start building by November." },
      { t: "Champions League", d: "Starts September. Start building by April." },
    ],
    faqs: [
      { q: "How much does a fantasy sports app cost in the UAE?", a: "Usually $10,000 to $20,000 for a free-to-play MVP and $30,000 to $50,000 or more for a full bilingual platform with several leagues, prizes and sponsor tools." },
      { q: "Is fantasy sports legal in the UAE and Saudi Arabia?", a: "Free-to-play fantasy with sponsor-funded prizes is the accepted model and is used by the official league games. Paid-entry contests are high risk in the UAE and not an option in Saudi Arabia. Take local legal advice before launch." },
      { q: "Can the app be in Arabic and English?", a: "Yes. We build full right-to-left Arabic and English versions, with bilingual content, notifications and admin tools." },
      { q: "How do Gulf fantasy apps make money?", a: "Through sponsorships, branded leagues, advertising, subscriptions and partner rewards, rather than paid entry fees." },
      { q: "Which sports work best in the Gulf?", a: "Football first, with local and European leagues, then cricket for large South Asian fan bases, plus esports and event-based predictor games." },
    ],
    blogKeywords: ["uae", "saudi", "arabic", "middle east", "gulf"],
    guide: { href: "/blogs/fantasy-sports-app-development-uae-saudi-arabia", label: "Read our full UAE & Saudi guide" },
  },
  {
    slug: "australia",
    path: "/fantasy-app-development-australia",
    code: "AU",
    short: "Australia",
    name: "Australia",
    inName: "in Australia",
    note: "AFL, NRL, cricket and footy tipping apps built around local rules.",
    metaTitle: "Fantasy Sports App Development Company in Australia | AFL, NRL, Cricket",
    metaDesc:
      "Fantasy sports and footy tipping app development for Australia: AFL, NRL, cricket and A-League. Free-to-play from $10k (USD), licensed paid DFS planned with you. Free estimate.",
    eyebrow: "AFL · NRL · Cricket · A-League · Tipping",
    h1Lead: "Fantasy sports app development",
    h1Accent: "in Australia.",
    intro:
      "Salary-cap fantasy, footy tipping and sponsor-led prediction games for AFL, NRL and cricket fans, built around Australian wagering and consumer rules. Priced in USD, with AUD wallets on request.",
    hero: "/img/stadium.webp",
    heroAlt: "Floodlit stadium on match night",
    answer:
      "An Australian fantasy app usually costs $10,000 to $20,000 (USD) for a free-to-play MVP or tipping app, $15,000 to $25,000 for a branded white-label game, $20,000 to $50,000 for a full multi-sport platform, and $50,000+ for a licensed paid DFS platform.",
    fact: { value: "21 Aug 2023", label: "BetStop national self-exclusion went live" },
    currency: "USD / AUD",
    sportsTitle: ["Built for the codes", "Australians love."],
    sports: [
      { name: "AFL & NRL fantasy", season: "March to October", formats: "Salary cap with trades, draft leagues, head-to-head and footy tipping.", ...S.stadium },
      { name: "Cricket fantasy", season: "BBL and Tests, December to February", formats: "Match fantasy and tournament salary cap.", ...S.cricket },
      { name: "A-League fantasy", season: "October to May", formats: "Salary cap, mini-leagues, predictors.", ...S.football },
      { name: "NBA & NBL fantasy", season: "October to June", formats: "Daily contests, points leagues and pick'em.", ...S.basketball },
    ],
    alsoPopular: { title: "Rugby union, F1, NFL and women's competitions (AFLW, NRLW).", d: "Niche leagues are where new apps win loyal players." },
    tiers: [
      { name: "Free-to-play / tipping", price: "$10k–$20k", time: "6 to 10 weeks", d: "Footy tipping or one-sport fantasy with leagues and admin panel." },
      { name: "White label", price: "$15k–$25k", time: "2 to 6 weeks", d: "A branded game for clubs, media or sponsors." },
      { name: "Full platform", price: "$20k–$50k", time: "2 to 5 months", d: "Multi-sport salary cap, trades, chat, referrals and push alerts." },
      { name: "Paid DFS", price: "$50k+", time: "6 to 9+ months", d: "Licensed wagering setup, BetStop, KYC and responsible gambling tools." },
    ],
    rulesTitle: ["Is a fantasy app", "legal in Australia?"],
    rulesIntro:
      "Free fantasy and tipping games are legal and very common. Paid contests are treated as wagering and need a licence. This is a summary, not legal advice.",
    rules: [
      { k: "Free to enter, sponsor prizes", v: "Generally allowed for skill-based competitions. Chance-based trade promotions may need permits in some states and territories." },
      { k: "Paid DFS or paid leagues", v: "Treated as wagering. Operators have been licensed in the Northern Territory and must follow federal rules under the Interactive Gambling Act 2001, regulated by the ACMA." },
      { k: "BetStop & payments", v: "Licensed operators must check BetStop, the national self-exclusion register (live since 21 August 2023). Credit cards were banned for online wagering in 2024." },
      { k: "App Store and Google Play", v: "Real-money apps must be licensed and geo-restricted under Apple Guideline 5.3.4. Free games follow normal store rules." },
    ],
    highlight: { label: "Footy tipping", t: "Tipping comps for every code", d: "Office, club and community tipping with margins, jokers, ladders and round-by-round leaderboards." },
    features: [
      { t: "Trades & lockouts", d: "Weekly trades, rolling lockouts and price changes." },
      { t: "Club & sponsor leagues", d: "Branded leagues for clubs, pubs and workplaces." },
      { t: "Responsible gambling", d: "BetStop checks, limits and self-exclusion for paid play." },
      { t: "Live scores & alerts", d: "AFL, NRL and cricket data with instant push alerts." },
    ],
    seasons: [
      { t: "AFL & NRL", d: "Season starts March. Start building by October." },
      { t: "BBL", d: "Starts December. Start building by July." },
      { t: "A-League", d: "Starts October. Start building by May." },
      { t: "Tipping", d: "Sign-ups peak in February. Launch by January." },
    ],
    faqs: [
      { q: "How much does it cost to build a fantasy app in Australia?", a: "Usually $10,000 to $20,000 (USD) for a free-to-play MVP or tipping app, $15,000 to $25,000 for a white-label game, $20,000 to $50,000 for a full platform and $50,000+ for a licensed paid DFS platform." },
      { q: "Is paid fantasy sports legal in Australia?", a: "Paid contests are treated as wagering and need a licence. Operators have been licensed in the Northern Territory and must follow federal rules such as BetStop and the credit card ban. Free games need no wagering licence." },
      { q: "Can you build a footy tipping app?", a: "Yes. We build tipping comps for AFL, NRL and other codes with margins, ladders, private comps and sponsor prizes." },
      { q: "Which sports should an Australian fantasy app start with?", a: "Most start with AFL or NRL for the winter season, then add cricket for summer so the app stays busy all year." },
      { q: "Do you work in Australian time zones?", a: "Yes. We schedule calls, demos and reviews at times that suit Australian business hours." },
    ],
    blogKeywords: ["australia", "afl", "nrl", "tipping", "footy"],
    guide: { href: "/blogs/fantasy-sports-app-development-australia", label: "Read our full Australia guide" },
  },
  {
    slug: "uk",
    path: "/fantasy-app-development-uk",
    code: "UK",
    short: "UK",
    name: "United Kingdom",
    inName: "in the UK",
    note: "Free-to-play and prize games, with UK Gambling Commission rules checked before launch.",
    metaTitle: "Fantasy Sports App Development Company in the UK | Football, Cricket",
    metaDesc:
      "Fantasy football, cricket, rugby and F1 app development for the UK: FPL-style salary cap, mini-leagues and sponsor prizes, Gambling Commission rules checked. From $10k (USD). Free estimate.",
    eyebrow: "Premier League · Cricket · Rugby · F1",
    h1Lead: "Fantasy sports app development",
    h1Accent: "in the UK.",
    intro:
      "FPL-style salary-cap games, mini-leagues and sponsor-backed prize competitions for British fans, with Gambling Commission and data protection rules checked before launch. Priced in USD, with GBP wallets on request.",
    hero: "/img/sports/football.webp",
    heroAlt: "Football stadium on match day",
    answer:
      "A UK fantasy app usually costs $10,000 to $20,000 for a free-to-play MVP, $15,000 to $25,000 for a branded white-label game, $20,000 to $50,000 for a full platform, and $50,000+ for a paid-entry platform that needs a Gambling Commission licence.",
    fact: { value: "13M+", label: "Fantasy Premier League managers" },
    currency: "USD / GBP",
    sportsTitle: ["Built for the sports", "Britain plays."],
    sports: [
      { name: "Premier League & EFL", season: "August to May", formats: "Season-long salary cap, chips, mini-leagues, head-to-head and predictors.", ...S.football },
      { name: "Cricket fantasy", season: "April to September", formats: "The Hundred, County and England: match and tournament fantasy.", ...S.cricket },
      { name: "Rugby fantasy", season: "September to June", formats: "Six Nations and club fantasy, predictor games.", ...S.stadium },
      { name: "Basketball & NFL", season: "Event-based", formats: "Growing UK audiences for NBA and NFL daily games.", ...S.basketball },
    ],
    alsoPopular: { title: "Formula 1, golf, tennis, darts and women's football.", d: "Tournament picks and one-and-done formats for event sports." },
    tiers: [
      { name: "Free-to-play MVP", price: "$10k–$20k", time: "6 to 10 weeks", d: "One sport, salary cap, mini-leagues, live scoring and admin panel." },
      { name: "White label", price: "$15k–$25k", time: "2 to 6 weeks", d: "A branded game for clubs, media or sponsors." },
      { name: "Full platform", price: "$20k–$50k", time: "2 to 5 months", d: "Several sports, chips, transfers, chat, referrals and push alerts." },
      { name: "Paid entry", price: "$50k+", time: "6 to 9+ months", d: "Gambling Commission licence setup, age and ID checks, safer gambling tools." },
    ],
    rulesTitle: ["Is a fantasy app", "legal in the UK?"],
    rulesIntro:
      "Free fantasy games are legal and very popular. The key question is how prizes are funded. This is a summary, not legal advice.",
    rules: [
      { k: "Free to enter, sponsor prizes", v: "Usually fine as a prize competition when winners are decided by genuine skill, knowledge or judgement, with clear published terms." },
      { k: "Paid entry, fixed prizes", v: "Needs careful legal review. It must still be a genuine skill-based prize competition, or it may be treated as a lottery or betting." },
      { k: "Paid entry, prize pool from fees", v: "Likely pool betting. A Gambling Commission operating licence is needed, plus age and ID checks before play (required since 7 May 2019)." },
      { k: "UK GDPR", v: "Consent, data minimisation and user rights apply to every fantasy app, free or paid." },
    ],
    highlight: { label: "FPL-style", t: "Transfers, chips & mini-leagues", d: "Weekly transfers, wildcards, bench boost and triple captain, plus private mini-leagues fans run with friends." },
    features: [
      { t: "Prize competitions", d: "Skill-based prizes with clear terms and sponsor branding." },
      { t: "Predictor games", d: "Score predictors and last-man-standing for every fixture." },
      { t: "Age & ID checks", d: "Built in for any paid element, with safer gambling tools." },
      { t: "Live scoring & bonus", d: "Live points, bonus systems and push alerts on every goal." },
    ],
    seasons: [
      { t: "Premier League", d: "Season starts August. Start building by March." },
      { t: "The Hundred", d: "Starts late July. Start building by February." },
      { t: "Six Nations", d: "Starts February. Start building by September." },
      { t: "Formula 1", d: "Season starts March. Start building by October." },
    ],
    faqs: [
      { q: "How much does it cost to build a fantasy app in the UK?", a: "Usually $10,000 to $20,000 for a free-to-play MVP, $15,000 to $25,000 for a white-label game, $20,000 to $50,000 for a full platform and $50,000+ for a paid-entry platform that needs a Gambling Commission licence." },
      { q: "Do I need a gambling licence for a fantasy football app in the UK?", a: "Not for free games or genuine skill-based prize competitions. Paid leagues where the prize pool comes from entry fees are likely pool betting and need a Gambling Commission licence." },
      { q: "Can you build an app like Fantasy Premier League?", a: "Yes. We build salary-cap games with transfers, chips, mini-leagues and live scoring, under your own brand and with licensed data." },
      { q: "Which sports work best in the UK?", a: "Football first, then cricket in the summer, with rugby, F1 and darts as strong niche options." },
      { q: "Do you work in UK business hours?", a: "Yes. We schedule calls, demos and reviews within UK working hours." },
    ],
    blogKeywords: ["uk", "premier league", "fpl", "england", "britain"],
    guide: { href: "/blogs/fantasy-sports-app-development-uk", label: "Read our full UK guide" },
  },
  {
    slug: "india",
    path: "/fantasy-app-development-india",
    code: "IN",
    short: "India",
    name: "India",
    inName: "in India",
    note: "Free-to-play and rewards-based fantasy, compliant with the Online Gaming Act, 2025.",
    metaTitle: "Fantasy Sports App Development Company in India | Free-to-Play Cricket",
    metaDesc:
      "Fantasy cricket, kabaddi and football app development in India, built free-to-play and compliant with the Online Gaming Act, 2025. White-label in ~30 days. Free estimate.",
    eyebrow: "Cricket · Kabaddi · Football · Free-to-play",
    h1Lead: "Fantasy sports app development",
    h1Accent: "in India.",
    intro:
      "Free-to-play fantasy cricket, kabaddi and football apps for Indian fans and brands, built around the Online Gaming Act, 2025 with ads, sponsors, subscriptions and rewards in place of paid contests.",
    hero: "/img/sports/cricket.webp",
    heroAlt: "Cricket match in progress",
    heroPos: "60% center",
    answer:
      "An Indian fantasy app usually costs $10,000 to $20,000 for a free-to-play MVP, $15,000 to $25,000 for a branded white-label app and $20,000 to $50,000 for a full multi-sport platform. Since the Online Gaming Act, 2025, new apps must be free-to-play or rewards-based.",
    fact: { value: "2025", label: "Online Gaming Act bans real-money games" },
    currency: "USD / INR",
    sportsTitle: ["Built for the sports", "India lives for."],
    sports: [
      { name: "Cricket fantasy", season: "IPL March to May, plus internationals", formats: "Match, tournament and season games for IPL, T20 leagues and Tests.", ...S.cricket },
      { name: "Kabaddi fantasy", season: "Pro Kabaddi League season", formats: "Raid and tackle-based scoring with live points.", ...S.kabaddi },
      { name: "Football fantasy", season: "ISL and European leagues", formats: "Salary cap, mini-leagues and predictors.", ...S.football },
      { name: "Basketball & more", season: "Event-based", formats: "NBA daily games and multi-sport contests.", ...S.basketball },
    ],
    alsoPopular: { title: "Hockey, esports, badminton and regional leagues.", d: "Language-first apps for Hindi and regional audiences." },
    tiers: [
      { name: "Free-to-play MVP", price: "$10k–$20k", time: "6 to 10 weeks", d: "One sport, team builder, leagues, live scoring and admin panel." },
      { name: "White label", price: "$15k–$25k", time: "2 to 6 weeks", d: "Our platform with your brand, sponsors and reward system." },
      { name: "Full platform", price: "$20k–$50k", time: "2 to 5 months", d: "Multi-sport, rewards store, chat, referrals and regional languages." },
      { name: "Brand / enterprise", price: "$50k+", time: "4 to 9 months", d: "Media or brand-scale games with loyalty, ads and sponsor analytics." },
    ],
    rulesTitle: ["Is a fantasy app", "legal in India?"],
    rulesIntro:
      "Real-money online games, paid fantasy contests included, are banned under the Promotion and Regulation of Online Gaming Act, 2025. Free-to-play and social games remain allowed. This is a summary, not legal advice.",
    rules: [
      { k: "Paid contests", v: "Not allowed. Apps cannot take deposits or entry fees for games played for money or prizes in money's worth." },
      { k: "Free-to-play", v: "Allowed. Leading brands such as Dream11 moved to free-to-play models after the Act." },
      { k: "Advertising & payments", v: "Ads for real-money games and payment processing for them are also prohibited." },
      { k: "Data protection", v: "Plan for the Digital Personal Data Protection Act, 2023: consent, notices and user rights." },
    ],
    highlight: { label: "Rewards, not cash", t: "Coins, badges & reward stores", d: "Engagement points, streaks and partner rewards keep players coming back without paid entry. See how Myfab11 does it with Fab Coins." },
    features: [
      { t: "Sponsor leagues", d: "Branded contests and prize pools funded by sponsors." },
      { t: "Hindi & regional languages", d: "Interfaces and push notifications in local languages." },
      { t: "Ads & subscriptions", d: "Rewarded ads, premium tips and ad-free plans." },
      { t: "Ball-by-ball scoring", d: "Live cricket points with instant push alerts." },
    ],
    seasons: [
      { t: "IPL", d: "Starts late March. Start building by November." },
      { t: "Pro Kabaddi", d: "Usually starts mid-year. Start building 5 months ahead." },
      { t: "ISL", d: "Season dates vary. Start building 5 months ahead." },
      { t: "World Cups", d: "ICC events drive peak installs. Plan 6 months ahead." },
    ],
    faqs: [
      { q: "Is fantasy sports legal in India after 2025?", a: "Free-to-play fantasy is legal. Real-money fantasy contests are banned under the Promotion and Regulation of Online Gaming Act, 2025, so new apps use ads, sponsors, subscriptions and rewards instead of entry fees." },
      { q: "How much does a fantasy cricket app cost in India?", a: "Usually $10,000 to $20,000 for a free-to-play MVP, $15,000 to $25,000 for a white-label app and $20,000 to $50,000 for a full platform. We share INR quotes on request." },
      { q: "How do free-to-play fantasy apps make money in India?", a: "Through sponsorships, advertising, premium subscriptions, brand partnerships and in-app reward stores." },
      { q: "Can you build an app like Dream11 or Myfab11?", a: "Yes. We build cricket-first platforms with comparable features, under your own brand, and we built Myfab11, a free-to-play fantasy cricket app." },
      { q: "Can the app support Hindi and regional languages?", a: "Yes. We build multilingual apps with Hindi and regional language interfaces and notifications." },
    ],
    blogKeywords: ["india", "dream11", "cricket", "ipl", "kabaddi"],
    guide: { href: "/blogs/top-10-fantasy-app-development-companies-in-india", label: "Read about fantasy app development in India" },
  },
];

export const MARKET_BY_SLUG = Object.fromEntries(MARKET_PAGES.map((m) => [m.slug, m])) as Record<MarketSlug, MarketPageContent>;
