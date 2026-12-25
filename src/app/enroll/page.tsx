import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import BreadcrumbJsonLd from "@/components/BreadcrumbJsonLd";
import CourseFeedback from "@/components/CourseFeedback";
import { CoursePrice } from "@/components/LocalPrice";
import SiteBanners from "@/components/SiteBanners";
import { LINKS, PUBLIC_RATING } from "@/lib/constants";
import { COURSE_PAYMENT_PAGES, COURSE_PLANS, type CoursePlan } from "@/lib/course-pricing";
import { fetchApprovedTestimonials } from "@/lib/student-testimonials";
import "./enroll.css";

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

const live = COURSE_PLANS.find((p) => p.id === "live")!;
const recordings = COURSE_PLANS.find((p) => p.id === "recordings")!;

/** One pay button per region. CSS shows only the visitor's own (zone-in is India, zone-gl is everywhere else). */
function PayButton({ plan, alt, children }: { plan: CoursePlan; alt?: boolean; children?: ReactNode }) {
  return (["C", "A"] as const).map((zone) => {
    const page = COURSE_PAYMENT_PAGES[zone][plan.id];
    const message = `Hi Rajinikanth, I want ${plan.name} (${plan.prices[zone]}). Please send the payment link.`;
    return (
      <div key={zone} className={zone === "C" ? "zone-in" : "zone-gl"}>
        <a
          href={page ?? `${LINKS.whatsapp}?text=${encodeURIComponent(message)}`}
          target="_blank"
          rel="noopener noreferrer"
          data-track={page ? `Checkout: ${plan.id} (${zone})` : `WhatsApp: ${plan.id} fees`}
          className={`enrBtn ${alt ? "enrBtn--alt" : ""}`}
        >
          {children ?? `Pay ${plan.prices[zone]}`}
        </a>
      </div>
    );
  });
}

function PlanCard({ plan, featured }: { plan: CoursePlan; featured?: boolean }) {
  return (
    <div id={`plan-${plan.id}`} className={`enrPlan ${featured ? "enrPlan--live" : ""}`}>
      <h2>{plan.name}</h2>
      <p>{plan.tagline}</p>
      <p className="enrPrice">
        <CoursePrice plan={plan.id} />
      </p>
      <p>One-time payment</p>
      <ul>
        {plan.includes.map((item) => (
          <li key={item}>{item}</li>
        ))}
        {plan.excludes?.map((item) => (
          <li key={item} className="no">
            {item}
          </li>
        ))}
      </ul>
      <div className="enrPay">
        <PayButton plan={plan} alt={!featured} />
        <p className="enrNote zone-in">Razorpay: UPI, cards, net banking</p>
        <p className="enrNote zone-gl">
          Razorpay in USD: Visa, Mastercard, Amex. For Wise or bank transfer,{" "}
          <a href={LINKS.whatsapp} target="_blank" rel="noopener noreferrer">
            message me
          </a>
          .
        </p>
      </div>
    </div>
  );
}

const STEPS = [
  { title: "Get your receipt", text: "Razorpay emails it as soon as you pay." },
  { title: "Get your joining details", text: "I send the schedule, community and course access within 24 hours." },
  { title: "Start learning", text: "Live classes begin on 6 January 2027. With recordings, you start the same day you get access." },
];

const FAQS: { q: string; a: ReactNode }[] = [
  {
    q: "Which plan should I pick?",
    a: "Pick Live Cohort if you want live classes, 1-on-1 mentorship, mock interviews and job support. Pick Recordings Only if you want to study at your own pace. Both include 4 capstone projects and a certificate once you submit them.",
  },
  {
    q: "What is the refund policy?",
    a: (
      <>
        There are no cash refunds. If you cannot continue, you can move to a later live batch or switch to recordings at
        no extra cost. Duplicate or failed charges are always returned.{" "}
        <Link href="/refund-policy/">Read the full policy</Link>.
      </>
    ),
  },
  {
    q: "Can I pay from outside India?",
    a: "Yes. Pay in USD on Razorpay with Visa, Mastercard or Amex, or message me on WhatsApp for Wise or bank transfer.",
  },
  {
    q: "Can I move from recordings to live later?",
    a: "Yes. You pay the difference, if seats are available.",
  },
  {
    q: "Is there a team discount?",
    a: "Yes. Teams of 3 or more get 15% off. Message me on WhatsApp for team pricing.",
  },
  {
    q: "Is there a lower-cost way to watch your videos?",
    a: (
      <>
        Yes. The YouTube Pro membership is ₹1,199 a month and includes every members-only video.{" "}
        <a href={LINKS.youtubeMembershipJoin} target="_blank" rel="noopener noreferrer">
          See the membership
        </a>
        .
      </>
    ),
  },
];

