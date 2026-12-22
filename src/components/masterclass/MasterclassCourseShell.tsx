import PracticePreview from "@/components/course/PracticePreview";
import Edition from "@/components/course/Edition";

import Link from "next/link";
import MasterclassPath from "@/components/masterclass/MasterclassPath";
import { CoursePrice } from "@/components/LocalPrice";
import {
  BTN_CARD,
} from "@/components/course/CourseTemplate";
import { CourseCurriculumLayout, CourseEnrollCard } from "@/components/course/CourseEnrollment";
import { COURSE_INR, COURSE_USD, LIVE_COHORT } from "@/lib/course-pricing";
import { PUBLIC_RATING } from "@/lib/constants";
import { MLOPS_MASTERCLASS_SYLLABUS } from "@/lib/masterclass-outline";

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
  const labs = MLOPS_MASTERCLASS_SYLLABUS.reduce(
    (n, m) => n + m.sections.filter((s) => s.lab).length,
    0,
  );
  const card = (
    <CourseEnrollCard
      badge={`Live cohort · ${LIVE_COHORT.startLabel}`}
      title="Enroll in the Masterclass"
      sub="20 weeks live · recordings included"
      price={<CoursePrice plan="live" />}
      subPrice={
        <>
          <span className="px-inr">
            Recordings only: ₹{COURSE_INR.recordings.toLocaleString("en-IN")}
          </span>
          <span className="px-usd">
            Recordings only: ${COURSE_USD.recordings}
          </span>
        </>
      }
      cta={
        <a
          href="#pricing"
          data-track="Masterclass: sticky enroll"
          className={BTN_CARD}
        >
          View fees &amp; enroll <span aria-hidden>→</span>
        </a>
      }
      finePrint={
        <>
          One-time fee ·{" "}
          <Link
            href="/refund-policy/"
            className="underline hover:text-slate-800"
          >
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
      <Edition course={0} />
      <PracticePreview course="platform" />
      <CourseCurriculumLayout curriculum={<MasterclassPath />} card={card} />
    </div>
  );
}
