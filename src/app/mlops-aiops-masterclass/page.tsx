import type { Metadata } from "next";
import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import BreadcrumbJsonLd from "@/components/BreadcrumbJsonLd";
import MasterclassPath from "@/components/masterclass/MasterclassPath";
import { MLOPS_MASTERCLASS_SYLLABUS } from "@/lib/masterclass-syllabus";
import MasterclassJobMatch from "@/components/masterclass/MasterclassJobMatch";
import GlobalClassTimes from "@/components/masterclass/GlobalClassTimes";
import CoursePricing from "@/components/CoursePricing";
import LeadForm from "@/components/LeadForm";
import { CoursePrice } from "@/components/LocalPrice";
import YouTubeEmbed from "@/components/YouTubeEmbed";
import { fetchApprovedTestimonials } from "@/lib/student-testimonials";
import { COURSE_VIDEOS } from "@/lib/course-videos";
import {
  COURSE_INR,
  COURSE_PLANS,
  COURSE_USD,
  LIVE_COHORT,
} from "@/lib/course-pricing";
import {
  LINKS,
  STRUCTURED_DATA,
  MLOPS_CAPSTONE_PROJECTS,
  MLOPS_CAREER_ROLES,
  MLOPS_MASTERCLASS_DURATION,
  MLOPS_PROGRAM_OVERVIEW,
  MLOPS_PROGRAM_INCLUDES,
  MLOPS_PREREQUISITES,
  MLOPS_TARGET_AUDIENCE,
  YEARS_EXPERIENCE,
  SITE,
} from "@/lib/constants";

const PAGE_PATH = "/mlops-aiops-masterclass/";
const PAGE_URL = `${SITE.url}${PAGE_PATH}`;
const PREVIEW = COURSE_VIDEOS.masterclass[0];
const LIVE_INCLUDES = COURSE_PLANS.find((p) => p.id === "live")!.includes;
const SECTION_LINKS = [
  { href: "#full-syllabus", label: "Syllabus" },
  { href: "#hands-on-training", label: "Hands-on training" },
  { href: "#job-skills", label: "Job skills" },
  { href: "#projects", label: "Projects" },
  { href: "#class-times", label: "Class times" },
  { href: "#pricing", label: "Fees" },
  { href: "#faq", label: "FAQ" },
];

const TRAINING_TOPICS = [
  {
    title: "Agentic AI training with LangGraph and MCP",
    description: "Build agents that call tools, save their state, and pause for human approval. Scope MCP tool permissions and use evaluations to catch regressions before release.",
    href: "#module-7",
    link: "See the agent development module",
  },
  {
    title: "AI platform engineering and GPU infrastructure",
    description: "Set up the platform with Kubernetes, Terraform, and GitOps. Serve an open model with vLLM or KServe and explore GPU memory, quantization, and autoscaling.",
    href: "#module-6",
    link: "See the private LLM serving module",
  },
  {
    title: "MLOps training: only what jobs ask for",
    description: "Version data with DVC, run an Airflow pipeline, track and register models in MLflow, and retrain automatically. A new model goes live only if it beats the current one, and rolls back on drift.",
    href: "#module-3",
    link: "See the MLOps module",
  },
  {
    title: "AIOps training for DevOps and SRE",
    description: "Start with Prometheus metrics and Grafana dashboards. In the AIOps project, triage an alert, propose a fix for human approval, and write the incident summary and runbook.",
    href: "#module-10",
    link: "See the AIOps module",
  },
  {
    title: "LLMOps and production RAG",
    description: "Build document Q&A with citations using hybrid search and reranking. Evaluate it against a set of expected answers, then trace requests and track latency and token cost.",
    href: "#module-5",
    link: "See the retrieval and RAG module",
  },
] as const;

