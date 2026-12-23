"use client";

import CourseFeedback from "@/components/CourseFeedback";
import { LINKS } from "@/lib/constants";
import TrustStrip from "@/components/TrustStrip";
import { useDisplayZone, type VisitorZone } from "@/components/visitor-zone";
import { COURSE_PAYMENT_PAGES, COURSE_PLANS, LIVE_COHORT, type CoursePlan } from "@/lib/course-pricing";

function whatsappPayLink(planName: string, price: string) {
  const text =
    planName === "Live Cohort"
      ? `Hi Rajinikanth, I want the 6 January 2027 live cohort at ${price}. Please send the payment link.`
      : `Hi Rajinikanth, I want ${planName} (${price}). Please send the payment link.`;
  return `${LINKS.whatsapp}?text=${encodeURIComponent(text)}`;
}

const AFTER_PAYMENT = [
  { step: "1", title: "Instant receipt", desc: "Razorpay emails your payment receipt straight away." },
  { step: "2", title: "Joining details", desc: "Class schedule, community and course access within 24 hours." },
  { step: "3", title: "Start learning", desc: "Your live seat is in the January 2027 cohort. Recordings buyers start the same day." },
];

function PayButton({ plan, zone, primary }: { plan: CoursePlan; zone: VisitorZone; primary?: boolean }) {
  const price = plan.prices[zone];
  const payPage = COURSE_PAYMENT_PAGES[zone][plan.id];
  return (
    <a
      data-track={payPage ? `Checkout: ${plan.id} (${zone})` : `WhatsApp: ${plan.id} fees`}
      href={payPage ?? whatsappPayLink(plan.name, price)}
      target="_blank"
      rel="noopener noreferrer"
      className={`block text-center rounded-lg font-semibold transition-colors ${
        primary
          ? "bg-blue-700 hover:bg-blue-800 text-white py-4 text-base"
          : "border-2 border-slate-900 text-slate-900 hover:bg-slate-900 hover:text-white py-3 text-sm"
      }`}
    >
      {payPage ? `Pay ${price} securely →` : "Request payment link on WhatsApp"}
    </a>
  );
}

type Props = {
  defaultZone?: VisitorZone;
  /** FDE-style block for the masterclass course page (no outer section chrome). */
  embedded?: boolean;
};

