import type { ReactNode } from "react";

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
    <aside className="sidePlan p-5 text-slate-900">
      <span className="inline-flex rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-[12.5px] font-bold text-blue-800">{badge}</span>
      <p className="mt-3 text-[21px] font-extrabold leading-snug">{title}</p>
      <p className="mt-1 text-[14px] text-slate-600">{sub}</p>
      <p className="mt-4 text-[32px] font-extrabold leading-none tracking-tight">{price}</p>
      {subPrice ? (
        <p className="mt-3 inline-flex rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-[13px] text-slate-700">{subPrice}</p>
      ) : null}
      {note ? <div className="mt-3 rounded-lg border border-orange-200 bg-orange-50 px-3 py-2 text-[12.5px] leading-snug text-orange-900">{note}</div> : null}
      <div className="sideAction mt-4">{cta}</div>
      {finePrint ? <p className="mt-2 text-center text-[12px] text-slate-500">{finePrint}</p> : null}
      <details className="sideIncludes">
      <summary>What’s included</summary>
      <ul className="mt-3 space-y-2.5">
        {includes.map((item) => (
          <li key={item} className="flex gap-2.5 text-[14px] leading-snug text-slate-700">
            <svg className="mt-0.5 h-4 w-4 shrink-0 text-blue-700" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden>
              <path d="M5 12l5 5L20 7" />
            </svg>
            {item}
          </li>
        ))}
      </ul>
      </details>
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

/** Shared curriculum and enrollment details. */
export function CourseCurriculumLayout({ id = "full-syllabus", curriculum, card }: { id?: string; curriculum: ReactNode; card?: ReactNode }) {
  return (
    <div className="atlasWrap">
      <section id={id} className={card ? "lessonLayout" : undefined}>
        {curriculum}
        {card && <div className="lessonAside">{card}</div>}
      </section>
    </div>
  );
}
