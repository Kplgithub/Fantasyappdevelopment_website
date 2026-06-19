import React from "react";
import { 
  Zap, Users, Trophy, Globe, CreditCard, 
  Sliders, Coins, ShieldCheck, TrendingUp, 
  Percent, Megaphone, Crown, HelpCircle 
} from "lucide-react";

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Zap,
  Users,
  Trophy,
  Globe,
  CreditCard,
  Sliders,
  Coins,
  ShieldCheck,
  TrendingUp,
  Percent,
  Megaphone,
  Crown
};

interface LucideIconProps {
  name: string;
  className?: string;
}

export default function LucideIcon({ name, className }: LucideIconProps) {
  const IconComponent = iconMap[name] || HelpCircle;
  return <IconComponent className={className} />;
}
