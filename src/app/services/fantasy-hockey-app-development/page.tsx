import SportPage, { sportMetadata } from "@/components/site/SportPage";

export const revalidate = 300;

export const metadata = sportMetadata("hockey");

export default function FantasyHockeyAppDevelopmentPage() {
  return <SportPage sport="hockey" />;
}
