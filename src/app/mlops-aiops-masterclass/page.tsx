import type { Metadata } from "next";
import BreadcrumbJsonLd from "@/components/BreadcrumbJsonLd";
import Image from "next/image";
import {
  LINKS,
  STRUCTURED_DATA,
  MLOPS_CAPSTONE_PROJECTS,
  MLOPS_CAREER_ROLES,
  MLOPS_MASTERCLASS_DURATION,
  MLOPS_MASTERCLASS_SYLLABUS,
  MLOPS_PROGRAM_OVERVIEW,
  MLOPS_PROGRAM_INCLUDES,
  MLOPS_PREREQUISITES,
  MLOPS_TARGET_AUDIENCE,
  YEARS_EXPERIENCE,
} from "@/lib/constants";
import MasterclassTimeline from "@/components/masterclass/MasterclassTimeline";
import MasterclassJobMatch from "@/components/masterclass/MasterclassJobMatch";
import GlobalClassTimes from "@/components/masterclass/GlobalClassTimes";
import SectionHeader from "@/components/SectionHeader";
import CoursePricing from "@/components/CoursePricing";
import { CoursePrice } from "@/components/LocalPrice";
import SuccessStories from "@/components/SuccessStories";
import CourseVideoSection from "@/components/CourseVideoSection";
import { COURSE_VIDEOS } from "@/lib/course-videos";

export const metadata: Metadata = {
  title: { absolute: "AI Platform Engineering Masterclass – MLOps, LLMOps, AIOps & AI Agents" },
  description:
    "Live MLOps, AIOps, LLMOps and Agentic AI course: 150+ hours, 4 capstone projects, 1:1 mentorship and job support. Online for engineers worldwide.",
  keywords: [
    "MLOps course",
    "AIOps course",
    "LLMOps course",
    "agentic AI course",
    "AI platform engineering course",
    "Rajinikanth Vadla MLOps",
  ],
  alternates: { canonical: "https://rajinikanthvadla.com/mlops-aiops-masterclass/" },
  openGraph: {
    title: "MLOps, AIOps, LLMOps & Agentic AI Live Course – GenAI, FDE, AI Platform",
    description: "4-5 month live course with 150+ hours, 4 capstone projects, 1:1 mentorship and job support. Online worldwide.",
    url: "https://rajinikanthvadla.com/mlops-aiops-masterclass/",
    type: "website",
  },
};

export default function MasterclassPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(STRUCTURED_DATA.course) }} />
      <BreadcrumbJsonLd items={[{ name: "Courses", path: "/courses/" }, { name: "MLOps, AIOps, LLMOps & Agentic AI Masterclass", path: "/mlops-aiops-masterclass/" }]} />
      <HeroBanner />
      <GlobalClassTimes />
      <FullSyllabus />
      <ProgramOverview />
      <CapstoneProjects />
      <CoursePricing />
      <CareerRoles />
      <InstructorSection />
      <FAQSection />
      <MentorConnect />
      <FinalCTA />
      <SuccessStories />
      <CourseVideoSection
        title="Watch the masterclass on YouTube"
        subtitle="Live-class recordings from Rajinikanth Vadla's channel."
        videos={[...COURSE_VIDEOS.masterclass]}
        variant="white"
      />
    </>
  );
}

