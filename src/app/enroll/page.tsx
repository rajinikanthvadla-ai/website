import SiteBanners from "@/components/SiteBanners";
import type { Metadata } from "next";
import BreadcrumbJsonLd from "@/components/BreadcrumbJsonLd";
import Link from "next/link";
import { LINKS } from "@/lib/constants";
import YouTubeMembershipSection from "@/components/YouTubeMembershipSection";
import CoursePricing from "@/components/CoursePricing";
import { CoursePrice } from "@/components/LocalPrice";
import { COURSE_PAYMENT_PAGES, COURSE_PLANS } from "@/lib/course-pricing";

const btnPrimary =
  "block text-center rounded-lg font-semibold bg-blue-700 hover:bg-blue-800 text-white py-4 px-5 text-base transition-colors";
const btnSecondary =
  "block text-center rounded-lg font-semibold border-2 border-slate-900 text-slate-900 hover:bg-slate-900 hover:text-white py-3 px-5 text-sm transition-colors";

/** Real pay buttons at the top of the page. Clarity showed visitors clicking the old plain-text lines here. */
function HeroPayButtons() {
  const live = COURSE_PLANS.find((p) => p.id === "live")!;
  const rec = COURSE_PLANS.find((p) => p.id === "recordings")!;
  const block = (zone: "C" | "A", cls: string, note: React.ReactNode) => (
    <div className={`${cls} max-w-2xl mx-auto text-left`}>
      <div className="grid sm:grid-cols-2 gap-3">
        <a href={COURSE_PAYMENT_PAGES[zone].live ?? LINKS.whatsapp} target="_blank" rel="noopener noreferrer" className={btnPrimary}>
          Pay {live.prices[zone]} · Live cohort →
        </a>
        <a href={COURSE_PAYMENT_PAGES[zone].recordings ?? LINKS.whatsapp} target="_blank" rel="noopener noreferrer" className={btnSecondary + " sm:py-4"}>
          Pay {rec.prices[zone]} · Recordings →
        </a>
      </div>
      <p className="text-sm text-slate-600 mt-3 text-center">{note}</p>
    </div>
  );
  return (
    <>
      {block(
        "C",
        "zone-in",
        <>Secure Razorpay checkout: UPI, cards, net banking. Instant email receipt, WhatsApp joining details within 24 hours.</>,
      )}
      {block(
        "A",
        "zone-gl",
        <>
          Secure Razorpay checkout in USD: Visa, Mastercard, Amex. Prefer Wise or bank transfer?{" "}
          <a href={LINKS.whatsapp} target="_blank" rel="noopener noreferrer" className="underline font-semibold">
            Message on WhatsApp
          </a>
          .
        </>,
      )}
      <p className="text-center mt-4 text-sm">
        <a href="#pricing" className="text-blue-700 font-semibold hover:underline">
          Not sure? Compare the two plans ↓
        </a>
      </p>
    </>
  );
}

export const metadata: Metadata = {
  title: "Enroll: AI Platform Engineering Course",
  description:
    "Enroll in the live MLOps, AIOps, LLMOps, Agentic AI, GenAI and FDE course. Live cohort with 1:1 mentorship or self-paced recordings. Secure Razorpay checkout.",
  keywords: [
    "MLOps course buy",
    "MLOps course enroll",
    "MLOps course price",
    "buy MLOps course",
    "enroll MLOps course",
    "AIOps course enrollment",
    "AI agents course buy",
  ],
  alternates: { canonical: "https://rajinikanthvadla.com/enroll/" },
};

