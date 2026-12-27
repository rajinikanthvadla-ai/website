import CourseGuide from "@/components/masterclass/CourseGuide";
import Edition from "@/components/course/Edition";

import type { Metadata } from "next";
import Link from "next/link";
import {
  STRUCTURED_DATA,
} from "@/lib/constants";
import CTASection from "@/components/CTASection";

import SiteBanners from "@/components/SiteBanners";
import { CoursePrice } from "@/components/LocalPrice";

export const metadata: Metadata = {
  title: "Online AI Courses for Engineers",
  description:
    "Compare online AI courses for DevOps, SRE and software engineers. Explore MLOps, LLMOps, AI agents and FDE through projects, syllabi, live classes and fees.",
  keywords: [
    "MLOps course",
    "FDE course",
    "recorded FDE course",
    "live MLOps training",
    "Forward Deployed Engineering course",
    "AI automation course",
    "MLOps training India",
    "AI agents course",
    "course recordings",
    "Rajinikanth Vadla courses",
  ],
  alternates: { canonical: "https://rajinikanthvadla.com/courses/" },
  openGraph: {
    title: "Online AI Courses for Engineers | Rajinikanth Vadla",
    description:
      "Compare live and recorded AI engineering courses, browse hands-on labs and check fees before you enroll.",
    url: "https://rajinikanthvadla.com/courses/",
    type: "website",
  },
};

const COMPARE_ROWS = [
  { label: "Full masterclass syllabus and 4 capstones", live: true, recorded: true },
  { label: "Lifetime access to class recordings", live: true, recorded: true },
  { label: "Live classes with Q&A", live: true, recorded: false },
  { label: "1-on-1 mentorship", live: true, recorded: false },
  { label: "Job assistance and interview prep", live: true, recorded: false },
] as const;

function Mark({ yes }: { yes: boolean }) {
  return yes ? (
    <span className="font-bold text-blue-700">Yes</span>
  ) : (
    <span className="text-slate-400">No</span>
  );
}

export default function CoursesPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(STRUCTURED_DATA.courseList) }}
      />

      <Edition />
      <SiteBanners placement="courses" />
      <CourseGuide />
      <section className="max-w-4xl mx-auto px-6 py-10 border-b border-slate-200">
        <h2 className="font-display text-3xl font-bold text-slate-900 mb-5">Which AI course fits my role?</h2>
        <Link className="text-violet-800 font-semibold underline underline-offset-4" href="/path/" data-track="Career plan: courses">Get a personal learning plan →</Link>
        <dl className="divide-y divide-slate-200 text-slate-700 leading-relaxed">
          <div className="grid sm:grid-cols-[13rem_1fr] gap-1 sm:gap-5 py-4">
            <dt className="font-semibold text-slate-900">DevOps or SRE</dt>
            <dd>Already running Kubernetes? Learn to deploy models, serve LLMs and monitor production systems in the <Link className="text-violet-800 underline underline-offset-4" href="/mlops-aiops-masterclass/">AI Platform Engineering Masterclass</Link>.</dd>
          </div>
          <div className="grid sm:grid-cols-[13rem_1fr] gap-1 sm:gap-5 py-4">
            <dt className="font-semibold text-slate-900">Software developer</dt>
            <dd>Build an agent that searches runbooks and calls tools through MCP. The live <Link className="text-violet-800 underline underline-offset-4" href="/courses/ai-automation/">AI automation course</Link> covers retrieval and tool integration over two months.</dd>
          </div>
          <div className="grid sm:grid-cols-[13rem_1fr] gap-1 sm:gap-5 py-4">
            <dt className="font-semibold text-slate-900">Customer-facing engineer</dt>
            <dd>Take an incident triage assistant from customer discovery to handover in 10 labs. Explore the <Link className="text-violet-800 underline underline-offset-4" href="/courses/fde/">Forward Deployed AI Engineering syllabus</Link> and join the free waitlist.</dd>
          </div>
        </dl>
        <p className="mt-3">New to production ML? <Link className="text-violet-800 underline underline-offset-4" href="/student-guide/">Read the beginner’s guide to MLOps</Link></p>
      </section>
      <section id="compare" className="py-14 md:py-20 bg-white border-b border-slate-200 scroll-mt-24">
        <div className="max-w-4xl mx-auto px-6">
          <p className="text-xs font-bold uppercase tracking-wide text-blue-700 mb-2">
            Masterclass
          </p>
          <h2 className="font-display text-3xl font-bold text-slate-900 mb-6">
            Which masterclass format fits you?
          </h2>

          <p className="formatGuide"><b>Choose live</b> for scheduled classes, feedback and interview support. <b>Choose recordings</b> if you prefer to study independently.</p>
          <div className="overflow-x-auto rounded-lg border border-slate-200">
            <table className="w-full text-sm text-left">
              <thead className="bg-slate-50 border-b border-slate-200">
                <tr>
                  <th className="px-4 py-3 font-bold text-slate-500 uppercase tracking-wide text-xs">
                    Included
                  </th>
                  <th className="px-4 py-3 font-bold text-blue-700 uppercase tracking-wide text-xs">
                    Live
                  </th>
                  <th className="px-4 py-3 font-bold text-slate-900 uppercase tracking-wide text-xs">
                    Recorded
                  </th>
                </tr>
              </thead>
              <tbody>
                {COMPARE_ROWS.map((row) => (
                  <tr key={row.label} className="border-b border-slate-200">
                    <td className="px-4 py-3 text-slate-700">{row.label}</td>
                    <td className="px-4 py-3">
                      <Mark yes={row.live} />
                    </td>
                    <td className="px-4 py-3">
                      <Mark yes={row.recorded} />
                    </td>
                  </tr>
                ))}
                <tr className="bg-slate-50">
                  <td className="px-4 py-3 font-bold text-slate-900">Fee</td>
                  <td className="px-4 py-3 font-bold text-slate-900">
                    <CoursePrice plan="live" />
                  </td>
                  <td className="px-4 py-3 font-bold text-slate-900">
                    <CoursePrice plan="recordings" />
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              href="/mlops-aiops-masterclass/#pricing"
              className="inline-flex px-5 py-3 rounded-lg text-sm font-semibold bg-blue-700 text-white hover:bg-blue-800"
            >
              View fees and enroll
            </Link>
            <Link
              href="/mentorship/#plan-six-month"
              className="inline-flex px-5 py-3 rounded-lg text-sm font-semibold border-2 border-slate-300 text-slate-700 hover:border-slate-500"
            >
              Explore six months of personal mentorship →
            </Link>
          </div>
        </div>
      </section>

      <CTASection
        title="Not sure live or recordings?"
        subtitle="WhatsApp your background and timezone. I will point you to the right track."
      />
    </>
  );
}