function HeroBanner() {
  return (
    <section className="notion-hero">
      <div className="notion-hero-inner !max-w-4xl !grid-cols-1 text-center">
        <div>
          <span className="notion-eyebrow justify-center">
            <span className="notion-eyebrow-dot" />
            <span className="zone-in">AI Platform Engineering · January 2027 cohort</span>
            <span className="zone-gl">AI Platform Engineering · Live online worldwide · January 2027</span>
          </span>

          <h1 className="notion-hero-title !text-center">
            AI Platform Engineering<br />
            <span className="notion-hero-accent">Masterclass</span>
          </h1>
          <p className="text-slate-800 font-semibold text-lg md:text-xl mb-2 text-center">
            MLOps · AIOps · LLMOps · AI Agentic Operations
          </p>
          <p className="text-slate-500 text-base mb-2 text-center">
            At the end of the day, you are an AI engineer. Apply for multiple AI jobs and solve real problems with what you learn here.
          </p>
          <p className="notion-hero-lead !mx-auto text-center zone-gl">
            Live online for engineers in the USA, UK, UAE, Singapore, Australia, and Canada. One mentor, one path: platform, MLOps, a private LLM, GenAI, RAG, agents, evaluation, guardrails, AgentOps, and AIOps. Fee in US dollars, and every class is recorded for your time zone.
          </p>
          <p className="notion-hero-lead !mx-auto text-center zone-in">
            One mentor, one path. A short platform, MLOps, and private LLM base, then GenAI, RAG, agent development, evaluation, guardrails, AgentOps, and AIOps. Built so you can apply for several AI engineering roles.
          </p>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 max-w-3xl mx-auto mb-8 mt-8">
            {[
              { value: "4-5 Months", label: "Duration" },
              { value: "150+ Hours", label: "Hands-on" },
              { value: `${MLOPS_MASTERCLASS_SYLLABUS.length} Modules`, label: "Curriculum" },
              { value: "Job Ready", label: "Outcome" },
            ].map((item) => (
              <div key={item.label} className="panel px-4 py-5 text-center !shadow-[4px_4px_0_#0f172a]">
                <div className="notion-stat-value text-xl">{item.value}</div>
                <div className="notion-stat-label">{item.label}</div>
              </div>
            ))}
          </div>

          <div className="panel p-5 max-w-md mx-auto mb-8 border-l-4 border-l-blue-700">
            <div className="mb-4">
              <div className="text-xs font-bold uppercase tracking-widest text-slate-500 mb-1">Live Course Option</div>
              <p className="text-[#0f172a] font-bold text-2xl"><CoursePrice plan="live" /></p>
              <p className="text-slate-600 text-xs mt-2">
                <span className="px-inr">₹50,000 one-time. January 2027 cohort.</span>
                <span className="px-usd">January 2027 cohort. One-time payment.</span>
              </p>
            </div>
            <div className="border-t border-slate-300 pt-4">
              <div className="text-xs font-bold uppercase tracking-widest text-slate-500 mb-1">Recordings Only (Self-Learning)</div>
              <p className="text-[#0f172a] font-bold text-2xl"><CoursePrice plan="recordings" /></p>
              <p className="text-slate-600 text-xs mt-2">Lifetime access · no live class · no support</p>
            </div>
            <p className="text-slate-500 text-xs mt-4 zone-in">Mon-Fri, 8:00-9:45 PM IST (live cohort). Full recordings if the timing does not suit your time zone.</p>
            <p className="text-slate-500 text-xs mt-4 zone-gl">Mon-Fri, 14:30-16:15 UTC (live cohort). Class time in your city is below. Every class is recorded.</p>
          </div>

          <div className="flex flex-col sm:flex-row justify-center gap-3 mb-4">
            <a href="#pricing" className="notion-btn notion-btn--accent">
              View Pricing & Enroll &rarr;
            </a>
            <a href="#course-videos" className="notion-btn notion-btn--ink">
              Watch Course Videos &rarr;
            </a>
            <a href="#full-syllabus" className="notion-btn notion-btn--ghost">
              View Syllabus
            </a>
          </div>
          <p className="text-slate-500 text-sm zone-in">January 2027 cohort. Classes are Mon–Fri, 8:00–9:45 PM IST. Rajinikanth Vadla teaches every module.</p>
          <p className="text-slate-500 text-sm zone-gl">January 2027 cohort. Classes are Mon–Fri, 14:30–16:15 UTC: 9:30 AM New York, 6:30 AM San Francisco, 2:30 PM London. Rajinikanth Vadla teaches every module.</p>
        </div>
      </div>
    </section>
  );
}

