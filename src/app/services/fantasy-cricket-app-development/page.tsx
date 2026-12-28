import SportPage, { sportMetadata } from "@/components/site/SportPage";

export const revalidate = 300;

export const metadata = sportMetadata("cricket");

export default function FantasyCricketAppDevelopmentPage() {
  return <SportPage sport="cricket" />;
}
