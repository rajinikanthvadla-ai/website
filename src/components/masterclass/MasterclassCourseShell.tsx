import Link from "next/link";
import MasterclassPath from "@/components/masterclass/MasterclassPath";
import { CoursePrice } from "@/components/LocalPrice";
import { COURSE_INR, COURSE_USD, LIVE_COHORT } from "@/lib/course-pricing";
import { PUBLIC_RATING } from "@/lib/constants";
import { MLOPS_MASTERCLASS_SYLLABUS } from "@/lib/masterclass-syllabus";

const TABS = [
  { href: "#hands-on-training", label: "Overview" },
  { href: "#full-syllabus", label: "Curriculum" },
  { href: "#projects", label: "Projects" },
  { href: "#instructor", label: "Instructor" },
  { href: "#pricing", label: "Fees" },
  { href: "#faq", label: "FAQs" },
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

function Meta({ d, children }: { d: string; children: React.ReactNode }) {
  return (
    <li className="flex items-center gap-2 text-[14.5px] text-slate-200">
      <svg className="h-5 w-5 shrink-0 text-violet-300" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
        <path d={d} />
      </svg>
      {children}
    </li>
  );
}

function HeroVisual() {
  const chips = [
    { label: "DevOps", pos: "left-0 top-6" },
    { label: "MLOps", pos: "right-0 top-2" },
    { label: "LLMOps", pos: "left-2 bottom-4" },
    { label: "AgentOps", pos: "right-2 bottom-8" },
  ];
  return (
    <div className="relative mx-auto hidden h-64 w-[420px] lg:block" aria-hidden>
      <div className="absolute inset-8 rounded-full border border-violet-400/30" />
      <div className="absolute inset-16 rounded-full border border-dashed border-violet-400/20" />
      <div className="absolute left-1/2 top-1/2 h-40 w-40 -translate-x-1/2 -translate-y-1/2 rounded-full bg-violet-600/40 blur-3xl" />
      <div className="absolute left-1/2 top-1/2 flex h-28 w-28 -translate-x-1/2 -translate-y-1/2 rotate-[-8deg] items-center justify-center rounded-2xl border border-violet-300/50 bg-gradient-to-br from-violet-500 to-indigo-700 shadow-[0_0_60px_rgba(139,92,246,0.55)]">
        <span className="text-[34px] font-black italic tracking-tight text-white">AI</span>
      </div>
      {chips.map((c) => (
        <span key={c.label} className={`absolute ${c.pos} rounded-lg border border-white/15 bg-[#1b1736]/90 px-4 py-2 text-[17px] font-bold text-white shadow-lg`}>
          {c.label}
        </span>
      ))}
    </div>
  );
}

function EnrollCard() {
  return (
    <aside className="rounded-xl border border-white/10 bg-[#120f24] p-5 text-white">
      <p className="text-[21px] font-extrabold leading-snug">Enroll in the Masterclass</p>
      <p className="mt-1 text-[14px] leading-snug text-slate-300">
        Live cohort · {LIVE_COHORT.startLabel} · 20 weeks
      </p>
      <p className="mt-4 text-[34px] font-extrabold leading-none tracking-tight">
        <CoursePrice plan="live" />
      </p>
      <p className="mt-2 text-[13px] text-slate-300">
        <span className="px-inr">One-time fee. Recordings only: ₹{COURSE_INR.recordings.toLocaleString("en-IN")}.</span>
        <span className="px-usd">One-time fee. Recordings only: ${COURSE_USD.recordings}.</span>
      </p>
      <a
        href="#pricing"
        data-track="Masterclass: sticky enroll"
        className="mt-4 flex min-h-12 items-center justify-center rounded-lg bg-violet-600 px-4 text-[16px] font-bold text-white hover:bg-violet-500"
      >
        Enroll now
      </a>
      <p className="mt-2 text-center text-[12px] text-slate-400">
        <Link href="/refund-policy/" className="underline hover:text-slate-200">
          Refund policy
        </Link>
      </p>
      <ul className="mt-4 space-y-2.5 border-t border-white/10 pt-4">
        {ENROLL_INCLUDES.map((item) => (
          <li key={item} className="flex gap-2.5 text-[14px] leading-snug text-slate-200">
            <svg className="mt-0.5 h-4 w-4 shrink-0 text-violet-300" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden>
              <path d="M5 12l5 5L20 7" />
            </svg>
            {item}
          </li>
        ))}
      </ul>
      <p className="mt-4 border-t border-white/10 pt-3 text-[13px] text-slate-300">
        <span className="font-bold text-amber-300">★ {PUBLIC_RATING.value}</span> ·{" "}
        <a href={PUBLIC_RATING.href} target="_blank" rel="noopener noreferrer" className="underline hover:text-white">
          {PUBLIC_RATING.label}
        </a>
      </p>
    </aside>
  );
}

/** Dark course header + curriculum, styled after the reference the owner chose (Dec 2026). */
export default function MasterclassCourseShell() {
  const labs = MLOPS_MASTERCLASS_SYLLABUS.reduce((n, m) => n + m.sections.filter((s) => s.lab).length, 0);
  const stats = [
    { v: `${MLOPS_MASTERCLASS_SYLLABUS.length}`, l: "modules" },
    { v: "20", l: "weeks live" },
    { v: "150+", l: "hours" },
    { v: `${labs}`, l: "hands-on labs" },
    { v: "4", l: "capstones" },
    { v: "3", l: "clouds" },
  ];

  return (
    <div className="bg-[#0b0918] text-white">
      <div className="relative overflow-hidden border-b border-white/10">
        <div className="pointer-events-none absolute -right-40 -top-40 h-[480px] w-[480px] rounded-full bg-violet-700/25 blur-3xl" aria-hidden />
        <div className="relative mx-auto grid max-w-7xl items-center gap-6 px-4 pb-2 pt-8 sm:px-6 lg:grid-cols-[minmax(0,1fr)_440px] lg:pt-12">
          <div>
            <nav className="mb-3 text-[13px] text-slate-300" aria-label="Breadcrumb">
              <Link href="/courses/" className="hover:underline">All courses</Link>
            </nav>
            <span className="inline-flex items-center gap-2 rounded-lg bg-violet-600 px-3 py-1.5 text-[14px] font-semibold text-white">
              Live masterclass · {LIVE_COHORT.startLabel}
            </span>
            <h1 className="mt-4 text-[34px] font-extrabold leading-[1.1] tracking-tight sm:text-[44px] lg:text-[52px]">
              AI Platform Engineering Masterclass
            </h1>
            <p className="mt-3 max-w-2xl text-[17px] leading-relaxed text-slate-200 sm:text-[19px]">
              Build, deploy and run production AI: DevOps, MLOps, LLMOps and AgentOps on AWS, Azure and Google Cloud.
            </p>
            <ul className="mt-5 flex flex-wrap gap-x-6 gap-y-2.5">
              <Meta d="M4 20V10M10 20V4M16 20v-7M22 20H2">Beginner to advanced</Meta>
              <Meta d="M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 7v5l3 2">20 weeks · 150+ hours</Meta>
              <Meta d="M8 6l-6 6 6 6M16 6l6 6-6 6">Hands-on labs every module</Meta>
              <Meta d="M4 4h16v12H4zM8 20h8M12 16v4">Completion certificate</Meta>
            </ul>
            <p className="mt-4 text-[14px] text-slate-300">
              Led by <a href="#instructor" className="font-semibold text-white underline underline-offset-2">Rajinikanth Vadla</a> ·{" "}
              <span className="font-semibold text-amber-300">★ {PUBLIC_RATING.value}</span> ({PUBLIC_RATING.label})
            </p>
          </div>
          <HeroVisual />
        </div>

        <dl className="relative mx-auto mt-6 grid max-w-7xl grid-cols-3 gap-px px-4 sm:grid-cols-6 sm:px-6">
          {stats.map((s) => (
            <div key={s.l} className="bg-white/[0.04] px-3 py-3 text-center first:rounded-l-lg last:rounded-r-lg">
              <dt className="sr-only">{s.l}</dt>
              <dd className="text-[24px] font-extrabold leading-none text-white">{s.v}</dd>
              <dd className="mt-1 text-[12.5px] text-slate-300">{s.l}</dd>
            </div>
          ))}
        </dl>

        <nav aria-label="On this page" className="relative mx-auto mt-4 max-w-7xl px-4 sm:px-6">
          <ul className="flex gap-1 overflow-x-auto">
            {TABS.map((t) => (
              <li key={t.href} className="shrink-0">
                <a
                  href={t.href}
                  className={`inline-flex min-h-12 items-center border-b-2 px-4 text-[15px] font-semibold ${t.label === "Curriculum" ? "border-violet-400 text-violet-200" : "border-transparent text-slate-200 hover:text-white"}`}
                >
                  {t.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <section id="full-syllabus" className="mx-auto grid max-w-7xl scroll-mt-20 gap-6 px-4 py-8 sm:px-6 lg:grid-cols-[minmax(0,1fr)_330px] lg:py-10">
        <MasterclassPath />
        <div className="hidden lg:block">
          <div className="sticky top-24">
            <EnrollCard />
          </div>
        </div>
      </section>
    </div>
  );
}
