import Link from "next/link";
import type { ReactNode } from "react";

/**
 * Shared course page template (Dec 2026): navy hero in the site palette, light curriculum with a
 * sticky enroll card, and white card sections below. Every course page uses these pieces so the
 * courses look like one product. Keep numbers on these pages true and checkable.
 */

/** White card used for every section below the curriculum. */
export const COURSE_CARD =
  "rounded-2xl border border-slate-200 bg-white p-6 shadow-[0_1px_2px_rgba(15,23,42,0.04)] md:p-8";

/** Site Enroll orange (same as the header Enroll button). */
export const BTN_PRIMARY =
  "inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-[#c2410c] px-6 text-[16px] font-bold text-white shadow-[0_8px_24px_rgba(194,65,12,0.35)] hover:bg-[#9a3412]";
export const BTN_ON_DARK =
  "inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-white/20 bg-white/5 px-6 text-[16px] font-semibold text-white hover:bg-white/10";
export const BTN_CARD =
  "flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#c2410c] px-4 text-[16px] font-bold text-white shadow-[0_8px_20px_rgba(194,65,12,0.28)] hover:bg-[#9a3412]";

export const TAB_ICONS = {
  overview: "M3 12l9-8 9 8M5 10v10h14V10",
  curriculum: "M4 5h16M4 12h16M4 19h10",
  projects: "M3 7h18v13H3zM8 7V4h8v3",
  instructor: "M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21a8 8 0 0 1 16 0",
  fees: "M3 6h18v12H3zM3 10h18M7 15h3",
  faq: "M9.5 9a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .9-1 1.6V14M12 17.5v.01M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20z",
} as const;

export const META_ICONS = {
  level: "M4 20V10M10 20V4M16 20v-7M22 20H2",
  time: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 7v5l3 2",
  code: "M8 6l-6 6 6 6M16 6l6 6-6 6",
  cert: "M4 4h16v12H4zM8 20h8M12 16v4",
  globe: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18",
  infinity: "M7 9a3 3 0 1 0 0 6c2 0 3-1.5 5-3s3-3 5-3a3 3 0 1 1 0 6c-2 0-3-1.5-5-3S9 9 7 9z",
  chat: "M4 5h16v11H8l-4 3V5z",
} as const;

export type HeroTab = { href: string; label: string; icon: keyof typeof TAB_ICONS };
export type StackLayer = { label: string; note: string };

const LAYER_COLORS = [
  { top: "#60a5fa", side: "#1d4ed8" },
  { top: "#3b82f6", side: "#1e40af" },
  { top: "#2563eb", side: "#1e3a8a" },
  { top: "#1d4ed8", side: "#172554" },
];

/** Glowing isometric stack (pure SVG). Layers are listed top to bottom; 3 or 4 fit best. */
function HeroStack({ layers }: { layers: StackLayer[] }) {
  const list = layers.slice(0, 4);
  return (
    <div className="relative mx-auto hidden h-[340px] w-[460px] lg:block" aria-hidden>
      <div className="absolute left-1/2 top-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue-600/30 blur-3xl" />
      <svg viewBox="0 0 470 340" className="relative h-full w-full">
        <defs>
          <filter id="hero-glow" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="6" result="b" />
            <feMerge>
              <feMergeNode in="b" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>
        <ellipse cx="190" cy="310" rx="150" ry="26" fill="none" stroke="#3b82f6" strokeOpacity="0.35" />
        <ellipse cx="190" cy="310" rx="110" ry="18" fill="none" stroke="#3b82f6" strokeOpacity="0.2" strokeDasharray="4 6" />
        {list
          .map((l, i) => ({ l, i }))
          .reverse()
          .map(({ l, i }) => {
            const y = 40 + (4 - list.length) * 32 + i * 64;
            const c = LAYER_COLORS[i + (4 - list.length)];
            return (
              <g key={l.label} filter={i === 0 ? "url(#hero-glow)" : undefined}>
                <path d={`M80 ${y + 30} L190 ${y + 60} L190 ${y + 78} L80 ${y + 48} Z`} fill={c.side} />
                <path d={`M300 ${y + 30} L190 ${y + 60} L190 ${y + 78} L300 ${y + 48} Z`} fill={c.side} opacity="0.75" />
                <path d={`M190 ${y} L300 ${y + 30} L190 ${y + 60} L80 ${y + 30} Z`} fill={c.top} fillOpacity="0.9" stroke="#dbeafe" strokeOpacity="0.6" />
                <text x="190" y={y + 35} textAnchor="middle" fontSize="15" fontWeight="800" fill="#ffffff">
                  {l.label}
                </text>
                <line x1="300" y1={y + 39} x2="324" y2={y + 39} stroke="#93c5fd" strokeOpacity="0.6" />
                <circle cx="300" cy={y + 39} r="2.5" fill="#f97316" />
                <text x="330" y={y + 43} fontSize="12.5" fontWeight="600" fill="#cbd5e1">
                  {l.note}
                </text>
              </g>
            );
          })}
      </svg>
    </div>
  );
}

