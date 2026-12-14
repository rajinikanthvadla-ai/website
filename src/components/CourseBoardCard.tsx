import type { ReactNode } from "react";
import Link from "next/link";
import type { CourseListing } from "@/lib/constants";
import { CoursePrice, LocalPrice } from "@/components/LocalPrice";
import { MENTORSHIP_PLANS } from "@/lib/mentorship-pricing";

type Accent = CourseListing["accent"];

type AccentStyle = {
  card: string;
  band: string;
  iconText: string;
  tint: string;
  price: string;
  check: string;
  cta: string;
};

const ACCENTS: Record<Accent, AccentStyle> = {
  blue: {
    card: "border-slate-200",
    band: "bg-blue-700",
    iconText: "text-blue-700",
    tint: "bg-slate-50 border-slate-200 text-slate-600",
    price: "text-blue-700",
    check: "bg-blue-700 text-white",
    cta: "bg-blue-700 hover:bg-blue-800",
  },
  orange: {
    card: "border-slate-200",
    band: "bg-orange-500",
    iconText: "text-orange-600",
    tint: "bg-slate-50 border-slate-200 text-slate-600",
    price: "text-orange-600",
    check: "bg-orange-500 text-white",
    cta: "bg-orange-500 hover:bg-orange-600",
  },
  slate: {
    card: "border-slate-200",
    band: "bg-slate-900",
    iconText: "text-slate-900",
    tint: "bg-slate-50 border-slate-200 text-slate-600",
    price: "text-slate-900",
    check: "bg-slate-900 text-white",
    cta: "bg-slate-900 hover:bg-black",
  },
};

function Svg({ children }: { children: ReactNode }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width="22"
      height="22"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {children}
    </svg>
  );
}

const PlayIcon = (
  <Svg>
    <circle cx="12" cy="12" r="10" />
    <polygon points="10 8 16 12 10 16" />
  </Svg>
);

const COURSE_ICONS: Record<string, ReactNode> = {
  "masterclass-live": (
    <Svg>
      <path d="M12 2 2 7l10 5 10-5-10-5z" />
      <path d="m2 17 10 5 10-5" />
      <path d="m2 12 10 5 10-5" />
    </Svg>
  ),
  automation: (
    <Svg>
      <path d="M13 2 4 14h7l-1 8 9-12h-7l1-8z" />
    </Svg>
  ),
  mentorship: (
    <Svg>
      <path d="M17 21v-2a4 4 0 0 0-4-4H7a4 4 0 0 0-4 4v2" />
      <circle cx="10" cy="7" r="4" />
      <path d="M21 21v-2a4 4 0 0 0-3-3.87" />
      <path d="M16 3.13a4 4 0 0 1 0 7.75" />
    </Svg>
  ),
  fde: (
    <Svg>
      <path d="M22 2 11 13" />
      <path d="M22 2 15 22l-4-9-9-4 20-7z" />
    </Svg>
  ),
  "masterclass-recordings": PlayIcon,
  "python-free": (
    <Svg>
      <polyline points="16 18 22 12 16 6" />
      <polyline points="8 6 2 12 8 18" />
    </Svg>
  ),
};

function isExternal(href: string) {
  return href.startsWith("http://") || href.startsWith("https://");
}

function CoursePriceLine({ course, className }: { course: CourseListing; className: string }) {
  const plan = course.pricePlan;
  if (!plan) return <span className={className}>{course.priceLabel}</span>;

  switch (plan) {
    case "masterclass-live":
      return <CoursePrice plan="live" className={className} />;
    case "masterclass-recordings":
      return <CoursePrice plan="recordings" className={className} />;
    case "mentorship-from": {
      const { prices } = MENTORSHIP_PLANS[0];
      return (
        <span className={className}>
          <span className="text-sm font-sans font-bold mr-1.5">From</span>
          <LocalPrice inr={prices.C.main} usd={prices.A.main} />
        </span>
      );
    }
    default: {
      const unreachable: never = plan;
      return unreachable;
    }
  }
}

export default function CourseBoardCard({ course }: { course: CourseListing }) {
  const isLive = course.format === "live";
  const a = ACCENTS[course.accent];

  const ctaClass = `inline-flex w-full items-center justify-center gap-2 px-4 py-3 rounded-lg text-sm font-bold text-white ${a.cta}`;
  const ctaInner = (
    <>
      {course.ctaText}
      <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M5 12h14" />
        <path d="m12 5 7 7-7 7" />
      </svg>
    </>
  );

  const cta = isExternal(course.href) ? (
    <a
      href={course.href}
      target="_blank"
      rel="noopener noreferrer"
      className={ctaClass}
      data-track={`Courses board: ${course.id}`}
    >
      {ctaInner}
    </a>
  ) : (
    <Link href={course.href} className={ctaClass} data-track={`Courses board: ${course.id}`}>
      {ctaInner}
    </Link>
  );

  return (
    <article
      className={`flex flex-col h-full overflow-hidden rounded-lg border bg-white shadow-sm transition-transform duration-150 hover:-translate-y-0.5 hover:shadow-md ${a.card}`}
    >
      <div className={`${a.band} px-5 pt-4 pb-5 text-white`}>
        <div className="flex items-center justify-between gap-3 mb-3">
          <span
            className={`flex h-10 w-10 items-center justify-center rounded-lg bg-white ${a.iconText}`}
          >
            {COURSE_ICONS[course.id] ?? PlayIcon}
          </span>
          <div className="flex items-center gap-2">
            {isLive ? (
              <span className="inline-flex items-center gap-1.5 rounded bg-red-600 px-2 py-1 text-[10px] font-bold uppercase tracking-wide text-white">
                <span className="h-1.5 w-1.5 rounded-full bg-white" />
                Live
              </span>
            ) : (
              <span className="inline-flex items-center rounded bg-white px-2 py-1 text-[10px] font-bold uppercase tracking-wide text-slate-900">
                Recorded
              </span>
            )}
            <span className="rounded bg-white px-2 py-1 text-[10px] font-bold uppercase tracking-wide text-slate-900">
              {course.badge}
            </span>
          </div>
        </div>
        <h3 className="font-display text-xl font-bold leading-snug text-white">{course.title}</h3>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <p className="text-sm leading-relaxed text-slate-600 mb-1.5">{course.blurb}</p>
        <p className="text-[13px] text-slate-500 mb-4">
          <span className="font-bold uppercase tracking-wide text-slate-700">For </span>
          {course.audience}
        </p>

        <div className="mb-4 grid grid-cols-[1fr_auto] gap-2">
          <div className={`rounded-lg border px-3 py-2 ${a.tint}`}>
            <p className="text-[10px] font-bold uppercase tracking-wide">Fee</p>
            <CoursePriceLine
              course={course}
              className={`font-display text-2xl font-bold leading-tight ${a.price}`}
            />
          </div>
          <div className={`rounded-lg border px-3 py-2 text-right ${a.tint}`}>
            <p className="text-[10px] font-bold uppercase tracking-wide">Length</p>
            <p className="text-sm font-bold leading-tight pt-1">{course.duration}</p>
          </div>
        </div>

        <ul className="mb-5 flex-1 space-y-2">
          {course.features.slice(0, 3).map((f) => (
            <li key={f} className="flex items-start gap-2.5 text-sm text-slate-700">
              <span
                aria-hidden="true"
                className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full ${a.check}`}
              >
                <svg viewBox="0 0 24 24" width="10" height="10" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
                  <path d="m5 12 5 5L20 7" />
                </svg>
              </span>
              {f}
            </li>
          ))}
        </ul>

        {cta}
      </div>
    </article>
  );
}
