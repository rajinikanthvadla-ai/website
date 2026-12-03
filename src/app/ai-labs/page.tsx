import type { Metadata } from "next";
import Link from "next/link";
import BreadcrumbJsonLd from "@/components/BreadcrumbJsonLd";
import ZenOneNotebookUpload from "@/components/ai-labs/ZenOneNotebookUpload";
import { LINKS, SITE } from "@/lib/constants";
import {
  AI_LABS,
  AI_LAB_TRACKS,
  colabUrlForNotebook,
  githubUrlForNotebook,
} from "@/lib/ai-labs";

const PAGE_URL = `${SITE.url}${AI_LABS.path}`;

export const metadata: Metadata = {
  title: {
    absolute: "LLM Labs | ZenOne Notebooks in Google Colab | Rajinikanth Vadla",
  },
  description:
    "Rajinikanth Vadla LLM Labs — ZenOne notebooks for the full LLM user journey. Open in Google Colab with your Gmail, or upload a local notebook with our branding.",
  keywords: [
    "LLM Labs",
    "ZenOne notebook",
    "Google Colab notebook",
    "Rajinikanth Vadla LLM Labs",
    "LLM user journey",
    "prompt engineering lab",
  ],
  alternates: { canonical: PAGE_URL },
  openGraph: {
    title: "LLM Labs | ZenOne | Rajinikanth Vadla",
    description:
      "ZenOne LLM user journey + kickstart. Upload your notebook or open in Colab with your Google login.",
    url: PAGE_URL,
    type: "website",
    siteName: SITE.name,
  },
  robots: { index: true, follow: true },
};

