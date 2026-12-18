import type { Metadata } from "next";
import SeoAlias from "@/components/SeoAlias";

export const metadata: Metadata = {
  title: "AI Agents & GenAI Course",
  alternates: { canonical: "https://rajinikanthvadla.com/ai-agents-course/" },
};

export default function AIAgentsGenAIPage() {
  return (
    <SeoAlias
      title="AI Agents and GenAI"
      message="This content lives on the dedicated AI Agents course page, with free YouTube labs embedded. Full enrollment is through the masterclass."
      href="/ai-agents-course/"
      cta="Open AI Agents course"
    />
  );
}
