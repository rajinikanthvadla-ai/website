"use client";

import { useEffect, useState } from "react";
import type { MasterclassModule } from "@/lib/masterclass-syllabus";
import { MLOPS_MASTERCLASS_SYLLABUS } from "@/lib/masterclass-syllabus";

type Props = {
  modules?: MasterclassModule[];
  variant?: "compact" | "accordion" | "rail";
};

function ModuleAccordion({
  mod,
  open,
  onToggle,
}: {
  mod: MasterclassModule;
  open: boolean;
  onToggle: () => void;
}) {
  const labCount = mod.sections.filter((s) => s.lab).length;

  return (
    <div
      id={`module-${mod.module}`}
      className="border border-slate-200 rounded-lg bg-white overflow-hidden scroll-mt-28"
    >
      <button
        type="button"
        onClick={onToggle}
        className="w-full flex items-start gap-4 p-5 sm:p-6 text-left hover:bg-slate-50 transition-colors"
        aria-expanded={open}
      >
        <span className="w-10 h-10 shrink-0 rounded-lg bg-teal-700 text-white flex items-center justify-center text-sm font-bold">
          {mod.module}
        </span>
        <span className="flex-1 min-w-0">
          <span className="text-xs font-bold text-orange-600 uppercase tracking-wide">{mod.duration}</span>
          <span className="block font-display font-bold text-slate-900 text-xl mt-1 leading-snug">{mod.title}</span>
          <span className="block text-base text-slate-600 mt-1.5 leading-[1.6]">{mod.summary}</span>
          {!open && (
            <span className="inline-block mt-3 text-xs text-slate-400">
              {mod.sections.length} topics{labCount > 0 ? ` · ${labCount} labs` : ""}
            </span>
          )}
        </span>
        <span
          className="text-slate-400 text-xl shrink-0 mt-1 transition-transform"
          style={{ transform: open ? "rotate(45deg)" : undefined }}
        >
          +
        </span>
      </button>

      {open && (
        <div className="px-5 sm:px-6 pb-6 pt-0 border-t border-slate-100">
          <div className="space-y-5 mt-5">
            {mod.sections.map((section) => (
              <div key={section.title}>
                <h4 className="text-base font-semibold text-slate-900 mb-2 flex items-center gap-2 flex-wrap">
                  {section.title}
                  {section.lab && (
                    <span className="text-[10px] font-bold uppercase tracking-wide bg-orange-500 text-white px-2 py-0.5 rounded">
                      Lab
                    </span>
                  )}
                </h4>
                <ul className="space-y-1.5">
                  {section.items.map((item) => (
                    <li key={item} className="text-base text-slate-700 flex items-start gap-2 leading-[1.6]">
                      <span className="text-teal-600 shrink-0 mt-0.5">·</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

function ModuleCompact({ mod }: { mod: MasterclassModule }) {
  const preview = mod.sections.slice(0, 4);

  return (
    <div className="panel p-6 bg-white h-full">
      <div className="flex items-start gap-4 mb-4">
        <span className="w-10 h-10 shrink-0 rounded-lg bg-teal-700 text-white flex items-center justify-center text-sm font-bold">
          {mod.module}
        </span>
        <div>
          <span className="text-xs font-bold text-orange-600">{mod.duration}</span>
          <h3 className="font-display font-bold text-slate-900 text-xl leading-snug mt-1">{mod.title}</h3>
        </div>
      </div>
      <p className="text-base text-slate-600 mb-4 leading-[1.6]">{mod.summary}</p>
      <ul className="space-y-1.5">
        {preview.map((s) => (
          <li key={s.title} className="text-base text-slate-700 flex items-center gap-2">
            <span className="text-teal-600 font-bold shrink-0">·</span>
            <span className="truncate">{s.title}</span>
            {s.lab && <span className="text-[9px] font-bold text-orange-600 uppercase shrink-0">Lab</span>}
          </li>
        ))}
      </ul>
      {mod.sections.length > 4 && (
        <p className="text-xs text-slate-400 mt-3">+{mod.sections.length - 4} more topics</p>
      )}
    </div>
  );
}

export default function MasterclassSyllabus({ modules = MLOPS_MASTERCLASS_SYLLABUS, variant = "accordion" }: Props) {
  const [active, setActive] = useState(modules[0]?.module ?? 1);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const hash = window.location.hash.replace("#module-", "");
    const n = Number(hash);
    if (n && modules.some((m) => m.module === n)) setActive(n);
  }, [modules]);

  if (variant === "compact") {
    return (
      <div className="grid md:grid-cols-2 gap-4">
        {modules.map((mod) => (
          <ModuleCompact key={mod.module} mod={mod} />
        ))}
      </div>
    );
  }

  if (variant === "rail") {
    return (
      <div className="syllabus-rail-layout">
        <nav className="syllabus-module-nav" aria-label="Modules">
          <p className="px-2 py-1 text-[10px] font-bold uppercase tracking-wide text-slate-400">Modules</p>
          {modules.map((mod) => (
            <button
              key={mod.module}
              type="button"
              className={active === mod.module ? "is-active" : ""}
              onClick={() => {
                setActive(mod.module);
                document.getElementById(`module-${mod.module}`)?.scrollIntoView({ behavior: "smooth", block: "start" });
              }}
            >
              {mod.module}. {mod.title}
            </button>
          ))}
        </nav>
        <div className="space-y-3">
          {modules.map((mod) => (
            <ModuleAccordion
              key={mod.module}
              mod={mod}
              open={active === mod.module}
              onToggle={() => setActive(active === mod.module ? -1 : mod.module)}
            />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-3 max-w-4xl mx-auto">
      {modules.map((mod) => (
        <ModuleAccordion
          key={mod.module}
          mod={mod}
          open={active === mod.module}
          onToggle={() => setActive(active === mod.module ? -1 : mod.module)}
        />
      ))}
    </div>
  );
}
