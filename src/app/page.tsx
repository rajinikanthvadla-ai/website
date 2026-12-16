import Match from "@/components/Match";
import Image from "next/image";
import Link from "next/link";
import {
  LINKS,
  STATS,
  COURSES,
  STRUCTURED_DATA,
  HOME_PAGE_FAQS,
  MLOPS_MASTERCLASS_DURATION,
  YEARS_EXPERIENCE,
} from "@/lib/constants";
import { LinkedInIcon, InstagramIcon, YouTubeIcon } from "@/components/Icons";
import SectionHeader from "@/components/SectionHeader";
import CTASection from "@/components/CTASection";
import SuccessStories from "@/components/SuccessStories";
import StudentFeedbacks from "@/components/StudentFeedbacks";
import YoutubePlaylist from "@/components/YoutubePlaylist";
import MentorshipHomeSection from "@/components/MentorshipHomeSection";
import DiscoverLinksSection from "@/components/DiscoverLinksSection";
import CommunityBanner from "@/components/CommunityBanner";
import LeadForm from "@/components/LeadForm";
import { MLOPS_MASTERCLASS_SYLLABUS } from "@/lib/masterclass-syllabus";
import { fetchApprovedTestimonials } from "@/lib/student-testimonials";
import { getProjects, type PortfolioProject } from "@/lib/cms";
import ProjectCard from "@/components/ProjectCard";
import SiteBanners from "@/components/SiteBanners";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: {
    absolute:
      "AI Platform Engineering Course | MLOps, AIOps | Rajinikanth",
  },
  description:
    "AI Platform Engineering training for DevOps, SRE and ML engineers: DevOps, MLOps, AIOps, LLMOps, Agentic AI, AgentOps and FDE, with 1:1 mentorship. 500+ engineers trained.",
  alternates: {
    canonical: "https://rajinikanthvadla.com/",
    types: { "application/rss+xml": "https://rajinikanthvadla.com/feed.xml" },
  },
};

const STACK = ["DevOps", "MLOps", "AIOps", "LLMOps", "Agentic AI", "AgentOps", "FDE"] as const;

export default async function HomePage() {
  const reviews = await fetchApprovedTestimonials().catch(() => []);
  const featured = (await getProjects()).filter((p) => p.featured).slice(0, 3);
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(STRUCTURED_DATA.faq) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(STRUCTURED_DATA.course) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(STRUCTURED_DATA.aiAutomationCourse) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(STRUCTURED_DATA.courseList) }} />
      <HeroSection />
      <CareerCallBand />
      <div className="sample"><a href="https://www.youtube.com/watch?v=4TOt7zUbOuo">Watch a free class on LLM evaluation</a><Link href="/syllabus/">Compare course curricula</Link></div>
      <SiteBanners placement="home" />
      <div className="cv-auto">
        <ProgramsSection />
        <Match />
        <LearningResources />
      </div>
      <SuccessStories compact />
      <div className="cv-auto">
        <BuiltInProductionSection projects={featured} />
        <StudentFeedbacks initial={reviews} />
        <SyllabusPreviewSection />
        <MentorshipHomeSection />
        <YoutubePlaylist />
        <FAQSection />
        <LeadForm />
        <CommunityBanner />
        <CTASection
          title="Ready to build production AI platforms?"
          subtitle="Join the AI Platform Engineering masterclass (MLOps → FDE), or message on WhatsApp first."
        />
      </div>
      <DiscoverLinksSection />
    </>
  );
}

function HeroSection() {
  return (
    <section className="rv-home-hero">
      <div className="rv-home-inner">
        <div className="rv-hero-copy">
          <p className="rv-overline"><span className="rv-live-dot" /> LIVE ONLINE · AI PLATFORM ENGINEERING</p>
          <h1>Engineer AI.<br />Build for <span>production.</span></h1>
          <p className="rv-hero-description">AI Platform Engineering for DevOps, SRE and ML engineers. Learn to build, deploy and operate real AI systems with an engineer who does it for a living.</p>
          <div className="rv-hero-actions">
            <Link href="/mlops-aiops-masterclass/" className="notion-btn notion-btn--accent">Explore masterclass</Link>
            <Link href="/free-career-call/" className="notion-btn notion-btn--ghost" data-track="Career call: homepage hero">Book a free AI career call</Link>
          </div>
          <p className="rv-hero-guarantees">✓ Live hands-on labs &nbsp; ✓ Lifetime recordings &nbsp; ✓ Personal mentorship</p>
          <div className="rv-topics">{STACK.map((x) => <span key={x}>{x}</span>)}</div>
          <Link className="rv-subtle-link" href="/mlops-aiops-masterclass/#full-syllabus">View complete syllabus</Link>
        </div>
        <div className="rv-portrait-stage">
          <div className="rv-stage-top"><span>PRODUCTION AI ENGINEERING</span><span>RV / ACADEMY</span></div>
          <Image src="/assets/rajinikanth-portrait.webp" alt="Rajinikanth Vadla, AI Platform Engineering mentor" width={640} height={640} priority className="rv-hero-portrait" />
          <div className="rv-tech-stack">
            {[["✳","AI Agents","Orchestration · MCP"],["▤","LLM serving","GPU · vLLM"],["◈","AI Platform","Kubernetes · MLOps"]].map(([icon,title,details]) => <div className="rv-tech-card" key={title}><span>{icon}</span><div><b>{title}</b><small>{details}</small></div></div>)}
          </div>
          <div className="rv-person"><div><strong>Rajinikanth Vadla</strong><small>AI Engineer · Architect · Mentor</small></div><Link href="/about/" className="rv-subtle-link">Meet Rajinikanth</Link></div>
        </div>
      </div>
      <div className="rv-proof"><div>{[...STATS.slice(0,3), { value: YEARS_EXPERIENCE + " yrs", label: "Enterprise experience", href: "" }].map(s => <div className="rv-proof-item" key={s.label}><strong>{s.value}</strong><span>{s.href ? <a href={s.href}>{s.label}</a> : s.label}</span></div>)}</div></div>
    </section>
  );
}

