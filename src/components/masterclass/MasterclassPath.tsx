import {
  CLOUD_AI_SERVICE_MAP,
  MLOPS_MASTERCLASS_SYLLABUS,
  MLOPS_PHASES,
} from "@/lib/masterclass-syllabus";
import type { MasterclassModule } from "@/lib/masterclass-syllabus";

const PHASE = {
  1: { band: "from-blue-700 to-blue-600", soft: "bg-blue-50 border-blue-200", text: "text-blue-700", tick: "text-blue-600" },
  2: { band: "from-teal-700 to-teal-600", soft: "bg-teal-50 border-teal-200", text: "text-teal-700", tick: "text-teal-600" },
  3: { band: "from-orange-600 to-amber-500", soft: "bg-orange-50 border-orange-200", text: "text-orange-700", tick: "text-orange-600" },
} as const;

const CLOUDS = [
  { key: "aws", label: "AWS", chip: "bg-amber-50 border-amber-200 text-amber-900", dot: "bg-amber-500" },
  { key: "azure", label: "Azure", chip: "bg-sky-50 border-sky-200 text-sky-900", dot: "bg-sky-600" },
  { key: "gcp", label: "Google Cloud", chip: "bg-emerald-50 border-emerald-200 text-emerald-900", dot: "bg-emerald-600" },
] as const;

function pad(n: number) {
  return n < 10 ? `0${n}` : `${n}`;
}