const FAQS = [
  {
    q: "What is the difference between MLOps, LLMOps, and AIOps?",
    a: "MLOps keeps machine learning models running reliably, from experiment tracking to deployment and drift monitoring. LLMOps adds concerns such as prompt versioning, RAG evaluation, and token costs. AIOps uses AI to help operations teams make sense of alerts and incidents. The Masterclass includes a practical project for each area.",
  },
  {
    q: "What is an AI Platform Engineering course?",
    a: "An AI Platform Engineering course teaches you to build and run the systems that put AI into production: Kubernetes and GPU infrastructure, model serving, MLOps pipelines, RAG and LLM apps, agents, evaluation, observability, cost control and AIOps. This masterclass covers all of these with hands-on labs and 4 capstone projects.",
  },
  {
    q: "Who is this masterclass for?",
    a: "DevOps, SRE, cloud, platform and software engineers moving into AI, plus data scientists and ML engineers who need to take models to production. You do not need prior ML experience; the ML and LLM foundations are taught inside the program.",
  },
  {
    q: "What are the prerequisites?",
    a: "Basic programming (Python preferred) and Linux familiarity. We teach Docker, Kubernetes, and ML fundamentals from scratch inside the program.",
  },
  {
    q: "Is this live or recorded?",
    a: "Choose the live cohort for interactive classes, Q&A, mentorship, and lifetime access to recordings. Choose recordings only to study at your own pace with lifetime access to the course materials.",
  },
  {
    q: "Can I try the labs before I enroll?",
    a: "Yes. Start with the free LLM Labs or DevOps Labs on this site. The full Masterclass is a paid program with live and recordings-only options.",
  },
  {
    q: "Do you provide job and placement assistance?",
    a: "Yes. The live cohort includes resume and LinkedIn review, mock interviews, salary negotiation guidance and job referrals where available. This is job support, not a job or salary guarantee. Results depend on your effort, background and the job market.",
  },
  {
    q: "How long is the complete job ready program?",
    a: "The January 2027 cohort runs 4-5 months, Monday to Friday, 8:00 to 9:45 PM IST (14:30 to 16:15 UTC). Eleven modules, a build in every module, and 4 portfolio capstones. Rajinikanth Vadla is the lead mentor. Supportive trainers take selected gap modules and are there for the DevOps and cloud sessions. Mentorship is included. Paid fee: ₹50,000 in India and $599 elsewhere.",
  },
  {
    q: "Is there a Masterclass completion certificate?",
    a: "Yes. You get a course completion certificate with your name once you submit all 4 capstone projects. This applies to both the live cohort and recordings.",
  },
  {
    q: "What if I cannot continue the batch?",
    a: "There are no cash refunds, but you do not lose your fee. You can move to a later live batch or switch to recordings. Full details on the refund policy page: https://rajinikanthvadla.com/refund-policy/",
  },
  {
    q: "Does the syllabus cover LLMOps and AI Agents?",
    a: "Yes, and most of the time goes there. A short private LLM module, then GenAI and RAG, agent development with frameworks and MCP, evaluation and guardrails with AgentOps, and AIOps on the platform you built.",
  },
  {
    q: "Can I join from the USA or outside India?",
    a: "Yes. Classes are live online, Monday to Friday 8:00 to 9:45 PM IST, which is 9:30 to 11:15 AM US Eastern and 6:30 to 8:15 AM US Pacific in winter (one hour later in US clock time from March to November), or 14:30 to 16:15 UTC. Every class is recorded, so you can catch up if the time does not suit you. The fee outside India is $599 live or $399 for recordings, paid securely through Razorpay.",
  },
  {
    q: "What is the AI Platform Engineering course fee in India?",
    a: "In India the live cohort is ₹50,000 and the recordings-only track is ₹35,000, one-time. The live fee includes mentorship and job support. Outside India the fees are $599 live and $399 for recordings.",
  },
] as const;

const SEO_TITLE = "AI Platform Engineering Course: MLOps, LLMOps, AIOps, Agents";
const SEO_DESCRIPTION =
  "Live online AI Platform Engineering course for DevOps, SRE and ML engineers in India, the US and worldwide. MLOps, RAG, GPU serving, agents. Starts Jan 2027.";

export const metadata: Metadata = {
  title: { absolute: SEO_TITLE },
  description: SEO_DESCRIPTION,
  keywords: [
    "AI platform engineering course",
    "AI platform engineer training",
    "MLOps course",
    "MLOps course India",
    "MLOps course online USA",
    "LLMOps course",
    "AIOps course",
    "agentic AI course",
    "AI agents course with MCP",
    "GPU model serving course vLLM Kubernetes",
    "DevOps to MLOps course",
    "AI infrastructure engineer course",
    "Rajinikanth Vadla masterclass",
  ],
  alternates: { canonical: PAGE_URL },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 } },
  openGraph: {
    title: "AI Platform Engineering Masterclass (Live) | Rajinikanth Vadla",
    description:
      "4-5 month live course: MLOps, LLMOps, RAG, private LLM serving on Kubernetes, AI agents with MCP, AIOps. 150+ hours, 4 capstone projects, mentorship. India and worldwide.",
    url: PAGE_URL,
    type: "website",
    siteName: SITE.name,
    locale: "en_IN",
    images: [{ url: SITE.image, width: 1200, height: 630, alt: "AI Platform Engineering Masterclass by Rajinikanth Vadla" }],
  },
  twitter: {
    card: "summary_large_image",
    title: SEO_TITLE,
    description: SEO_DESCRIPTION,
  },
};

const webPageSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": `${PAGE_URL}#webpage`,
  url: PAGE_URL,
  name: SEO_TITLE,
  description: SEO_DESCRIPTION,
  isPartOf: { "@id": `${SITE.url}/#website` },
  author: { "@id": `${SITE.url}/#person` },
  about: { "@id": `${PAGE_URL}#course` },
  mainEntity: { "@id": `${PAGE_URL}#course` },
  primaryImageOfPage: { "@type": "ImageObject", url: `${SITE.url}/assets/og-image.jpg` },
  inLanguage: "en",
};

/** Related pages for internal linking. Every href must be a live, indexable page. */
const RELATED_LINKS = [
  { href: "/roadmap/ai-platform-engineer/", label: "AI Platform Engineer roadmap", note: "Skills and order to learn them" },
  { href: "/roadmap/mlops-engineer/", label: "MLOps Engineer roadmap", note: "What to learn and what to skip" },
  { href: "/roadmap/llmops-engineer/", label: "LLMOps Engineer roadmap", note: "RAG, evals, serving, cost" },
  { href: "/courses/fde/", label: "Forward Deployed AI Engineering course", note: "Recorded, self-paced FDE path" },
  { href: "/blog/devops-to-mlops-one-clear-path-2026/", label: "DevOps to MLOps: one clear path", note: "For DevOps and SRE engineers" },
  { href: "/blog/mlops-llmops-salaries-usa-2027/", label: "MLOps and LLMOps salaries in the USA", note: "Roles and pay ranges" },
  { href: "/blog/mlops-jobs-india-hyderabad-2026/", label: "MLOps jobs in India", note: "What Hyderabad is hiring for" },
  { href: "/global-training/", label: "Live training from your country", note: "Class times by time zone" },
] as const;

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQS.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

function Stars({ rating, size = "sm" }: { rating: number; size?: "sm" | "lg" }) {
  const full = Math.min(5, Math.max(0, Math.round(rating)));
  const cls = size === "lg" ? "text-xl tracking-tight" : "text-sm tracking-tight";
  return (
    <span className={`text-amber-500 ${cls}`} aria-hidden>
      {"★".repeat(full)}
      <span className="text-slate-300">{"★".repeat(5 - full)}</span>
    </span>
  );
}

function IncludeIcon({ type }: { type: "play" | "folder" | "doc" | "infinity" | "chat" | "clock" }) {
  const common = "h-4 w-4 shrink-0 text-slate-700";
  switch (type) {
    case "play":
      return (
        <svg className={common} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
          <rect x="3" y="5" width="18" height="14" rx="2" />
          <path d="M10 9l5 3-5 3V9z" fill="currentColor" stroke="none" />
        </svg>
      );
    case "folder":
      return (
        <svg className={common} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
          <path d="M3 7a2 2 0 012-2h4l2 2h8a2 2 0 012 2v8a2 2 0 01-2 2H5a2 2 0 01-2-2V7z" />
        </svg>
      );
    case "doc":
      return (
        <svg className={common} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
          <path d="M7 3h7l5 5v13a1 1 0 01-1 1H7a1 1 0 01-1-1V4a1 1 0 011-1z" />
          <path d="M14 3v5h5M9 13h6M9 17h6" />
        </svg>
      );
    case "infinity":
      return (
        <svg className={common} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
          <path d="M18.2 8.2a4 4 0 010 7.6L12 12l6.2-3.8zM5.8 8.2a4 4 0 000 7.6L12 12 5.8 8.2z" />
        </svg>
      );
    case "chat":
      return (
        <svg className={common} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
          <path d="M4 5h16v11H8l-4 3V5z" />
        </svg>
      );
    case "clock":
      return (
        <svg className={common} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
          <circle cx="12" cy="12" r="9" />
          <path d="M12 7v5l3 2" />
        </svg>
      );
    default: {
      const _exhaustive: never = type;
      return _exhaustive;
    }
  }
}

const INCLUDE_ICONS = ["play", "clock", "folder", "chat", "doc", "infinity"] as const;

function EnrollButton({ className, track, children }: { className: string; track: string; children?: ReactNode }) {
  return (
    <a href="#pricing" className={className} data-track={track}>
      {children ?? "See fees & enroll"}
    </a>
  );
}

