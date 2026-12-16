import Coach from "@/components/Coach";
import type { Metadata } from "next";
import { SITE } from "@/lib/constants";
import {
  MENTORSHIP_FAQS,
  mentorshipOfferSchema,
} from "@/lib/mentorship-pricing";
import { MENTORSHIP_MARKETS } from "@/lib/mentorship-markets";
import CTASection from "@/components/CTASection";
import SuccessStories from "@/components/SuccessStories";
import MentorshipPricing from "@/components/MentorshipPricing";

export const metadata: Metadata = {
  title: "1:1 AI and MLOps Mentorship",
  description:
    "1:1 AI and MLOps mentorship with a personal roadmap: weekly calls, project reviews, resume and interview prep for MLOps, LLMOps and AI roles. Online worldwide.",
  keywords: [
    "Rajinikanth Vadla mentorship",
    "MLOps mentor",
    "MLOps mentorship India",
    "AI career mentor online",
    "monthly tech mentorship",
    "AI engineering career coaching",
    "MLOps mentor USA",
    "DevOps to MLOps career change",
    "LLMOps mentorship",
    "job switch mentorship AI",
    "AI learning roadmap mentor",
    "personal AI learning path",
    "AI mentorship online",
    "MLOps roadmap mentorship",
    "AI engineer mentor USA",
    "1:1 AI tutor for engineers",
  ],
  alternates: {
    canonical: "https://rajinikanthvadla.com/mentorship/",
  },
  openGraph: {
    title: "1:1 AI & MLOps Mentorship with a Personal Learning Roadmap",
    description:
      "Your own week-by-week AI learning path, weekly 1:1 calls, project reviews and interview prep. Online worldwide. Secure payment.",
    url: "https://rajinikanthvadla.com/mentorship/",
    images: [SITE.image],
    type: "website",
  },
};

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "1:1 MLOps & AI Career Mentorship",
  serviceType: "Career mentorship",
  provider: { "@type": "Person", name: SITE.name, url: SITE.url },
  areaServed: "Worldwide",
  url: `${SITE.url}/mentorship/`,
  offers: mentorshipOfferSchema(SITE.url),
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: MENTORSHIP_FAQS.map((faq) => ({
    "@type": "Question",
    name: faq.q,
    acceptedAnswer: { "@type": "Answer", text: faq.a },
  })),
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: `${SITE.url}/` },
    {
      "@type": "ListItem",
      position: 2,
      name: "Mentorship",
      item: `${SITE.url}/mentorship/`,
    },
  ],
};

export default function MentorshipPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <div className="mentoringV5">
        <Coach /> <MentorshipPricing />
        <SuccessStories />
        <section className="py-20 md:py-24 bg-white border-b border-stone-200">
          <div className="max-w-5xl mx-auto px-6">
            <div className="panel p-8 md:p-10 mb-14">
              <h2 className="font-display text-2xl font-bold text-stone-900 mb-4">
                Who this mentorship is for
              </h2>
              <p className="text-stone-600 text-lg leading-relaxed mb-6">
                Whether you&apos;re breaking into AI/ML, tightening your DevOps
                story, preparing for a hiring loop, or planning a multi-year
                move into platform or AI teams, one-to-one work can save months
                of guessing. Many people message first with a short career
                summary and what feels stuck; that is enough to start.
              </p>
              <h3 className="font-semibold text-stone-900 mb-3">
                What we can cover
              </h3>
              <ul className="grid sm:grid-cols-2 gap-3 mb-2">
                {[
                  "Career roadmap and role targets (including cross-country moves)",
                  "Resume and LinkedIn passes for MLOps, DevOps, and AI roles",
                  "Mock interviews and story-telling for senior IC or lead tracks",
                  "Technical project guidance when you are blocked in the lab",
                  "Salary and offer framing (without empty hype)",
                  "How to describe messy real delivery clearly to hiring managers",
                  "Learning plan: what to study next if you are self-driven between cohorts",
                  "Confidence after a layoff, break, or long gap - practical next steps",
                ].map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-3 text-stone-600 text-sm md:text-base"
                  >
                    <span className="w-5 h-5 border border-accent-200 bg-accent-50 flex items-center justify-center shrink-0 text-accent-700 text-xs font-bold">
                      ✓
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <h2 className="font-display text-2xl font-bold text-stone-900 mb-8 text-center">
              How we’ll work together
            </h2>
            <div className="grid sm:grid-cols-2 gap-4">
              {[
                {
                  step: "01",
                  title: "Discovery",
                  desc: "Current role, target role, and constraints - time, money, geography, visa or family context if relevant.",
                },
                {
                  step: "02",
                  title: "Assessment",
                  desc: "Honest read on gaps: systems thinking, depth in one stack, communication, and what recruiters will probe.",
                },
                {
                  step: "03",
                  title: "Focused work",
                  desc: "Sessions built around artifacts: repos, design docs, interview stories, and repeated practice where it helps.",
                },
                {
                  step: "04",
                  title: "Launch",
                  desc: "Interview prep and iteration until you sound like the engineer you already are - wherever you plan to apply.",
                },
              ].map((item) => (
                <div key={item.step} className="panel p-7 card-hover">
                  <span className="inline-flex items-center justify-center w-10 h-10 border border-stone-900 bg-stone-900 text-[#fffefc] font-bold text-xs mb-4">
                    {item.step}
                  </span>
                  <h3 className="font-display font-bold text-stone-900 text-lg mb-2">
                    {item.title}
                  </h3>
                  <p className="text-stone-600 text-sm leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
        <section className="py-16 bg-stone-50 border-b border-stone-200">
          <div className="max-w-5xl mx-auto px-6 text-center">
            <h2 className="font-display text-2xl font-bold text-stone-900 mb-2">
              Where mentees are
            </h2>
            <p className="text-stone-600 text-sm mb-6">
              One practice, online worldwide. Bands below are typical pay for
              the roles people prepare for, not a salary promise.
            </p>
            <div className="flex flex-wrap justify-center gap-2">
              {MENTORSHIP_MARKETS.map((m) => (
                <span
                  key={m.slug}
                  className="px-4 py-2 text-sm font-semibold border border-stone-300 bg-white text-stone-700"
                >
                  {m.flag} {m.name}
                  {m.salaryRange ? ` · ${m.salaryRange}` : ""}
                </span>
              ))}
            </div>
          </div>
        </section>
        <section className="py-20 md:py-24 bg-white border-b border-stone-200">
          <div className="max-w-3xl mx-auto px-6">
            <h2 className="font-display text-3xl font-bold text-stone-900 text-center mb-10">
              Questions before you pay
            </h2>
            <div className="space-y-3">
              {MENTORSHIP_FAQS.map((faq) => (
                <details key={faq.q} className="panel p-5 group">
                  <summary className="font-semibold text-stone-900 cursor-pointer">
                    {faq.q}
                  </summary>
                  <p className="text-stone-600 text-sm mt-3 leading-relaxed">
                    {faq.a}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </section>
        <div className="endnote">
          <h2>Bring one career question.</h2>
          <a href="/free-career-call/">Request a free call</a>{" "}
          <a href="https://wa.me/919100028801">Ask on WhatsApp</a>
        </div>
      </div>
    </>
  );
}
