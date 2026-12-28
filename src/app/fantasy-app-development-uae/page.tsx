import MarketPage, { marketMetadata } from "@/components/site/MarketPage";

export const revalidate = 300;

export const metadata = marketMetadata("uae");

export default function FantasyAppDevelopmentUAEPage() {
  return <MarketPage slug="uae" />;
}
