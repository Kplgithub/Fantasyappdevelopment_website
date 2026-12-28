import MarketPage, { marketMetadata } from "@/components/site/MarketPage";

export const revalidate = 300;

export const metadata = marketMetadata("uk");

export default function FantasyAppDevelopmentUKPage() {
  return <MarketPage slug="uk" />;
}
