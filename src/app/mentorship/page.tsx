import Coach from "@/components/Coach";
import type { Metadata } from "next";
import { SITE } from "@/lib/constants";
import {
  MENTORSHIP_FAQS,
  mentorshipOfferSchema,
} from "@/lib/mentorship-pricing";


import SuccessStories from "@/components/SuccessStories";


export const metadata: Metadata = {
  title: "1:1 AI and MLOps Mentorship",
  description:
    "Choose AI mentorship with Rajinikanth Vadla. Get weekly project reviews, prepare for a job switch or combine live AI platform training with six months of coaching.",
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
  offers: [...mentorshipOfferSchema(SITE.url), {
    "@type": "Offer",
    name: "AI Platform Engineering and six months of personal mentorship",
    price: 69999,
    priceCurrency: "INR",
    areaServed: "IN",
    url: SITE.url + "/mentorship/#plan-six-month",
  }],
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
        <Coach />
        <SuccessStories />
        <section className="mentorNext">
          <h2>What happens next?</h2>
          <p>For the six-month program, message me on WhatsApp to confirm the cohort and our schedule. For standalone coaching, select your plan on Razorpay. After payment, I’ll contact you within 24 hours to arrange our first call.</p>
          <p>Bring your current role and one goal. We’ll start there. Mentorship includes guidance and feedback. Hiring decisions stay with employers.</p>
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
