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

export interface BenefitItem {
  num: string;
  title: string;
  desc: string | React.ReactNode;
  image?: string;
}

export interface CloneItem {
  title: string;
  brand: string;
  desc: string;
  icon?: React.ElementType;
  iconName?: string;
  glowColor?: string;
  accentBorder?: string;
  accentBg?: string;
  bulletColor?: string;
  badgeText?: string;
  features: string[];
}

export interface CloneAppConfig {
  badgeText?: string;
  title?: string | React.ReactNode;
  description?: string | React.ReactNode;
  clones?: CloneItem[];
}

export interface SolutionItem {
  title: string;
  desc: string;
  iconName: string;
  highlights: string[];
}

export interface SolutionsConfig {
  badgeText?: string;
  title?: string | React.ReactNode;
  description?: string | React.ReactNode;
  items?: SolutionItem[];
}

export interface WhyChooseConfig {
  badgeText?: string;
  title?: string | React.ReactNode;
  description?: string | React.ReactNode;
  paragraphs?: string[];
  pillars?: { title: string; desc: string }[];
  metrics?: { value: string; label: string; desc: string; iconName?: string }[];
}

export interface AiFeatureItem {
  title: string;
  description: string;
  iconName?: string;
}

export interface AiSectionConfig {
  badgeText?: string;
  title?: string | React.ReactNode;
  paragraphs?: string[];
  features?: AiFeatureItem[];
  image?: string;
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
    title?: string | React.ReactNode;
    description?: string | React.ReactNode;
    advancedTabLabel?: string;
  };
  formats: GameFormat[];
  monetization: Feature[];
  monetizationTitle?: string | React.ReactNode;
  monetizationDescription?: string | React.ReactNode;
  process: { title: string; description: string }[];
  processTitle?: string | React.ReactNode;
  processDescription?: string | React.ReactNode;
  techStack: { category: string; items: string[] }[];
  faqs: FAQItem[];
  benefits?: {
    title: string | React.ReactNode;
    subtitle: string;
    items: BenefitItem[];
  };
  cloneApp?: CloneAppConfig;
  solutions?: SolutionsConfig;
  whyChoose?: WhyChooseConfig;
  aiSection?: AiSectionConfig;
  tournaments?: {
    description?: string;
    groups: { category: string; items: { name: string; popular: boolean }[] }[];
  };
}
