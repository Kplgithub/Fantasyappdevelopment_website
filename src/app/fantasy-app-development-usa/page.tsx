import MarketPage, { marketMetadata } from "@/components/site/MarketPage";

export const revalidate = 300;

export const metadata = marketMetadata("usa");

export default function FantasyAppDevelopmentUSAPage() {
  return <MarketPage slug="usa" />;
}
