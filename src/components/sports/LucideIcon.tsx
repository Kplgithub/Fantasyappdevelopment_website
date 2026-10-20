import React from "react";
import { 
  Zap, Users, Trophy, Globe, CreditCard, 
  Sliders, Coins, ShieldCheck, TrendingUp, 
  Percent, Megaphone, Crown, HelpCircle,
  UserCheck, RefreshCw, BarChart3, History,
  Calendar, Cpu, Sparkles, Bot, ShieldAlert,
  Smartphone, Shuffle, Server,
  Bell, Building2, Gift, Languages, Layers, ShoppingBag, Tv, UserPlus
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
  Crown,
  UserCheck,
  RefreshCw,
  BarChart3,
  History,
  Calendar,
  Cpu,
  Sparkles,
  Bot,
  ShieldAlert,
  Smartphone,
  Shuffle,
  Server,
  Bell,
  Building2,
  Gift,
  Languages,
  Layers,
  ShoppingBag,
  Tv,
  UserPlus,
};

interface LucideIconProps {
  name: string;
  className?: string;
}

export default function LucideIcon({ name, className }: LucideIconProps) {
  const IconComponent = iconMap[name] || HelpCircle;
  return <IconComponent className={className} />;
}
