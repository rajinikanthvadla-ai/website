import type { Metadata } from "next";
import SeoAlias from "@/components/SeoAlias";

export const metadata: Metadata = {
  title: "Enterprise MLOps Training",
  alternates: { canonical: "https://rajinikanthvadla.com/mlops-aiops-masterclass/" },
};

export default function EnterpriseMLOpsCoursePage() {
  return (
    <SeoAlias
      title="MLOps masterclass"
      message="This program is now the unified MLOps, AIOps, LLMOps and AI Agents masterclass."
      href="/mlops-aiops-masterclass/"
      cta="View masterclass"
    />
  );
}
