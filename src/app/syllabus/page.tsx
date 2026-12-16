import type { Metadata } from "next";
import BreadcrumbJsonLd from "@/components/BreadcrumbJsonLd";
import { CoursePrice } from "@/components/LocalPrice";
import Link from "next/link";
import {
  LINKS,
  SITE,
  MLOPS_MASTERCLASS_DURATION,
  AI_AUTOMATION_DURATION,
  AI_AUTOMATION_PRICE,
} from "@/lib/constants";
import {
  MLOPS_PHASES,
  MLOPS_MASTERCLASS_SYLLABUS,
} from "@/lib/masterclass-syllabus";
import { AI_AUTOMATION_SYLLABUS_RICH } from "@/lib/ai-automation-content";
import { FDE_COURSE, FDE_MODULES } from "@/lib/fde-course-content";
import CTASection from "@/components/CTASection";

export const metadata: Metadata = {
  title: "Course Syllabus | MLOps, AIOps, LLMOps, AI Agents & FDE",
  description:
    "Pick a course and open its full syllabus: AI Platform Engineering masterclass (MLOps, AIOps, LLMOps, AI Agents), AI Automation, and Forward Deployed AI Engineering.",
  keywords: [
    "MLOps syllabus",
    "AIOps syllabus",
    "LLMOps syllabus",
    "AI Agents syllabus",
    "FDE course syllabus",
    "MLOps course curriculum",
    "AI engineering syllabus",
    "Rajinikanth Vadla syllabus",
  ],
  alternates: { canonical: `${SITE.url}/syllabus/` },
  openGraph: {
    title: "MLOps, AIOps, LLMOps, AI Agents & FDE Course Syllabus",
    description:
      "Full module syllabus for the job-ready AI engineering masterclass and AI Automation course. Clear curriculum for students before they enroll.",
    url: `${SITE.url}/syllabus/`,
    type: "website",
  },
};

const courseListSchema = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "Rajinikanth Vadla Course Syllabus",
  itemListElement: [
    {
      "@type": "ListItem",
      position: 1,
      name: "MLOps, AIOps, LLMOps, AI Agents & FDE Masterclass Syllabus",
      url: `${SITE.url}/mlops-aiops-masterclass/#full-syllabus`,
    },
    {
      "@type": "ListItem",
      position: 2,
      name: "AI-Powered Automation Course Syllabus",
      url: `${SITE.url}/courses/ai-automation/#curriculum`,
    },
    {
      "@type": "ListItem",
      position: 3,
      name: "Forward Deployed AI Engineering Course Syllabus",
      url: `${SITE.url}/courses/fde/#curriculum`,
    },
  ],
};

export default function SyllabusPage() {
  // One syllabus per course, kept on that course's own page. This hub only links to them,
  // so module content is never duplicated or out of sync.
  const courses = [
    {
      id: "masterclass",
      badge: "Flagship · live",
      title: "AI Platform Engineering Masterclass",
      detail: `${MLOPS_MASTERCLASS_DURATION} · ${MLOPS_MASTERCLASS_SYLLABUS.length} modules · MLOps, AIOps, LLMOps, AI Agents`,
      price: (
        <>
          <CoursePrice plan="live" /> live · <CoursePrice plan="recordings" />{" "}
          recordings
        </>
      ),
      href: "/mlops-aiops-masterclass/#full-syllabus",
    },
    {
      id: "automation",
      badge: "Live",
      title: "AI-Powered Automation Efficiency",
      detail: `${AI_AUTOMATION_DURATION} · ${AI_AUTOMATION_SYLLABUS_RICH.length} modules · company AI agents`,
      price: <>{AI_AUTOMATION_PRICE} with lifetime recordings</>,
      href: "/courses/ai-automation/#curriculum",
    },
    {
      id: "fde",
      badge: "Recorded",
      title: "Forward Deployed AI Engineering",
      detail: `Self-paced · ${FDE_MODULES.length} modules · launching soon`,
      price: (
        <>
          {FDE_COURSE.priceDisplay} / {FDE_COURSE.priceUsdDisplay} one-time
        </>
      ),
      href: "/courses/fde/#curriculum",
    },
  ];

  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Courses", path: "/courses/" },
          { name: "Syllabus", path: "/syllabus/" },
        ]}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(courseListSchema) }}
      />

      <section className="border-b border-slate-200 bg-white py-10 md:py-14">
        <div className="max-w-5xl mx-auto px-6">
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-blue-700 mb-2">
            Course syllabus
          </p>
          <h1 className="font-display text-3xl md:text-4xl font-bold text-[#0f172a] mb-3 leading-tight">
            Compare the AI engineering programs
          </h1>
          <p className="text-slate-600 leading-relaxed max-w-2xl mb-8">
            Compare the formats below, then explore the masterclass by phase.
          </p>

          <div className="grid gap-4 md:grid-cols-3">
            {courses.map((course) => (
              <Link
                key={course.id}
                id={course.id}
                href={course.href}
                className="flex flex-col rounded-lg border border-slate-200 bg-slate-50 p-5 hover:border-blue-700 scroll-mt-24"
              >
                <span className="text-[10px] font-bold uppercase tracking-wide text-orange-700">
                  {course.badge}
                </span>
                <h2 className="font-display text-lg font-bold text-[#0f172a] mt-2 mb-2">
                  {course.title}
                </h2>
                <p className="text-sm text-slate-600 mb-3">{course.detail}</p>
                <p className="text-sm font-semibold text-[#0f172a] mb-4">
                  {course.price}
                </p>
                <span className="mt-auto text-sm font-bold text-blue-700">
                  Open full syllabus &rarr;
                </span>
              </Link>
            ))}
          </div>

          <div className="mt-8">
            <a
              href={LINKS.whatsappSyllabus}
              target="_blank"
              rel="noopener noreferrer"
              className="notion-btn notion-btn--accent"
            >
              WhatsApp for batch details
            </a>
          </div>
        </div>
      </section>
      <section className="journey">
        <p className="rv-kicker">AI PLATFORM ENGINEERING MASTERCLASS</p>
        <h2>What you’ll build in 20 weeks</h2>
        {MLOPS_PHASES.map((ph) => (
          <div key={ph.phase}>
            <aside>
              <small>{ph.weeks}</small>
              <h3>{ph.label}</h3>
              <p>{ph.tagline}</p>
            </aside>
            <article>
              {MLOPS_MASTERCLASS_SYLLABUS.filter(
                (m) => m.phase === ph.phase,
              ).map((m) => (
                <details key={m.module}>
                  <summary>
                    {m.title}
                    <small>{m.duration}</small>
                  </summary>
                  <p>{m.build}</p>
                  <p>{m.tools.join(" · ")}</p>
                  <Link href={"/mlops-aiops-masterclass/#module-" + m.module}>
                    Explore lessons and labs
                  </Link>
                </details>
              ))}
            </article>
          </div>
        ))}
        <Link
          className="notion-btn notion-btn--accent"
          href="/free-career-call/"
        >
          Discuss your learning plan for free
        </Link>
      </section>

      <CTASection
        title="Still deciding which course fits you?"
        subtitle="Message on WhatsApp with your background. I will recommend masterclass, automation, FDE, or mentorship."
      />
    </>
  );
}
