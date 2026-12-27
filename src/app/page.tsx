import CourseGuide from "@/components/masterclass/CourseGuide";
import { masterclassSchema } from "@/lib/masterclass-schema";
import { Call, Cover } from "@/components/course/Edition";
import { InstagramIcon, LinkedInIcon, YouTubeIcon } from "@/components/Icons";
import CohortClock from "@/components/masterclass/CohortClock";
import { CoursePrice } from "@/components/LocalPrice";

import Image from "next/image";
import Link from "next/link";
import {
  LINKS,
  STATS,
  STRUCTURED_DATA,
  HOME_PAGE_FAQS,
  YEARS_EXPERIENCE,
} from "@/lib/constants";

import SectionHeader from "@/components/SectionHeader";
import CTASection from "@/components/CTASection";
import SuccessStories from "@/components/SuccessStories";
import StudentFeedbacks from "@/components/StudentFeedbacks";
import YoutubePlaylist from "@/components/YoutubePlaylist";

import DiscoverLinksSection from "@/components/DiscoverLinksSection";
import CommunityBanner from "@/components/CommunityBanner";
import LeadForm from "@/components/LeadForm";
import { MLOPS_MASTERCLASS_SYLLABUS } from "@/lib/masterclass-outline";
import { fetchApprovedTestimonials } from "@/lib/student-testimonials";
import { getProjects, type PortfolioProject } from "@/lib/cms";
import ProjectCard from "@/components/ProjectCard";
import SiteBanners from "@/components/SiteBanners";
import type { Metadata } from "next";

const homeTitle = "AI Platform Engineering Training | Rajinikanth Vadla";
const homeDescription = "Learn MLOps, LLMOps, AIOps and AgenticOps with Rajinikanth Vadla. Build and deploy AI systems on Kubernetes in a live masterclass with personal mentorship.";
export const metadata: Metadata = {
  title: { absolute: homeTitle },
  description: homeDescription,
  openGraph: {title:homeTitle, description:homeDescription, url:"https://rajinikanthvadla.com/",type:"website",images:["https://rajinikanthvadla.com/assets/og-image.jpg"]},
  twitter: {card:"summary_large_image",title:homeTitle,description:homeDescription,images:["https://rajinikanthvadla.com/assets/og-image.jpg"]},
  alternates: {
    canonical: "https://rajinikanthvadla.com/",
    types: { "application/rss+xml": "https://rajinikanthvadla.com/feed.xml" },
  },
};

const STACK = [["DevOps",1],["MLOps",3],["LLMOps",6],["AIOps",10],["Agentic AI",7],["AgenticOps",8]] as const;

export default async function HomePage() {
  const reviews = await fetchApprovedTestimonials().catch(() => []);
  const featured = (await getProjects()).filter((p) => p.featured).slice(0, 3);
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(STRUCTURED_DATA.faq) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(masterclassSchema) }} />
      <HeroSection />

      <SiteBanners placement="home" />
      <CourseGuide />
      <div className="cv-auto">
        <div id="start-here"><ProgramsSection /></div>
      <div className="sample"><a href="https://www.youtube.com/watch?v=4TOt7zUbOuo">Watch a free class on LLM evaluation</a><Link href="/path/" data-track="Career plan: home">Find my AI career path →</Link><Link href="/syllabus/">Compare course curricula</Link></div>

        <LearningResources />
      </div>
      <CareerCallBand />
      <SuccessStories compact />
      <div className="cv-auto">
        <BuiltInProductionSection projects={featured} />
        <StudentFeedbacks initial={reviews} />
        <SyllabusPreviewSection />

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

const profiles = [
  { name: "LinkedIn", href: LINKS.linkedin, Icon: LinkedInIcon, color: "#0a66c2" },
  { name: "Instagram", href: LINKS.instagram, Icon: InstagramIcon, color: "#cf2778" },
  { name: "YouTube", href: LINKS.youtube, Icon: YouTubeIcon, color: "#ed1515" },
];

