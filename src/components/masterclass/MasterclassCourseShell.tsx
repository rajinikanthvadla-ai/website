import Link from "next/link";
import MasterclassPath from "@/components/masterclass/MasterclassPath";
import { CoursePrice } from "@/components/LocalPrice";
import { COURSE_INR, COURSE_USD, LIVE_COHORT } from "@/lib/course-pricing";
import { PUBLIC_RATING } from "@/lib/constants";
import { MLOPS_MASTERCLASS_SYLLABUS } from "@/lib/masterclass-syllabus";

const TABS = [
  { href: "#hands-on-training", label: "Overview", d: "M3 12l9-8 9 8M5 10v10h14V10" },
  { href: "#full-syllabus", label: "Curriculum", d: "M4 5h16M4 12h16M4 19h10" },
  { href: "#projects", label: "Projects", d: "M3 7h18v13H3zM8 7V4h8v3" },
  { href: "#instructor", label: "Instructor", d: "M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21a8 8 0 0 1 16 0" },
  { href: "#pricing", label: "Fees", d: "M3 6h18v12H3zM3 10h18M7 15h3" },
  { href: "#faq", label: "FAQs", d: "M9.5 9a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .9-1 1.6V14M12 17.5v.01M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20z" },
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
      <svg className="h-5 w-5 shrink-0 text-blue-300" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
        <path d={d} />
      </svg>
      {children}
    </li>
  );
}

const STACK = [
  { label: "Agentic AI", note: "Build AI agents", top: "#60a5fa", side: "#1d4ed8" },
  { label: "LLMOps", note: "Production LLMOps", top: "#3b82f6", side: "#1e40af" },
  { label: "MLOps", note: "Run at scale (K8s)", top: "#2563eb", side: "#1e3a8a" },
  { label: "DevOps", note: "Observability", top: "#1d4ed8", side: "#172554" },
];

