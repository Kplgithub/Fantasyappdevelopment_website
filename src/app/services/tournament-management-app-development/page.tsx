import SportsAppPage, { sportsAppMetadata } from "@/components/site/SportsAppPage";

export const revalidate = 300;

export const metadata = sportsAppMetadata("tournament");

export default function TournamentAppPage() {
  return <SportsAppPage slug="tournament" />;
}
