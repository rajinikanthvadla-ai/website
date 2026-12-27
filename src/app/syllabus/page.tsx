import CourseGuide from "@/components/masterclass/CourseGuide";
import { Cover } from "@/components/course/Edition";
import MasterclassPath from "@/components/masterclass/MasterclassPath";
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
} from "@/lib/masterclass-outline";
import { AI_AUTOMATION_SYLLABUS_RICH } from "@/lib/ai-automation-content";
import { FDE_COURSE, FDE_MODULES } from "@/lib/fde-course-content";
import CTASection from "@/components/CTASection";

export const metadata: Metadata = {
  title: {absolute: "AI Engineering Syllabus | MLOps, LLMOps, AIOps & AgenticOps"},
  description:
    "Pick a course and open its full syllabus: AI Platform Engineering masterclass (MLOps, AIOps, LLMOps, AgenticOps), AI Automation, and Forward Deployed AI Engineering.",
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
    title: "MLOps, AIOps, LLMOps, AgenticOps & FDE Course Syllabus",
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
      name: "AI Platform Engineering Masterclass Syllabus",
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
  // The flagship curriculum shares its source and module links with the course page.
  const courses = [
    {
      id: "masterclass",
      badge: "Flagship · live",
      title: "AI Platform Engineering Masterclass",
      detail: `${MLOPS_MASTERCLASS_DURATION} · ${MLOPS_MASTERCLASS_SYLLABUS.length} modules · ML deployment, GPU infrastructure, Bedrock, Strands and AgenticOps`,
      price: (
        <>
          <CoursePrice plan="live" /> live · <CoursePrice plan="recordings" />{" "}
          recordings only
        </>
      ),
      href: "#full-syllabus",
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

      <section className="catalogHead">
        <div className="max-w-5xl mx-auto px-6">
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-blue-700 mb-2">
            Course syllabus
          </p>
          <h1 className="font-display text-3xl md:text-4xl font-bold text-[#0f172a] mb-3 leading-tight">
            AI engineering syllabi
          </h1>
          <p className="text-slate-600 leading-relaxed max-w-2xl mb-8">
            Choose a course to jump straight to the lessons, labs and projects.
          </p>

          <div className="grid gap-4 md:grid-cols-3">
            {courses.map((course,i) => (
              <Link
                key={course.id}
                id={course.id}
                href={course.href}
                className="flex flex-col rounded-lg border border-slate-200 bg-slate-50 p-5 hover:border-blue-700 scroll-mt-24"
              >
                <Cover i={i}/>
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
                  Explore curriculum ↓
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
      <CourseGuide />
      <div className="atlasWrap">
        <section id="full-syllabus">
          <MasterclassPath />
        </section>
      </div>
      <div className="endnote">
        <h2>Which path fits your experience?</h2>
        <Link href="/free-career-call/">Talk to Rajinikanth for free</Link>
      </div>
    </>
  );
}
