import SportPage, { sportMetadata } from "@/components/site/SportPage";

export const revalidate = 300;

export const metadata = sportMetadata("football");

export default function FantasyFootballAppDevelopmentPage() {
  return <SportPage sport="football" />;
}