function ModuleCard({ mod }: { mod: MasterclassModule }) {
  const p = PHASE[mod.phase];
  const labs = mod.sections.filter((s) => s.lab).length;
  const topicCount = mod.sections.reduce((n, s) => n + s.items.length, 0);

  return (
    <article id={`module-${mod.module}`} className="scroll-mt-24 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
      <header className={`bg-gradient-to-r ${p.band} px-5 py-4 text-white sm:px-6`}>
        <div className="flex flex-wrap items-center gap-2 text-[12px] font-bold uppercase tracking-wider text-white/85">
          <span>Module {pad(mod.module)}</span>
          <span aria-hidden>·</span>
          <span>{mod.duration}</span>
          {labs ? (
            <span className="ml-auto rounded-full bg-white/20 px-2.5 py-0.5 normal-case tracking-normal">{labs} hands-on labs</span>
          ) : null}
        </div>
        <h3 className="mt-1 font-sans text-[21px] font-extrabold leading-snug sm:text-[23px]">{mod.title}</h3>
      </header>

      <div className="px-5 py-5 sm:px-6">
        <p className={`text-[12px] font-bold uppercase tracking-wider ${p.text}`}>After this module you can</p>
        <p className="mt-1 text-[16px] leading-[1.65] text-slate-800">{mod.summary}</p>

        <div className={`mt-5 grid gap-6 ${mod.cloud ? "lg:grid-cols-[1.45fr_1fr]" : ""}`}>
          <div>
            <p className="text-[12px] font-bold uppercase tracking-wider text-slate-500">What you will learn</p>
            <ul className="mt-2 space-y-1.5">
              {mod.sections.map((section) => (
                <li key={section.title} className="flex flex-wrap items-center gap-2 text-[16px] font-bold text-slate-900">
                  <span className={p.tick} aria-hidden>
                    ✔
                  </span>
                  {section.title}
                  {section.lab ? (
                    <span className="rounded bg-orange-500 px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wide text-white">Lab</span>
                  ) : null}
                </li>
              ))}
            </ul>
            <details className="group mt-3">
              <summary className={`inline-flex min-h-11 cursor-pointer list-none items-center gap-1.5 text-[15px] font-semibold ${p.text} hover:underline`}>
                <span className="group-open:hidden">See all {topicCount} topics</span>
                <span className="hidden group-open:inline">Hide topics</span>
                <span className="transition-transform group-open:rotate-90" aria-hidden>
                  ›
                </span>
              </summary>
              <div className="mt-2 space-y-3 border-l-2 border-slate-200 pl-4">
                {mod.sections.map((section) => (
                  <div key={section.title}>
                    <p className="text-[15px] font-bold text-slate-800">{section.title}</p>
                    <ul className="mt-0.5 space-y-0.5">
                      {section.items.map((item) => (
                        <li key={item} className="text-[15px] leading-[1.55] text-slate-600">
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </details>
          </div>

          {mod.cloud ? (
            <aside className="rounded-xl border border-slate-200 bg-slate-50 p-4" aria-label={`Cloud services in module ${mod.module}`}>
              <p className="text-[12px] font-bold uppercase tracking-wider text-slate-500">Cloud services you will use</p>
              <div className="mt-3 space-y-3">
                {CLOUDS.map((c) => (
                  <div key={c.key}>
                    <p className="flex items-center gap-2 text-[13px] font-bold text-slate-800">
                      <span className={`h-2.5 w-2.5 rounded-full ${c.dot}`} aria-hidden />
                      {c.label}
                    </p>
                    <ul className="mt-1.5 flex flex-wrap gap-1.5">
                      {mod.cloud![c.key].map((svc) => (
                        <li key={svc} className={`rounded-md border px-2 py-0.5 text-[13px] font-medium ${c.chip}`}>
                          {svc}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </aside>
          ) : null}
        </div>
      </div>

      <footer className={`flex items-start gap-3 border-t px-5 py-4 sm:px-6 ${p.soft}`}>
        <span className="mt-0.5 text-[18px]" aria-hidden>
          🛠️
        </span>
        <p className="text-[16px] leading-[1.55] text-slate-900">
          <span className={`font-bold ${p.text}`}>You build: </span>
          <span className="font-semibold">{mod.build}</span>
        </p>
      </footer>
    </article>
  );
}

/** Same job on AWS, Azure and Google Cloud. */
export function CloudServicesMatrix() {
  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
      <div className="border-b border-slate-200 bg-slate-50 px-5 py-4">
        <h3 className="font-sans text-[19px] font-extrabold text-slate-900">One job, three clouds</h3>
        <p className="mt-1 text-[15px] text-slate-600">
          Learn the idea once, then use it on any cloud. Names are current as of December 2026.
        </p>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[640px] border-collapse text-left text-[14px]">
          <thead>
            <tr className="text-[12px] font-bold uppercase tracking-wider text-slate-500">
              <th className="px-5 py-3">What you need</th>
              {CLOUDS.map((c) => (
                <th key={c.key} className="px-4 py-3">
                  <span className="inline-flex items-center gap-2">
                    <span className={`h-2.5 w-2.5 rounded-full ${c.dot}`} aria-hidden />
                    {c.label}
                  </span>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {CLOUD_AI_SERVICE_MAP.map((row, i) => (
              <tr key={row.job} className={i % 2 ? "bg-slate-50/70" : "bg-white"}>
                <th scope="row" className="px-5 py-2.5 font-semibold text-slate-900">
                  {row.job}
                </th>
                <td className="px-4 py-2.5 text-slate-700">{row.aws}</td>
                <td className="px-4 py-2.5 text-slate-700">{row.azure}</td>
                <td className="px-4 py-2.5 text-slate-700">{row.gcp}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

/**
 * Full, always-open curriculum: stats, 3-phase roadmap, one card per module
 * (outcome, topics, cloud services, build), then the cloud service map.
 */
export default function MasterclassPath() {
  const labTotal = MLOPS_MASTERCLASS_SYLLABUS.reduce((n, m) => n + m.sections.filter((s) => s.lab).length, 0);
  const stats = [
    { value: `${MLOPS_MASTERCLASS_SYLLABUS.length}`, label: "modules" },
    { value: "20", label: "weeks live" },
    { value: `${labTotal}`, label: "hands-on labs" },
    { value: "3", label: "clouds: AWS, Azure, Google" },
    { value: "4", label: "portfolio capstones" },
  ];

  return (
    <div className="space-y-6">
      <dl className="grid grid-cols-2 gap-3 sm:grid-cols-5">
        {stats.map((s) => (
          <div key={s.label} className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-center shadow-sm">
            <dt className="sr-only">{s.label}</dt>
            <dd className="font-sans text-[28px] font-extrabold leading-none text-slate-900">{s.value}</dd>
            <dd className="mt-1 text-[13px] font-medium leading-snug text-slate-500">{s.label}</dd>
          </div>
        ))}
      </dl>

      <ol className="grid gap-3 md:grid-cols-3" aria-label="Course roadmap">
        {MLOPS_PHASES.map((phase) => {
          const p = PHASE[phase.phase];
          return (
            <li key={phase.phase} className={`rounded-2xl border p-4 ${p.soft}`}>
              <p className={`text-[12px] font-bold uppercase tracking-wider ${p.text}`}>
                Phase {phase.phase} · {phase.weeks}
              </p>
              <p className="mt-0.5 font-sans text-[18px] font-extrabold text-slate-900">{phase.label}</p>
              <p className="mt-1 text-[14px] leading-snug text-slate-600">{phase.tagline}</p>
              <ul className="mt-3 space-y-1">
                {MLOPS_MASTERCLASS_SYLLABUS.filter((m) => m.phase === phase.phase).map((m) => (
                  <li key={m.module}>
                    <a href={`#module-${m.module}`} className="flex min-h-9 items-baseline gap-2 text-[14px] font-semibold text-slate-800 hover:text-blue-700 hover:underline">
                      <span className={`${p.text} tabular-nums`}>{pad(m.module)}</span>
                      {m.title}
                    </a>
                  </li>
                ))}
              </ul>
            </li>
          );
        })}
      </ol>

      <div className="space-y-5">
        {MLOPS_MASTERCLASS_SYLLABUS.map((mod) => (
          <ModuleCard key={mod.module} mod={mod} />
        ))}
      </div>

      <CloudServicesMatrix />
    </div>
  );
}