export default function AiLabsPage() {
  const llmTrack = AI_LAB_TRACKS.find((t) => t.id === "llm")!;

  return (
    <div>
      <BreadcrumbJsonLd items={[{ name: "LLM Labs", path: AI_LABS.path }]} />

      <section className="bg-slate-900 text-white border-b border-slate-700">
        <div className="max-w-7xl mx-auto px-6 py-16 md:py-24">
          <p className="text-xs font-bold uppercase tracking-wide text-orange-400 mb-3">
            {AI_LABS.brand} / {AI_LABS.product} / {AI_LABS.notebookBrand}
          </p>
          <h1 className="font-display text-4xl md:text-5xl font-bold mb-4 max-w-3xl">
            {AI_LABS.product}
          </h1>
          <p className="text-slate-300 text-lg leading-relaxed max-w-2xl mb-6">
            {AI_LABS.tagline}
          </p>
          <p className="text-sm text-slate-400 max-w-2xl mb-8">
            This hub stays on{" "}
            <span className="text-white font-semibold">rajinikanthvadla.com</span>. Notebooks open
            in Google Colab with your Gmail — that is how Colab auth works.{" "}
            {AI_LABS.notebookBrand} branding stays in the notebook and on this page.
          </p>
          <div className="flex flex-wrap gap-3">
            <a
              href="#llm-journey"
              className="inline-flex px-5 py-3 rounded-lg text-sm font-semibold bg-orange-500 text-white hover:bg-orange-600"
              data-track="LLM Labs: hero jump journey"
            >
              Open LLM user journey
            </a>
            <a
              href="#upload-notebook"
              className="inline-flex px-5 py-3 rounded-lg text-sm font-semibold border-2 border-slate-500 text-white hover:border-white"
              data-track="LLM Labs: hero jump upload"
            >
              Upload notebook
            </a>
            <Link
              href="/devops-labs/"
              className="inline-flex px-5 py-3 rounded-lg text-sm font-semibold border-2 border-slate-500 text-white hover:border-white"
            >
              DevOps Labs (K8s)
            </Link>
          </div>
        </div>
      </section>

      <section id="llm-labs" className="py-16 md:py-24 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-6">
          <div className="max-w-3xl mb-10">
            <p className="text-xs font-bold uppercase tracking-wide text-blue-700 mb-3">
              {AI_LABS.notebookBrand}
            </p>
            <h2 className="font-display text-3xl font-bold text-slate-900 mb-3">{llmTrack.title}</h2>
            <p className="text-slate-600 leading-relaxed">{llmTrack.blurb}</p>
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            {llmTrack.cards
              .filter((card) => card.id !== "upload")
              .map((card) => {
                const isLive = card.status === "live" && Boolean(card.notebookPath);
                const colabHref = card.notebookPath
                  ? colabUrlForNotebook(card.notebookPath)
                  : null;
                const githubHref = card.notebookPath
                  ? githubUrlForNotebook(card.notebookPath)
                  : null;
                const anchorId = card.id === "journey" ? "llm-journey" : undefined;

                return (
                  <article
                    id={anchorId}
                    key={card.id}
                    className={`panel p-6 flex flex-col scroll-mt-24 ${
                      card.featured ? "border-l-4 border-l-orange-500" : ""
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <p className="text-xs font-bold uppercase tracking-wide text-slate-500">
                        {card.featured ? "Primary" : "Quick"}
                      </p>
                      <span
                        className={`text-[10px] font-bold uppercase tracking-wide px-2 py-0.5 rounded ${
                          isLive ? "bg-orange-500 text-white" : "bg-slate-200 text-slate-600"
                        }`}
                      >
                        {isLive ? "Live" : "Soon"}
                      </span>
                    </div>
                    <h3 className="font-display font-bold text-xl text-slate-900 mb-2">
                      {card.title}
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed mb-4 flex-1">{card.blurb}</p>
                    <ul className="flex flex-wrap gap-2 mb-5">
                      {card.tags.map((tag) => (
                        <li
                          key={`${card.id}-${tag}`}
                          className="text-xs font-semibold text-slate-700 bg-slate-100 border border-slate-200 rounded px-2 py-1"
                        >
                          {tag}
                        </li>
                      ))}
                    </ul>

                    {colabHref ? (
                      <div className="space-y-2">
                        <a
                          href={colabHref}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex w-full items-center justify-center px-4 py-2.5 rounded-lg text-sm font-semibold bg-blue-700 text-white hover:bg-blue-800"
                          data-track={`LLM Labs: open ${card.id} Colab`}
                        >
                          Open in Google Colab →
                        </a>
                        {githubHref ? (
                          <a
                            href={githubHref}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex w-full items-center justify-center px-4 py-2.5 rounded-lg text-sm font-semibold border-2 border-slate-300 text-slate-700 hover:border-slate-500"
                          >
                            View notebook on GitHub
                          </a>
                        ) : null}
                      </div>
                    ) : (
                      <p className="text-sm font-semibold text-slate-500">Coming soon.</p>
                    )}
                  </article>
                );
              })}
          </div>

          {llmTrack.cards
            .filter((card) => card.id === "upload")
            .map((card) => (
              <article
                id="upload-notebook"
                key={card.id}
                className="panel p-6 md:p-8 mt-4 scroll-mt-24 border-l-4 border-l-blue-700"
              >
                <div className="grid md:grid-cols-2 gap-8 items-start">
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <p className="text-xs font-bold uppercase tracking-wide text-slate-500">
                        Customize
                      </p>
                      <span className="text-[10px] font-bold uppercase tracking-wide px-2 py-0.5 rounded bg-orange-500 text-white">
                        Live
                      </span>
                    </div>
                    <h3 className="font-display font-bold text-xl text-slate-900 mb-2">
                      {card.title}
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed mb-4">{card.blurb}</p>
                    <ul className="flex flex-wrap gap-2">
                      {card.tags.map((tag) => (
                        <li
                          key={`${card.id}-${tag}`}
                          className="text-xs font-semibold text-slate-700 bg-slate-100 border border-slate-200 rounded px-2 py-1"
                        >
                          {tag}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <ZenOneNotebookUpload />
                </div>
              </article>
            ))}

          <div className="panel p-5 md:p-6 mt-8 bg-slate-50">
            <h3 className="font-display font-bold text-lg text-slate-900 mb-2">How it works</h3>
            <ol className="list-decimal pl-5 space-y-2 text-sm text-slate-600 leading-relaxed">
              <li>
                Stay on this {AI_LABS.product} hub for {AI_LABS.notebookBrand} branding and what to
                practice next.
              </li>
              <li>
                Open Kickstart or the full LLM user journey in Google Colab — sign in with your
                Gmail.
              </li>
              <li>
                Or upload a local .ipynb: we stamp {AI_LABS.notebookBrand} branding, download it, and
                open Colab so you File → Upload into your Google session.
              </li>
              <li>Colab compute stays in your account. Return here for the next notebook.</li>
            </ol>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20 bg-slate-50 border-b border-slate-200">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <h2 className="font-display text-3xl font-bold text-slate-900 mb-4">
            From {AI_LABS.product} practice to live cohorts
          </h2>
          <p className="text-slate-600 mb-8 leading-relaxed">
            ZenOne notebooks are free practice. When you want graded delivery, mentorship, and
            interview loops, join a cohort.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <Link
              href="/courses/fde/"
              className="inline-flex px-5 py-3 rounded-lg text-sm font-semibold bg-orange-500 text-white hover:bg-orange-600"
            >
              FDE course
            </Link>
            <Link
              href="/mlops-aiops-masterclass/"
              className="inline-flex px-5 py-3 rounded-lg text-sm font-semibold bg-blue-700 text-white hover:bg-blue-800"
            >
              Masterclass
            </Link>
            <a
              href={LINKS.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex px-5 py-3 rounded-lg text-sm font-semibold bg-emerald-600 text-white hover:bg-emerald-700"
              data-track="LLM Labs: WhatsApp"
            >
              WhatsApp Rajinikanth
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
