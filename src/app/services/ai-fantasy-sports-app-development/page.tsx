import AiPage, { aiPageMetadata } from "@/components/site/AiPage";

export const revalidate = 300;

export const metadata = aiPageMetadata("ai-fantasy");

export default function AiFantasyPage() {
  return <AiPage slug="ai-fantasy" />;
}
