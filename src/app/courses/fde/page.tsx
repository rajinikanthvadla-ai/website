import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import BreadcrumbJsonLd from "@/components/BreadcrumbJsonLd";
import CourseCurriculum, { type CourseModule } from "@/components/course/CourseCurriculum";
import {
  BTN_CARD,
  BTN_ON_DARK,
  BTN_PRIMARY,
  COURSE_CARD,
  CourseBody,
  CourseCurriculumLayout,
  CourseEnrollCard,
  CourseHero,
} from "@/components/course/CourseTemplate";
import { fetchApprovedTestimonials } from "@/lib/student-testimonials";
import { LINKS, SITE, YEARS_EXPERIENCE } from "@/lib/constants";
import {
  FDE_COURSE,
  FDE_FAQS,
  FDE_FOR_YOU,
  FDE_INSTRUCTOR_POINTS,
  FDE_JOB_SKILLS,
  FDE_MODULES,
  FDE_NOT_FOR,
  FDE_SCHEMA,
  FDE_WEBPAGE_SCHEMA,
  FDE_WHAT_IS,
} from "@/lib/fde-course-content";

const PAGE_URL = `${SITE.url}${FDE_COURSE.path}`;
/** Razorpay page per visitor zone (.zone-in = India, .zone-gl = everyone else). Empty link falls back to WhatsApp. */
const FDE_PAY = [
  { zone: "zone-in", href: LINKS.razorpayFdeIndia, price: FDE_COURSE.priceDisplay },
  { zone: "zone-gl", href: LINKS.razorpayFdeGlobal, price: FDE_COURSE.priceUsdDisplay },
] as const;
const SEO_TITLE = "Forward Deployed Engineer (FDE) Course | Rajinikanth Vadla";
const SEO_DESCRIPTION = "Self-paced Forward Deployed Engineer training. Build and deploy an agentic AI incident triage assistant with RAG and MCP in 10 hands-on labs.";

const COURSE_INCLUDES = [
  { label: "10 modules, 10 hands-on labs (new modules weekly)", icon: "play" },
  { label: "Agents and MCP, evals, cloud deploy", icon: "folder" },
  { label: "FDE interview prep module", icon: "doc" },
  { label: "Brief, security, cost, runbook templates", icon: "doc" },
  { label: "Lifetime access and free updates", icon: "infinity" },
  { label: "Ask Rajinikanth in the course WhatsApp group", icon: "chat" },
  { label: "Self-paced after launch", icon: "clock" },
] as const;

export const metadata: Metadata = {
  title: {
    absolute: SEO_TITLE,
  },
  description: SEO_DESCRIPTION,
  keywords: [
    "FDE course",
    "FDE course India",
    "FDE course online",
    "Forward Deployed Engineer training",
    "Forward Deployed Engineer interview preparation",
    "how to become a Forward Deployed Engineer",
    "MCP agents course",
    "Forward Deployed Engineering course",
    "Forward Deployed Engineer course",
    "Forward Deployed AI Engineering",
    "FDE training India",
    "self-paced FDE course",
    "recorded FDE course",
    "customer facing AI course",
    "Rajinikanth Vadla FDE",
  ],
  alternates: { canonical: PAGE_URL },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true } },
  openGraph: {
    title: SEO_TITLE,
    description: SEO_DESCRIPTION,
    url: PAGE_URL,
    type: "website",
    siteName: SITE.name,
    images: [{ url: SITE.image, width: 1200, height: 630, alt: "Rajinikanth Vadla Forward Deployed AI Engineering course" }],
  },
  twitter: {
    card: "summary_large_image",
    title: SEO_TITLE,
    description: SEO_DESCRIPTION,
  },
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FDE_FAQS.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

/** true until Module 1 is recorded: buttons join a free WhatsApp waitlist, no payment taken. */
const FDE_WAITLIST = true;
const HAS_PRICE = Boolean(FDE_COURSE.priceDisplay && FDE_COURSE.priceUsdDisplay);

