"use client";

import { useEffect, useState } from "react";
import {
  CLOUD_AI_SERVICE_MAP,
  MLOPS_MASTERCLASS_SYLLABUS,
  MLOPS_PHASES,
  type MasterclassModule,
} from "@/lib/masterclass-syllabus";

const CLOUDS = [
  { key: "aws", label: "AWS", dot: "bg-amber-400", chip: "border-amber-400/30 bg-amber-400/10 text-amber-100" },
  { key: "azure", label: "Azure", dot: "bg-sky-400", chip: "border-sky-400/30 bg-sky-400/10 text-sky-100" },
  { key: "gcp", label: "Google Cloud", dot: "bg-emerald-400", chip: "border-emerald-400/30 bg-emerald-400/10 text-emerald-100" },
] as const;

const CHIP_COLORS = ["bg-violet-500", "bg-sky-500", "bg-emerald-500", "bg-amber-500", "bg-rose-500", "bg-indigo-500", "bg-teal-500"];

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

function ModuleCard({ mod, open, onToggle }: { mod: MasterclassModule; open: boolean; onToggle: () => void }) {
  const labs = mod.sections.filter((s) => s.lab);
  const panelId = `mc-panel-${mod.module}`;

  return (
    <article id={`module-${mod.module}`} className={`scroll-mt-28 rounded-xl border transition-colors ${open ? "border-violet-400/50 bg-[#17142e]" : "border-white/10 bg-[#120f24] hover:border-white/20"}`}>
      <h3 className="m-0">
        <button type="button" onClick={onToggle} aria-expanded={open} aria-controls={panelId} className="flex w-full items-center gap-4 px-4 py-4 text-left sm:px-5">
          <span className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-lg text-lg font-extrabold ${open ? "bg-violet-600 text-white" : "bg-white/10 text-white"}`}>
            {pad(mod.module)}
          </span>
          <span className="min-w-0 flex-1">
            <span className="block text-[17px] font-bold leading-snug text-white sm:text-[18px]">
              Module {mod.module}: {mod.title}
            </span>
            <span className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-0.5 text-[13px] text-slate-300">
              <span className="inline-flex items-center gap-1.5">
                <Icon d={ICON.clock} className="h-4 w-4" />
                {mod.duration}
              </span>
              <span>{labs.length} hands-on labs</span>
            </span>
          </span>
          <span className={`text-slate-300 transition-transform ${open ? "rotate-180" : ""}`}>
            <Icon d={ICON.chevron} />
          </span>
        </button>
      </h3>

      {open ? (
        <div id={panelId} className="border-t border-white/10 px-4 pb-5 pt-4 sm:px-5">
          <p className="text-[15px] leading-relaxed text-slate-200">{mod.summary}</p>

          <div className="mt-5 grid gap-6 md:grid-cols-2 md:divide-x md:divide-white/10">
            <div>
              <p className="flex items-center gap-2 text-[15px] font-bold text-white">
                <span className="text-violet-300">
                  <Icon d={ICON.target} />
                </span>
                What you&apos;ll learn
              </p>
              <ul className="mt-2.5 space-y-1.5">
                {mod.sections.map((s) => (
                  <li key={s.title} className="flex gap-2 text-[14.5px] leading-snug text-slate-200">
                    <span className="mt-0.5 text-violet-300">
                      <Icon d={ICON.check} className="h-4 w-4" />
                    </span>
                    {s.title}
                  </li>
                ))}
              </ul>
            </div>
            <div className="md:pl-6">
              <p className="flex items-center gap-2 text-[15px] font-bold text-white">
                <span className="text-violet-300">
                  <Icon d={ICON.flask} />
                </span>
                Hands-on labs
              </p>
              <ul className="mt-2.5 list-disc space-y-1.5 pl-5 marker:text-violet-300">
                {labs.map((s) => (
                  <li key={s.title} className="text-[14.5px] leading-snug text-slate-200">
                    {s.items[0]}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-5">
            <p className="flex items-center gap-2 text-[15px] font-bold text-white">
              <span className="text-violet-300">
                <Icon d={ICON.layers} />
              </span>
              Tech stack
            </p>
            <ul className="mt-2.5 flex flex-wrap gap-2">
              {mod.tools.slice(0, 10).map((tool, i) => (
                <li key={tool} className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-white/5 px-2.5 py-1.5 text-[13.5px] font-medium text-slate-100">
                  <span className={`flex h-5 w-5 items-center justify-center rounded text-[10px] font-bold text-white ${CHIP_COLORS[i % CHIP_COLORS.length]}`} aria-hidden>
                    {tool.replace(/[^A-Za-z0-9]/g, "").slice(0, 2)}
                  </span>
                  {tool}
                </li>
              ))}
            </ul>
          </div>

          {mod.cloud ? (
            <div className="mt-5">
              <p className="flex items-center gap-2 text-[15px] font-bold text-white">
                <span className="text-violet-300">
                  <Icon d={ICON.cloud} />
                </span>
                Cloud services
              </p>
              <div className="mt-2.5 grid gap-3 sm:grid-cols-3">
                {CLOUDS.map((c) => (
                  <div key={c.key}>
                    <p className="flex items-center gap-1.5 text-[12px] font-bold uppercase tracking-wider text-slate-300">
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

          <div className="mt-5 flex gap-3 rounded-lg border border-violet-400/20 bg-violet-500/10 px-4 py-3">
            <span className="mt-0.5 text-violet-300">
              <Icon d={ICON.briefcase} />
            </span>
            <div>
              <p className="text-[15px] font-bold text-white">Real-world build</p>
              <p className="mt-0.5 text-[14.5px] leading-snug text-slate-200">{mod.build}</p>
            </div>
          </div>

          <details className="group mt-4">
            <summary className="inline-flex min-h-11 cursor-pointer list-none items-center gap-1 text-[14px] font-semibold text-violet-300 hover:text-violet-200">
              <span className="group-open:hidden">See every topic in this module</span>
              <span className="hidden group-open:inline">Hide topics</span>
            </summary>
            <div className="mt-2 grid gap-4 border-l-2 border-white/10 pl-4 sm:grid-cols-2">
              {mod.sections.map((s) => (
                <div key={s.title}>
                  <p className="text-[14px] font-bold text-white">{s.title}</p>
                  <ul className="mt-1 space-y-0.5">
                    {s.items.map((it) => (
                      <li key={it} className="text-[13.5px] leading-snug text-slate-300">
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
      <nav aria-label="Learning roadmap" className="hidden xl:block">
        <div className="sticky top-24 rounded-xl border border-white/10 bg-[#120f24] p-4">
          <p className="text-[19px] font-bold text-white">Learning roadmap</p>
          <p className="mt-0.5 text-[13px] text-slate-300">20 weeks · {MLOPS_PHASES.length} phases</p>
          <ol className="relative mt-4 space-y-1">
            <span className="absolute bottom-4 left-[19px] top-4 w-px bg-white/15" aria-hidden />
            {MLOPS_PHASES.map((p) => {
              const active = p.phase === activePhase;
              return (
                <li key={p.phase} className="relative">
                  <button
                    type="button"
                    onClick={() => goPhase(p.phase)}
                    className={`flex w-full items-start gap-3 rounded-lg px-2 py-2.5 text-left transition-colors ${active ? "bg-violet-600/30" : "hover:bg-white/5"}`}
                  >
                    <span className={`relative z-10 flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[12px] font-bold ${active ? "bg-violet-500 text-white" : "bg-[#2a2547] text-slate-200"}`}>
                      {p.phase}
                    </span>
                    <span>
                      <span className="block text-[15px] font-semibold leading-snug text-white">{p.label}</span>
                      <span className="block text-[13px] text-slate-300">{p.weeks}</span>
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
            <h2 className="text-[26px] font-extrabold text-white sm:text-[30px]">Course curriculum</h2>
            <p className="mt-1 text-[15px] text-slate-300">
              {MLOPS_MASTERCLASS_SYLLABUS.length} modules, checked against 21 real 2026 job posts. From DevOps to MLOps, LLMOps and AgentOps.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setOpenIds(allOpen ? new Set() : new Set(MLOPS_MASTERCLASS_SYLLABUS.map((m) => m.module)))}
            className="inline-flex min-h-11 items-center text-[14px] font-semibold text-violet-300 hover:text-violet-200"
          >
            {allOpen ? "Collapse all" : "Expand all"}
          </button>
        </div>

        <ul className="mt-4 flex gap-2 overflow-x-auto pb-1 xl:hidden" aria-label="Phases">
          {MLOPS_PHASES.map((p) => (
            <li key={p.phase} className="shrink-0">
              <button
                type="button"
                onClick={() => goPhase(p.phase)}
                className={`min-h-11 rounded-full border px-3.5 text-[13px] font-semibold ${p.phase === activePhase ? "border-violet-400 bg-violet-600/30 text-white" : "border-white/15 text-slate-200"}`}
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

        <div className="mt-8 overflow-hidden rounded-xl border border-white/10 bg-[#120f24]">
          <div className="border-b border-white/10 px-5 py-4">
            <h3 className="text-[19px] font-bold text-white">One job, three clouds</h3>
            <p className="mt-1 text-[14px] text-slate-300">Learn the idea once, use it on any cloud. Service names checked December 2026.</p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[620px] text-left text-[13.5px]">
              <thead>
                <tr className="text-[12px] font-bold uppercase tracking-wider text-slate-300">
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
                  <tr key={row.job} className={i % 2 ? "bg-white/[0.03]" : ""}>
                    <th scope="row" className="px-5 py-2.5 font-semibold text-white">
                      {row.job}
                    </th>
                    <td className="px-4 py-2.5 text-slate-200">{row.aws}</td>
                    <td className="px-4 py-2.5 text-slate-200">{row.azure}</td>
                    <td className="px-4 py-2.5 text-slate-200">{row.gcp}</td>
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
