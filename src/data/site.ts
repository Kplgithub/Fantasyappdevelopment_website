// Shared navigation, sports and market data for the 2026 site design.

export const CONTACT = {
  email: "info@fantasyappdevelopment.com",
  phoneDisplay: "+91 95719 99427",
  phoneHref: "tel:+919571999427",
  whatsapp: "https://wa.me/919571999427?text=Hi%2C%20I%20want%20to%20build%20a%20fantasy%20sports%20app",
  city: "Jaipur, India",
};

export type SportKey = "football" | "cricket" | "basketball" | "baseball" | "hockey" | "kabaddi";

export const SPORTS: {
  key: SportKey;
  name: string;
  href: string;
  blurb: string;
  card: string;
  pos?: string;
}[] = [
  { key: "football", name: "Fantasy Football", href: "/services/fantasy-football-app-development", blurb: "Soccer and NFL-style leagues, daily contests and season-long play.", card: "/img/sports/football-card.webp", pos: "center" },
  { key: "cricket", name: "Fantasy Cricket", href: "/services/fantasy-cricket-app-development", blurb: "T20, ODI and Test formats with ball-by-ball live scoring.", card: "/img/sports/cricket-card.webp", pos: "60% center" },
  { key: "basketball", name: "Fantasy Basketball", href: "/services/fantasy-basketball-app-development", blurb: "NBA-style daily fantasy, best ball and player pick'em.", card: "/img/sports/basketball-card.webp", pos: "center" },
  { key: "baseball", name: "Fantasy Baseball", href: "/services/fantasy-baseball-app-development", blurb: "MLB-style lineups with real-time stat scoring.", card: "/img/sports/baseball-card.webp", pos: "45% center" },
  { key: "hockey", name: "Fantasy Hockey", href: "/services/fantasy-hockey-app-development", blurb: "NHL-style slates, season leagues and live goal alerts.", card: "/img/sports/hockey-card.webp", pos: "center" },
  { key: "kabaddi", name: "Fantasy Kabaddi", href: "/services/fantasy-kabaddi-app-development", blurb: "Raid and tackle-based scoring for kabaddi leagues.", card: "/img/sports/kabaddi-card.webp", pos: "30% center" },
];

export const MARKETS = [
  { code: "US", name: "United States", note: "DFS, season-long and pick'em apps with state-by-state geofencing and age checks." },
  { code: "UK", name: "United Kingdom", note: "Free-to-play and prize games, with UK Gambling Commission rules checked before launch." },
  { code: "UAE", name: "UAE & Middle East", note: "Free-to-play and sponsor-funded fantasy for football and cricket fans, with Arabic on request." },
  { code: "AU", name: "Australia", note: "AFL, NRL, cricket and footy tipping apps built around local rules." },
  { code: "IN", name: "India", note: "Free-to-play and rewards-based fantasy, compliant with the Online Gaming Act, 2025." },
];

export const NAV = [
  { label: "Services", href: "/#services" },
  { label: "Markets", href: "/#markets" },
  { label: "Work", href: "/portfolio" },
  { label: "Company", href: "/about-us" },
  { label: "Insights", href: "/blogs" },
  { label: "Contact", href: "/contact" },
];
