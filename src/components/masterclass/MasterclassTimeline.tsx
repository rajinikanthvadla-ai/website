import Link from "next/link";
import {
  MLOPS_MASTERCLASS_SYLLABUS,
  MLOPS_PHASES,
  type MasterclassPhase,
} from "@/lib/masterclass-syllabus";

type PhaseStyle = { pill: string; node: string; line: string; build: string; chip: string };

const PHASE_STYLE: Record<MasterclassPhase, PhaseStyle> = {
  1: { pill: "bg-blue-700 text-white", node: "bg-blue-700", line: "border-blue-200", build: "bg-blue-50 text-blue-800", chip: "text-blue-700" },
  2: { pill: "bg-slate-900 text-white", node: "bg-slate-900", line: "border-slate-300", build: "bg-slate-100 text-slate-900", chip: "text-slate-900" },
  3: { pill: "bg-teal-700 text-white", node: "bg-teal-700", line: "border-teal-200", build: "bg-teal-50 text-teal-800", chip: "text-teal-700" },
  4: { pill: "bg-orange-600 text-white", node: "bg-orange-600", line: "border-orange-200", build: "bg-orange-50 text-orange-800", chip: "text-orange-700" },
};

export default function MasterclassTimeline() {
  return (
    <div className="mx-auto max-w-4xl">
      {MLOPS_PHASES.map((p) => {
        const style = PHASE_STYLE[p.phase];
        const modules = MLOPS_MASTERCLASS_SYLLABUS.filter((m) => m.phase === p.phase);
        return (
          <section key={p.phase} className="mb-12 last:mb-0">
            <div className="mb-6 flex flex-wrap items-center gap-x-4 gap-y-1">
              <span className={`rounded-full px-4 py-1.5 text-sm font-bold ${style.pill}`}>
                Phase {p.phase} · {p.label}
              </span>
              <span className="text-sm text-slate-600">
                <span className="font-bold text-slate-900">{p.weeks}</span> · {p.tagline}
              </span>
            </div>

            <ol className={`ml-4 border-l-2 ${style.line} pl-8 md:ml-5 md:pl-10`}>
              {modules.map((mod) => (
                <li key={mod.module} id={`module-${mod.module}`} className="relative scroll-mt-24 pb-8 last:pb-0">
                  <span
                    className={`absolute -left-[3.2rem] top-0 flex h-9 w-9 items-center justify-center rounded-full text-sm font-bold text-white ring-4 ring-white md:-left-[3.7rem] ${style.node}`}
                  >
                    {mod.module}
                  </span>

                  <p className="text-xs font-bold uppercase tracking-wide text-orange-600">{mod.duration}</p>
                  <h3 className="font-display text-xl font-bold leading-snug text-slate-900">{mod.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-slate-600">{mod.summary}</p>

                  <dl className="mt-4 divide-y divide-slate-100 rounded-lg border border-slate-200 bg-white shadow-sm">
                    {mod.sections.map((section) => (
                      <div key={section.title} className="grid gap-1 px-4 py-3 sm:grid-cols-[200px_1fr] sm:gap-4">
                        <dt className="flex flex-wrap items-center gap-2 text-sm font-bold text-slate-900">
                          {section.title}
                          {section.lab && (
                            <span className="rounded bg-orange-500 px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-wide text-white">
                              Lab
                            </span>
                          )}
                        </dt>
                        <dd className="text-sm leading-relaxed text-slate-600">
                          {section.items.map((item, i) => (
                            <span key={item}>
                              {i > 0 && <span className={`mx-1.5 font-bold ${style.chip}`}>·</span>}
                              {item}
                            </span>
                          ))}
                        </dd>
                      </div>
                    ))}
                    <div className="flex flex-wrap gap-1.5 px-4 py-3">
                      {mod.tools.map((t) => (
                        <span key={t} className="rounded border border-slate-200 bg-slate-50 px-2 py-0.5 text-[11px] font-semibold text-slate-700">
                          {t}
                        </span>
                      ))}
                    </div>
                    <div className={`px-4 py-2.5 text-sm ${style.build}`}>
                      <span className="mr-2 text-[10px] font-bold uppercase tracking-wide">You build</span>
                      <span className="font-semibold">{mod.build}</span>
                    </div>
                  </dl>
                </li>
              ))}
            </ol>
          </section>
        );
      })}

      <p className="mt-10 text-center text-sm text-slate-600">
        Module jump links:{" "}
        <Link href="/mlops-aiops-masterclass/#full-syllabus" className="font-semibold text-blue-700 hover:underline">
          Open the full syllabus
        </Link>
      </p>
    </div>
  );
}
