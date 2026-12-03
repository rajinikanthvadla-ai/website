import type { Metadata } from "next";
import Link from "next/link";
import BreadcrumbJsonLd from "@/components/BreadcrumbJsonLd";
import K8sCurriculum from "@/components/devops-labs/K8sCurriculum";
import K8sPracticeStudio from "@/components/devops-labs/K8sPracticeStudio";
import { LINKS, SITE } from "@/lib/constants";
import { DEVOPS_LABS } from "@/lib/devops-labs";

const PAGE_URL = `${SITE.url}${DEVOPS_LABS.path}`;

export const metadata: Metadata = {
  title: {
    absolute: "DevOps Labs | Kubernetes Fundamentals for Beginners | Rajinikanth Vadla",
  },
  description:
    "Beginner Kubernetes on rajinikanthvadla.com  -  complete fundamentals section by section with logo diagrams, then ZenOne dry-run kubectl practice. Separate from LLM Labs.",
  keywords: [
    "DevOps Labs",
    "Kubernetes for beginners",
    "Kubernetes fundamentals",
    "kubectl basics",
    "Rajinikanth Vadla",
  ],
  alternates: { canonical: PAGE_URL },
  openGraph: {
    title: "DevOps Labs | Kubernetes Fundamentals | Rajinikanth Vadla",
    description:
      "Section-by-section Kubernetes fundamentals with diagrams, then dry-run practice on this site.",
    url: PAGE_URL,
    type: "website",
    siteName: SITE.name,
  },
  robots: { index: true, follow: true },
};

export default function DevOpsLabsPage() {
  return (
    <div>
      <BreadcrumbJsonLd items={[{ name: "DevOps Labs", path: DEVOPS_LABS.path }]} />

      <section className="bg-slate-900 text-white border-b border-slate-700">
        <div className="max-w-7xl mx-auto px-6 py-16 md:py-24">
          <p className="text-xs font-bold uppercase tracking-wide text-orange-400 mb-3">
            {DEVOPS_LABS.brand} / {DEVOPS_LABS.product} / {DEVOPS_LABS.notebookBrand}
          </p>
          <h1 className="font-display text-4xl md:text-5xl font-bold text-balance mb-4 max-w-3xl">
            Kubernetes for beginners
          </h1>
          <p className="text-slate-300 text-lg leading-relaxed text-pretty max-w-2xl mb-4">
            Complete fundamentals on this page  -  what Kubernetes is, how the cluster works, every
            core object, networking, config, and kubectl  -  with clear logo diagrams. Then practice
            in a dry-run terminal here.
          </p>
          <p className="text-sm text-slate-400 max-w-2xl mb-8 text-pretty">
            DevOps Labs is separate from LLM Labs. This track stays on Kubernetes. No notebooks, no
            Colab, no GitHub homework on this page.
          </p>
          <div className="flex flex-wrap gap-3">
            <a
              href="#start-here"
              className="inline-flex px-5 py-3 rounded-lg text-sm font-semibold bg-orange-500 text-white hover:bg-orange-600"
            >
              Start the fundamentals
            </a>
            <a
              href="#practice-studio"
              className="inline-flex px-5 py-3 rounded-lg text-sm font-semibold border-2 border-slate-500 text-white hover:border-white"
            >
              Jump to dry-run practice
            </a>
            <Link
              href="/ai-labs/"
              className="inline-flex px-5 py-3 rounded-lg text-sm font-semibold border-2 border-slate-500 text-white hover:border-white"
            >
              LLM Labs
            </Link>
          </div>
        </div>
      </section>

      <K8sCurriculum />

      <section
        id="practice-studio"
        className="py-24 md:py-28 bg-slate-50 border-b border-slate-200 scroll-mt-28"
      >
        <div className="max-w-7xl mx-auto px-6">
          <div className="max-w-3xl mb-8">
            <p className="text-xs font-bold uppercase tracking-wide text-blue-700 mb-3">
              Section 11 · Dry-run practice
            </p>
            <h2 className="font-display text-3xl font-bold text-slate-900 text-balance mb-3">
              Try the commands you just learned
            </h2>
            <p className="text-slate-600 text-pretty leading-relaxed mb-4">
              Left side: guided steps. Right side: ZenOne dry-run terminal on this website. Click{" "}
              <span className="font-semibold text-slate-900">Run in terminal</span> and watch the
              flow.
            </p>
            <p
              className="text-sm text-slate-600 leading-relaxed border border-slate-200 bg-white rounded-lg px-4 py-3"
              role="note"
            >
              <span className="font-semibold text-slate-900">Dry run only.</span> Built so you can see
              how kubectl habits feel. It is not a real cluster.
            </p>
          </div>
          <K8sPracticeStudio initialLabId="kickstart" />
        </div>
      </section>

      <section className="py-16 md:py-20 bg-white border-b border-slate-200">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <h2 className="font-display text-3xl font-bold text-slate-900 mb-4 text-balance">
            After fundamentals
          </h2>
          <p className="text-slate-600 mb-8 leading-relaxed text-pretty">
            When you want production platforms, mentorship, and live cohorts, continue with a
            program. Fundamentals on this page stay free.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <Link
              href="/mlops-aiops-masterclass/"
              className="inline-flex px-5 py-3 rounded-lg text-sm font-semibold bg-blue-700 text-white hover:bg-blue-800"
            >
              Masterclass
            </Link>
            <Link
              href="/courses/fde/"
              className="inline-flex px-5 py-3 rounded-lg text-sm font-semibold bg-orange-500 text-white hover:bg-orange-600"
            >
              FDE course
            </Link>
            <a
              href={LINKS.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex px-5 py-3 rounded-lg text-sm font-semibold bg-emerald-600 text-white hover:bg-emerald-700"
            >
              WhatsApp Rajinikanth
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
