import AiPage, { aiPageMetadata } from "@/components/site/AiPage";

export const revalidate = 300;

export const metadata = aiPageMetadata("ai-game-chatbot");

export default function AiGameChatbotPage() {
  return <AiPage slug="ai-game-chatbot" />;
}