function ProgramOverview() {
  return (
    <section className="py-16 md:py-20 bg-slate-50 border-b border-slate-200">
      <div className="max-w-4xl mx-auto px-6 text-center">
        <p className="text-xs font-medium uppercase tracking-widest text-slate-400 mb-3">Program overview</p>
        <p className="text-slate-600 text-base md:text-lg leading-relaxed">{MLOPS_PROGRAM_OVERVIEW}</p>
      </div>

      <div className="max-w-5xl mx-auto px-6 mt-12">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
          {MLOPS_PROGRAM_INCLUDES.map((item) => (
            <div key={item.label} className="panel p-4 text-center bg-white">
              <p className="text-xs font-bold uppercase tracking-wide text-blue-700 mb-1">{item.label}</p>
              <p className="text-sm text-slate-600 leading-snug">{item.value}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-6 mt-10 grid md:grid-cols-2 gap-8">
        <div>
          <h3 className="text-sm font-semibold text-slate-900 mb-3">Prerequisites</h3>
          <ul className="space-y-2">
            {MLOPS_PREREQUISITES.map((item) => (
              <li key={item} className="text-sm text-slate-600 flex gap-2">
                <span className="text-blue-600 shrink-0">·</span>
                {item}
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="text-sm font-semibold text-slate-900 mb-3">Who this is for</h3>
          <ul className="space-y-2">
            {MLOPS_TARGET_AUDIENCE.map((item) => (
              <li key={item} className="text-sm text-slate-600 flex gap-2">
                <span className="text-blue-600 shrink-0">·</span>
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

function FullSyllabus() {
  return (
    <section className="py-24 md:py-28 bg-white border-b border-slate-200" id="full-syllabus">
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeader
          tag="Complete Syllabus"
          title={`${MLOPS_MASTERCLASS_SYLLABUS.length} modules · 3 phases · ${MLOPS_MASTERCLASS_DURATION}`}
          subtitle="Platform and MLOps are short on purpose. Most of your time goes to RAG, agents, evaluation, guardrails, and AIOps."
        />

        <MasterclassTimeline />
        <MasterclassJobMatch />

        <div className="text-center mt-14">
          <div className="bg-blue-50 border border-blue-200 rounded-lg inline-block px-8 py-6 mb-8">
            <p className="text-slate-800 text-lg font-semibold mb-1">Want the detailed PDF syllabus?</p>
            <p className="text-slate-600 text-sm">Message on WhatsApp and I will share batch dates, timings, and payment options.</p>
          </div>
          <div className="flex flex-col sm:flex-row justify-center gap-3">
            <a href={LINKS.whatsappSyllabus} target="_blank" rel="noopener noreferrer" className="inline-flex justify-center items-center bg-emerald-600 text-white px-8 py-3 rounded-lg text-sm font-semibold hover:bg-emerald-700 transition-colors">
              WhatsApp for Syllabus &rarr;
            </a>
            <a href="#pricing" className="inline-flex justify-center items-center bg-blue-700 text-white px-8 py-3 rounded-lg text-sm font-semibold hover:bg-blue-800 transition-colors">
              See fees &amp; enroll
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

function CapstoneProjects() {
  return (
    <section className="py-24 md:py-28 bg-slate-900 text-white border-y border-slate-800">
      <div className="max-w-5xl mx-auto px-6">
        <SectionHeader
          tag="Hands-on"
          title="Four capstone projects"
          subtitle="Portfolio pieces you can walk through line by line in a technical interview."
          light
        />
        <div className="grid md:grid-cols-2 gap-5">
          {MLOPS_CAPSTONE_PROJECTS.map((p) => (
            <div key={p.title} className="border border-slate-700 bg-slate-800 rounded-lg p-7 card-hover">
              <h3 className="font-display font-bold text-white text-lg mb-3">{p.title}</h3>
              <p className="text-slate-400 text-sm leading-relaxed mb-4">{p.desc}</p>
              <div className="flex flex-wrap gap-2">
                {p.stack.map((s) => (
                  <span key={s} className="border border-slate-600 text-slate-300 px-2.5 py-1 rounded text-[11px] font-medium uppercase tracking-wide">
                    {s}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function CareerRoles() {
  return (
    <section className="py-24 md:py-28 bg-slate-50 border-b border-slate-200">
      <div className="max-w-5xl mx-auto px-6">
        <SectionHeader tag="Career" title="Roles you will be ready for" subtitle="High-demand roles with competitive salaries" />
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {MLOPS_CAREER_ROLES.map((r) => (
            <div key={r.title} className={`panel p-5 text-center card-hover${r.salaryGlobal ? "" : " zone-in"}`}>
              <h4 className="font-display font-bold text-slate-900 mb-2 text-sm leading-snug">{r.title}</h4>
              <p className="text-orange-600 font-bold text-sm">
                <span className="zone-in">{r.salary}</span>
                <span className="zone-gl">{r.salaryGlobal} US</span>
              </p>
            </div>
          ))}
        </div>
        <p className="text-center text-xs text-slate-400">Reference ranges only (India in LPA, elsewhere US pay in USD). Markets vary by geography and experience level.</p>
      </div>
    </section>
  );
}

function InstructorSection() {
  return (
    <section className="py-24 md:py-28 bg-white border-b border-slate-200">
      <div className="max-w-5xl mx-auto px-6">
        <div className="grid md:grid-cols-[300px_1fr] gap-12 items-center">
          <div className="panel p-2">
            <Image src="/assets/pic-1.webp" alt="Rajinikanth Vadla - MLOps AIOps LLMOps Trainer" width={300} height={380} className="w-full object-cover rounded-lg" />
          </div>
          <div>
            <span className="text-xs font-bold uppercase tracking-[0.14em] text-blue-700 mb-3 block">Instructor</span>
            <h2 className="font-display text-3xl font-bold text-slate-900 mb-4">Rajinikanth Vadla</h2>
            <p className="text-slate-600 leading-relaxed mb-6">
              MLOps, AIOps, LLMOps, and AI Agents trainer with {YEARS_EXPERIENCE} years of enterprise experience building production AI systems.
              500+ engineers trained with 95% positive outcomes and 60% average salary increase reported by alumni.
              Known for hands-on, real-world training that bridges the gap between theory and production.
            </p>
            <div className="grid grid-cols-3 gap-4">
              {[
                { value: YEARS_EXPERIENCE, label: "Years Experience" },
                { value: "500+", label: "Engineers Trained" },
                { value: "4.9★", label: "Average Rating" },
              ].map((s) => (
                <div key={s.label}>
                  <div className="font-display text-2xl font-bold text-blue-700 stat-number">{s.value}</div>
                  <div className="text-xs text-slate-500 font-medium mt-1">{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function FAQSection() {
  const faqs = [
    {
      q: "Who is this masterclass for?",
      a: "Software engineers, DevOps engineers, data scientists, ML engineers, cloud engineers, and anyone wanting to master MLOps, LLMOps, AIOps, and AI agentic operations for production systems.",
    },
    {
      q: "What are the prerequisites?",
      a: "Basic programming (Python preferred) and Linux familiarity. We teach Docker, Kubernetes, and ML fundamentals from scratch inside the program.",
    },
    {
      q: "Is this live or recorded?",
      a: "All sessions are live with interactive Q&A. Recordings and daily notes are provided. You get lifetime access to all materials.",
    },
    {
      q: "What makes this different from Udemy or Coursera?",
      a: "Real production experience, hands-on enterprise projects, personal mentorship from Rajinikanth Vadla, small batch sizes, and active job support. Not pre-recorded videos alone.",
    },
    {
      q: "Do you provide job and placement assistance?",
      a: "Yes. Resume optimization, LinkedIn review, mock interviews, salary negotiation guidance, and placement support until you land your target role.",
    },
    {
      q: "How long is the complete job ready program?",
      a: "The January 2027 cohort runs 4-5 months, Monday to Friday, 8:00 to 9:45 PM IST (14:30 to 16:15 UTC). Nine modules, one mentor, labs throughout, and 4 portfolio builds. The fee is ₹50,000 in India and $599 elsewhere.",
    },
    {
      q: "Do I get a certificate?",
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
      q: "Can I join from outside India?",
      a: `Yes. Training is live online. Students from USA, Europe, Middle East, and other regions regularly enroll. Fees are shown in your currency in the fees section, and you pay securely through Razorpay.`,
    },
  ];

  return (
    <section className="py-20 md:py-24 bg-slate-50 border-b border-slate-200">
      <div className="max-w-4xl mx-auto px-6">
        <SectionHeader tag="FAQ" title="Frequently asked questions" />
        <div className="space-y-3">
          {faqs.map((faq) => (
            <details key={faq.q} className="panel group bg-white">
              <summary className="flex items-start justify-between gap-4 p-5 cursor-pointer list-none font-display font-bold text-slate-900 text-base leading-snug hover:text-blue-700 transition-colors">
                {faq.q}
                <span className="text-slate-400 text-xl shrink-0 group-open:rotate-45 transition-transform">+</span>
              </summary>
              <div className="px-5 pb-5 -mt-1">
                <p className="text-slate-600 text-sm leading-relaxed">{faq.a}</p>
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

function MentorConnect() {
  return (
    <section className="py-20 md:py-24 bg-white border-b border-slate-200">
      <div className="max-w-3xl mx-auto px-6 text-center">
        <span className="text-xs font-bold uppercase tracking-[0.14em] text-blue-700 mb-3 block">Mentorship</span>
        <h2 className="font-display text-3xl md:text-4xl font-bold text-slate-900 mb-4 leading-tight">
          Become my mentee. I am your mentor.
        </h2>
        <p className="text-slate-600 text-lg leading-relaxed mb-8">
          Reach out for any technical discussion, not only about buying the course. Ask about a project, an architecture
          choice, a tool you are stuck on, or your career. Suggestions are welcome too.
        </p>
        <div className="flex flex-col sm:flex-row justify-center gap-3">
          <a href={LINKS.whatsapp} target="_blank" rel="noopener noreferrer" className="inline-flex justify-center items-center bg-emerald-600 text-white px-8 py-3 rounded-lg text-sm font-semibold hover:bg-emerald-700 transition-colors">
            Message me on WhatsApp &rarr;
          </a>
          <a href="/contact" className="inline-flex justify-center items-center border border-slate-300 text-slate-800 px-8 py-3 rounded-lg text-sm font-semibold hover:bg-slate-50 transition-colors">
            Contact page
          </a>
        </div>
      </div>
    </section>
  );
}

function FinalCTA() {
  return (
    <section className="py-20 md:py-24 bg-blue-700 text-white">
      <div className="max-w-3xl mx-auto px-6 text-center">
        <h2 className="font-display text-3xl md:text-4xl font-bold mb-4 leading-tight">
          Ready to master MLOps, LLMOps, AIOps &amp; AI Agents?
        </h2>
        <p className="text-blue-100 text-lg mb-8 leading-relaxed">
          Join 500+ engineers who accelerated their careers. Limited seats per batch for personal attention.
        </p>
        <div className="flex flex-col sm:flex-row justify-center gap-3 mb-4">
          <a href="#pricing" className="inline-flex justify-center bg-orange-500 text-white px-10 py-4 rounded-lg text-base font-bold hover:bg-orange-600 transition-colors">
            Enroll now &rarr;
          </a>
          <a href={LINKS.whatsapp} target="_blank" rel="noopener noreferrer" className="inline-flex justify-center bg-emerald-600 text-white px-10 py-4 rounded-lg text-base font-semibold hover:bg-emerald-700 transition-colors">
            WhatsApp
          </a>
        </div>
        <p className="text-blue-300 text-sm">Free demo class · Reply within 24 hours<span className="zone-in"> · EMI available</span></p>
      </div>
    </section>
  );
}
