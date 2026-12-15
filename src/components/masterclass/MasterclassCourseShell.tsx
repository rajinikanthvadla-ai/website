import Link from "next/link";
import MasterclassPath from "@/components/masterclass/MasterclassPath";
import { CoursePrice } from "@/components/LocalPrice";
import {
  BTN_CARD,
  BTN_ON_DARK,
  BTN_PRIMARY,
  CourseCurriculumLayout,
  CourseEnrollCard,
  CourseHero,
  type HeroTab,
} from "@/components/course/CourseTemplate";
import { COURSE_INR, COURSE_USD, LIVE_COHORT } from "@/lib/course-pricing";
import { PUBLIC_RATING } from "@/lib/constants";
import { MLOPS_MASTERCLASS_SYLLABUS } from "@/lib/masterclass-syllabus";

const TABS: HeroTab[] = [
  { href: "#hands-on-training", label: "Overview", icon: "overview" },
  { href: "#full-syllabus", label: "Curriculum", icon: "curriculum" },
  { href: "#projects", label: "Projects", icon: "projects" },
  { href: "#instructor", label: "Instructor", icon: "instructor" },
  { href: "#pricing", label: "Fees", icon: "fees" },
  { href: "#faq", label: "FAQs", icon: "faq" },
];

const ENROLL_INCLUDES = [
  `Live classes from ${LIVE_COHORT.startLabel}, Mon-Fri evenings IST (recorded)`,
  "150+ hours, a hands-on lab in every module",
  "4 portfolio capstones on AWS, Azure or Google Cloud",
  "1:1 mentorship with Rajinikanth, plus supportive trainers",
  "Resume, mock interviews and job support",
  "Course WhatsApp group for doubts",
  "Certificate of completion",
];

/** AI Platform masterclass header + curriculum on the shared course template. */
export default function MasterclassCourseShell() {
  const labs = MLOPS_MASTERCLASS_SYLLABUS.reduce((n, m) => n + m.sections.filter((s) => s.lab).length, 0);
  const card = (
    <CourseEnrollCard
      badge={`Live cohort · ${LIVE_COHORT.startLabel}`}
      title="Enroll in the Masterclass"
      sub="20 weeks live · recordings included"
      price={<CoursePrice plan="live" />}
      subPrice={
        <>
          <span className="px-inr">Recordings only: ₹{COURSE_INR.recordings.toLocaleString("en-IN")}</span>
          <span className="px-usd">Recordings only: ${COURSE_USD.recordings}</span>
        </>
      }
      cta={
        <a href="#pricing" data-track="Masterclass: sticky enroll" className={BTN_CARD}>
          Enroll now <span aria-hidden>→</span>
        </a>
      }
      finePrint={
        <>
          One-time fee ·{" "}
          <Link href="/refund-policy/" className="underline hover:text-slate-800">
            Refund policy
          </Link>
        </>
      }
      includes={ENROLL_INCLUDES}
      proof={[
        { v: PUBLIC_RATING.value, l: PUBLIC_RATING.label },
        { v: `${MLOPS_MASTERCLASS_SYLLABUS.length}`, l: "modules" },
        { v: "4", l: "capstones" },
      ]}
    />
  );

  return (
    <div>
      <CourseHero
        badge={`Live masterclass · ${LIVE_COHORT.startLabel}`}
        titleLead="AI Platform Engineering"
        titleAccent="Masterclass"
        subtitle="Build, deploy and run production AI: DevOps, MLOps, LLMOps and AgentOps on AWS, Azure and Google Cloud."
        meta={[
          { icon: "level", text: "Beginner to advanced" },
          { icon: "time", text: "20 weeks · 150+ hours" },
          { icon: "code", text: "Hands-on labs every module" },
          { icon: "cert", text: "Completion certificate" },
        ]}
        byline={
          <>
            Led by <a href="#instructor" className="font-semibold text-white underline underline-offset-2">Rajinikanth Vadla</a> ·{" "}
            <span className="font-semibold text-amber-300">★ {PUBLIC_RATING.value}</span> ({PUBLIC_RATING.label})
          </>
        }
        actions={
          <>
            <a href="#pricing" data-track="Masterclass: hero enroll" className={BTN_PRIMARY}>
              Enroll now <span aria-hidden>→</span>
            </a>
            <a href="#course-videos" data-track="Masterclass: hero preview" className={BTN_ON_DARK}>
              <svg className="h-5 w-5 text-orange-300" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
                <path d="M8 5v14l11-7z" />
              </svg>
              Watch program preview
            </a>
          </>
        }
        stats={[
          { v: `${MLOPS_MASTERCLASS_SYLLABUS.length}`, l: "modules" },
          { v: "20", l: "weeks live" },
          { v: "150+", l: "hours" },
          { v: `${labs}`, l: "hands-on labs" },
          { v: "4", l: "capstones" },
          { v: "3", l: "clouds" },
        ]}
        tabs={TABS}
        layers={[
          { label: "Agentic AI", note: "Build AI agents" },
          { label: "LLMOps", note: "Production LLMOps" },
          { label: "MLOps", note: "Run at scale (K8s)" },
          { label: "DevOps", note: "Observability" },
        ]}
      />
      <CourseCurriculumLayout curriculum={<MasterclassPath />} card={card} />
    </div>
  );
}
