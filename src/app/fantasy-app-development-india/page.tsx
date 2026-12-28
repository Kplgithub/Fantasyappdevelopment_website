import MarketPage, { marketMetadata } from "@/components/site/MarketPage";

export const revalidate = 300;

export const metadata = marketMetadata("india");

export default function FantasyAppDevelopmentIndiaPage() {
  return <MarketPage slug="india" />;
}