function Svg({ d, className }: { d: string; className: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d={d} />
    </svg>
  );
}

type HeroProps = {
  crumbs?: { label: string; href?: string }[];
  badge: string;
  /** green = live/open, orange = launching soon, blue = free. */
  badgeTone?: "green" | "orange" | "blue";
  titleLead: string;
  titleAccent: string;
  subtitle: ReactNode;
  meta: { icon: keyof typeof META_ICONS; text: string }[];
  byline?: ReactNode;
  actions: ReactNode;
  stats: { v: string; l: string }[];
  tabs: HeroTab[];
  activeTab?: string;
  layers: StackLayer[];
};

const DOT = {
  green: "bg-emerald-400 shadow-[0_0_8px_#34d399]",
  orange: "bg-orange-400 shadow-[0_0_8px_#fb923c]",
  blue: "bg-sky-400 shadow-[0_0_8px_#38bdf8]",
};

export function CourseHero({
  crumbs = [{ label: "All courses", href: "/courses/" }],
  badge,
  badgeTone = "green",
  titleLead,
  titleAccent,
  subtitle,
  meta,
  byline,
  actions,
  stats,
  tabs,
  activeTab = "Curriculum",
  layers,
}: HeroProps) {
  const cols = stats.length >= 6 ? "sm:grid-cols-6" : stats.length === 5 ? "sm:grid-cols-5" : "sm:grid-cols-4";
  return (
    <div className="relative overflow-hidden border-b border-white/10 bg-[#0b1220] text-white">
      <div className="pointer-events-none absolute -right-40 -top-40 h-[480px] w-[480px] rounded-full bg-blue-600/20 blur-3xl" aria-hidden />
      <div className="relative mx-auto grid max-w-7xl items-center gap-6 px-4 pb-2 pt-8 sm:px-6 lg:grid-cols-[minmax(0,1fr)_470px] lg:pt-12">
        <div>
          <nav className="mb-3 flex flex-wrap gap-1.5 text-[13px] text-slate-300" aria-label="Breadcrumb">
            {crumbs.map((c, i) => (
              <span key={c.label} className="inline-flex gap-1.5">
                {i > 0 ? <span aria-hidden>›</span> : null}
                {c.href ? (
                  <Link href={c.href} className="hover:underline">
                    {c.label}
                  </Link>
                ) : (
                  <span>{c.label}</span>
                )}
              </span>
            ))}
          </nav>
          <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-[13.5px] font-semibold text-slate-100">
            <span className={`h-2 w-2 rounded-full ${DOT[badgeTone]}`} aria-hidden />
            {badge}
          </span>
          <h1 className="mt-4 text-[34px] font-extrabold leading-[1.1] tracking-tight sm:text-[44px] lg:text-[52px]">
            {titleLead}{" "}
            <span className="bg-gradient-to-r from-orange-400 to-amber-300 bg-clip-text text-transparent">{titleAccent}</span>
          </h1>
          <p className="mt-3 max-w-2xl text-[17px] leading-relaxed text-slate-200 sm:text-[19px]">{subtitle}</p>
          <ul className="mt-5 flex flex-wrap gap-x-6 gap-y-2.5">
            {meta.map((m) => (
              <li key={m.text} className="flex items-center gap-2 text-[14.5px] text-slate-200">
                <Svg d={META_ICONS[m.icon]} className="h-5 w-5 shrink-0 text-blue-300" />
                {m.text}
              </li>
            ))}
          </ul>
          {byline ? <p className="mt-4 text-[14px] text-slate-300">{byline}</p> : null}
          <div className="mt-6 flex flex-wrap gap-3">{actions}</div>
        </div>
        <HeroStack layers={layers} />
      </div>

      <dl className={`relative mx-auto mt-6 grid max-w-7xl gap-px px-4 sm:px-6 ${stats.length % 3 === 0 ? "grid-cols-3" : "grid-cols-2"} ${cols}`}>
        {stats.map((s) => (
          <div key={s.l} className="border border-white/5 bg-white/[0.04] px-3 py-3 text-center">
            <dt className="sr-only">{s.l}</dt>
            <dd className="text-[24px] font-extrabold leading-none text-white">{s.v}</dd>
            <dd className="mt-1 text-[12.5px] text-slate-300">{s.l}</dd>
          </div>
        ))}
      </dl>

      <nav aria-label="On this page" className="relative mx-auto mt-5 max-w-7xl px-4 pb-5 sm:px-6">
        <ul className="flex gap-1 overflow-x-auto rounded-2xl border border-white/10 bg-white/[0.03] p-1.5">
          {tabs.map((t) => (
            <li key={t.href} className="shrink-0">
              <a
                href={t.href}
                className={`inline-flex min-h-11 items-center gap-2 rounded-xl px-4 text-[15px] font-semibold ${t.label === activeTab ? "bg-white text-slate-900 shadow-[0_4px_16px_rgba(0,0,0,0.25)]" : "text-slate-300 hover:bg-white/5 hover:text-white"}`}
              >
                <Svg d={TAB_ICONS[t.icon]} className="h-4 w-4" />
                {t.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
}

type EnrollProps = {
  badge: string;
  title: string;
  sub: string;
  price: ReactNode;
  subPrice?: ReactNode;
  cta: ReactNode;
  finePrint?: ReactNode;
  note?: ReactNode;
  includes: string[];
  proof: { v: string; l: string }[];
};

export function CourseEnrollCard({ badge, title, sub, price, subPrice, cta, finePrint, note, includes, proof }: EnrollProps) {
  return (
    <aside className="overflow-hidden rounded-2xl border border-slate-200 bg-white p-5 text-slate-900 shadow-[0_18px_40px_rgba(15,23,42,0.12)]">
      <span className="inline-flex rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-[12.5px] font-bold text-blue-800">{badge}</span>
      <p className="mt-3 text-[21px] font-extrabold leading-snug">{title}</p>
      <p className="mt-1 text-[14px] text-slate-600">{sub}</p>
      <p className="mt-4 text-[36px] font-extrabold leading-none tracking-tight">{price}</p>
      {subPrice ? (
        <p className="mt-3 inline-flex rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-[13px] text-slate-700">{subPrice}</p>
      ) : null}
      {note ? <div className="mt-3 rounded-lg border border-orange-200 bg-orange-50 px-3 py-2 text-[12.5px] leading-snug text-orange-900">{note}</div> : null}
      <div className="mt-4">{cta}</div>
      {finePrint ? <p className="mt-2 text-center text-[12px] text-slate-500">{finePrint}</p> : null}
      <ul className="mt-4 space-y-2.5 border-t border-slate-200 pt-4">
        {includes.map((item) => (
          <li key={item} className="flex gap-2.5 text-[14px] leading-snug text-slate-700">
            <svg className="mt-0.5 h-4 w-4 shrink-0 text-blue-700" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden>
              <path d="M5 12l5 5L20 7" />
            </svg>
            {item}
          </li>
        ))}
      </ul>
      {proof.length ? (
        <dl className="mt-4 grid grid-cols-3 gap-2 border-t border-slate-200 pt-4 text-center">
          {proof.map((p) => (
            <div key={p.l} className="rounded-lg bg-slate-50 px-1 py-2">
              <dd className="text-[17px] font-extrabold leading-none">{p.v}</dd>
              <dt className="mt-1 text-[11.5px] leading-tight text-slate-600">{p.l}</dt>
            </div>
          ))}
        </dl>
      ) : null}
    </aside>
  );
}

/** Curriculum on the left, sticky enroll card on the right (desktop); card shows above the curriculum on phones. */
export function CourseCurriculumLayout({ id = "full-syllabus", curriculum, card }: { id?: string; curriculum: ReactNode; card?: ReactNode }) {
  return (
    <div className="bg-slate-50">
      <section
        id={id}
        className={`mx-auto grid max-w-7xl scroll-mt-20 gap-6 px-4 py-8 sm:px-6 lg:py-10 ${card ? "lg:grid-cols-[minmax(0,1fr)_330px]" : ""}`}
      >
        {card ? <div className="lg:hidden">{card}</div> : null}
        {curriculum}
        {card ? (
          <div className="hidden lg:block">
            <div className="sticky top-24">{card}</div>
          </div>
        ) : null}
      </section>
    </div>
  );
}

/** Light area under the curriculum that holds the white section cards. */
export function CourseBody({ children }: { children: ReactNode }) {
  return (
    <div className="bg-slate-50 pb-16">
      <div className="mx-auto max-w-5xl px-4 pt-2 sm:px-6 md:pt-4">
        <div className="space-y-10 md:space-y-12">{children}</div>
      </div>
    </div>
  );
}
