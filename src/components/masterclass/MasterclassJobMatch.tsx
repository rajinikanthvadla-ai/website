import { MLOPS_JOB_MATCH } from "@/lib/masterclass-syllabus";

export default function MasterclassJobMatch() {
  return (
    <div className="mx-auto mt-16 max-w-5xl">
      <div className="mb-6 text-center">
        <h3 className="font-display text-2xl font-bold text-slate-900">Seen these in a job post? You learn them here.</h3>
        <p className="mt-2 text-sm text-slate-600">
          What MLOps, platform, GenAI, and agent job posts ask for in 2026, and the module that teaches it.
        </p>
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        {MLOPS_JOB_MATCH.map((role) => (
          <div key={role.role} className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
            <p className="mb-3 text-sm font-bold text-slate-900">{role.role}</p>
            <ul className="space-y-1.5">
              {role.asks.map((a) => (
                <li key={a.ask} className="flex items-start justify-between gap-3 text-sm text-slate-700">
                  <span className="flex items-start gap-2">
                    <span aria-hidden="true" className="mt-0.5 text-blue-700">✓</span>
                    {a.ask}
                  </span>
                  <a
                    href={`#module-${a.module}`}
                    className="shrink-0 rounded bg-slate-100 px-2 py-0.5 text-[11px] font-bold text-slate-700 hover:bg-orange-500 hover:text-white"
                  >
                    Module {a.module}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}