export default async function EnrollPage() {
  const reviews = (await fetchApprovedTestimonials().catch(() => [])).slice(0, 3);

  return (
    <div className="enr" data-no-reveal>
      <BreadcrumbJsonLd items={[{ name: "Courses", path: "/courses/" }, { name: "Enroll", path: "/enroll/" }]} />

      <section className="enrHero" id="pricing">
        <div className="enrWrap">
          <div className="enrHead">
            <span className="enrWhen">Next live cohort starts 6 January 2027</span>
            <h1>
              AI Platform Engineering <em>Masterclass</em>
            </h1>
            <p>Learn live with me, or study at your own pace with recordings.</p>
            <p className="enrRating">
              Rated {PUBLIC_RATING.value} on Topmate.{" "}
              <a href={reviews.length ? "#reviews" : PUBLIC_RATING.href}>Read student reviews</a>
            </p>
          </div>
          <div className="enrPlans">
            <PlanCard plan={live} featured />
            <PlanCard plan={recordings} />
          </div>
          <p className="enrHelp">
            Not sure which one fits?{" "}
            <Link href="/free-career-call/" data-track="Career call: enrollment">
              Book a free 15-minute call
            </Link>
          </p>
        </div>
      </section>

      <SiteBanners placement="enroll" />

      {reviews.length ? (
        <section className="enrBand" id="reviews">
          <div className="enrWrap">
            <h2>What students say</h2>
            <p className="enrRating">
              Rated {PUBLIC_RATING.value} from{" "}
              <a href={PUBLIC_RATING.href} target="_blank" rel="noopener noreferrer">
                {PUBLIC_RATING.label}
              </a>
            </p>
            <div className="enrReviews">
              {reviews.map((r) => {
                const stars = Math.min(5, Math.max(1, Math.round(r.rating) || 5));
                return (
                  <figure key={r.id}>
                    <span className="enrStars" role="img" aria-label={`${stars} out of 5 stars`}>
                      {"★".repeat(stars)}
                    </span>
                    <blockquote>“{r.quote}”</blockquote>
                    <figcaption>
                      <b>{r.name}</b>
                      {[r.roleTitle, r.city].filter(Boolean).join(", ")}
                    </figcaption>
                  </figure>
                );
              })}
            </div>
            <p className="enrHelp">
              <Link href="/mentorship/#success-stories">See offer letters and messages from students</Link>
            </p>
          </div>
        </section>
      ) : null}

      <section className="enrBand enrBand--tint">
        <div className="enrWrap">
          <h2>After you pay</h2>
          <ol className="enrSteps">
            {STEPS.map((s) => (
              <li key={s.title}>
                <b>{s.title}</b>
                <p>{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="enrBand">
        <div className="enrWrap">
          <h2>Questions before you pay</h2>
          <div className="enrFaq">
            {FAQS.map((f) => (
              <details key={f.q}>
                <summary>{f.q}</summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
          <CourseFeedback course="platform" />
          <p className="enrHelp">
            Something else?{" "}
            <a href={LINKS.whatsapp} target="_blank" rel="noopener noreferrer">
              Message me on WhatsApp
            </a>
          </p>
        </div>
      </section>

      <div className="enrBar">
        <div>
          <b>
            Live <CoursePrice plan="live" />
          </b>
          <small>Starts 6 January 2027</small>
        </div>
        <PayButton plan={live}>Pay now</PayButton>
      </div>
    </div>
  );
}