/** Course fees in the visitor's currency only (₹ in India, $ elsewhere), with direct Razorpay checkout. */
export default function CoursePricing({ defaultZone, embedded = false }: Props = {}) {
  const { zone, ready } = useDisplayZone(defaultZone);
  const live = COURSE_PLANS.find((p) => p.id === "live")!;
  const recordings = COURSE_PLANS.find((p) => p.id === "recordings")!;
  const payMethods = zone === "C" ? "UPI, cards and net banking" : "Visa, Mastercard and Amex";

  const plans = (
    <div className={`grid gap-4 items-start ${embedded ? "xl:grid-cols-2" : "lg:grid-cols-5"}`} style={{ visibility: ready ? "visible" : "hidden" }}>
      <div
        className={`relative bg-white ${
          embedded ? "rounded-lg border-2 border-blue-700 p-4 sm:p-5" : "lg:col-span-3 rounded-xl border-2 border-blue-700 p-8 md:p-10"
        }`}
      >
        <span
          className={`text-[13px] font-bold uppercase tracking-wide px-3 py-1 rounded ${
            embedded ? "mb-3 inline-block bg-orange-100 text-orange-800" : "absolute -top-3 left-8 bg-orange-500 text-white"
          }`}
        >
          {zone === "C" ? LIVE_COHORT.startLabel : "Most popular"}
        </span>
        <div className="flex flex-wrap items-end justify-between gap-4 mb-5">
          <div>
            <h3 className={`font-bold text-slate-900 ${embedded ? "font-sans text-lg" : "font-display text-2xl md:text-3xl"}`}>
              {live.name}
            </h3>
            <p className="text-slate-600 text-[13px] md:text-sm">{live.tagline}</p>
          </div>
          <div className="text-right">
            <p className={`font-bold text-slate-900 leading-none ${embedded ? "text-3xl" : "text-5xl md:text-6xl"}`}>
              {live.prices[zone]}
            </p>
            <p className="text-[13px] text-slate-500 mt-2">
              {zone === "C" ? `${LIVE_COHORT.startLabel} cohort · one-time fee` : "One-time payment"}
            </p>
          </div>
        </div>
        <ul className="space-y-2 mb-6">
          {live.includes.map((item) => (
            <li key={item} className="flex gap-2 text-[13px] md:text-sm text-slate-700">
              <span className="text-slate-900 font-bold shrink-0">✓</span>
              {item}
            </li>
          ))}
        </ul>
        <PayButton plan={live} zone={zone} primary />
        <p className="mt-3 text-center text-[12px] md:text-xs text-slate-500">
          {COURSE_PAYMENT_PAGES[zone].live
            ? `Secure Razorpay checkout · ${payMethods}`
            : "WhatsApp checkout · I send the payment link"}
        </p>
        {zone !== "C" ? (
          <p className="mt-2 text-center text-[13px] md:text-xs text-slate-600">
            Outside India: pay in USD on Razorpay, or{" "}
            <a
              href={whatsappPayLink(live.name, live.prices[zone])}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-blue-700 underline"
            >
              WhatsApp for Wise / bank transfer
            </a>
            .
          </p>
        ) : null}
      </div>

      <div
        id={embedded ? "recording-plan" : undefined} style={{scrollMarginTop:100}}
        className={`bg-white ${
          embedded ? "rounded-lg border border-slate-200 p-4 sm:p-5" : "lg:col-span-2 rounded-xl border border-slate-200 p-8"
        }`}
      >
        <h3 className={`font-bold text-slate-900 ${embedded ? "font-sans text-base" : "font-display text-xl"}`}>
          {recordings.name}
        </h3>
        <p className="text-slate-600 text-[13px] mb-3">{recordings.tagline}</p>
        <p className={`font-bold text-slate-900 leading-none mb-1 ${embedded ? "text-2xl" : "text-4xl"}`}>
          {recordings.prices[zone]}
        </p>
        <p className="text-[13px] text-slate-500 mb-4">One-time payment</p>
        <ul className="space-y-2 mb-5">
          {recordings.includes.map((item) => (
            <li key={item} className="flex gap-2 text-[13px] text-slate-700">
              <span className="text-slate-900 font-bold">✓</span>
              {item}
            </li>
          ))}
          {recordings.excludes?.map((item) => (
            <li key={item} className="flex gap-2 text-[13px] text-slate-500">
              <span className="font-bold">–</span>
              {item}
            </li>
          ))}
        </ul>
        <PayButton plan={recordings} zone={zone} />
      </div>
    </div>
  );

  const afterPay = (
    <div className={embedded ? "mt-8" : "mt-12"}>
      <h3
        className={`font-bold text-slate-900 mb-4 ${
          embedded ? "font-sans text-base" : "font-display text-2xl text-center mb-6"
        }`}
      >
        What happens after you pay
      </h3>
      <ol className={`grid md:grid-cols-3 gap-3 ${embedded ? "" : "max-w-5xl mx-auto gap-4"}`}>
        {AFTER_PAYMENT.map((item) => (
          <li
            key={item.step}
            className={`bg-white border border-slate-200 p-4 flex gap-3 ${embedded ? "" : "rounded-xl p-5 gap-4"}`}
          >
            <span className="shrink-0 w-8 h-8 rounded-full bg-slate-900 text-white text-sm font-bold flex items-center justify-center">
              {item.step}
            </span>
            <div>
              <p className="font-semibold text-slate-900 text-[14px]">{item.title}</p>
              <p className="text-[13px] text-slate-600 leading-relaxed">{item.desc}</p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );

  if (embedded) {
    return (
      <div>
        {plans}
        {afterPay}
        <CourseFeedback course="platform" />
        <p className="text-[13px] text-slate-600 mt-6">
          Questions about batch timing or the syllabus?{" "}
          <a
            href={LINKS.whatsappSyllabus}
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-blue-700 underline"
          >
            Message on WhatsApp
          </a>
        </p>
      </div>
    );
  }

  return (
    <section id="pricing" className="py-20 md:py-24 bg-slate-50 border-b border-slate-200">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="inline-block text-[13px] font-bold uppercase tracking-wide text-orange-600 mb-3">
            Fees &amp; enrollment
          </span>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-slate-900 mb-3">
            Start your MLOps, AIOps, LLMOps &amp; Agentic AI journey
          </h2>
          <p className="text-slate-600">6 Jan 2027 · 6:30–7:30 AM IST · 4 capstone projects · 1:1 mentorship</p>
        </div>

        {plans}
        {afterPay}
        <CourseFeedback course="platform" />

        <div className="mt-10">
          <TrustStrip />
        </div>

        <p className="text-center text-sm text-slate-600 mt-8">
          Questions about batch timing or the syllabus?{" "}
          <a
            href={LINKS.whatsappSyllabus}
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-blue-700 underline"
          >
            Message on WhatsApp
          </a>
        </p>
      </div>
    </section>
  );
}
