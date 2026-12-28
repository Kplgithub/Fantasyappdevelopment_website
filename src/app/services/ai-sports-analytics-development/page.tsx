import AiPage, { aiPageMetadata } from "@/components/site/AiPage";

export const revalidate = 300;

export const metadata = aiPageMetadata("ai-sports-analytics");

export default function AiSportsAnalyticsPage() {
  return <AiPage slug="ai-sports-analytics" />;
}