function CareerCallBand(){
  return <section className="rv-call-band"><div className="rv-call-inner"><div className="rv-call-avatar"><Image src="/assets/rajinikanth-portrait.webp" alt="" width={72} height={72}/></div><div><p className="rv-kicker">FREE · 15 MINUTES · 1:1</p><h2>Not sure which AI career path fits you?</h2><p>Talk to me directly. Get one clear next step based on your background, without committing to a course.</p></div><Link className="notion-btn notion-btn--accent" href="/free-career-call/" data-track="Career call: homepage trust band">Book my free call</Link></div></section>
}

function LearningResources(){
 const items = [
 ["LLM Labs", "Practice inference and LLM workflows", "/ai-labs/"],
 ["DevOps Labs", "Learn Kubernetes with hands-on exercises", "/devops-labs/"],
 ["Architecture diagrams", "Understand production systems visually", "/architecture/"],
 ["Career roadmaps", "Explore your next engineering role", "/roadmap/"],
 ["Interview questions", "Prepare for technical interviews", "/interview-questions/"],
 ["Free Python", "Practice programming fundamentals", "/python-course/"],
 ];
 return <section className="notion-section notion-section--paper"><div className="max-w-7xl mx-auto px-6"><SectionHeader tag="Free learning resources" title="Start building today." subtitle="Learn from practical labs and engineering resources before enrolling."/><div className="rv-resource-grid">{items.map(([title,desc,href]) => <Link key={href} href={href} className="rv-resource-card"><strong>{title}</strong><span>{desc}</span><small>Explore resource</small></Link>)}</div></div></section>
}

