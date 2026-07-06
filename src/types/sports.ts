export interface Feature {
  title: string;
  description: string;
  iconName: string; // The name of the icon from lucide-react to render dynamically
}

export interface GameFormat {
  title: string;
  description: string;
  badge?: string;
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface SportConfig {
  id: string;
  name: string;
  title: string;
  subtitle: string;
  heroDescription: string;
  heroImage: string; // The URL/path to the image (e.g. /images/sports/cricket.png)
  accentGradient: string; // Tailwind class, e.g., "from-emerald-600 via-teal-500 to-indigo-600"
  accentGlow: string; // Tailwind class, e.g., "from-emerald-500/10 to-brand-indigo/10"
  badgeBg: string; // Tailwind class, e.g., "bg-emerald-50 border-emerald-100 text-emerald-700"
  primaryBtnBg: string; // Tailwind class, e.g., "bg-emerald-600 hover:bg-emerald-700 shadow-[0_10px_25px_rgba(16,185,129,0.2)]"
  stats: { label: string; value: string }[];
  features: {
    user: Feature[];
    admin: Feature[];
    advanced?: Feature[];
  };
  formats: GameFormat[];
  monetization: Feature[];
  process: { title: string; description: string }[];
  techStack: { category: string; items: string[] }[];
  faqs: FAQItem[];
}