/** Glowing isometric AI stack (pure SVG, no image request). */
function HeroVisual() {
  return (
    <div className="relative mx-auto hidden h-[340px] w-[460px] lg:block" aria-hidden>
      <div className="absolute left-1/2 top-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue-600/30 blur-3xl" />
      <svg viewBox="0 0 470 340" className="relative h-full w-full">
        <defs>
          <filter id="hero-glow" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="6" result="b" />
            <feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge>
          </filter>
        </defs>
        <ellipse cx="190" cy="310" rx="150" ry="26" fill="none" stroke="#3b82f6" strokeOpacity="0.35" />
        <ellipse cx="190" cy="310" rx="110" ry="18" fill="none" stroke="#3b82f6" strokeOpacity="0.2" strokeDasharray="4 6" />
        {STACK.slice().reverse().map((l, ri) => {
          const i = STACK.length - 1 - ri;
          const y = 40 + i * 64;
          const top = `M190 ${y} L300 ${y + 30} L190 ${y + 60} L80 ${y + 30} Z`;
          const left = `M80 ${y + 30} L190 ${y + 60} L190 ${y + 78} L80 ${y + 48} Z`;
          const right = `M300 ${y + 30} L190 ${y + 60} L190 ${y + 78} L300 ${y + 48} Z`;
          return (
            <g key={l.label} filter={i === 0 ? "url(#hero-glow)" : undefined}>
              <path d={left} fill={l.side} />
              <path d={right} fill={l.side} opacity="0.75" />
              <path d={top} fill={l.top} fillOpacity="0.9" stroke="#dbeafe" strokeOpacity="0.6" />
              <text x="190" y={y + 35} textAnchor="middle" fontSize="15" fontWeight="800" fill="#ffffff">{l.label}</text>
              <line x1="300" y1={y + 39} x2="324" y2={y + 39} stroke="#93c5fd" strokeOpacity="0.6" />
              <circle cx="300" cy={y + 39} r="2.5" fill="#f97316" />
              <text x="330" y={y + 43} fontSize="12.5" fontWeight="600" fill="#cbd5e1">{l.note}</text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}

function EnrollCard() {
  const proof = [
    { v: PUBLIC_RATING.value, l: PUBLIC_RATING.label },
    { v: `${MLOPS_MASTERCLASS_SYLLABUS.length}`, l: "modules" },
    { v: "4", l: "capstones" },
  ];
  return (
    <aside className="overflow-hidden rounded-2xl border border-slate-200 bg-white p-5 text-slate-900 shadow-[0_18px_40px_rgba(15,23,42,0.12)]">
      <span className="inline-flex rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-[12.5px] font-bold text-blue-800">
        Live cohort · {LIVE_COHORT.startLabel}
      </span>
      <p className="mt-3 text-[21px] font-extrabold leading-snug">Enroll in the Masterclass</p>
      <p className="mt-1 text-[14px] text-slate-600">20 weeks live · recordings included</p>
      <p className="mt-4 text-[36px] font-extrabold leading-none tracking-tight">
        <CoursePrice plan="live" />
      </p>
      <p className="mt-3 inline-flex rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-[13px] text-slate-700">
        <span className="px-inr">Recordings only: ₹{COURSE_INR.recordings.toLocaleString("en-IN")}</span>
        <span className="px-usd">Recordings only: ${COURSE_USD.recordings}</span>
      </p>
      <a
        href="#pricing"
        data-track="Masterclass: sticky enroll"
        className="mt-4 flex min-h-12 items-center justify-center gap-2 rounded-xl bg-[#c2410c] px-4 text-[16px] font-bold text-white shadow-[0_8px_20px_rgba(194,65,12,0.28)] hover:bg-[#9a3412]"
      >
        Enroll now <span aria-hidden>→</span>
      </a>
      <p className="mt-2 text-center text-[12px] text-slate-500">
        One-time fee ·{" "}
        <Link href="/refund-policy/" className="underline hover:text-slate-800">
          Refund policy
        </Link>
      </p>
      <ul className="mt-4 space-y-2.5 border-t border-slate-200 pt-4">
        {ENROLL_INCLUDES.map((item) => (
          <li key={item} className="flex gap-2.5 text-[14px] leading-snug text-slate-700">
            <svg className="mt-0.5 h-4 w-4 shrink-0 text-blue-700" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden>
              <path d="M5 12l5 5L20 7" />
            </svg>
            {item}
          </li>
        ))}
      </ul>
      <dl className="mt-4 grid grid-cols-3 gap-2 border-t border-slate-200 pt-4 text-center">
        {proof.map((p) => (
          <div key={p.l} className="rounded-lg bg-slate-50 px-1 py-2">
            <dd className="text-[17px] font-extrabold leading-none">{p.v}</dd>
            <dt className="mt-1 text-[11.5px] leading-tight text-slate-600">{p.l}</dt>
          </div>
        ))}
      </dl>
    </aside>
  );
}

/** Navy course header + light curriculum in the site palette, styled after the reference the owner chose (Dec 2026). */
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
    <div>
      <div className="relative overflow-hidden border-b border-white/10 bg-[#0b1220] text-white">
        <div className="pointer-events-none absolute -right-40 -top-40 h-[480px] w-[480px] rounded-full bg-blue-600/20 blur-3xl" aria-hidden />
        <div className="relative mx-auto grid max-w-7xl items-center gap-6 px-4 pb-2 pt-8 sm:px-6 lg:grid-cols-[minmax(0,1fr)_470px] lg:pt-12">
          <div>
            <nav className="mb-3 text-[13px] text-slate-300" aria-label="Breadcrumb">
              <Link href="/courses/" className="hover:underline">All courses</Link>
            </nav>
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-[13.5px] font-semibold text-slate-100"><span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_8px_#34d399]" aria-hidden />
              Live masterclass · {LIVE_COHORT.startLabel}
            </span>
            <h1 className="mt-4 text-[34px] font-extrabold leading-[1.1] tracking-tight sm:text-[44px] lg:text-[52px]">
              AI Platform Engineering{" "}
              <span className="bg-gradient-to-r from-orange-400 to-amber-300 bg-clip-text text-transparent">Masterclass</span>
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
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href="#pricing"
                data-track="Masterclass: hero enroll"
                className="inline-flex min-h-12 items-center gap-2 rounded-xl bg-[#c2410c] px-6 text-[16px] font-bold text-white shadow-[0_8px_24px_rgba(194,65,12,0.35)] hover:bg-[#9a3412]"
              >
                Enroll now <span aria-hidden>→</span>
              </a>
              <a
                href="#course-videos"
                data-track="Masterclass: hero preview"
                className="inline-flex min-h-12 items-center gap-2 rounded-xl border border-white/20 bg-white/5 px-6 text-[16px] font-semibold text-white hover:bg-white/10"
              >
                <svg className="h-5 w-5 text-orange-300" viewBox="0 0 24 24" fill="currentColor" aria-hidden><path d="M8 5v14l11-7z" /></svg>
                Watch program preview
              </a>
            </div>
          </div>
          <HeroVisual />
        </div>

        <dl className="relative mx-auto mt-6 grid max-w-7xl grid-cols-3 gap-px px-4 sm:grid-cols-6 sm:px-6">
          {stats.map((s) => (
            <div key={s.l} className="border border-white/5 bg-white/[0.04] px-3 py-3 text-center first:rounded-l-lg last:rounded-r-lg">
              <dt className="sr-only">{s.l}</dt>
              <dd className="text-[24px] font-extrabold leading-none text-white">{s.v}</dd>
              <dd className="mt-1 text-[12.5px] text-slate-300">{s.l}</dd>
            </div>
          ))}
        </dl>

        <nav aria-label="On this page" className="relative mx-auto mt-5 max-w-7xl px-4 pb-5 sm:px-6">
          <ul className="flex gap-1 overflow-x-auto rounded-2xl border border-white/10 bg-white/[0.03] p-1.5">
            {TABS.map((t) => (
              <li key={t.href} className="shrink-0">
                <a
                  href={t.href}
                  className={`inline-flex min-h-11 items-center gap-2 rounded-xl px-4 text-[15px] font-semibold ${t.label === "Curriculum" ? "bg-white text-slate-900 shadow-[0_4px_16px_rgba(0,0,0,0.25)]" : "text-slate-300 hover:bg-white/5 hover:text-white"}`}
                >
                  <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                    <path d={t.d} />
                  </svg>
                  {t.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <div className="bg-slate-50">
      <section id="full-syllabus" className="mx-auto grid max-w-7xl scroll-mt-20 gap-6 px-4 py-8 sm:px-6 lg:grid-cols-[minmax(0,1fr)_330px] lg:py-10">
        <MasterclassPath />
        <div className="hidden lg:block">
          <div className="sticky top-24">
            <EnrollCard />
          </div>
        </div>
      </section>
      </div>
    </div>
  );
}