function PathLadderSection() {
  const steps = [
    {
      title: "Orient free",
      body: "Roadmaps, Python course, architecture diagrams — start without paying.",
      href: "/roadmap/ai-platform-engineer/",
      cta: "AI Platform roadmap",
    },
    {
      title: "Free AI career call",
      body: "Talk to Rajinikanth personally about your next role and learning plan.",
      href: "/free-career-call/",
      cta: "Book a free call",
    },
    {
      title: "Mentorship",
      body: "1:1 career and interview guidance if you need a personal plan first.",
      href: "/mentorship/",
      cta: "Mentorship",
    },
    {
      title: "Masterclass",
      body: "Full AI Platform Engineering path: MLOps → AIOps → LLMOps → Agents → FDE.",
      href: "/enroll/",
      cta: "Enroll",
    },
  ];

  return (
    <section className="notion-section notion-section--paper" id="start-here">
      <div className="max-w-5xl mx-auto px-6">
        <SectionHeader
          tag="How to start"
          title="Your next career move, made clear"
          subtitle="Start learning free, get personal guidance, and choose the right program when you are ready."
        />
        <ol className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {steps.map((step, index) => (
            <li key={step.title} className="home-ladder-step">
              <span className="home-ladder-num" aria-hidden>
                {index + 1}
              </span>
              <h3 className="font-display font-bold text-[#0f172a] text-base mb-1">{step.title}</h3>
              <p className="text-sm text-slate-600 leading-relaxed mb-3 flex-1">{step.body}</p>
              <Link href={step.href} className="rv-subtle-link">{step.cta}</Link>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function ProgramsSection() {
  const programs = COURSES.filter(
    (c) =>
      c.showOnHome !== false &&
      (c.href.startsWith("/courses") || c.href === "/mlops-aiops-masterclass" || c.href === "/mentorship"),
  );

  return (
    <section className="notion-section notion-section--white" id="programs">
      <div className="max-w-5xl mx-auto px-6">
        <SectionHeader
          tag="Programs"
          title="Choose your next move."
          subtitle="Go deep into production AI, accelerate with agents, or get personal career guidance."
        />
        <div className="rv-program-grid">
          {programs.map((c) => (
            <article
              key={c.title}
              className={`lift bg-white border rounded-lg p-6 flex flex-col ${
                c.href === "/mlops-aiops-masterclass" ? "rv-featured-program border-slate-200" : "border-slate-200 rv-program"
              }`}
            >
              {c.href === "/mlops-aiops-masterclass" ? <div className="rv-flag-visual" aria-hidden><div className="rv-pipeline-title">production-platform</div>{[["Platform foundations","Cloud · Kubernetes"],["Model lifecycle","MLOps · LLMOps"],["Intelligent systems","Agents · AIOps · FDE"]].map(([t,d]) => <div className="rv-pipeline-node" key={t}><b>{t}</b><span>{d}</span></div>)}<div className="rv-pipeline-status">✓ deployed to production</div></div> : null}
              <span className="rv-kicker mb-3">
                {c.badge}
              </span>
              <h2 className="font-display font-bold text-xl mb-3">{c.title}</h2>
              <p className="text-sm text-slate-600 leading-relaxed mb-4 flex-1">{c.description}</p>
              <ul className="space-y-1.5 mb-5">
                {c.features.slice(0, 4).map((f) => (
                  <li key={f} className="text-sm text-slate-700 flex gap-2">
                    <span className="text-teal-600">·</span>
                    {f}
                  </li>
                ))}
              </ul>
              <Link
                href={c.href}
                className={`notion-btn text-center ${c.featured ? "notion-btn--accent" : "notion-btn--ink"}`}
              >
                {c.ctaText}
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function SyllabusPreviewSection() {
  const modules = MLOPS_MASTERCLASS_SYLLABUS.slice(0, 6);

  return (
    <section className="notion-section notion-section--paper">
      <div className="max-w-5xl mx-auto px-6">
        <SectionHeader
          tag="Syllabus"
          title="What you learn, module by module"
          subtitle={`${MLOPS_MASTERCLASS_DURATION} masterclass for AI Platform Engineering — MLOps through FDE. Open any module on the full syllabus.`}
        />
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3 mb-8">
          {modules.map((mod) => (
            <Link
              key={mod.module}
              href={`/mlops-aiops-masterclass/#module-${mod.module}`}
              className="lift bg-white border border-slate-200 rounded-lg p-4 hover:border-teal-600"
            >
              <p className="text-[10px] font-bold uppercase tracking-wide text-teal-700 mb-1">
                Module {mod.module} · {mod.duration}
              </p>
              <h3 className="font-display font-bold text-[#0f172a] text-sm leading-snug">{mod.title}</h3>
            </Link>
          ))}
        </div>
        <div className="text-center">
          <Link href="/mlops-aiops-masterclass/#full-syllabus" className="notion-btn notion-btn--ink">
            View complete syllabus
          </Link>
        </div>
      </div>
    </section>
  );
}

function FAQSection() {
  const faqs = HOME_PAGE_FAQS.slice(0, 6);

  return (
    <section className="notion-section notion-section--white">
      <div className="max-w-3xl mx-auto px-6">
        <SectionHeader
          tag="FAQ"
          title="Before you enroll"
          subtitle="Short answers. Message on WhatsApp if you need batch timing for your time zone."
        />
        <div className="space-y-2">
          {faqs.map((faq) => (
            <details key={faq.q} className="bg-white border border-slate-200 rounded-lg group">
              <summary className="flex items-start justify-between gap-4 p-4 cursor-pointer list-none font-display font-bold text-[#0f172a] text-sm md:text-base leading-snug">
                {faq.q}
                <span className="text-slate-400 text-lg shrink-0 group-open:rotate-45 transition-transform">+</span>
              </summary>
              <div className="px-4 pb-4 border-t border-slate-100 pt-3">
                <p className="text-slate-600 text-sm leading-relaxed">{faq.a}</p>
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

function BuiltInProductionSection({ projects }: { projects: PortfolioProject[] }) {
  if (!projects.length) return null;
  return (
    <section className="notion-section notion-section--paper" id="projects">
      <div className="max-w-5xl mx-auto px-6">
        <SectionHeader
          tag="Built in production"
          title="I teach what I ship"
          subtitle="Agents, RAG and AI platforms running for real companies. The same patterns go into the course labs."
        />
        <div className="grid md:grid-cols-3 gap-5 mb-8">
          {projects.map((p) => (
            <ProjectCard key={p.slug} project={p} />
          ))}
        </div>
        <div className="flex flex-wrap justify-center gap-3">
          <Link href="/projects/" className="notion-btn notion-btn--ink">
            All projects
          </Link>
          <Link href="/work-with-me/" className="notion-btn notion-btn--ghost">
            Need one built for your company?
          </Link>
        </div>
      </div>
    </section>
  );
}
