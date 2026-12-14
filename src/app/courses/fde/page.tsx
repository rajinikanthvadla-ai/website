import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import BreadcrumbJsonLd from "@/components/BreadcrumbJsonLd";
import FdeSyllabusBoard from "@/components/FdeSyllabusBoard";
import { fetchApprovedTestimonials } from "@/lib/student-testimonials";
import { LINKS, SITE, YEARS_EXPERIENCE } from "@/lib/constants";
import {
  FDE_COURSE,
  FDE_FAQS,
  FDE_FOR_YOU,
  FDE_INSTRUCTOR_POINTS,
  FDE_JOB_SKILLS,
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
const HAS_PREVIEW = Boolean(FDE_COURSE.previewVideo.id);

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

function IncludeIcon({ type }: { type: (typeof COURSE_INCLUDES)[number]["icon"] }) {
  const common = "h-4 w-4 shrink-0 text-slate-700";
  switch (type) {
    case "play":
      return (
        <svg className={common} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
          <rect x="3" y="5" width="18" height="14" rx="2" />
          <path d="M10 9l5 3-5 3V9z" fill="currentColor" stroke="none" />
        </svg>
      );
    case "folder":
      return (
        <svg className={common} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
          <path d="M3 7a2 2 0 012-2h4l2 2h8a2 2 0 012 2v8a2 2 0 01-2 2H5a2 2 0 01-2-2V7z" />
        </svg>
      );
    case "doc":
      return (
        <svg className={common} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
          <path d="M7 3h7l5 5v13a1 1 0 01-1 1H7a1 1 0 01-1-1V4a1 1 0 011-1z" />
          <path d="M14 3v5h5M9 13h6M9 17h6" />
        </svg>
      );
    case "infinity":
      return (
        <svg className={common} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
          <path d="M18.2 8.2a4 4 0 010 7.6L12 12l6.2-3.8zM5.8 8.2a4 4 0 000 7.6L12 12 5.8 8.2z" />
        </svg>
      );
    case "chat":
      return (
        <svg className={common} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
          <path d="M4 5h16v11H8l-4 3V5z" />
        </svg>
      );
    case "clock":
      return (
        <svg className={common} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
          <circle cx="12" cy="12" r="9" />
          <path d="M12 7v5l3 2" />
        </svg>
      );
    default: {
      const _exhaustive: never = type;
      return _exhaustive;
    }
  }
}

function BuyCard({ ratingAvg, ratingCount }: { ratingAvg: number | null; ratingCount: number }) {
  return (
    <aside className="bg-white text-slate-900 border border-slate-200 overflow-hidden shadow-[0_2px_16px_rgba(15,23,42,0.12)]">
      <div className="relative aspect-video bg-slate-900">
        {HAS_PREVIEW ? (
          <iframe
            src={`https://www.youtube.com/embed/${FDE_COURSE.previewVideo.id}?rel=0`}
            title={FDE_COURSE.previewVideo.title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            className="absolute inset-0 h-full w-full"
          />
        ) : (
          <>
            <Image
              src="/assets/rajinikanth-portrait.jpg"
              alt=""
              fill
              className="object-cover opacity-45"
              sizes="360px"
              priority
            />
            <div className="absolute inset-0 bg-slate-950/35" />
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4">
              <p className="text-base font-bold text-white">Forward Deployed AI Engineering</p>
              <p className="text-[13px] text-slate-200 mt-1">10 modules · 10 labs · lifetime access</p>
            </div>
          </>
        )}
      </div>

      <div className="p-5">
        <p className="font-sans font-bold text-slate-900 leading-none">
          <Price />
        </p>
        <p className="text-[13px] text-slate-500 mt-2">{FDE_COURSE.priceNote}</p>
        <p className="mt-2 rounded border border-orange-200 bg-orange-50 px-2.5 py-2 text-[12px] leading-snug text-orange-900">
          {FDE_COURSE.earlyAccessNote}
        </p>
        {ratingAvg !== null ? (
          <p className="mt-2 flex items-center gap-1.5 text-[13px] text-slate-600">
            <Stars rating={ratingAvg} />
            <span className="font-bold text-amber-700">{ratingAvg.toFixed(1)}</span>
            <span className="text-slate-400">({ratingCount} ratings)</span>
          </p>
        ) : null}

        <BuyButton
          className="mt-4 block w-full text-center px-4 py-3.5 rounded-lg text-[15px] font-bold bg-orange-500 text-white hover:bg-orange-600"
          track="FDE course: sticky enroll"
        />
        <a
          href={LINKS.whatsappFde}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-2 block text-center text-[13px] font-semibold text-blue-700 hover:underline"
          data-track="FDE course: questions whatsapp"
        >
          Questions? WhatsApp
        </a>
        <p className="mt-2 text-center text-[12px] text-slate-500">
          Full lifetime access ·{" "}
          <Link href="/refund-policy/" className="underline hover:text-slate-700">
            Refund policy
          </Link>
        </p>

        <div className="mt-5 border-t border-slate-100 pt-4">
          <p className="text-[13px] font-bold text-slate-900 mb-3">This course includes:</p>
          <ul className="space-y-2.5">
            {COURSE_INCLUDES.map((item) => (
              <li key={item.label} className="flex gap-2.5 items-start text-[13px] text-slate-700 leading-snug">
                <IncludeIcon type={item.icon} />
                <span>{item.label}</span>
              </li>
            ))}
            {FDE_COURSE.totalRuntime ? (
              <li className="flex gap-2.5 items-start text-[13px] text-slate-700 leading-snug">
                <IncludeIcon type="play" />
                <span>About {FDE_COURSE.totalRuntime} of on-demand video</span>
              </li>
            ) : null}
          </ul>
        </div>
      </div>
    </aside>
  );
}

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
    <div className="pb-24 md:pb-0 bg-white relative">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(FDE_WEBPAGE_SCHEMA) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(FDE_SCHEMA) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <BreadcrumbJsonLd
        items={[
          { name: "Courses", path: "/courses/" },
          { name: "Forward Deployed AI Engineering", path: FDE_COURSE.path },
        ]}
      />

      <div className="relative max-w-7xl mx-auto px-6 grid lg:grid-cols-[minmax(0,1fr)_360px] lg:grid-rows-[auto_1fr] gap-x-8 lg:gap-x-10">
        {/* Hero — full-bleed dark band (no negative z-index; that sat behind page white) */}
        <div className="relative text-white pt-6 md:pt-8 pb-8 md:pb-10">
          <div
            className="pointer-events-none absolute inset-y-0 left-1/2 w-screen -translate-x-1/2 bg-slate-900"
            aria-hidden
          />
          <div className="relative">
            <nav className="text-[13px] text-slate-400 mb-4 flex flex-wrap gap-1.5" aria-label="Breadcrumb">
              <Link href="/courses/" className="hover:text-white">
                Courses
              </Link>
              <span aria-hidden>›</span>
              <span className="text-orange-400">Development</span>
              <span aria-hidden>›</span>
              <span className="text-slate-300">Forward Deployed Engineering</span>
            </nav>

            <h1 className="font-display text-[1.85rem] md:text-[2.35rem] lg:text-[2.55rem] font-bold leading-[1.15] mb-3 max-w-3xl">
              {FDE_COURSE.title}
            </h1>
            <p className="text-slate-200 text-[15px] md:text-base leading-snug mb-4 max-w-2xl">{FDE_COURSE.tagline}</p>

            <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-[13px] mb-3">
              {ratingAvg !== null ? (
                <>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="font-bold text-amber-400">{ratingAvg.toFixed(1)}</span>
                    <Stars rating={ratingAvg} />
                    <a href="#reviews" className="text-slate-300 underline underline-offset-2 hover:text-white">
                      ({ratingCount} ratings)
                    </a>
                  </span>
                  <span className="text-slate-600" aria-hidden>
                    ·
                  </span>
                </>
              ) : null}
              <span className="inline-flex items-center rounded px-1.5 py-0.5 text-[12px] font-bold uppercase tracking-wide bg-orange-500 text-white">
                Launching soon
              </span>
            </div>

            <p className="text-[13px] text-slate-300 mb-2">
              Created by{" "}
              <a href="#instructor" className="text-blue-300 underline underline-offset-2 hover:text-white">
                {FDE_COURSE.instructorName}
              </a>
            </p>
            <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[13px] text-slate-400">
              <span>Last updated {FDE_COURSE.lastUpdatedLabel}</span>
              <span className="text-slate-600" aria-hidden>
                ·
              </span>
              <span>{FDE_COURSE.language}</span>
              <span className="text-slate-600" aria-hidden>
                ·
              </span>
              <span>{FDE_COURSE.level}</span>
              <span className="text-slate-600" aria-hidden>
                ·
              </span>
              <span>{FDE_COURSE.format}</span>
            </p>
          </div>
        </div>

        {/* Desktop sticky buy card — spans hero + body so sticky has travel room */}
        <div className="hidden lg:block row-span-2 pt-6 md:pt-8 pb-16">
          <div className="sticky top-24">
            <BuyCard ratingAvg={ratingAvg} ratingCount={ratingCount} />
          </div>
        </div>

        {/* Body */}
        <div className="min-w-0 pb-12 md:pb-16">
          <div className="lg:hidden mb-8 -mt-2 mx-auto w-full max-w-md">
            <BuyCard ratingAvg={ratingAvg} ratingCount={ratingCount} />
          </div>

          <div className="space-y-10 md:space-y-12">
            <section>
              <div className="border border-slate-300 p-5 md:p-6">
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

            <section aria-labelledby="fde-job-skills">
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

            <section id="curriculum" className="scroll-mt-24">
              <h2 className="font-sans text-xl md:text-2xl font-bold text-slate-900 mb-1">Course content</h2>
              <p className="text-[13px] text-slate-600 mb-3">
                Ten modules on one customer case. Every module has a hands-on lab and ends with something you ship.
              </p>
              <FdeSyllabusBoard />
            </section>

            <section>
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

            <section id="instructor" className="scroll-mt-24 border-t border-slate-200 pt-10">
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
              <section id="reviews" className="scroll-mt-24 border-t border-slate-200 pt-10">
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

            <section className="border-t border-slate-200 pt-10">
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
          </div>
        </div>
      </div>

      <div data-sticky-cta="md" className="md:hidden fixed bottom-0 inset-x-0 z-40 border-t border-slate-200 bg-white p-3 safe-pb flex items-center gap-3">
        <div className="min-w-0">
          <p className="font-bold text-slate-900 text-sm leading-none">
            <Price />
          </p>
          <p className="text-[12px] text-slate-500 mt-1 truncate">Launching soon · No payment now</p>
        </div>
        <BuyButton
          className="ml-auto shrink-0 px-5 py-3 rounded-lg text-sm font-bold bg-orange-500 text-white"
          track="FDE course: mobile sticky enroll"
        />
      </div>
    </div>
  );
}
