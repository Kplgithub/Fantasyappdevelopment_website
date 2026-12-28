// Sports app service pages beyond fantasy: live score, sports news, stats
// portals and tournament apps. Costs are planning ranges in USD, not quotes.
// Brand names (Cricbuzz, ESPN, ESPNcricinfo, TennisCricket) are used only to
// describe the type of product; we are not affiliated with them.

export type SportsAppSlug = "live-score" | "sports-news" | "sports-stats" | "tournament";

type Item = { t: string; d: string };

export type SportsAppPageContent = {
  slug: SportsAppSlug;
  path: string;
  short: string;
  /** Short name for cards and nav. */
  name: string;
  /** Card blurb on the homepage. */
  note: string;
  like: string;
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
  highlight: Item & { label: string };
  features: Item[];
  types: Item[];
  tiers: { name: string; price: string; time: string; d: string }[];
  tech: { k: string; v: string }[];
  faqs: { q: string; a: string }[];
  blogKeywords: string[];
};

export const SPORTS_APP_PAGES: SportsAppPageContent[] = [
  {
    slug: "live-score",
    path: "/services/live-score-app-development",
    short: "Live score",
    name: "Live score apps",
    note: "Ball-by-ball scores, commentary and alerts, like Cricbuzz.",
    like: "Cricbuzz",
    metaTitle: "Live Score App Development | Cricket & Football Apps Like Cricbuzz",
    metaDesc:
      "Build a live score app like Cricbuzz for cricket, football and more: real-time scores, ball-by-ball commentary, push alerts and ads. Android, iOS and web. Free estimate.",
    eyebrow: "Live score app development",
    h1Lead: "Live score apps fans",
    h1Accent: "open every ball.",
    intro:
      "Real-time scores, ball-by-ball commentary, scorecards and instant alerts for cricket, football, kabaddi and more, under your brand on Android, iOS and web.",
    hero: "/img/sports/football.webp",
    heroAlt: "Football player in a stadium holding a ball and a phone",
    heroPos: "60% center",
    answer:
      "A live score app shows scores, commentary and stats in real time from a licensed sports data feed. A cricket or football MVP with scores, scorecards, commentary and push alerts usually costs $12,000 to $25,000 and takes 6 to 10 weeks. Data feed fees are billed separately.",
    fact: { value: "<1s", label: "Target score push delay" },
    highlight: {
      label: "Match centre",
      t: "Every ball, the moment it happens.",
      d: "Live score header, ball-by-ball commentary, full scorecard, partnerships, wagon wheel and win probability, updated in real time over WebSockets.",
    },
    features: [
      { t: "Push alerts", d: "Wickets, goals, milestones and match start alerts per team or match." },
      { t: "Scorecards", d: "Batting, bowling, fall of wickets, lineups and match stats." },
      { t: "Fixtures & tables", d: "Schedules, results, points tables and series hubs." },
      { t: "News & videos", d: "Match reports, highlights and editor tools in one CMS." },
      { t: "Ads & subscriptions", d: "AdMob or direct ads, ad-free plans and sponsored series." },
      { t: "Home widgets", d: "Live score widgets and live activities for match days." },
    ],
    types: [
      { t: "Cricket live score", d: "International, T20 leagues and domestic cricket with commentary." },
      { t: "Football live score", d: "Leagues, cups, lineups, live events and tables." },
      { t: "Multi-sport scores", d: "Cricket, football, basketball, tennis and kabaddi in one app." },
      { t: "Local and club scores", d: "Your own scorers enter scores for local matches." },
    ],
    tiers: [
      { name: "Single-sport MVP", price: "$12k–25k", time: "6–10 weeks", d: "One sport, live scores, scorecards, commentary, alerts and an admin panel." },
      { name: "Multi-sport app", price: "$25k–50k", time: "10–16 weeks", d: "Several sports, news CMS, videos, widgets, ads and subscriptions." },
      { name: "Media platform", price: "$50k+", time: "16+ weeks", d: "Web portal with SEO pages, editorial tools, stats and high-traffic scaling." },
      { name: "Running costs", price: "Monthly", time: "Data + hosting", d: "Licensed data feeds, servers, CDN and push are billed by the provider." },
    ],
    tech: [
      { k: "Sports data", v: "Licensed live feeds such as Sportradar, Sportmonks or Entity Sport, or your own scorers through our scoring panel." },
      { k: "Real time", v: "WebSockets and push (FCM and APNs) so scores reach the app in about a second." },
      { k: "Scale", v: "Caching and a CDN for match-day spikes when big games bring huge traffic at once." },
      { k: "Apps", v: "Flutter or React Native apps for Android and iOS, plus a fast Next.js website for SEO." },
    ],
    faqs: [
      { q: "How much does it cost to build a live score app like Cricbuzz?", a: "A single-sport MVP with live scores, scorecards, commentary and alerts usually costs $12,000 to $25,000. A multi-sport app with news, videos and subscriptions is often $25,000 to $50,000. Data feed fees are separate and depend on the sports and leagues." },
      { q: "Where does the live score data come from?", a: "From a licensed sports data provider such as Sportradar, Sportmonks or Entity Sport, or from your own scorers using a scoring panel we build. We never copy data from other apps." },
      { q: "How do live score apps make money?", a: "Mostly from ads, sponsored series, ad-free subscriptions and affiliate partnerships where they are legal in your market." },
      { q: "How long does it take?", a: "Usually 6 to 10 weeks for a single-sport MVP and 10 to 16 weeks for a multi-sport app." },
      { q: "Can you add fantasy or prediction games later?", a: "Yes. Live score apps are a strong base for prediction games and fantasy contests, and we build both." },
    ],
    blogKeywords: ["data api", "scoring engine", "push notification"],
  },
  {
    slug: "sports-news",
    path: "/services/sports-news-app-development",
    short: "Sports news",
    name: "Sports news & media",
    note: "News, video and live coverage portals, like ESPN.",
    like: "ESPN",
    metaTitle: "Sports News App Development | Sports Media Apps Like ESPN",
    metaDesc:
      "Build a sports news app and website like ESPN: articles, videos, live scores, push alerts, SEO pages and ads. Android, iOS and web for any sport. Free estimate.",
    eyebrow: "Sports news & media app development",
    h1Lead: "Sports media apps that",
    h1Accent: "own match day.",
    intro:
      "News, videos, live scores and opinion in one fast app and website, with an editor-friendly CMS and SEO built in from day one.",
    hero: "/img/stadium.webp",
    heroAlt: "Floodlit stadium on match night",
    answer:
      "A sports news app combines articles, videos and live scores with a CMS for your editors. A news app and website MVP usually costs $10,000 to $22,000 and takes 6 to 10 weeks. Adding live scores, video streaming or subscriptions adds to that.",
    fact: { value: "1 CMS", label: "For app and website" },
    highlight: {
      label: "Newsroom CMS",
      t: "Publish once, reach every screen.",
      d: "Editors write, schedule and push stories, videos and live blogs from one console, to the app, website and Google News at the same time.",
    },
    features: [
      { t: "Live blogs", d: "Minute-by-minute coverage with scores embedded." },
      { t: "Video", d: "Highlights, shorts and live streams with an HLS player." },
      { t: "SEO pages", d: "Team, player and series pages built to rank in Google." },
      { t: "Personal feed", d: "Follow teams and players for a custom home screen." },
      { t: "Ads & paywall", d: "Ad slots, sponsors and premium subscriptions." },
      { t: "Push & newsletters", d: "Breaking news alerts and email digests." },
    ],
    types: [
      { t: "Sports news portal", d: "Articles, opinion, transfer news and match reports." },
      { t: "Video-first app", d: "Highlights, shorts and live shows for younger fans." },
      { t: "Club or league app", d: "Official news, tickets, fixtures and fan zone." },
      { t: "Regional language app", d: "Coverage in Hindi, Arabic or any language, with RTL support." },
    ],
    tiers: [
      { name: "News MVP", price: "$10k–22k", time: "6–10 weeks", d: "App, website, CMS, categories, push alerts and ads." },
      { name: "News + live scores", price: "$22k–45k", time: "10–14 weeks", d: "Adds live scores, fixtures, team pages and live blogs." },
      { name: "Media platform", price: "$45k+", time: "14+ weeks", d: "Video streaming, subscriptions, personalisation and multi-language." },
      { name: "Running costs", price: "Monthly", time: "Hosting + video", d: "Servers, CDN, video storage and data feeds billed by provider." },
    ],
    tech: [
      { k: "CMS", v: "Headless CMS with roles for editors, writers and admins, scheduling and live blog tools." },
      { k: "Speed & SEO", v: "Next.js website with fast page loads, structured data and Google News sitemaps." },
      { k: "Video", v: "HLS streaming through a CDN, with ad breaks and short-form feeds." },
      { k: "Apps", v: "Android and iOS apps with offline reading, dark mode and deep links from push." },
    ],
    faqs: [
      { q: "How much does a sports news app like ESPN cost?", a: "A news app and website MVP usually costs $10,000 to $22,000. With live scores and team pages it is often $22,000 to $45,000, and a full media platform with video and subscriptions costs more." },
      { q: "Can my editors publish to the app and website together?", a: "Yes. One CMS publishes to the app, the website and push notifications at the same time." },
      { q: "Will the website rank in Google?", a: "We build it for search: fast pages, structured data, clean URLs and news sitemaps. Rankings still depend on your content and authority." },
      { q: "Can you support Hindi, Arabic or other languages?", a: "Yes, including right-to-left layouts for Arabic." },
      { q: "How long does it take?", a: "Usually 6 to 10 weeks for an MVP and 10 to 14 weeks with live scores." },
    ],
    blogKeywords: ["localization", "push notification", "market"],
  },
  {
    slug: "sports-stats",
    path: "/services/sports-stats-website-development",
    short: "Sports stats",
    name: "Stats & analytics portals",
    note: "Player records, stats databases and analytics, like ESPNcricinfo.",
    like: "ESPNcricinfo",
    metaTitle: "Sports Stats Website Development | Cricket Stats Portals Like Cricinfo",
    metaDesc:
      "Build a sports statistics website and app like ESPNcricinfo: player profiles, records, stats search, rankings and analytics dashboards. Free estimate.",
    eyebrow: "Sports stats & analytics development",
    h1Lead: "Stats portals built on",
    h1Accent: "every number.",
    intro:
      "Player profiles, career records, head-to-head search, rankings and analytics dashboards for fans, media, teams and fantasy players.",
    hero: "/img/sports/baseball.webp",
    heroAlt: "Baseball batter hitting the ball under stadium lights",
    answer:
      "A sports stats portal stores match, player and team data in a searchable database and shows it as profiles, records and charts. A stats website MVP usually costs $15,000 to $30,000 and takes 8 to 12 weeks, plus data feed fees.",
    fact: { value: "SEO", label: "Thousands of player pages" },
    highlight: {
      label: "Stats engine",
      t: "Ask any question of the data.",
      d: "Filter by player, team, venue, format and year to build records, head-to-heads and trends in seconds, with charts fans can share.",
    },
    features: [
      { t: "Player profiles", d: "Career stats, form, records and match history." },
      { t: "Records & rankings", d: "All-time lists, season leaders and rankings." },
      { t: "Head-to-head", d: "Compare players or teams across any filter." },
      { t: "Charts", d: "Wagon wheels, heat maps, trends and shareable graphics." },
      { t: "Fantasy insights", d: "Form guides, venue stats and pick tips for fantasy players." },
      { t: "Data API", d: "Sell or share your stats through a secure API." },
    ],
    types: [
      { t: "Cricket stats portal", d: "Tests, ODIs, T20s and leagues with deep records." },
      { t: "Football analytics", d: "xG, passing maps, player and team comparisons." },
      { t: "Fantasy research tool", d: "Projections and matchup tools for fantasy players." },
      { t: "Team & academy analytics", d: "Private dashboards for coaches and scouts." },
    ],
    tiers: [
      { name: "Stats website MVP", price: "$15k–30k", time: "8–12 weeks", d: "Database, player and team pages, records, search and admin." },
      { name: "Stats + apps", price: "$30k–60k", time: "12–18 weeks", d: "Adds Android and iOS apps, charts, comparisons and live scores." },
      { name: "Analytics platform", price: "$60k+", time: "18+ weeks", d: "Advanced models, dashboards, data API and paid plans." },
      { name: "Running costs", price: "Monthly", time: "Data + hosting", d: "Historical and live data licences, servers and CDN." },
    ],
    tech: [
      { k: "Data", v: "Licensed historical and live data, cleaned into one database with player and team IDs." },
      { k: "Search", v: "Fast filtered queries with PostgreSQL or Elasticsearch, cached for big traffic." },
      { k: "SEO", v: "Static player, team and record pages with structured data so they can rank." },
      { k: "Charts", v: "Interactive charts on web and app, plus image export for social sharing." },
    ],
    faqs: [
      { q: "How much does a stats website like ESPNcricinfo cost?", a: "A stats website MVP usually costs $15,000 to $30,000. With apps, charts and live scores it is often $30,000 to $60,000. Historical data licences are separate." },
      { q: "Where does historical data come from?", a: "From licensed data providers, official league data, or your own collected data. We clean and import it into one database." },
      { q: "Can thousands of player pages rank on Google?", a: "Yes, if they have useful unique stats, fast pages and structured data. We build them that way." },
      { q: "Can I sell my stats data?", a: "Yes. We can build a secure data API with keys, limits and billing, as long as your data licence allows it." },
      { q: "How long does it take?", a: "Usually 8 to 12 weeks for a website MVP and 12 to 18 weeks with apps." },
    ],
    blogKeywords: ["statistics", "data api", "scoring engine"],
  },
  {
    slug: "tournament",
    path: "/services/tournament-management-app-development",
    short: "Tournament",
    name: "Tournament & league apps",
    note: "Local tournaments, live scoring and streaming, like TennisCricket.",
    like: "TennisCricket",
    metaTitle: "Tournament Management App Development | Cricket League Apps",
    metaDesc:
      "Build a tournament and league app for cricket, football or any sport: team registration, fixtures, live scoring, points tables, live streaming and payments. Free estimate.",
    eyebrow: "Tournament & league app development",
    h1Lead: "Run every tournament",
    h1Accent: "from one app.",
    intro:
      "Team registration, auctions, fixtures, live scoring, points tables, streaming and entry fees for local, corporate and pro leagues.",
    hero: "/img/sports/cricket.webp",
    heroAlt: "Batter and wicketkeeper during a cricket match on a local ground",
    answer:
      "A tournament app lets organisers register teams, make fixtures, score matches live and publish tables and stats. An MVP with registration, fixtures, live scoring and tables usually costs $10,000 to $20,000 and takes 6 to 10 weeks.",
    fact: { value: "Any sport", label: "Cricket, football, kabaddi and more" },
    highlight: {
      label: "Live scoring",
      t: "Score from the ground, live everywhere.",
      d: "A simple scorer app updates scores ball by ball. Players, fans and sponsors see it live with commentary, stats and a points table.",
    },
    features: [
      { t: "Registration", d: "Teams, players, documents and entry fees online." },
      { t: "Fixtures & draws", d: "Leagues, knockouts and groups made automatically." },
      { t: "Player auction", d: "Live auctions for franchise-style leagues." },
      { t: "Live streaming", d: "Stream from a phone with score overlays." },
      { t: "Player stats", d: "Career stats and leaderboards for every player." },
      { t: "Sponsors", d: "Banner slots, title sponsors and awards." },
    ],
    types: [
      { t: "Tennis-ball cricket", d: "Local and night tournaments with live scoring and streaming." },
      { t: "Corporate leagues", d: "Company sports days, leagues and leaderboards." },
      { t: "Football and futsal", d: "Club leagues, cups and five-a-side tournaments." },
      { t: "Academies", d: "Training, attendance, player reports and fees." },
    ],
    tiers: [
      { name: "Tournament MVP", price: "$10k–20k", time: "6–10 weeks", d: "Registration, fixtures, live scoring, tables and admin." },
      { name: "League platform", price: "$20k–40k", time: "10–14 weeks", d: "Auctions, streaming, payments, player stats and sponsors." },
      { name: "Multi-sport network", price: "$40k+", time: "14+ weeks", d: "Many organisers, many sports, marketplace and white-label." },
      { name: "Running costs", price: "Monthly", time: "Hosting + streaming", d: "Servers, video streaming and SMS or payment fees." },
    ],
    tech: [
      { k: "Scoring", v: "Offline-friendly scorer app that syncs when the network returns at the ground." },
      { k: "Streaming", v: "Phone-to-cloud live streaming with score overlays, through a streaming provider." },
      { k: "Payments", v: "Entry fees and sponsorships through local and global payment gateways." },
      { k: "Apps", v: "Android, iOS and web, plus an organiser dashboard." },
    ],
    faqs: [
      { q: "How much does a tournament app like TennisCricket cost?", a: "A tournament MVP with registration, fixtures, live scoring and tables usually costs $10,000 to $20,000. With auctions, streaming and payments it is often $20,000 to $40,000." },
      { q: "Can scorers update scores without good internet?", a: "Yes. The scorer app works offline and syncs when the connection comes back." },
      { q: "Can I live stream matches?", a: "Yes. Organisers can stream from a phone with live score overlays." },
      { q: "Which sports do you support?", a: "Cricket, tennis-ball cricket, football, futsal, kabaddi, basketball and others. The scoring rules are set per sport." },
      { q: "How long does it take?", a: "Usually 6 to 10 weeks for an MVP and 10 to 14 weeks for a full league platform." },
    ],
    blogKeywords: ["admin panel", "features", "mvp"],
  },
];

export const SPORTS_APP_BY_SLUG = Object.fromEntries(SPORTS_APP_PAGES.map((p) => [p.slug, p])) as Record<
  SportsAppSlug,
  SportsAppPageContent
>;
