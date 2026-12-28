import SportsAppPage, { sportsAppMetadata } from "@/components/site/SportsAppPage";

export const revalidate = 300;

export const metadata = sportsAppMetadata("sports-news");

export default function SportsNewsAppPage() {
  return <SportsAppPage slug="sports-news" />;
}
