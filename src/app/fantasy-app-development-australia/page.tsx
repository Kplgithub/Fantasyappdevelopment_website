import MarketPage, { marketMetadata } from "@/components/site/MarketPage";

export const revalidate = 300;

export const metadata = marketMetadata("australia");

export default function FantasyAppDevelopmentAustraliaPage() {
  return <MarketPage slug="australia" />;
}
