import Journal from "@/components/Journal";
import type { Metadata } from "next";
import BreadcrumbJsonLd from "@/components/BreadcrumbJsonLd";
import Link from "next/link";
import { getAllArticles } from "@/lib/blog";

export const metadata: Metadata = {
  title: "AI Blog 2027 | Rajinikanth Vadla — Jobs, Market, MLOps, Agents",
  description:
    "Practical AI writing by Rajinikanth Vadla on 2027 jobs, market predictions, MLOps, LLMOps, agents, and FDE — for engineers learning this winter.",
  keywords: [
    "Rajinikanth Vadla",
    "AI jobs 2027",
    "AI market 2027",
    "MLOps blog India",
    "LLMOps best practices",
    "AI Agents tutorial",
    "Forward Deployed Engineering",
  ],
  alternates: { canonical: "https://rajinikanthvadla.com/blog/" },
};

export default async function BlogPage() {
  const sorted = await getAllArticles();
  const [featured, ...rest] = sorted;

  return (
    <>
      <BreadcrumbJsonLd items={[{ name: "Blog", path: "/blog/" }]} />
      <Journal posts={sorted.map(({ content, ...p }) => p)} />
    </>
  );
}
