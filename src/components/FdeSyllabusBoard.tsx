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
        <p className="text-[15px] text-slate-700 leading-snug">
          <span className="font-semibold text-slate-900">{FDE_MODULES.length} modules</span>
          <span className="text-slate-400"> · </span>
          <span className="font-semibold text-slate-900">{lessonTotal} lessons</span>
          <span className="text-slate-400"> · </span>
          {FDE_MODULES.length} labs · recorded · self-paced
        </p>
        <div className="flex items-center gap-2.5 text-[13px] font-semibold">
          <button type="button" onClick={expandAll} className="inline-flex min-h-11 items-center px-1 text-blue-700 hover:underline">
            Expand all sections
          </button>
          <span className="text-slate-300" aria-hidden>
            |
          </span>
          <button type="button" onClick={collapseAll} className="inline-flex min-h-11 items-center px-1 text-blue-700 hover:underline">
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
                  className="w-full flex items-center gap-3 px-4 py-3.5 text-left bg-slate-50 hover:bg-slate-100 transition-colors"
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
                    <span className="text-[17px] md:text-[18px] font-bold text-slate-900 leading-snug">
                      Module {mod.module}: {mod.title}
                    </span>
                    <span className="text-[14px] text-slate-500 shrink-0">
                      {mod.duration} · {mod.lessons.length} lessons
                    </span>
                  </span>
                </button>
              </h3>

              {open ? (
                <ul id={panelId} className="m-0 p-0 list-none border-t border-slate-200">
                  {mod.lessons.map((lesson) => {
                    const key = `${mod.module}:${lesson}`;
                    return (
                      <li key={key} className="border-b border-slate-100 last:border-b-0">
                        <div className="w-full flex items-start gap-3 px-4 py-3 pl-10 text-left">
                          <span
                            className="mt-1 h-3.5 w-3.5 shrink-0 rounded-[2px] border border-slate-400 bg-white"
                            aria-hidden
                          />
                          <span className="flex-1 min-w-0">
                            <span className="flex items-baseline justify-between gap-3">
                              <span className="text-[16px] font-medium text-slate-800 leading-[1.5] text-left">
                                {lesson}
                              </span>
                              <span className="text-[12px] font-semibold uppercase tracking-wide text-slate-500 shrink-0">
                                Video
                              </span>
                            </span>
                          </span>
                        </div>
                      </li>
                    );
                  })}
                  <li className="grid sm:grid-cols-2 gap-px bg-slate-200 border-t border-slate-200">
                    <div className="px-4 py-3 pl-10 bg-white">
                      <p className="text-[12px] font-bold uppercase tracking-wide text-blue-700 mb-0.5">Hands-on lab</p>
                      <p className="text-[15px] text-slate-800 leading-[1.55]">{mod.lab}</p>
                    </div>
                    <div className="px-4 py-3 pl-10 sm:pl-4 bg-orange-50/60">
                      <p className="text-[12px] font-bold uppercase tracking-wide text-orange-700 mb-0.5">You ship</p>
                      <p className="text-[15px] font-semibold text-slate-900 leading-[1.55]">{mod.output}</p>
                    </div>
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
