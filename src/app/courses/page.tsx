import type { Metadata } from "next";
import Link from "next/link";
import {
  LIVE_COURSES,
  RECORDING_COURSES,
  STRUCTURED_DATA,
} from "@/lib/constants";
import CTASection from "@/components/CTASection";
import CourseBoardCard from "@/components/CourseBoardCard";
import SiteBanners from "@/components/SiteBanners";
import { CoursePrice } from "@/components/LocalPrice";

export const metadata: Metadata = {
  title: "Live Classes and Recording Courses | MLOps, FDE, AI Automation",
  description:
    "Live cohorts for AI Platform Engineering and AI Automation, plus recorded FDE, masterclass self-learning recordings, and a free Python course. Rajinikanth Vadla.",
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
    title: "Live Classes and Recording Courses | Rajinikanth Vadla",
    description:
      "Pick live cohorts or start recorded programs any day: masterclass, FDE, automation, and free Python.",
    url: "https://rajinikanthvadla.com/courses/",
    type: "website",
  },
};

const GOALS = [
  {
    who: "I am a DevOps, SRE or ML engineer",
    pick: "AI Platform Engineering Masterclass",
    href: "/mlops-aiops-masterclass",
  },
  {
    who: "I want to build AI agents for my company",
    pick: "AI-Powered Automation Efficiency",
    href: "/courses/ai-automation",
  },
  {
    who: "I want to ship customer AI projects",
    pick: "Forward Deployed AI Engineering",
    href: "/courses/fde",
  },
  {
    who: "I am starting from zero",
    pick: "Free Python for AI Engineers",
    href: "/python-course",
  },
] as const;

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

      <section className="bg-slate-900 text-white border-b border-slate-700">
        <div className="max-w-7xl mx-auto px-6 py-12 md:py-16">
          <p className="text-xs font-bold uppercase tracking-wide text-orange-400 mb-3">Courses</p>
          <h1 className="font-display text-4xl md:text-5xl font-bold mb-3 max-w-3xl">
            Live classes and recorded courses
          </h1>
          <p className="text-slate-300 text-lg max-w-2xl mb-7">
            Join a live cohort with me, or start a recorded program today. Every fee is shown below.
          </p>
          <div className="flex flex-wrap gap-3">
            <a
              href="#live-classes"
              className="inline-flex px-5 py-3 rounded-lg text-sm font-semibold bg-orange-500 text-white hover:bg-orange-600"
            >
              Live classes
            </a>
            <a
              href="#recording-classes"
              className="inline-flex px-5 py-3 rounded-lg text-sm font-semibold border-2 border-slate-500 text-white hover:border-white"
            >
              Recorded courses
            </a>
            <a
              href="#compare"
              className="inline-flex px-5 py-3 rounded-lg text-sm font-semibold border-2 border-slate-500 text-white hover:border-white"
            >
              Live vs recorded
            </a>
          </div>
        </div>
      </section>

      <SiteBanners placement="courses" />

      <section className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-6 py-8 md:py-10">
          <p className="text-xs font-bold uppercase tracking-wide text-blue-700 mb-4">
            Not sure where to start
          </p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {GOALS.map((g) => (
              <Link
                key={g.href}
                href={g.href}
                className="block rounded-lg border border-slate-200 bg-white p-4 shadow-sm transition-transform duration-150 hover:-translate-y-0.5 hover:shadow-md"
                data-track={`Courses goal: ${g.href}`}
              >
                <p className="text-sm text-slate-600 mb-2 leading-snug">{g.who}</p>
                <p className="text-sm font-bold text-blue-700 leading-snug">{g.pick}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section
        id="live-classes"
        className="py-16 md:py-20 bg-slate-50 border-b border-slate-200 scroll-mt-24"
      >
        <div className="max-w-7xl mx-auto px-6">
          <div className="mb-8 md:flex md:items-end md:justify-between gap-6">
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-wide text-blue-700 mb-2">
                Live with me
              </p>
              <h2 className="font-display text-3xl font-bold text-slate-900 mb-2">
                Cohorts and 1:1 sessions
              </h2>
              <p className="text-slate-600">
                Zoom classes with live Q&amp;A. Cohort recordings stay available after each session.
              </p>
            </div>
            <Link
              href="/syllabus/"
              className="hidden md:inline-flex text-sm font-semibold text-blue-700 hover:underline shrink-0"
            >
              Full syllabus
            </Link>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {LIVE_COURSES.map((course) => (
              <CourseBoardCard key={course.id} course={course} />
            ))}
          </div>
        </div>
      </section>

      <section
        id="recording-classes"
        className="py-16 md:py-20 bg-white border-b border-slate-200 scroll-mt-24"
      >
        <div className="max-w-7xl mx-auto px-6">
          <div className="mb-8 max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-wide text-orange-700 mb-2">
              Recorded
            </p>
            <h2 className="font-display text-3xl font-bold text-slate-900 mb-2">
              Start any day
            </h2>
            <p className="text-slate-600">
              Self-paced FDE, masterclass recordings, and free Python.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {RECORDING_COURSES.map((course) => (
              <CourseBoardCard key={course.id} course={course} />
            ))}
          </div>
        </div>
      </section>

      <section id="compare" className="py-14 md:py-20 bg-white border-b border-slate-200 scroll-mt-24">
        <div className="max-w-4xl mx-auto px-6">
          <p className="text-xs font-bold uppercase tracking-wide text-blue-700 mb-2">
            Masterclass
          </p>
          <h2 className="font-display text-3xl font-bold text-slate-900 mb-6">
            Live or recorded: what changes
          </h2>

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
              See masterclass plans
            </Link>
            <Link
              href="/syllabus/"
              className="inline-flex px-5 py-3 rounded-lg text-sm font-semibold border-2 border-slate-300 text-slate-700 hover:border-slate-500"
            >
              Read the syllabus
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
