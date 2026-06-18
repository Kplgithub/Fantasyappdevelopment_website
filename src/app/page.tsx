import Hero from "@/components/Hero";
import SportsSelector from "@/components/SportsSelector";
import Features from "@/components/Features";
import HowItWorks from "@/components/HowItWorks";
import ContactCTA from "@/components/ContactCTA";

export default function Home() {
  return (
    <div className="flex flex-col bg-brand-dark min-h-screen text-zinc-100 overflow-x-hidden">
      <Hero />
      <SportsSelector />
      <Features />
      <HowItWorks />
      <ContactCTA />
    </div>
  );
}