export default function EnrollPage() {
  return (
    <>
      <BreadcrumbJsonLd items={[{ name: "Courses", path: "/courses/" }, { name: "Enroll", path: "/enroll/" }]} />
      <section className="bg-gradient-to-b from-blue-50 to-white py-16 md:py-24 border-b border-slate-200">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h1 className="font-display text-3xl md:text-5xl font-bold text-slate-900 leading-tight mb-4">
            Enroll in the MLOps, AIOps, LLMOps &amp; Agentic AI course
          </h1>
          <p className="text-lg text-slate-600 leading-relaxed max-w-2xl mx-auto mb-6">
            Live cohort or self-paced recordings with Rajinikanth Vadla. Same instructor, same 150+ hours. Your local
            price shows below — pay and start building production AI systems.
          </p>
          <HeroPayButtons />
          <div className="mt-6"><Link href="/free-career-call/" className="rv-subtle-link" data-track="Career call: enrollment">Need help choosing? Book a free 15-minute AI career call</Link></div>
        </div>
      </section>

      <SiteBanners placement="enroll" />

      <section className="py-10 bg-white border-b border-slate-200">
        <div className="max-w-4xl mx-auto px-6">
          <div className="panel p-6 border-l-4 border-l-orange-500 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <span className="text-[11px] font-bold uppercase tracking-wide text-orange-600">Launching soon</span>
              <h2 className="font-display font-bold text-xl text-slate-900 mt-1">Forward Deployed AI Engineering</h2>
              <p className="text-sm text-slate-600 mt-1">
                Self-paced video course, launching soon. Join the free waitlist; launch price ₹12,999 / $299 one-time.
              </p>
            </div>
            <Link
              href="/courses/fde/"
              className="shrink-0 text-center px-6 py-3 rounded-lg text-sm font-semibold bg-orange-500 text-white hover:bg-orange-600"
            >
              View FDE course →
            </Link>
          </div>
        </div>
      </section>

      <CoursePricing />

      <section className="py-16 md:py-24 bg-white border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-6">
          {/* Comparison Table */}
          <div>
            <h3 className="font-display text-2xl font-bold text-slate-900 text-center mb-10">
              Quick Comparison
            </h3>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b-2 border-slate-300">
                    <th className="text-left py-4 px-4 font-bold text-slate-900">Feature</th>
                    <th className="text-center py-4 px-4 font-bold text-blue-700">Live Cohort</th>
                    <th className="text-center py-4 px-4 font-bold text-slate-600">Recordings</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    { feature: "Price", live: <CoursePrice plan="live" />, recordings: <CoursePrice plan="recordings" /> },
                    { feature: "Duration", live: "4–5 months live", recordings: "Self-paced" },
                    { feature: "Live Classes", live: "✓ Yes", recordings: "✗ No" },
                    { feature: "Mentorship", live: "✓ 1-on-1", recordings: "✗ No" },
                    { feature: "Job Support", live: "✓ Yes", recordings: "✗ No" },
                    { feature: "Interview Prep", live: "✓ Yes", recordings: "✗ No" },
                    { feature: "Content Hours", live: "150+ hours", recordings: "150+ hours" },
                    { feature: "Capstone Projects", live: "✓ 4 projects", recordings: "✓ 4 + solutions" },
                    { feature: "Lifetime Access", live: "✓ Recordings", recordings: "✓ Videos" },
                    { feature: "Community", live: "✓ Priority", recordings: "✗ Optional" },
                    { feature: "Certificate", live: "✓ After capstones", recordings: "✓ After capstones" },
                  ].map((row, idx) => (
                    <tr key={idx} className={`border-b border-slate-200 ${idx % 2 === 0 ? "bg-slate-50" : ""}`}>
                      <td className="py-4 px-4 font-semibold text-slate-900">{row.feature}</td>
                      <td className="py-4 px-4 text-center text-slate-700">{row.live}</td>
                      <td className="py-4 px-4 text-center text-slate-700">{row.recordings}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* Secure payment explanation */}
      <section className="py-16 md:py-24 bg-slate-50 border-b border-slate-200">
        <div className="max-w-3xl mx-auto px-6">
          <h2 className="font-display text-3xl font-bold text-slate-900 text-center mb-12">
            How Secure Payment Works
          </h2>

          <div className="panel p-8 max-w-xl mx-auto">
              <div className="w-12 h-12 bg-emerald-100 rounded-full flex items-center justify-center mb-4">
                <span className="text-xl">🔒</span>
              </div>
              <h3 className="font-display text-xl font-bold text-slate-900 mb-4">
                How to Enroll & Pay
              </h3>
              <ol className="space-y-3 text-sm text-slate-700">
                <li className="flex gap-3">
                  <span className="font-bold shrink-0">1.</span>
                  <span>Choose Live Cohort or Recordings</span>
                </li>
                <li className="flex gap-3">
                  <span className="font-bold shrink-0">2.</span>
                  <span>Complete payment on the secure Razorpay page</span>
                </li>
                <li className="flex gap-3">
                  <span className="font-bold shrink-0">3.</span>
                  <span>Receive your payment receipt and enrollment confirmation</span>
                </li>
              </ol>
              <p className="text-xs text-slate-500 mt-5">
                No cash refunds, but you can move to a later batch or switch to recordings.{" "}
                <Link href="/refund-policy/" className="underline font-semibold text-slate-700">Read the refund policy</Link>
              </p>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 md:py-24 bg-white border-b border-slate-200">
        <div className="max-w-3xl mx-auto px-6">
          <h2 className="font-display text-3xl font-bold text-slate-900 text-center mb-12">
            Frequently Asked Questions
          </h2>

          <div className="space-y-6">
            {[
              {
                q: "Do you accept international payments?",
                a: "Yes. Outside India you can pay in USD on Razorpay (Visa/Mastercard/Amex), or WhatsApp Rajinikanth for Wise or bank transfer. India pays on Razorpay with UPI, cards, or net banking.",
              },
              {
                q: "When does the live cohort start?",
                a: "The next live cohort starts in January 2027. The India fee is ₹50,000. Use the Live Cohort payment button above to pay through Razorpay.",
              },
              {
                q: "Do I get a certificate?",
                a: "Yes. A course completion certificate with your name, once you submit all 4 capstone projects. Both plans.",
              },
              {
                q: "What is the refund policy?",
                a: "No cash refunds. If you cannot continue, move to a later live batch or switch to recordings at no extra cost. Duplicate or failed charges are always returned. See /refund-policy/ for the full policy.",
              },
              {
                q: "Can I switch from Recordings to Live later?",
                a: "Yes, you can upgrade from recordings to live mid-course if spots are available. We'll adjust pricing.",
              },
              {
                q: "Do I get a discount for bulk enrollment?",
                a: "Yes! Teams of 3+ get 15% off. Message WhatsApp for corporate pricing.",
              },
            ].map((faq, idx) => (
              <details key={idx} className="panel p-6 cursor-pointer group">
                <summary className="font-bold text-slate-900 flex justify-between items-center">
                  {faq.q}
                  <span className="text-xl group-open:rotate-180 transition-transform">▼</span>
                </summary>
                <p className="text-slate-600 text-sm mt-4 leading-relaxed">{faq.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <YouTubeMembershipSection compact />

      {/* Final CTA */}
      <section className="py-16 md:py-24 bg-gradient-to-r from-blue-700 to-blue-800">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <h2 className="font-display text-3xl md:text-4xl font-bold text-white mb-4">
            Ready to Transform Your Career?
          </h2>
          <p className="text-blue-100 text-lg mb-8 leading-relaxed">
            Pick live or recordings, pay securely, and get joining details on WhatsApp within 24 hours.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href={LINKS.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white text-blue-700 hover:bg-blue-50 px-8 py-4 rounded-lg text-base font-bold transition-colors"
            >
              Enroll on WhatsApp Now
            </a>
            <Link
              href="/mlops-aiops-masterclass"
              className="border-2 border-white text-white hover:bg-white hover:text-blue-700 px-8 py-4 rounded-lg text-base font-bold transition-colors"
            >
              Back to Course Details
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