function Price() {
  if (!HAS_PRICE) {
    return <span className="text-[1.75rem] md:text-[2rem] tracking-tight">Message for access</span>;
  }
  return (
    <>
      <span className="px-inr">{FDE_COURSE.priceDisplay}</span>
      <span className="px-sep text-slate-400 text-xl font-semibold"> / </span>
      <span className="px-usd">{FDE_COURSE.priceUsdDisplay}</span>
    </>
  );
}

function BuyButton({ className, track }: { className: string; track: string }) {
  return (
    <>
      {FDE_PAY.map((p) => (
        <a
          key={p.zone}
          href={FDE_WAITLIST ? LINKS.whatsappFdeWaitlist : p.href || LINKS.whatsappFde}
          target="_blank"
          rel="noopener noreferrer"
          className={`${p.zone} ${className}`}
          data-track={track}
        >
          {FDE_WAITLIST ? "Join the free waitlist" : p.href ? `Pay ${p.price}` : "Enroll now"}
        </a>
      ))}
    </>
  );
}

function Stars({ rating, size = "sm" }: { rating: number; size?: "sm" | "lg" }) {
  const full = Math.min(5, Math.max(0, Math.round(rating)));
  const cls = size === "lg" ? "text-xl tracking-tight" : "text-sm tracking-tight";
  return (
    <span className={`text-amber-500 ${cls}`} aria-hidden>
      {"★".repeat(full)}
      <span className="text-slate-300">{"★".repeat(5 - full)}</span>
    </span>
  );
}

const FDE_CURRICULUM: CourseModule[] = FDE_MODULES.map((m) => ({
  n: m.module,
  title: m.title,
  when: m.duration,
  count: "1 hands-on lab",
  learn: m.lessons,
  labs: [m.lab],
  build: { label: "What you ship", text: m.output },
}));