function HeroSection() {
  return (
    <section className="rv-home-hero">
      <div className="rv-home-inner">
        <div className="rv-hero-copy">
          <p className="rv-overline"><span className="rv-live-dot" /> 5 MONTHS · LIVE ONLINE · 4 CAPSTONES</p>
          <h1>AI Platform <br/>Engineering <br/><span>Masterclass</span></h1>
          <p className="rv-hero-description">Train and deploy ML models, run private LLMs on GPUs and code agents with Amazon Bedrock AgentCore. Rajinikanth Vadla teaches the AI modules.</p>
          <div className="rv-topics">{STACK.map(([x,n]) => <a href={"/mlops-aiops-masterclass/#module-"+n} key={x}>{x}</a>)}</div>
          <CohortClock home />
          <div className="rv-hero-actions">
            <Link href="/mlops-aiops-masterclass/" className="notion-btn notion-btn--accent">Explore masterclass <span aria-hidden="true">→</span></Link>
            <Call/>
          </div>
          <div className="rvFee"><b>Live <CoursePrice plan="live"/></b><span>Recordings only <CoursePrice plan="recordings"/></span></div>
          <a className="rv-subtle-link" href="/mlops-aiops-masterclass/#full-syllabus">Browse all 11 modules →</a>
          <div className="flex flex-wrap items-center gap-x-3"><a className="rv-subtle-link" href="/global-training/">International schedule →</a><a className="rv-subtle-link" lang="es" hrefLang="es" href="/es/curso-ingenieria-ia/">Ver en español →</a></div>
        </div>
        <div className="rv-portrait-stage">
          <div className="rv-portrait-art">
            <div className="rv-stage-top"><span>YOUR INSTRUCTOR</span><span>RAJINIKANTH VADLA</span></div>
            <Image src="/assets/rajinikanth-portrait.webp" alt="Rajinikanth Vadla, AI Platform Engineering mentor" width={640} height={640} priority className="rv-hero-portrait" />
            <div className="rv-tech-stack">
              {([["AI agents","LangGraph · MCP",7],["LLM serving","GPU · vLLM",6],["AI platform","Kubernetes · MLOps",1]] as const).map(([title,detail,n],i) => <a className="rv-tech-card" key={title} href={"/mlops-aiops-masterclass/#module-"+n}><span><Cover i={i}/></span><div><b>{title}</b><small>{detail}</small></div></a>)}
            </div>
          </div>
          <div className="rv-person">
            <div className="rv-person-heading">
              <div><strong>Rajinikanth Vadla</strong><small>AI Engineer · Architect · Mentor</small></div>
              <Link href="/about/" className="rv-subtle-link">Meet Rajinikanth</Link>
            </div>
            <nav aria-label="Rajinikanth Vadla’s social profiles" className="rv-profiles">
              {profiles.map(({ name, href, Icon, color }) => (
                <a key={name} href={href} target="_blank" rel="noopener noreferrer me"
                  aria-label={`Rajinikanth Vadla on ${name} (opens in a new tab)`}
                  data-track={`Homepage instructor: ${name}`}>
                  <span aria-hidden="true" style={{ color }}><Icon size={22} /></span>
                  {name}
                </a>
              ))}
            </nav>
          </div>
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

function ProgramsSection() {
  return <section id="programs" className="startChoice">
    <h2>Where should you start?</h2>
    <div id="mentorship">
      <Link href="/courses/"><b>Learn AI engineering</b><p>Compare live classes and recordings. See the labs before choosing a course.</p><strong>Browse courses →</strong></Link>
      <Link href="/mentorship/#plan-job-switch"><b>Get career coaching</b><p>Already building projects? Work with me on interviews, your résumé and offers.</p><strong>See job-switch coaching →</strong></Link>
      <Link href="/mentorship/#plan-six-month"><b>Learn with a personal mentor</b><p>Join the live masterclass and meet with me twice a month for six months. ₹69,999 in India.</p><strong>See the combined plan →</strong></Link>
    </div>
  </section>;
}

function SyllabusPreviewSection() {
  const modules = MLOPS_MASTERCLASS_SYLLABUS.filter(m=>[1,3,6,7,8,10].includes(m.module));

  return (
    <section className="notion-section notion-section--paper">
      <div className="max-w-5xl mx-auto px-6">
        <SectionHeader
          tag="Syllabus"
          title="Six highlights from the masterclass"
          subtitle="Select a module to read its lessons, practice tasks and tools."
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
  const faqs = HOME_PAGE_FAQS;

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
