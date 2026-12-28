import SportPage, { sportMetadata } from "@/components/site/SportPage";

export const revalidate = 300;

export const metadata = sportMetadata("basketball");

export default function FantasyBasketballAppDevelopmentPage() {
  return <SportPage sport="basketball" />;
}