export default async function FdeCoursePage() {
  const reviews = (await fetchApprovedTestimonials().catch(() => [])).filter(({ course }) =>
    /\bfde\b|forward deployed/i.test(course),
  );
  const ratingCount = reviews.length;
  const ratingAvg =
    ratingCount >= 3
      ? Math.round((reviews.reduce((sum, r) => sum + (r.rating || 5), 0) / ratingCount) * 10) / 10
      : null;

  return (
    <div className="pb-24 md:pb-0 bg-slate-50 relative">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(FDE_WEBPAGE_SCHEMA) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(FDE_SCHEMA) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <BreadcrumbJsonLd
        items={[
          { name: "Courses", path: "/courses/" },
          { name: "Forward Deployed AI Engineering", path: FDE_COURSE.path },
        ]}
      />

      <CourseHero
        crumbs={[{ label: "All courses", href: "/courses/" }, { label: "Forward Deployed Engineering" }]}
        badge="Launching soon · Self-paced video course"
        badgeTone="orange"
        titleLead="Forward Deployed AI"
        titleAccent="Engineering"
        subtitle={FDE_COURSE.tagline}
        meta={[
          { icon: "level", text: FDE_COURSE.level },
          { icon: "time", text: `${FDE_MODULES.length} modules · self-paced` },
          { icon: "code", text: `${FDE_MODULES.length} hands-on labs` },
          { icon: "infinity", text: "Lifetime access" },
        ]}
        byline={
          <>
            Created by{" "}
            <a href="#instructor" className="font-semibold text-white underline underline-offset-2">
              {FDE_COURSE.instructorName}
            </a>{" "}
            · Last updated {FDE_COURSE.lastUpdatedLabel} · {FDE_COURSE.language}
            {ratingAvg !== null ? (
              <>
                {" "}
                · <span className="font-semibold text-amber-300">★ {ratingAvg.toFixed(1)}</span> ({ratingCount} ratings)
              </>
            ) : null}
          </>
        }
        actions={
          <>
            <BuyButton className={BTN_PRIMARY} track="FDE course: hero enroll" />
            <a href="#curriculum" className={BTN_ON_DARK} data-track="FDE course: hero syllabus">
              See the syllabus
            </a>
          </>
        }
        stats={[
          { v: `${FDE_MODULES.length}`, l: "modules" },
          { v: `${FDE_MODULES.length}`, l: "hands-on labs" },
          { v: "1", l: "customer project, start to finish" },
          { v: "Lifetime", l: "access and updates" },
        ]}
        tabs={[
          { href: "#overview", label: "Overview", icon: "overview" },
          { href: "#curriculum", label: "Curriculum", icon: "curriculum" },
          { href: "#instructor", label: "Instructor", icon: "instructor" },
          { href: "#faq", label: "FAQs", icon: "faq" },
        ]}
        layers={[
          { label: "Hand over", note: "Runbook and handover" },
          { label: "Ship", note: "Evals and cloud deploy" },
          { label: "Build", note: "Agents, RAG and MCP" },
          { label: "Discover", note: "Customer brief" },
        ]}
      />

      <CourseCurriculumLayout
        id="curriculum"
        curriculum={
          <CourseCurriculum
            modules={FDE_CURRICULUM}
            subline={`${FDE_MODULES.length} modules on one customer case. Every module has a hands-on lab and ends with something you ship.`}
            learnLabel="Lessons"
            labsLabel="Hands-on lab"
          />
        }
        card={
          <CourseEnrollCard
            badge="Launching soon"
            title="Join the FDE waitlist"
            sub="Free to join · no payment now"
            price={<Price />}
            subPrice="Price at launch · one-time · lifetime access"
            note={FDE_COURSE.earlyAccessNote}
            cta={<BuyButton className={BTN_CARD} track="FDE course: sticky enroll" />}
            finePrint={
              <>
                <a href={LINKS.whatsappFde} target="_blank" rel="noopener noreferrer" className="font-semibold text-blue-700 hover:underline" data-track="FDE course: questions whatsapp">
                  Questions? WhatsApp
                </a>{" "}
                ·{" "}
                <Link href="/refund-policy/" className="underline hover:text-slate-800">
                  Refund policy
                </Link>
              </>
            }
            includes={COURSE_INCLUDES.map((i) => i.label)}
            proof={[
              { v: `${FDE_MODULES.length}`, l: "modules" },
              { v: `${FDE_MODULES.length}`, l: "labs" },
              { v: "Lifetime", l: "access" },
            ]}
          />
        }
      />

      <CourseBody>
            <section id="overview" className={`scroll-mt-24 ${COURSE_CARD}`}>
              <div>
                <h2 className="font-sans text-xl md:text-2xl font-bold text-slate-900 mb-4">What you&apos;ll learn</h2>
                <ul className="grid sm:grid-cols-2 gap-x-6 gap-y-2.5">
                  {FDE_WHAT_IS.points.map((point) => (
                    <li key={point} className="flex gap-2.5 text-[16px] text-slate-800 leading-[1.5]">
                      <span className="text-slate-900 font-bold shrink-0" aria-hidden>
                        ✓
                      </span>
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
            </section>

            <section aria-labelledby="fde-job-skills" className={COURSE_CARD}>
              <h2 id="fde-job-skills" className="font-sans text-xl md:text-2xl font-bold text-slate-900 mb-1">
                Built from real FDE job posts
              </h2>
              <p className="text-[15px] text-slate-600 leading-[1.6] mb-4">
                We reviewed 20 Forward Deployed Engineer job posts from OpenAI, Anthropic, Palantir, Scale, Decagon,
                Mistral, Salesforce, Google, and Indian AI startups (December 2026). These are the skills they repeat
                most, and where this course teaches each one.
              </p>
              <div className="border border-slate-300 overflow-hidden">
                <table className="w-full text-left border-collapse">
                  <thead className="bg-slate-50">
                    <tr>
                      <th scope="col" className="px-4 py-2.5 text-[13px] font-bold text-slate-700 border-b border-slate-300">
                        Skill employers ask for
                      </th>
                      <th scope="col" className="px-4 py-2.5 text-[13px] font-bold text-slate-700 border-b border-slate-300 w-28 text-right">
                        Module
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {FDE_JOB_SKILLS.map((row) => (
                      <tr key={row.skill} className="border-b border-slate-100 last:border-b-0">
                        <td className="px-4 py-2.5 text-[15px] text-slate-800 leading-[1.5]">
                          <span className="text-slate-900 font-bold mr-2" aria-hidden>
                            ✓
                          </span>
                          {row.skill}
                        </td>
                        <td className="px-4 py-2.5 text-[14px] font-semibold text-slate-700 text-right whitespace-nowrap">
                          {row.modules}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="text-[13px] text-slate-500 mt-2">
                Company names describe the job posts reviewed. This course is not affiliated with or endorsed by them.
              </p>
            </section>



            <section className={COURSE_CARD}>
              <h2 className="font-sans text-xl md:text-2xl font-bold text-slate-900 mb-3">Requirements</h2>
              <ul className="space-y-2 mb-6">
                <li className="flex gap-2 text-[16px] text-slate-800">
                  <span className="text-slate-400 shrink-0">•</span>
                  {FDE_COURSE.prerequisite}
                </li>
                {FDE_NOT_FOR.map((line) => (
                  <li key={line} className="flex gap-2 text-[16px] text-slate-700">
                    <span className="text-slate-400 shrink-0">•</span>
                    Not for: {line.charAt(0).toLowerCase() + line.slice(1)}
                  </li>
                ))}
              </ul>

              <h2 className="font-sans text-xl md:text-2xl font-bold text-slate-900 mb-3">Build an agentic AI incident triage assistant</h2>
              <p className="text-[16px] text-slate-700 leading-[1.6] mb-3">{FDE_COURSE.heroSub}</p>
              <p className="text-[16px] text-slate-700 leading-[1.6] mb-3">
                <span className="font-semibold text-slate-900">{FDE_COURSE.caseStudyTitle}.</span> {FDE_COURSE.caseStudy}
              </p>
              <p className="text-[16px] text-slate-600 leading-[1.6] mb-5">{FDE_COURSE.positioning}</p>

              <h3 className="font-sans text-base font-bold text-slate-900 mb-2">Who this course is for:</h3>
              <ul className="space-y-2">
                {FDE_FOR_YOU.map((item) => (
                  <li key={item.role} className="flex gap-2 text-[16px] text-slate-800">
                    <span className="text-slate-400 shrink-0">•</span>
                    <span>
                      <span className="font-semibold">{item.role}</span>
                      {". "}
                      {item.gain}
                    </span>
                  </li>
                ))}
              </ul>
              <p className="text-[13px] text-slate-600 mt-4">
                Need Python first?{" "}
                <Link href="/python-course/" className="text-blue-700 font-semibold hover:underline">
                  Free Python course with in-browser compiler
                </Link>
              </p>
              <p className="mt-2 text-sm text-slate-600">
                Explore the skills and projects employers look for in the{" "}
                <Link href="/roadmap/fde-engineer/" className="font-semibold text-blue-700 underline underline-offset-4">
                  Forward Deployed Engineer roadmap
                </Link>.
              </p>
            </section>

            <section id="instructor" className={`scroll-mt-24 ${COURSE_CARD}`}>
              <h2 className="font-sans text-xl md:text-2xl font-bold text-slate-900 mb-4">Instructor</h2>
              <div className="flex gap-4 items-start">
                <Image
                  src="/assets/rajinikanth-portrait.jpg"
                  alt="Rajinikanth Vadla"
                  width={96}
                  height={96}
                  className="rounded-full border border-slate-200 object-cover w-24 h-24 shrink-0"
                />
                <div className="min-w-0">
                  <p className="font-sans text-lg font-bold text-blue-700">
                    <Link href="/about/" className="hover:underline">
                      {FDE_COURSE.instructorName}
                    </Link>
                  </p>
                  <p className="text-[13px] text-slate-600 mt-0.5 mb-3">
                    AI Platform Engineering · MLOps · AIOps · LLMOps · FDE
                  </p>
                  <dl className="flex flex-wrap gap-x-5 gap-y-1 text-[13px] text-slate-700 mb-3">
                    <div>
                      <dt className="inline font-bold text-slate-900">{YEARS_EXPERIENCE.trim().replace(/\++$/, "")}+ </dt>
                      <dd className="inline">years experience</dd>
                    </div>
                    <div>
                      <dt className="inline font-bold text-slate-900">500+ </dt>
                      <dd className="inline">engineers trained</dd>
                    </div>
                  </dl>
                  <p className="text-[16px] text-slate-700 leading-[1.6] mb-3">
                    He is recording the lessons and built the labs. Focus is production delivery:
                    evals, security, cost, and handover, not tool tours.
                  </p>
                  <ul className="space-y-1.5">
                    {FDE_INSTRUCTOR_POINTS.map((point) => (
                      <li key={point} className="flex gap-2 text-[13px] text-slate-700">
                        <span className="text-slate-900 font-bold shrink-0">✓</span>
                        {point}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </section>

            {ratingCount > 0 ? (
              <section id="reviews" className={`scroll-mt-24 ${COURSE_CARD}`}>
                <h2 className="font-sans text-xl md:text-2xl font-bold text-slate-900 mb-5">Student reviews</h2>
                <div className="flex flex-col sm:flex-row gap-6 sm:gap-10 mb-6">
                  {ratingAvg !== null ? (
                    <div className="shrink-0 text-center sm:text-left">
                      <p className="text-5xl font-bold text-amber-700 leading-none">{ratingAvg.toFixed(1)}</p>
                      <div className="mt-2">
                        <Stars rating={ratingAvg} size="lg" />
                      </div>
                      <p className="text-[13px] text-slate-600 mt-1">Course Rating</p>
                    </div>
                  ) : null}
                  <p className="text-[13px] text-slate-600 self-end">
                    {ratingCount} approved student {ratingCount === 1 ? "review" : "reviews"}
                  </p>
                </div>
                <div className="space-y-4">
                  {reviews.slice(0, 4).map((t) => (
                    <figure key={t.id} className="border-t border-slate-200 pt-4">
                      <div className="flex items-center gap-3 mb-2">
                        <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-slate-800 text-white text-sm font-bold">
                          {t.name.slice(0, 1).toUpperCase()}
                        </span>
                        <div>
                          <figcaption className="text-[14px] font-bold text-slate-900">{t.name}</figcaption>
                          <p className="text-[13px] text-slate-500">
                            {t.roleTitle}
                            {t.city ? ` · ${t.city}` : ""}
                          </p>
                        </div>
                      </div>
                      <Stars rating={t.rating || 5} />
                      <blockquote className="mt-2 text-[16px] text-slate-700 leading-[1.6]">{t.quote}</blockquote>
                    </figure>
                  ))}
                </div>
              </section>
            ) : null}

            <section id="faq" className={`scroll-mt-24 ${COURSE_CARD}`}>
              <h2 className="font-sans text-xl md:text-2xl font-bold text-slate-900 mb-4">Frequently asked questions</h2>
              <div className="divide-y divide-slate-200 border border-slate-200">
                {FDE_FAQS.map((f) => (
                  <details key={f.q} className="group px-4 py-3.5">
                    <summary className="font-semibold text-slate-900 cursor-pointer list-none flex justify-between gap-4 text-[16px]">
                      {f.q}
                      <span className="text-slate-400 group-open:rotate-45 transition-transform shrink-0 text-lg leading-none">
                        +
                      </span>
                    </summary>
                    <p className="text-[16px] text-slate-600 leading-[1.6] mt-2.5 pr-6">{f.a}</p>
                  </details>
                ))}
              </div>
              <p className="text-[13px] text-slate-600 mt-5">
                Questions before paying?{" "}
                <a
                  href={LINKS.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-blue-700 hover:underline"
                >
                  WhatsApp +91 91000 28801
                </a>
              </p>
            </section>
      </CourseBody>

      <div data-sticky-cta="md" className="md:hidden fixed bottom-0 inset-x-0 z-40 border-t border-slate-200 bg-white p-3 safe-pb flex items-center gap-3">
        <div className="min-w-0">
          <p className="font-bold text-slate-900 text-sm leading-none">
            <Price />
          </p>
          <p className="text-[12px] text-slate-500 mt-1 truncate">Launching soon · No payment now</p>
        </div>
        <BuyButton
          className="ml-auto shrink-0 px-5 py-3 rounded-lg text-sm font-bold bg-[#c2410c] text-white hover:bg-[#9a3412]"
          track="FDE course: mobile sticky enroll"
        />
      </div>
    </div>
  );
}
