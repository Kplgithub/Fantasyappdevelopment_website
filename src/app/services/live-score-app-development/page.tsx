import SportsAppPage, { sportsAppMetadata } from "@/components/site/SportsAppPage";

export const revalidate = 300;

export const metadata = sportsAppMetadata("live-score");

export default function LiveScoreAppPage() {
  return <SportsAppPage slug="live-score" />;
}
