import PracticePreview from "@/components/course/PracticePreview";
import { Cover } from "@/components/course/Edition";
import type { Metadata } from "next";
import Link from "next/link";
import BreadcrumbJsonLd from "@/components/BreadcrumbJsonLd";
import PortfolioList from "@/components/PortfolioList";
import { getProjects } from "@/lib/cms";

export const metadata: Metadata = {
  title: "Projects: AI Agents, RAG and MLOps Platforms Built in Production",
  description:
    "Production work by Rajinikanth Vadla: multi-agent AIOps incident triage, RAG support chatbots, fraud detection MLOps, document intelligence, and the open-source Orphanaut cloud cleanup app.",
  alternates: { canonical: "https://rajinikanthvadla.com/projects/" },
};

export default async function ProjectsPage() {
  const projects = await getProjects();
  return (
    <>
      <BreadcrumbJsonLd items={[{ name: "Projects", path: "/projects/" }]} />
      <section className="rvBusiness">
        <div className="businessHero"><div>
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-teal-700 mb-3">Portfolio</p>
          <h1 className="font-display text-3xl md:text-5xl font-bold text-[#0f172a] leading-tight mb-4">
            AI systems I’ve built <em>in production</em>
          </h1>
          <p className="text-base md:text-lg text-slate-600 leading-relaxed max-w-2xl mb-6">
            Try a simulated engineering decision, then explore the architecture and results of my production projects below.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link href="/work-with-me/#request" className="notion-btn notion-btn--accent">
              Discuss a project
            </Link>
            <Link href="/courses/" className="notion-btn notion-btn--ghost">
              Learn to build it yourself
            </Link>
          </div>
        </div>
        <a className="businessArt" href="#case-studies">
            <Cover i={1} />
            <span>Explore the case studies <b aria-hidden>→</b></span>
          </a>
        </div>
      </section>

      <PracticePreview />
      <PortfolioList projects={projects} />
    </>
  );
}