function BuyCard({ ratingAvg, ratingCount }: { ratingAvg: number | null; ratingCount: number }) {
  return (
    <aside className="bg-white text-slate-900 rounded-lg border border-slate-200 overflow-hidden shadow-[0_2px_16px_rgba(15,23,42,0.12)]">
      <div className="relative aspect-video bg-slate-900">
        {PREVIEW ? (
          <iframe
            src={`https://www.youtube.com/embed/${PREVIEW.id}?rel=0`}
            title={PREVIEW.title}
            loading="lazy"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            className="absolute inset-0 h-full w-full"
          />
        ) : (
          <>
            <Image
              src="/assets/rajinikanth-portrait.jpg"
              alt=""
              fill
              className="object-cover opacity-45"
              sizes="360px"
              priority
            />
            <div className="absolute inset-0 bg-slate-950/35" />
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4">
              <p className="text-base font-bold text-white">AI Platform Engineering Masterclass</p>
              <p className="text-[13px] text-slate-200 mt-1">Live cohort · 150+ hours · mentorship</p>
            </div>
          </>
        )}
      </div>

      <div className="p-5">
        <p className="text-[13px] font-bold uppercase tracking-wide text-orange-600 mb-1">
          Paid live cohort · {LIVE_COHORT.startLabel}
        </p>
        <p className="font-sans font-bold text-slate-900 leading-none text-[1.75rem] md:text-[2rem] tracking-tight">
          <CoursePrice plan="live" />
        </p>
        <p className="text-[13px] text-slate-500 mt-2">
          <span className="px-inr">
            One-time India fee. Recordings ₹{COURSE_INR.recordings.toLocaleString("en-IN")}.
          </span>
          <span className="px-usd">One-time USD fee. Recordings ${COURSE_USD.recordings}.</span>
        </p>
        {ratingAvg !== null ? (
          <p className="mt-2 flex items-center gap-1.5 text-[13px] text-slate-600">
            <Stars rating={ratingAvg} />
            <span className="font-bold text-amber-700">{ratingAvg.toFixed(1)}</span>
            <span className="text-slate-400">Masterclass student reviews ({ratingCount})</span>
          </p>
        ) : (
          <p className="mt-2 text-[13px] text-slate-600">
            <span className="font-semibold text-slate-800">500+ engineers</span> trained · next cohort {LIVE_COHORT.startLabel}
          </p>
        )}

        <EnrollButton
          className="mt-4 block w-full text-center px-4 py-3.5 rounded-lg text-[15px] font-bold bg-orange-500 text-white hover:bg-orange-600"
          track="Masterclass: sticky enroll"
        />
        <p className="mt-2 text-center text-[12px] text-slate-500">
          Paid course · live seat or recordings ·{" "}
          <Link href="/refund-policy/" className="underline hover:text-slate-700">
            Refund policy
          </Link>
        </p>

        <div className="mt-5 border-t border-slate-100 pt-4">
          <p className="text-[13px] font-bold text-slate-900 mb-3">This course includes:</p>
          <ul className="space-y-2.5">
            {MLOPS_PROGRAM_INCLUDES.map((item, i) => (
              <li key={item.label} className="flex gap-2.5 items-start text-[13px] text-slate-700 leading-snug">
                <IncludeIcon type={INCLUDE_ICONS[i % INCLUDE_ICONS.length]} />
                <span>
                  <span className="font-semibold text-slate-900">{item.label}: </span>
                  {item.value}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </aside>
  );
}

export default async function MasterclassPage() {
  // Only approved reviews submitted for the masterclass (separate feedback link).
  const reviews = (await fetchApprovedTestimonials().catch(() => [])).filter((r) =>
    /masterclass/i.test(r.course),
  );
  const ratingCount = reviews.length;
  const ratingAvg =
    ratingCount >= 3
      ? Math.round((reviews.reduce((sum, r) => sum + (r.rating || 5), 0) / ratingCount) * 10) / 10
      : null;

  return (
    <div className="pb-24 lg:pb-0 bg-white relative">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(STRUCTURED_DATA.course) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <BreadcrumbJsonLd
        items={[
          { name: "Courses", path: "/courses/" },
          { name: "AI Platform Engineering Masterclass", path: PAGE_PATH },
        ]}
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 grid lg:grid-cols-[minmax(0,1fr)_360px] lg:grid-rows-[auto_1fr] gap-x-8 lg:gap-x-10">
        <div className="relative bg-slate-900 text-white -mx-4 sm:-mx-6 lg:mx-0 lg:mt-8 px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
          <nav className="mb-4 text-sm text-blue-200" aria-label="Breadcrumb">
            <Link href="/courses/" className="hover:underline">All courses</Link>
          </nav>
          <p className="mb-2 text-sm font-semibold text-orange-300">
            {LIVE_COHORT.startLabel} live cohort
          </p>
          <h1 className="mb-3 max-w-3xl font-display text-[1.85rem] font-bold leading-tight sm:text-4xl xl:text-[2.65rem]">
            AI Platform Engineering Masterclass
          </h1>
          <p className="max-w-xl text-lg leading-snug text-slate-100">
            A live AI Platform Engineering course: deploy ML models, serve private LLMs on Kubernetes, and ship RAG apps and agents with evaluation and monitoring.
          </p>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-slate-300">
            For DevOps, SRE, infrastructure, platform, software and ML engineers in India, the US and worldwide. Covers MLOps, LLMOps, AIOps and AgentOps.
          </p>
          <div className="mt-5 flex flex-wrap gap-2">
            <EnrollButton
              className="inline-flex min-h-11 items-center justify-center rounded-lg bg-blue-700 px-4 text-sm font-bold text-white hover:bg-blue-800"
              track="Masterclass: hero enroll"
            >
              View fees &amp; enroll
            </EnrollButton>
            <a href="#full-syllabus" className="inline-flex min-h-11 items-center justify-center rounded-lg border border-slate-400 px-4 text-sm font-bold text-white hover:border-white">
              View syllabus
            </a>
          </div>
          <a href="#course-updates" className="mt-2 inline-flex min-h-11 items-center text-sm font-semibold text-blue-200 underline underline-offset-4">
            Get course updates
          </a>
          <ul className="mt-5 flex flex-wrap gap-x-4 gap-y-1 text-sm font-semibold text-slate-200">
            <li>{MLOPS_MASTERCLASS_DURATION}</li>
            <li>150+ hours</li>
            <li>4 portfolio projects</li>
            <li>Live classes in English</li>
          </ul>
          <p className="mt-4 max-w-xl rounded-lg border border-slate-600 bg-slate-800/60 px-3 py-2 text-[15px] leading-relaxed text-slate-100">
            Supportive trainers lead selected DevOps and cloud sessions.
          </p>
          <p className="mt-3 text-sm text-slate-300">
            Led by <a href="#instructor" className="font-semibold text-blue-200 underline underline-offset-2">Rajinikanth Vadla</a>
            {ratingAvg !== null && (
              <> · <a href="#reviews" className="text-blue-200 underline underline-offset-2">{ratingAvg.toFixed(1)}/5 · Masterclass student reviews ({ratingCount})</a></>
            )}
          </p>
        </div>

        <div className="hidden lg:block row-span-2 pt-6 md:pt-8 pb-16">
          <div className="sticky top-24">
            <BuyCard ratingAvg={ratingAvg} ratingCount={ratingCount} />
          </div>
        </div>

        <div className="min-w-0 pb-12 md:pb-16">
          <nav aria-label="On this page" className="my-5 flex flex-wrap gap-2 border-b border-slate-200 pb-4">
            {SECTION_LINKS.map(({ href, label }) => (
              <a key={href} href={href} className="inline-flex min-h-11 items-center rounded-lg border border-slate-200 px-3 text-sm font-semibold text-blue-700 hover:border-blue-700 hover:bg-blue-50">
                {label}
              </a>
            ))}
          </nav>

          <div className="space-y-10 md:space-y-12">
            <section id="hands-on-training" className="scroll-mt-24" aria-labelledby="hands-on-training-title">
              <h2 id="hands-on-training-title" className="mb-2 font-sans text-2xl font-bold text-slate-900">What you’ll build in the Masterclass</h2>
              <p className="mb-4 text-sm text-slate-600">
                Choose the skill you want to learn first and jump straight to the syllabus module.
              </p>
              <div className="grid gap-3 sm:grid-cols-2">
                {TRAINING_TOPICS.map(({ title, description, href, link }) => (
                  <article key={title} className="flex flex-col rounded-lg border border-slate-200 bg-white p-4">
                    <h3 className="font-sans text-base font-bold text-slate-900">{title}</h3>
                    <p className="mt-1 flex-1 text-sm leading-relaxed text-slate-600">{description}</p>
                    <a href={href} className="mt-2 inline-flex min-h-11 items-center text-sm font-semibold text-blue-700 underline underline-offset-4">
                      {link}
                    </a>
                  </article>
                ))}
                <article className="rounded-lg border border-blue-200 bg-blue-50 p-4">
                  <h3 className="font-sans text-base font-bold text-slate-900">Try a free lab first</h3>
                  <p className="mt-1 text-sm leading-relaxed text-slate-600">
                    Use an LLM notebook in Colab, or practice Kubernetes commands in a browser simulator.
                  </p>
                  <div className="mt-1 flex flex-wrap gap-x-5">
                    <Link href="/ai-labs/" className="inline-flex min-h-11 items-center text-sm font-semibold text-blue-700 underline underline-offset-4">Free LLM Labs</Link>
                    <Link href="/devops-labs/" className="inline-flex min-h-11 items-center text-sm font-semibold text-blue-700 underline underline-offset-4">Free DevOps Labs</Link>
                  </div>
                </article>
              </div>
            </section>

            <section id="full-syllabus" className="scroll-mt-24">
              <h2 className="font-sans text-2xl font-bold text-slate-900 mb-2">AI Platform Engineering syllabus: {MLOPS_MASTERCLASS_SYLLABUS.length} modules in 20 weeks</h2>
              <p className="text-base text-slate-600 mb-4 leading-relaxed">
                Checked against 21 real 2026 job posts for MLOps, LLMOps and AI platform roles in India, the US, the UK and Singapore. Every module shows what you can do after it, the AWS, Azure and Google Cloud services you use, and what you build.
              </p>
              <MasterclassPath />
              <p className="text-[13px] text-slate-600 mt-4">
                Want the detailed PDF syllabus?{" "}
                <a
                  href={LINKS.whatsappSyllabus}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-blue-700 hover:underline"
                >
                  WhatsApp for syllabus
                </a>
              </p>
            </section>

            <MasterclassJobMatch />

            <section id="projects" className="scroll-mt-24">
              <h2 className="font-sans text-xl md:text-2xl font-bold text-slate-900 mb-3">4 capstone projects for your portfolio</h2>
              <p className="text-[13px] text-slate-600 mb-4">
                Four portfolio pieces you can walk through line by line in a technical interview.
              </p>
              <ul className="grid gap-3 sm:grid-cols-2">
                {MLOPS_CAPSTONE_PROJECTS.map((p) => (
                  <li key={p.title} className="rounded-lg border border-slate-200 bg-slate-50 p-4">
                    <p className="text-[14px] font-bold text-slate-900">{p.title}</p>
                    <p className="text-[13px] text-slate-600 mt-1 leading-relaxed">{p.desc}</p>
                    <p className="text-[13px] text-slate-500 mt-2">{p.stack.join(" · ")}</p>
                  </li>
                ))}
              </ul>
            </section>

            <GlobalClassTimes embedded />

            <section id="pricing" className="scroll-mt-24 border-t border-slate-200 pt-10">
              <h2 className="font-sans text-xl md:text-2xl font-bold text-slate-900 mb-1">Course fees in India and worldwide</h2>
              <p className="text-[13px] text-slate-600 mb-5">
                Live{" "}
                <span className="font-semibold text-slate-800 zone-in">
                  ₹{COURSE_INR.live.toLocaleString("en-IN")}
                </span>
                <span className="font-semibold text-slate-800 zone-gl">${COURSE_USD.live}</span>
                {" "}· recordings{" "}
                <span className="zone-in">₹{COURSE_INR.recordings.toLocaleString("en-IN")}</span>
                <span className="zone-gl">${COURSE_USD.recordings}</span>
                . {LIVE_COHORT.startLabel} cohort · 150+ hours · 4 capstones · mentorship.
              </p>
              <dl className="mb-5 grid gap-3 sm:grid-cols-2">
                <div className="rounded-lg border border-slate-200 bg-slate-50 px-4 py-3">
                  <dt className="text-sm font-semibold text-slate-600">Previous live batch</dt>
                  <dd className="mt-1 text-base font-bold text-slate-900">68 students joined</dd>
                </div>
                <div className="rounded-lg border border-blue-200 bg-blue-50 px-4 py-3">
                  <dt className="text-sm font-semibold text-blue-800">Upcoming live batch</dt>
                  <dd className="mt-1 text-base font-bold text-slate-900">12 students enrolled early</dd>
                  <dd className="mt-1 text-sm text-slate-600">Classes start in {LIVE_COHORT.startLabel}.</dd>
                </div>
              </dl>
              <CoursePricing embedded />
              <div className="mt-6">
                <LeadForm
                  variant="course-updates"
                  title="Sign up for Masterclass updates"
                  subtitle="Get early updates about batch dates and enrollment. I can also follow up if you have questions about joining."
                  defaultInterest="AI Platform Engineering Masterclass Updates"
                />
              </div>
            </section>

            <section>
              <h2 className="font-sans text-xl md:text-2xl font-bold text-slate-900 mb-3">Requirements</h2>
              <ul className="space-y-2 mb-6">
                {MLOPS_PREREQUISITES.map((item) => (
                  <li key={item} className="flex gap-2 text-[14px] text-slate-800">
                    <span className="text-slate-400 shrink-0">•</span>
                    {item}
                  </li>
                ))}
              </ul>

              <h2 className="font-sans text-xl md:text-2xl font-bold text-slate-900 mb-3">About this AI Platform Engineering course</h2>
              <p className="text-[14px] text-slate-700 leading-relaxed mb-3">{MLOPS_PROGRAM_OVERVIEW}</p>
              <p className="text-[14px] text-slate-600 leading-relaxed mb-5">
                Lead mentor: Rajinikanth Vadla. Supportive trainers take selected gap modules and are there for the DevOps and cloud sessions.
                Mentorship is included for the live cohort.
              </p>

              <h3 className="font-sans text-base font-bold text-slate-900 mb-2">Who this course is for:</h3>
              <ul className="space-y-2 mb-6">
                {MLOPS_TARGET_AUDIENCE.map((item) => (
                  <li key={item} className="flex gap-2 text-[14px] text-slate-800">
                    <span className="text-slate-400 shrink-0">•</span>
                    {item}
                  </li>
                ))}
              </ul>

              <h3 className="font-sans text-base font-bold text-slate-900 mb-2">Roles this path prepares you for</h3>
              <ul className="grid sm:grid-cols-2 gap-x-6 gap-y-2">
                {MLOPS_CAREER_ROLES.map((r) => (
                  <li
                    key={r.title}
                    className={`flex gap-2 text-[14px] text-slate-800${r.salaryGlobal ? "" : " zone-in"}`}
                  >
                    <span className="text-slate-400 shrink-0">•</span>
                    <span>
                      <span className="font-semibold">{r.title}</span>
                      <span className="text-slate-500">
                        {" "}
                        · typical{" "}
                        <span className="zone-in">{r.salary.replace("LPA", "lakh/year")}</span>
                        {r.salaryGlobal ? <span className="zone-gl">{r.salaryGlobal}</span> : null}
                      </span>
                    </span>
                  </li>
                ))}
              </ul>
              <p className="text-[13px] text-slate-500 mt-3">
                Market reference only, not a salary guarantee. Pay for the course is{" "}
                <span className="zone-in">₹{COURSE_INR.live.toLocaleString("en-IN")}</span>
                <span className="zone-gl">${COURSE_USD.live}</span>, separate from these ranges.
              </p>
            </section>

            <section id="instructor" className="scroll-mt-24 border-t border-slate-200 pt-10">
              <h2 className="font-sans text-xl md:text-2xl font-bold text-slate-900 mb-4">Instructor</h2>
              <div className="flex gap-4 items-start">
                <Image
                  src="/assets/rajinikanth-portrait.jpg"
                  alt="Rajinikanth Vadla"
                  width={96}
                  height={96}
                  className="rounded-full border border-slate-200 object-cover w-24 h-24 shrink-0"
                />
                <div className="min-w-0">
                  <p className="font-sans text-lg font-bold text-blue-700">
                    <Link href="/about/" className="hover:underline">
                      Rajinikanth Vadla
                    </Link>
                  </p>
                  <p className="text-[13px] text-slate-600 mt-0.5 mb-3">
                    AI Platform Engineering · MLOps · AIOps · LLMOps · FDE
                  </p>
                  <dl className="flex flex-wrap gap-x-5 gap-y-1 text-[13px] text-slate-700 mb-3">
                    <div>
                      <dt className="inline font-bold text-slate-900">{YEARS_EXPERIENCE.trim().replace(/\++$/, "")}+ </dt>
                      <dd className="inline">years experience</dd>
                    </div>
                    <div>
                      <dt className="inline font-bold text-slate-900">500+ </dt>
                      <dd className="inline">engineers trained</dd>
                    </div>
                    <div>
                      <dt className="inline font-bold text-slate-900">{LIVE_COHORT.startLabel} </dt>
                      <dd className="inline">next live cohort</dd>
                    </div>
                  </dl>
                  <p className="text-[14px] text-slate-700 leading-relaxed mb-3">
                    Lead mentor for the whole path. Supportive trainers take selected gap modules and are there for the DevOps and cloud sessions.
                    Focus is production delivery across MLOps, LLMOps, agents, and AIOps.
                  </p>
                  <ul className="space-y-1.5">
                    {LIVE_INCLUDES.slice(0, 4).map((point) => (
                      <li key={point} className="flex gap-2 text-[13px] text-slate-700">
                        <span className="text-slate-900 font-bold shrink-0">✓</span>
                        {point}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </section>

            {ratingCount > 0 ? (
              <section id="reviews" className="scroll-mt-24 border-t border-slate-200 pt-10">
                <h2 className="font-sans text-xl md:text-2xl font-bold text-slate-900 mb-5">Student reviews</h2>
                <div className="flex flex-col sm:flex-row gap-6 sm:gap-10 mb-6">
                  {ratingAvg !== null ? (
                    <div className="shrink-0 text-center sm:text-left">
                      <p className="text-5xl font-bold text-amber-700 leading-none">{ratingAvg.toFixed(1)}</p>
                      <div className="mt-2">
                        <Stars rating={ratingAvg} size="lg" />
                      </div>
                      <p className="text-[13px] text-slate-600 mt-1">Masterclass student reviews ({ratingCount})</p>
                    </div>
                  ) : null}
                  <p className="text-[13px] text-slate-600 self-end">
                    {ratingCount} approved student {ratingCount === 1 ? "review" : "reviews"}
                  </p>
                </div>
                <div className="space-y-4">
                  {reviews.slice(0, 4).map((t) => (
                    <figure key={t.id} className="border-t border-slate-200 pt-4">
                      <div className="flex items-center gap-3 mb-2">
                        <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-slate-800 text-white text-sm font-bold">
                          {t.name.slice(0, 1).toUpperCase()}
                        </span>
                        <div>
                          <figcaption className="text-[14px] font-bold text-slate-900">{t.name}</figcaption>
                          <p className="text-[13px] text-slate-500">
                            {t.roleTitle}
                            {t.city ? ` · ${t.city}` : ""}
                          </p>
                        </div>
                      </div>
                      <Stars rating={t.rating || 5} />
                      <blockquote className="mt-2 text-[14px] text-slate-700 leading-relaxed">{t.quote}</blockquote>
                    </figure>
                  ))}
                </div>
              </section>
            ) : null}

            <section id="course-videos" className="scroll-mt-24 border-t border-slate-200 pt-10">
              <h2 className="font-sans text-xl md:text-2xl font-bold text-slate-900 mb-1">Course videos</h2>
              <p className="text-[13px] text-slate-600 mb-5">
                Live-class recordings from Rajinikanth Vadla&apos;s YouTube channel.
              </p>
              <div className="space-y-6">
                {COURSE_VIDEOS.masterclass.slice(0, 3).map((video) => (
                  <YouTubeEmbed key={video.id} video={video} schema={false} />
                ))}
              </div>
              <p className="text-[13px] text-slate-600 mt-4">
                More on{" "}
                <a
                  href={LINKS.youtube}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-blue-700 hover:underline"
                >
                  YouTube
                </a>
              </p>
            </section>

            <section id="related" className="scroll-mt-24 border-t border-slate-200 pt-10" aria-labelledby="related-title">
              <h2 id="related-title" className="font-sans text-xl md:text-2xl font-bold text-slate-900 mb-1">Plan your path</h2>
              <p className="text-[13px] text-slate-600 mb-4">Free roadmaps and guides to check whether this course fits your next role.</p>
              <ul className="grid gap-2 sm:grid-cols-2">
                {RELATED_LINKS.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className="block rounded-lg border border-slate-200 px-4 py-3 hover:border-blue-700">
                      <span className="block text-[14px] font-semibold text-blue-700">{l.label}</span>
                      <span className="block text-[13px] text-slate-600">{l.note}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </section>

            <section id="faq" className="scroll-mt-24 border-t border-slate-200 pt-10">
              <h2 className="font-sans text-xl md:text-2xl font-bold text-slate-900 mb-4">Frequently asked questions</h2>
              <div className="divide-y divide-slate-200 border border-slate-200">
                {FAQS.map((f) => (
                  <details key={f.q} className="group px-4 py-3.5">
                    <summary className="font-semibold text-slate-900 cursor-pointer list-none flex justify-between gap-4 text-[14px]">
                      {f.q}
                      <span className="text-slate-400 group-open:rotate-45 transition-transform shrink-0 text-lg leading-none">
                        +
                      </span>
                    </summary>
                    <p className="text-[14px] text-slate-600 leading-relaxed mt-2.5 pr-6">{f.a}</p>
                  </details>
                ))}
              </div>
              <p className="text-[13px] text-slate-600 mt-5">
                Questions before paying, or want to talk as a mentee?{" "}
                <a
                  href={LINKS.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-blue-700 hover:underline"
                >
                  WhatsApp +91 91000 28801
                </a>
              </p>
            </section>
          </div>
        </div>
      </div>

      <div data-sticky-cta="lg" className="fixed inset-x-0 bottom-0 z-40 flex items-center gap-2 border-t border-slate-200 bg-white px-4 pt-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))] lg:hidden">
        <div className="min-w-0">
          <p className="font-bold text-slate-900 text-sm leading-none">
            <CoursePrice plan="live" />
          </p>
          <p className="text-[12px] text-slate-500 mt-1 truncate">Paid · {LIVE_COHORT.startLabel} cohort</p>
        </div>
        <EnrollButton
          className="ml-auto inline-flex min-h-11 shrink-0 items-center rounded-lg bg-blue-700 px-3 text-sm font-bold text-white hover:bg-blue-800"
          track="Masterclass: mobile sticky enroll"
        >
          Fees &amp; enroll
        </EnrollButton>
      </div>
    </div>
  );
}
