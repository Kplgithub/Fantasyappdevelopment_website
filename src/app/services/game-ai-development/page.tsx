import AiPage, { aiPageMetadata } from "@/components/site/AiPage";

export const revalidate = 300;

export const metadata = aiPageMetadata("game-ai");

export default function GameAiPage() {
  return <AiPage slug="game-ai" />;
}
