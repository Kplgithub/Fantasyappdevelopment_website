import SportPage, { sportMetadata } from "@/components/site/SportPage";

export const revalidate = 300;

export const metadata = sportMetadata("kabaddi");

export default function FantasyKabaddiAppDevelopmentPage() {
  return <SportPage sport="kabaddi" />;
}
