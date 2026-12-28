import AiPage, { aiPageMetadata } from "@/components/site/AiPage";

export const revalidate = 300;

export const metadata = aiPageMetadata("ai-game-app");

export default function AiGameAppPage() {
  return <AiPage slug="ai-game-app" />;
}
