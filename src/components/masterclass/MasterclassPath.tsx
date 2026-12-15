"use client";

import { useEffect, useState } from "react";
import {
  CLOUD_AI_SERVICE_MAP,
  MLOPS_MASTERCLASS_SYLLABUS,
  MLOPS_PHASES,
  type MasterclassModule,
} from "@/lib/masterclass-syllabus";
import { TOOL_LOGOS } from "@/lib/tool-logos";

const CLOUDS = [
  { key: "aws", label: "AWS", dot: "bg-amber-500", chip: "border-amber-200 bg-amber-50 text-amber-900" },
  { key: "azure", label: "Azure", dot: "bg-sky-500", chip: "border-sky-200 bg-sky-50 text-sky-900" },
  { key: "gcp", label: "Google Cloud", dot: "bg-emerald-500", chip: "border-emerald-200 bg-emerald-50 text-emerald-900" },
] as const;

function pad(n: number) {
  return n < 10 ? `0${n}` : `${n}`;
}

function Icon({ d, className = "h-5 w-5" }: { d: string; className?: string }) {
  return (
    <svg className={`${className} shrink-0`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d={d} />
    </svg>
  );
}

const ICON = {
  target: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zm0-4a5 5 0 1 0 0-10 5 5 0 0 0 0 10zm0-4a1 1 0 1 0 0-2 1 1 0 0 0 0 2z",
  flask: "M9 3h6M10 3v6l-5 9a2 2 0 0 0 1.8 3h10.4a2 2 0 0 0 1.8-3l-5-9V3",
  layers: "M12 3 2 8l10 5 10-5-10-5zM2 13l10 5 10-5",
  cloud: "M7 18a5 5 0 1 1 .9-9.9A6 6 0 0 1 19 10a4 4 0 0 1-1 8H7z",
  briefcase: "M3 8h18v12H3zM9 8V5h6v3",
  clock: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 7v5l3 2",
  check: "M5 12l5 5L20 7",
  chevron: "M6 9l6 6 6-6",
};

export const PHASE_ICONS: Record<number, string> = {
  1: "M5 15c-1 2-1 4-1 4s2 0 4-1m8-12c-4 0-8 3-10 8l3 3c5-2 8-6 8-10 0-.5 0-1-1-1zM9 15l-3-3m9-4a1 1 0 1 0 0-2 1 1 0 0 0 0 2z",
  2: "M12 3 2 8l10 5 10-5-10-5zM2 13l10 5 10-5M2 17.5l10 5 10-5",
  3: "M4 5h16v11H8l-4 3V5zM8 9h8M8 12h5",
  4: "M9 3h6M12 3v3M5 9a3 3 0 0 1 3-3h8a3 3 0 0 1 3 3v6a3 3 0 0 1-3 3H8a3 3 0 0 1-3-3V9zM9 12h.01M15 12h.01M2 12h1M21 12h1",
};

function ToolChip({ tool }: { tool: string }) {
  const logo = TOOL_LOGOS[tool];
  return (
    <li className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-[13.5px] font-medium text-slate-800">
      {logo ? (
        <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" fill={`#${logo.hex}`} aria-hidden>
          <path d={logo.path} />
        </svg>
      ) : (
        <span className="h-2 w-2 shrink-0 rounded-full bg-blue-500" aria-hidden />
      )}
      {tool}
    </li>
  );
}

function ModuleCard({ mod, open, onToggle }: { mod: MasterclassModule; open: boolean; onToggle: () => void }) {
  const labs = mod.sections.filter((s) => s.lab);
  const panelId = `mc-panel-${mod.module}`;

  return (
    <article id={`module-${mod.module}`} className={`scroll-mt-28 rounded-xl border transition-colors ${open ? "border-blue-600 bg-white shadow-[0_14px_36px_rgba(15,23,42,0.10)]" : "border-slate-200 bg-white shadow-[0_1px_2px_rgba(15,23,42,0.04)] hover:border-blue-300"}`}>
      <h3 className="m-0">
        <button type="button" onClick={onToggle} aria-expanded={open} aria-controls={panelId} className="flex w-full items-center gap-4 px-4 py-4 text-left sm:px-5">
          <span className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-lg text-lg font-extrabold ${open ? "bg-gradient-to-br from-blue-600 to-blue-800 text-white" : "bg-blue-50 text-blue-700"}`}>
            {pad(mod.module)}
          </span>
          <span className="min-w-0 flex-1">
            {open ? (
              <span className="block text-[12px] font-semibold text-blue-700">
                Phase {mod.phase}: {MLOPS_PHASES.find((p) => p.phase === mod.phase)?.label}
              </span>
            ) : null}
            <span className="block text-[17px] font-bold leading-snug text-slate-900 sm:text-[18px]">
              Module {mod.module}: {mod.title}
            </span>
            <span className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[13px] text-slate-600">
              <span className="inline-flex items-center gap-1.5">
                <Icon d={ICON.clock} className="h-4 w-4" />
                {mod.duration}
              </span>
              <span className="text-slate-600" aria-hidden>|</span>
              <span className="inline-flex items-center gap-1.5">
                <Icon d={ICON.flask} className="h-4 w-4" />
                {labs.length} hands-on labs
              </span>
            </span>
          </span>
          <span className={`text-slate-600 transition-transform ${open ? "rotate-180" : ""}`}>
            <Icon d={ICON.chevron} />
          </span>
        </button>
      </h3>

      {open ? (
        <div id={panelId} className="border-t border-slate-200 px-4 pb-5 pt-4 sm:px-5">
          <p className="text-[15px] leading-relaxed text-slate-700">{mod.summary}</p>

          <div className="mt-5 grid gap-6 md:grid-cols-2 md:divide-x md:divide-slate-200">
            <div>
              <p className="flex items-center gap-2 text-[15px] font-bold text-slate-900">
                <span className="text-blue-700">
                  <Icon d={ICON.target} />
                </span>
                What you&apos;ll learn
              </p>
              <ul className="mt-2.5 space-y-1.5">
                {mod.sections.map((s) => (
                  <li key={s.title} className="flex gap-2 text-[14.5px] leading-snug text-slate-700">
                    <span className="mt-0.5 text-blue-700">
                      <Icon d={ICON.check} className="h-4 w-4" />
                    </span>
                    {s.title}
                  </li>
                ))}
              </ul>
            </div>
            <div className="md:pl-6">
              <p className="flex items-center gap-2 text-[15px] font-bold text-slate-900">
                <span className="text-blue-700">
                  <Icon d={ICON.flask} />
                </span>
                Hands-on labs
              </p>
              <ul className="mt-2.5 list-disc space-y-1.5 pl-5 marker:text-blue-700">
                {labs.map((s) => (
                  <li key={s.title} className="text-[14.5px] leading-snug text-slate-700">
                    {s.items[0]}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-5">
            <p className="flex items-center gap-2 text-[15px] font-bold text-slate-900">
              <span className="text-blue-700">
                <Icon d={ICON.layers} />
              </span>
              Tech stack
            </p>
            <ul className="mt-2.5 flex flex-wrap gap-2">
              {[...mod.tools]
                .sort((x, y) => Number(!!TOOL_LOGOS[y]) - Number(!!TOOL_LOGOS[x]))
                .slice(0, 12)
                .map((tool) => (
                  <ToolChip key={tool} tool={tool} />
                ))}
            </ul>
          </div>

          {mod.cloud ? (
            <div className="mt-5">
              <p className="flex items-center gap-2 text-[15px] font-bold text-slate-900">
                <span className="text-blue-700">
                  <Icon d={ICON.cloud} />
                </span>
                Cloud services
              </p>
              <div className="mt-2.5 grid gap-3 sm:grid-cols-3">
                {CLOUDS.map((c) => (
                  <div key={c.key}>
                    <p className="flex items-center gap-1.5 text-[12px] font-bold uppercase tracking-wider text-slate-600">
                      <span className={`h-2 w-2 rounded-full ${c.dot}`} aria-hidden />
                      {c.label}
                    </p>
                    <ul className="mt-1.5 flex flex-wrap gap-1.5">
                      {mod.cloud![c.key].map((svc) => (
                        <li key={svc} className={`rounded-md border px-2 py-0.5 text-[12.5px] ${c.chip}`}>
                          {svc}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          ) : null}

          <div className="mt-5 flex gap-3 rounded-lg border border-orange-200 bg-orange-50/70 px-4 py-3">
            <span className="mt-0.5 text-blue-700">
              <Icon d={ICON.briefcase} />
            </span>
            <div>
              <p className="text-[15px] font-bold text-slate-900">Real-world build</p>
              <p className="mt-0.5 text-[14.5px] leading-snug text-slate-700">{mod.build}</p>
            </div>
          </div>

          <details className="group mt-4">
            <summary className="inline-flex min-h-11 cursor-pointer list-none items-center gap-1 text-[14px] font-semibold text-blue-700 hover:text-blue-800">
              <span className="group-open:hidden">See every topic in this module</span>
              <span className="hidden group-open:inline">Hide topics</span>
            </summary>
            <div className="mt-2 grid gap-4 border-l-2 border-slate-200 pl-4 sm:grid-cols-2">
              {mod.sections.map((s) => (
                <div key={s.title}>
                  <p className="text-[14px] font-bold text-slate-900">{s.title}</p>
                  <ul className="mt-1 space-y-0.5">
                    {s.items.map((it) => (
                      <li key={it} className="text-[13.5px] leading-snug text-slate-600">
                        {it}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </details>
        </div>
      ) : null}
    </article>
  );
}

/** Dark curriculum: sticky phase roadmap on the left, expandable module cards on the right. */
export default function MasterclassPath() {
  const [openIds, setOpenIds] = useState<Set<number>>(() => new Set([1]));
  const [activePhase, setActivePhase] = useState(1);

  useEffect(() => {
    function openLinked() {
      const m = /^#module-(\d+)$/.exec(window.location.hash);
      if (!m) return;
      const n = Number(m[1]);
      setOpenIds((prev) => (prev.has(n) ? prev : new Set([...prev, n])));
      const mod = MLOPS_MASTERCLASS_SYLLABUS.find((x) => x.module === n);
      if (mod) setActivePhase(mod.phase);
    }
    openLinked();
    window.addEventListener("hashchange", openLinked);
    return () => window.removeEventListener("hashchange", openLinked);
  }, []);

  function toggle(n: number) {
    setOpenIds((prev) => {
      const next = new Set(prev);
      if (next.has(n)) next.delete(n);
      else next.add(n);
      return next;
    });
    const mod = MLOPS_MASTERCLASS_SYLLABUS.find((x) => x.module === n);
    if (mod) setActivePhase(mod.phase);
  }

  function goPhase(phase: number) {
    setActivePhase(phase);
    const first = MLOPS_MASTERCLASS_SYLLABUS.find((m) => m.phase === phase);
    if (!first) return;
    setOpenIds((prev) => new Set([...prev, first.module]));
    document.getElementById(`module-${first.module}`)?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  const allOpen = openIds.size === MLOPS_MASTERCLASS_SYLLABUS.length;

  return (
    <div className="grid gap-6 xl:grid-cols-[250px_minmax(0,1fr)]">
      <nav aria-label="Learning journey" className="hidden xl:block">
        <div className="sticky top-24 rounded-2xl border border-slate-200 bg-white p-5">
          <p className="text-[21px] font-extrabold text-slate-900">Learning journey</p>
          <p className="mt-1 text-[13.5px] leading-snug text-slate-600">A hands-on path from DevOps basics to agents in production.</p>
          <ol className="relative mt-5 space-y-2">
            <span className="absolute bottom-6 left-[7px] top-6 w-px bg-slate-200" aria-hidden />
            {MLOPS_PHASES.map((p) => {
              const active = p.phase === activePhase;
              return (
                <li key={p.phase} className="relative pl-6">
                  <span className={`absolute left-0 top-1/2 h-4 w-4 -translate-y-1/2 rounded-full border-2 ${active ? "border-blue-700 bg-blue-700" : "border-slate-300 bg-white"}`} aria-hidden />
                  <button
                    type="button"
                    onClick={() => goPhase(p.phase)}
                    className={`flex w-full items-center gap-3 rounded-xl border px-3 py-2.5 text-left transition-colors ${active ? "border-blue-200 bg-blue-50" : "border-transparent hover:bg-slate-50"}`}
                  >
                    <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full ${active ? "bg-blue-700 text-white" : "bg-slate-100 text-slate-600"}`}>
                      <Icon d={PHASE_ICONS[p.phase]} />
                    </span>
                    <span>
                      <span className="block text-[12.5px] text-slate-600">Phase {p.phase}</span>
                      <span className="block text-[14.5px] font-bold leading-snug text-slate-900">{p.label}</span>
                      <span className="block text-[12.5px] text-slate-600">({p.weeks})</span>
                    </span>
                  </button>
                </li>
              );
            })}
          </ol>
        </div>
      </nav>

      <div className="min-w-0">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 className="text-[28px] font-extrabold text-slate-900 sm:text-[32px]">
              Course <span className="bg-gradient-to-r from-blue-700 to-blue-500 bg-clip-text text-transparent">curriculum</span>
            </h2>
            <p className="mt-1 text-[15px] text-slate-600">
              {MLOPS_MASTERCLASS_SYLLABUS.length} modules · {MLOPS_PHASES.length} phases · checked against 21 real 2026 job posts
            </p>
          </div>
          <div className="inline-flex rounded-lg border border-slate-300 p-0.5 text-[14px] font-semibold">
            <button
              type="button"
              onClick={() => setOpenIds(new Set(MLOPS_MASTERCLASS_SYLLABUS.map((m) => m.module)))}
              className={`min-h-10 rounded-md px-3.5 ${allOpen ? "bg-slate-900 text-white" : "text-slate-700 hover:text-slate-900"}`}
            >
              Expand all
            </button>
            <button
              type="button"
              onClick={() => setOpenIds(new Set())}
              className={`min-h-10 rounded-md px-3.5 ${openIds.size === 0 ? "bg-slate-900 text-white" : "text-slate-700 hover:text-slate-900"}`}
            >
              Collapse all
            </button>
          </div>
        </div>

        <ul className="mt-4 flex gap-2 overflow-x-auto pb-1 xl:hidden" aria-label="Phases">
          {MLOPS_PHASES.map((p) => (
            <li key={p.phase} className="shrink-0">
              <button
                type="button"
                onClick={() => goPhase(p.phase)}
                className={`min-h-11 rounded-full border px-3.5 text-[13px] font-semibold ${p.phase === activePhase ? "border-blue-700 bg-blue-700 text-white" : "border-slate-300 bg-white text-slate-700"}`}
              >
                {p.phase}. {p.label} · {p.weeks}
              </button>
            </li>
          ))}
        </ul>

        <div className="mt-4 space-y-3">
          {MLOPS_MASTERCLASS_SYLLABUS.map((mod) => (
            <ModuleCard key={mod.module} mod={mod} open={openIds.has(mod.module)} onToggle={() => toggle(mod.module)} />
          ))}
        </div>

        <div className="mt-8 overflow-hidden rounded-xl border border-slate-200 bg-white">
          <div className="border-b border-slate-200 px-5 py-4">
            <h3 className="text-[19px] font-bold text-slate-900">One job, three clouds</h3>
            <p className="mt-1 text-[14px] text-slate-600">Learn the idea once, use it on any cloud. Service names checked December 2026.</p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[620px] text-left text-[13.5px]">
              <thead>
                <tr className="text-[12px] font-bold uppercase tracking-wider text-slate-600">
                  <th className="px-5 py-3">What you need</th>
                  {CLOUDS.map((c) => (
                    <th key={c.key} className="px-4 py-3">
                      <span className="inline-flex items-center gap-1.5">
                        <span className={`h-2 w-2 rounded-full ${c.dot}`} aria-hidden />
                        {c.label}
                      </span>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {CLOUD_AI_SERVICE_MAP.map((row, i) => (
                  <tr key={row.job} className={i % 2 ? "bg-slate-50" : ""}>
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
      </div>
    </div>
  );
}
