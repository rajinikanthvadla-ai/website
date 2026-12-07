"use client";

import { useMemo, useState } from "react";
import { FDE_MODULES } from "@/lib/fde-course-content";

/**
 * Premium Udemy-style curriculum for the recorded FDE course.
 */
export default function FdeSyllabusBoard() {
  const lessonTotal = useMemo(
    () => FDE_MODULES.reduce((n, m) => n + m.lessons.length, 0),
    [],
  );
  const [openIds, setOpenIds] = useState<Set<number>>(() => new Set([1]));
  const [expandedLesson, setExpandedLesson] = useState<string | null>(null);

  function toggleModule(id: number) {
    setOpenIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }

  function expandAll() {
    setOpenIds(new Set(FDE_MODULES.map((m) => m.module)));
  }

  function collapseAll() {
    setOpenIds(new Set());
  }

  return (
    <div className="border border-slate-300 bg-white overflow-hidden font-sans">
      <div className="flex flex-wrap items-center justify-between gap-2 px-3.5 py-2.5 border-b border-slate-300 bg-slate-50">
        <p className="text-[13px] text-slate-700 leading-none">
          <span className="font-semibold text-slate-900">{FDE_MODULES.length} sections</span>
          <span className="text-slate-400"> · </span>
          <span className="font-semibold text-slate-900">{lessonTotal} lectures</span>
          <span className="text-slate-400"> · </span>
          recorded · self-paced
        </p>
        <div className="flex items-center gap-2.5 text-[12px] font-semibold">
          <button type="button" onClick={expandAll} className="text-blue-700 hover:underline">
            Expand all sections
          </button>
          <span className="text-slate-300" aria-hidden>
            |
          </span>
          <button type="button" onClick={collapseAll} className="text-blue-700 hover:underline">
            Collapse all
          </button>
        </div>
      </div>

      <div className="divide-y divide-slate-200" role="list">
        {FDE_MODULES.map((mod) => {
          const open = openIds.has(mod.module);
          const panelId = `fde-mod-${mod.module}`;
          return (
            <section key={mod.module} className="bg-white" role="listitem">
              <h3 className="m-0 font-sans">
                <button
                  type="button"
                  aria-expanded={open}
                  aria-controls={panelId}
                  onClick={() => toggleModule(mod.module)}
                  className="w-full flex items-center gap-2.5 px-3.5 py-2.5 text-left bg-slate-50 hover:bg-slate-100 transition-colors"
                >
                  <span
                    className={`inline-flex h-4 w-4 shrink-0 items-center justify-center text-slate-700 text-sm leading-none transition-transform ${
                      open ? "rotate-90" : ""
                    }`}
                    aria-hidden
                  >
                    ›
                  </span>
                  <span className="flex-1 min-w-0 flex flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5">
                    <span className="text-[13px] font-bold text-slate-900 leading-snug">
                      Section {mod.module}: {mod.title}
                    </span>
                    <span className="text-[11px] text-slate-500 shrink-0">
                      {mod.duration} · {mod.lessons.length} lectures
                    </span>
                  </span>
                </button>
              </h3>

              {open ? (
                <ul id={panelId} className="m-0 p-0 list-none border-t border-slate-200">
                  {mod.lessons.map((lesson) => {
                    const key = `${mod.module}:${lesson}`;
                    const isOpen = expandedLesson === key;
                    return (
                      <li key={key} className="border-b border-slate-100 last:border-b-0">
                        <button
                          type="button"
                          onClick={() => setExpandedLesson(isOpen ? null : key)}
                          className="w-full flex items-start gap-2.5 px-3.5 py-2 pl-10 text-left hover:bg-slate-50 transition-colors"
                        >
                          <span
                            className="mt-0.5 h-3.5 w-3.5 shrink-0 rounded-[2px] border border-slate-400 bg-white"
                            aria-hidden
                          />
                          <span className="flex-1 min-w-0">
                            <span className="flex items-baseline justify-between gap-3">
                              <span className="text-[13px] font-medium text-slate-800 leading-snug text-left">
                                {lesson}
                              </span>
                              <span className="text-[10px] font-semibold uppercase tracking-wide text-slate-500 shrink-0">
                                Lecture
                              </span>
                            </span>
                            {isOpen ? (
                              <span className="mt-1.5 block text-left">
                                <span className="inline-flex text-[11px] font-semibold text-orange-700 bg-orange-50 border border-orange-200 px-2 py-0.5">
                                  Module ship: {mod.output}
                                </span>
                              </span>
                            ) : null}
                          </span>
                        </button>
                      </li>
                    );
                  })}
                  <li className="px-3.5 py-2 pl-10 bg-orange-50/50 border-t border-orange-100">
                    <p className="text-[11px] font-bold uppercase tracking-wide text-orange-700 mb-0.5">
                      You ship this module
                    </p>
                    <p className="text-[13px] font-semibold text-slate-900 leading-snug">{mod.output}</p>
                  </li>
                </ul>
              ) : null}
            </section>
          );
        })}
      </div>
    </div>
  );
}
