"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  MLOPS_MASTERCLASS_SYLLABUS,
  MLOPS_PHASES,
} from "@/lib/masterclass-syllabus";

/**
 * Light, scannable curriculum board for the masterclass.
 * Same expand/collapse behavior as FdeSyllabusBoard, softer chrome.
 */
export default function MasterclassPath() {
  const lectureTotal = useMemo(
    () => MLOPS_MASTERCLASS_SYLLABUS.reduce((n, m) => n + m.sections.length, 0),
    [],
  );
  const [openIds, setOpenIds] = useState<Set<number>>(() => new Set());
  const [expandedSection, setExpandedSection] = useState<string | null>(null);

  useEffect(() => {
    function openLinkedModule() {
      const match = /^#module-(\d+)$/.exec(window.location.hash);
      if (!match) return;
      const module = Number(match[1]);
      setOpenIds((previous) => previous.has(module) ? previous : new Set([...previous, module]));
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

  function expandAll() {
    setOpenIds(new Set(MLOPS_MASTERCLASS_SYLLABUS.map((m) => m.module)));
  }

  function collapseAll() {
    setOpenIds(new Set());
  }

  return (
    <div>
      <div className="rounded-lg border border-slate-200 bg-white overflow-hidden font-sans shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-4 border-b border-slate-100 bg-slate-50/80">
          <p className="text-sm text-slate-600 leading-snug">
            <span className="font-semibold text-slate-900">
              {MLOPS_MASTERCLASS_SYLLABUS.length} modules
            </span>
            <span className="text-slate-300"> · </span>
            <span className="font-semibold text-slate-900">{lectureTotal} topics</span>
            <span className="text-slate-300"> · </span>
            {MLOPS_PHASES.length} phases · live cohort
          </p>
          <div className="flex items-center gap-3 text-[13px] font-semibold">
            <button type="button" onClick={expandAll} className="inline-flex min-h-11 items-center px-1 text-blue-700 hover:underline">
              Expand all
            </button>
            <span className="text-slate-200" aria-hidden>
              |
            </span>
            <button type="button" onClick={collapseAll} className="inline-flex min-h-11 items-center px-1 text-blue-700 hover:underline">
              Collapse all
            </button>
          </div>
        </div>

        <div className="divide-y divide-slate-100" role="list">
          {MLOPS_MASTERCLASS_SYLLABUS.map((mod, index) => {
            const open = openIds.has(mod.module);
            const panelId = `mc-mod-${mod.module}`;
            const phaseMeta = MLOPS_PHASES.find((p) => p.phase === mod.phase);
            const prev = index > 0 ? MLOPS_MASTERCLASS_SYLLABUS[index - 1] : null;
            const showPhase = !prev || prev.phase !== mod.phase;

            return (
              <div key={mod.module}>
                {showPhase && phaseMeta ? (
                  <div className="px-5 py-3 bg-blue-50 border-b border-blue-100">
                    <p className="text-[13px] font-bold uppercase tracking-wide text-blue-700 leading-snug">
                      Phase {phaseMeta.phase} · {phaseMeta.label}
                    </p>
                    <p className="mt-0.5 text-[15px] text-slate-600 leading-normal">
                      {phaseMeta.weeks} · {phaseMeta.tagline}
                    </p>
                  </div>
                ) : null}

                <section id={`module-${mod.module}`} className="bg-white scroll-mt-24" role="listitem">
                  <h3 className="m-0 font-sans">
                    <button
                      type="button"
                      aria-expanded={open}
                      aria-controls={panelId}
                      onClick={() => toggleModule(mod.module)}
                      className="w-full flex items-center gap-3 px-5 py-4 text-left hover:bg-slate-50/70 transition-colors"
                    >
                      <span
                        className={`inline-flex h-5 w-5 shrink-0 items-center justify-center rounded border border-slate-200 bg-slate-50 text-slate-500 text-sm leading-none transition-transform ${
                          open ? "rotate-90 border-blue-200 bg-blue-50 text-blue-700" : ""
                        }`}
                        aria-hidden
                      >
                        ›
                      </span>
                      <span className="flex-1 min-w-0 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                        <span className="text-[18px] md:text-[20px] font-bold text-slate-900 leading-snug">
                          <span className="text-blue-700 font-semibold">Module {mod.module}</span>
                          <span className="text-slate-300 mx-1.5">·</span>
                          {mod.title}
                        </span>
                        <span className="text-[14px] text-slate-500 shrink-0">
                          {mod.duration} · {mod.sections.length} topics
                        </span>
                      </span>
                    </button>
                  </h3>

                  {open ? (
                    <div id={panelId} className="pb-2">
                      {mod.summary ? (
                        <p className="mx-5 mb-3 pl-8 text-[16px] text-slate-700 leading-[1.6] border-l-2 border-slate-200">
                          {mod.summary}
                        </p>
                      ) : null}
                      <ul className="m-0 px-2 pb-1 list-none space-y-0.5">
                        {mod.sections.map((section) => {
                          const key = `${mod.module}:${section.title}`;
                          const isOpen = expandedSection === key;
                          return (
                            <li key={key}>
                              <button
                                type="button"
                                onClick={() => setExpandedSection(isOpen ? null : key)}
                                className="w-full flex items-start gap-3 px-3 py-3 pl-8 text-left rounded-lg hover:bg-slate-50 transition-colors"
                              >
                                <span
                                  className={`mt-1 h-2 w-2 shrink-0 rounded-full ${
                                    isOpen ? "bg-orange-500" : "bg-slate-300"
                                  }`}
                                  aria-hidden
                                />
                                <span className="flex-1 min-w-0">
                                  <span className="flex items-baseline justify-between gap-3">
                                    <span className="text-[16px] font-semibold text-slate-800 leading-snug text-left">
                                      {section.title}
                                      {section.lab ? (
                                        <span className="ml-2 inline-flex align-middle rounded bg-orange-500 px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-wide text-white">
                                          Lab
                                        </span>
                                      ) : null}
                                    </span>
                                  </span>
                                  {isOpen ? (
                                    <span className="mt-2.5 block text-left">
                                      <ul className="space-y-1.5 pl-0.5">
                                        {section.items.map((item) => (
                                          <li
                                            key={item}
                                            className="text-[16px] text-slate-700 leading-[1.6] flex gap-2"
                                          >
                                            <span className="text-slate-300 shrink-0" aria-hidden>
                                              ·
                                            </span>
                                            {item}
                                          </li>
                                        ))}
                                      </ul>
                                    </span>
                                  ) : null}
                                </span>
                              </button>
                            </li>
                          );
                        })}
                      </ul>
                      <div className="mx-5 mt-2 mb-3 rounded-lg bg-orange-50 border border-orange-100 px-4 py-3">
                        <p className="text-[13px] font-bold uppercase tracking-wide text-orange-700 mb-1">
                          You build this module
                        </p>
                        <p className="text-[16px] font-semibold text-slate-900 leading-[1.6]">{mod.build}</p>
                      </div>
                    </div>
                  ) : null}
                </section>
              </div>
            );
          })}
        </div>
      </div>

      <p className="mt-6 text-center text-sm text-slate-600">
        Same list with module jump links:{" "}
        <Link href="/syllabus/#masterclass" className="font-semibold text-blue-700 hover:underline">
          Open the full syllabus
        </Link>
      </p>
    </div>
  );
}
