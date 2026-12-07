import Link from "next/link";
import {
  MLOPS_MASTERCLASS_SYLLABUS,
  MLOPS_PHASES,
  type MasterclassPhase,
} from "@/lib/masterclass-syllabus";

type PhaseStyle = { band: string; badge: string; build: string; dot: string; edge: string };

const PHASE_STYLE: Record<MasterclassPhase, PhaseStyle> = {
  1: { band: "bg-blue-700", badge: "bg-blue-700", build: "text-blue-700", dot: "bg-blue-700", edge: "border-l-blue-700" },
  2: { band: "bg-slate-900", badge: "bg-slate-900", build: "text-slate-900", dot: "bg-slate-900", edge: "border-l-slate-900" },
  3: { band: "bg-orange-600", badge: "bg-orange-600", build: "text-orange-700", dot: "bg-orange-600", edge: "border-l-orange-600" },
};

export default function MasterclassPath() {
  return (
    <div className="space-y-10">
      {MLOPS_PHASES.map((p) => {
        const style = PHASE_STYLE[p.phase];
        const modules = MLOPS_MASTERCLASS_SYLLABUS.filter((m) => m.phase === p.phase);
        return (
          <div key={p.phase}>
            <div className={`${style.band} rounded-lg px-5 py-4 text-white mb-3 md:flex md:items-baseline md:justify-between gap-4`}>
              <p className="font-display text-xl font-bold">
                Phase {p.phase}: {p.label}
              </p>
              <p className="text-sm text-white/90 mt-1 md:mt-0">
                <span className="font-bold">{p.weeks}</span>
                <span className="mx-2">·</span>
                {p.tagline}
              </p>
            </div>

            <div className="space-y-3">
              {modules.map((mod) => (
                <article
                  key={mod.module}
                  className={`grid gap-5 rounded-lg border border-l-4 border-slate-200 ${style.edge} bg-white p-5 shadow-sm md:grid-cols-[260px_1fr] md:gap-8`}
                >
                  <div className="flex flex-col">
                    <div className="flex items-center gap-3 mb-2">
                      <span className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-sm font-bold text-white ${style.badge}`}>
                        {mod.module}
                      </span>
                      <span className="text-xs font-bold uppercase tracking-wide text-orange-600">{mod.duration}</span>
                    </div>
                    <h3 className="font-display text-lg font-bold leading-snug text-slate-900 mb-1">{mod.title}</h3>
                    <p className="text-sm leading-snug text-slate-600">{mod.summary}</p>
                    <p className="mt-3 md:mt-auto md:pt-3 text-sm leading-snug text-slate-900">
                      <span className={`mr-1.5 text-[10px] font-bold uppercase tracking-wide ${style.build}`}>You build</span>
                      <span className="font-semibold">{mod.build}</span>
                    </p>
                  </div>

                  <div className="grid gap-x-8 gap-y-4 sm:grid-cols-2">
                    {mod.sections.map((section) => (
                      <div key={section.title}>
                        <h4 className="mb-1.5 flex flex-wrap items-center gap-2 text-sm font-bold text-slate-900">
                          {section.title}
                          {section.lab && (
                            <span className="rounded bg-orange-500 px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-wide text-white">
                              Lab
                            </span>
                          )}
                        </h4>
                        <ul className="space-y-1">
                          {section.items.map((item) => (
                            <li key={item} className="flex items-start gap-2 text-sm leading-snug text-slate-600">
                              <span aria-hidden="true" className={`mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full ${style.dot}`} />
                              {item}
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </div>
        );
      })}

      <p className="text-center text-sm text-slate-600">
        Same list with module jump links:{" "}
        <Link href="/syllabus/#masterclass" className="font-semibold text-blue-700 hover:underline">
          Open the full syllabus
        </Link>
      </p>
    </div>
  );
}
