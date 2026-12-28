import SportPage, { sportMetadata } from "@/components/site/SportPage";

export const revalidate = 300;

export const metadata = sportMetadata("baseball");

export default function FantasyBaseballAppDevelopmentPage() {
  return <SportPage sport="baseball" />;
}
