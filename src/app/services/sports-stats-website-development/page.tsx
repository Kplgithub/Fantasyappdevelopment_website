import SportsAppPage, { sportsAppMetadata } from "@/components/site/SportsAppPage";

export const revalidate = 300;

export const metadata = sportsAppMetadata("sports-stats");

export default function SportsStatsAppPage() {
  return <SportsAppPage slug="sports-stats" />;
}
