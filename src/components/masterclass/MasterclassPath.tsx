"use client";

import { useEffect, useMemo, useState } from "react";
import {
  MLOPS_MASTERCLASS_SYLLABUS,
  MLOPS_PHASES,
} from "@/lib/masterclass-syllabus";

const PHASE_STYLE: Record<number, { card: string; badge: string; dot: string }> = {
  1: { card: "border-blue-200 bg-blue-50/60", badge: "bg-blue-700", dot: "text-blue-700" },
  2: { card: "border-teal-200 bg-teal-50/60", badge: "bg-teal-700", dot: "text-teal-700" },
  3: { card: "border-orange-200 bg-orange-50/60", badge: "bg-orange-600", dot: "text-orange-700" },
};

/**
 * Curriculum board for the masterclass: a 3-phase roadmap on top, then one row per module
 * with its outcome, what the student builds, the tools, and the topics.
 * Same expand/collapse behavior and chrome family as FdeSyllabusBoard.
 */
export default function MasterclassPath() {
  const labTotal = useMemo(
    () => MLOPS_MASTERCLASS_SYLLABUS.reduce((n, m) => n + m.sections.filter((s) => s.lab).length, 0),
    [],
  );
  const [openIds, setOpenIds] = useState<Set<number>>(() => new Set([1]));

  useEffect(() => {
    function openLinkedModule() {
      const match = /^#module-(\d+)$/.exec(window.location.hash);
      if (!match) return;
      const module = Number(match[1]);
      setOpenIds((previous) => (previous.has(module) ? previous : new Set([...previous, module])));
    }

    openLinkedModule();
    window.addEventListener("hashchange", openLinkedModule);
    return () => window.removeEventListener("hashchange", openLinkedModule);
  }, []);

  function toggleModule(id: number) {
    setOpenIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }

  return (
    <div className="space-y-5">
      {/* Roadmap board: the whole path at a glance */}
      <ol className="grid gap-3 md:grid-cols-3 list-none m-0 p-0" aria-label="Course roadmap">
        {MLOPS_PHASES.map((phase) => {
          const style = PHASE_STYLE[phase.phase];
          const mods = MLOPS_MASTERCLASS_SYLLABUS.filter((m) => m.phase === phase.phase);
          return (
            <li key={phase.phase} className={`rounded-lg border p-4 ${style.card}`}>
              <p className="flex items-center gap-2 text-[13px] font-bold uppercase tracking-wide text-slate-700">
                <span className={`inline-flex h-6 w-6 items-center justify-center rounded-full text-white text-xs ${style.badge}`}>
                  {phase.phase}
                </span>
                {phase.label}
              </p>
              <p className="mt-1 text-[13px] font-semibold text-slate-500">{phase.weeks}</p>
              <p className="mt-1.5 text-[15px] text-slate-700 leading-snug">{phase.tagline}</p>
              <ul className="mt-3 space-y-1 list-none p-0">
                {mods.map((m) => (
                  <li key={m.module}>
                    <a
                      href={`#module-${m.module}`}
                      className="inline-flex min-h-9 items-baseline gap-1.5 text-[14px] font-semibold text-slate-800 hover:text-blue-700 hover:underline"
                    >
                      <span className={style.dot}>{m.module}.</span>
                      {m.title}
                    </a>
                  </li>
                ))}
              </ul>
            </li>
          );
        })}
      </ol>

      <div className="rounded-lg border border-slate-200 bg-white overflow-hidden font-sans shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-4 border-b border-slate-100 bg-slate-50/80">
          <p className="text-sm text-slate-600 leading-snug">
            <span className="font-semibold text-slate-900">{MLOPS_MASTERCLASS_SYLLABUS.length} modules</span>
            <span className="text-slate-300"> · </span>
            <span className="font-semibold text-slate-900">{labTotal} hands-on labs</span>
            <span className="text-slate-300"> · </span>
            20 weeks · live cohort
          </p>
          <div className="flex items-center gap-3 text-[13px] font-semibold">
            <button
              type="button"
              onClick={() => setOpenIds(new Set(MLOPS_MASTERCLASS_SYLLABUS.map((m) => m.module)))}
              className="inline-flex min-h-11 items-center px-1 text-blue-700 hover:underline"
            >
              Expand all
            </button>
            <span className="text-slate-200" aria-hidden>
              |
            </span>
            <button type="button" onClick={() => setOpenIds(new Set())} className="inline-flex min-h-11 items-center px-1 text-blue-700 hover:underline">
              Collapse all
            </button>
          </div>
        </div>

        <div className="divide-y divide-slate-100" role="list">
          {MLOPS_MASTERCLASS_SYLLABUS.map((mod) => {
            const open = openIds.has(mod.module);
            const panelId = `mc-mod-${mod.module}`;
            const style = PHASE_STYLE[mod.phase];
            const labs = mod.sections.filter((s) => s.lab).length;

            return (
              <section key={mod.module} id={`module-${mod.module}`} className="bg-white scroll-mt-24" role="listitem">
                <h3 className="m-0 font-sans">
                  <button
                    type="button"
                    aria-expanded={open}
                    aria-controls={panelId}
                    onClick={() => toggleModule(mod.module)}
                    className="w-full flex items-start gap-3 px-5 py-4 text-left hover:bg-slate-50/70 transition-colors"
                  >
                    <span
                      className={`mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md text-white text-sm font-bold ${style.badge}`}
                      aria-hidden
                    >
                      {mod.module}
                    </span>
                    <span className="flex-1 min-w-0">
                      <span className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-0.5">
                        <span className="text-[18px] md:text-[19px] font-bold text-slate-900 leading-snug">{mod.title}</span>
                        <span className="text-[14px] text-slate-500 shrink-0">
                          {mod.duration}
                          {labs ? ` · ${labs} labs` : ""}
                        </span>
                      </span>
                      <span className="mt-1 block text-[15px] text-slate-600 leading-snug">
                        <span className="font-semibold text-orange-700">You build: </span>
                        {mod.build}
                      </span>
                    </span>
                    <span
                      className={`mt-1.5 text-slate-400 text-lg leading-none transition-transform ${open ? "rotate-90" : ""}`}
                      aria-hidden
                    >
                      ›
                    </span>
                  </button>
                </h3>

                {open ? (
                  <div id={panelId} className="px-5 pb-5 md:pl-16">
                    <div className="rounded-lg bg-slate-50 border border-slate-200 px-4 py-3">
                      <p className="text-[12px] font-bold uppercase tracking-wide text-blue-700 mb-1">After this module you can</p>
                      <p className="text-[16px] text-slate-800 leading-[1.6]">{mod.summary}</p>
                    </div>

                    <div className="mt-4 grid gap-x-6 gap-y-4 sm:grid-cols-2">
                      {mod.sections.map((section) => (
                        <div key={section.title}>
                          <p className="text-[15px] font-bold text-slate-900 leading-snug">
                            {section.title}
                            {section.lab ? (
                              <span className="ml-2 inline-flex align-middle rounded bg-orange-500 px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wide text-white">
                                Lab
                              </span>
                            ) : null}
                          </p>
                          <ul className="mt-1.5 space-y-1 list-none p-0">
                            {section.items.map((item) => (
                              <li key={item} className="flex gap-2 text-[15px] text-slate-700 leading-[1.55]">
                                <span className={`shrink-0 ${style.dot}`} aria-hidden>
                                  ✓
                                </span>
                                {item}
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>

                    <ul className="mt-4 flex flex-wrap gap-1.5 list-none p-0" aria-label={`Tools in module ${mod.module}`}>
                      {mod.tools.map((tool) => (
                        <li key={tool} className="rounded border border-slate-200 bg-white px-2 py-0.5 text-[13px] text-slate-600">
                          {tool}
                        </li>
                      ))}
                    </ul>
                  </div>
                ) : null}
              </section>
            );
          })}
        </div>
      </div>
    </div>
  );
}
