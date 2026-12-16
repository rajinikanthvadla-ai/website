"use client";

import { useEffect, useState, type ReactNode } from "react";
import { TOOL_LOGOS } from "@/lib/tool-logos";
import { CLOUDS } from "@/components/course/clouds";

/** One module (or week) in the shared course curriculum. Every page maps its own syllabus data into this. */
export type CourseModule = {
  n: number;
  title: string;
  /** Optional phase number, matched against `phases`. */
  phase?: number;
  /** Short time label, e.g. "Weeks 1-2" or "~2.5 h". */
  when?: string;
  /** Short count label, e.g. "5 hands-on labs" or "9 lessons". */
  count?: string;
  summary?: string;
  learn: readonly (string | { label: string; href: string })[];
  labs?: readonly string[];
  tools?: readonly string[];
  cloud?: {
    aws: readonly string[];
    azure: readonly string[];
    gcp: readonly string[];
  };
  build?: { label: string; text: string };
  topics?: readonly { title: string; items: readonly string[] }[];
};

export type CoursePhase = { phase: number; label: string; weeks: string };

type Props = {
  modules: CourseModule[];
  phases?: readonly CoursePhase[];
  /** "Module" or "Week". */
  unit?: string;
  headingLead?: string;
  headingAccent?: string;
  subline: string;
  journeyIntro?: string;
  learnLabel?: string;
  labsLabel?: string;
  /** Extra block under the module list (for example a cloud services table). */
  extra?: ReactNode;
};

const ICON = {
  target:
    "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zm0-4a5 5 0 1 0 0-10 5 5 0 0 0 0 10zm0-4a1 1 0 1 0 0-2 1 1 0 0 0 0 2z",
  flask: "M9 3h6M10 3v6l-5 9a2 2 0 0 0 1.8 3h10.4a2 2 0 0 0 1.8-3l-5-9V3",
  layers: "M12 3 2 8l10 5 10-5-10-5zM2 13l10 5 10-5",
  cloud: "M7 18a5 5 0 1 1 .9-9.9A6 6 0 0 1 19 10a4 4 0 0 1-1 8H7z",
  briefcase: "M3 8h18v12H3zM9 8V5h6v3",
  clock: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 7v5l3 2",
  check: "M5 12l5 5L20 7",
  chevron: "M6 9l6 6 6-6",
};

const PHASE_ICONS = [
  "M5 15c-1 2-1 4-1 4s2 0 4-1m8-12c-4 0-8 3-10 8l3 3c5-2 8-6 8-10 0-.5 0-1-1-1zM9 15l-3-3m9-4a1 1 0 1 0 0-2 1 1 0 0 0 0 2z",
  "M12 3 2 8l10 5 10-5-10-5zM2 13l10 5 10-5M2 17.5l10 5 10-5",
  "M4 5h16v11H8l-4 3V5zM8 9h8M8 12h5",
  "M9 3h6M12 3v3M5 9a3 3 0 0 1 3-3h8a3 3 0 0 1 3 3v6a3 3 0 0 1-3 3H8a3 3 0 0 1-3-3V9zM9 12h.01M15 12h.01M2 12h1M21 12h1",
];

function Icon({ d, className = "h-5 w-5" }: { d: string; className?: string }) {
  return (
    <svg
      className={`${className} shrink-0`}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d={d} />
    </svg>
  );
}

const pad = (n: number) => String(n).padStart(2, "0");

function ToolChip({ tool }: { tool: string }) {
  const logo = TOOL_LOGOS[tool];
  return (
    <li className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-[13.5px] font-medium text-slate-800">
      {logo ? (
        <svg
          viewBox="0 0 24 24"
          className="h-4 w-4 shrink-0"
          fill={`#${logo.hex}`}
          aria-hidden
        >
          <path d={logo.path} />
        </svg>
      ) : (
        <span
          className="h-2 w-2 shrink-0 rounded-full bg-blue-500"
          aria-hidden
        />
      )}
      {tool}
    </li>
  );
}

function Heading({ d, children }: { d: string; children: ReactNode }) {
  return (
    <p className="flex items-center gap-2 text-[15px] font-bold text-slate-900">
      <span className="text-blue-700">
        <Icon d={d} />
      </span>
      {children}
    </p>
  );
}

function ModuleCard({
  mod,
  unit,
  phaseLabel,
  open,
  onToggle,
  learnLabel,
  labsLabel,
}: {
  mod: CourseModule;
  unit: string;
  phaseLabel?: string;
  open: boolean;
  onToggle: () => void;
  learnLabel: string;
  labsLabel: string;
}) {
  const panelId = `course-panel-${mod.n}`;
  const labs = mod.labs ?? [];
  return (
    <article
      id={`module-${mod.n}`}
      className={`scroll-mt-28 rounded-xl border bg-white transition-colors ${open ? "border-blue-600 shadow-[0_14px_36px_rgba(15,23,42,0.10)]" : "border-slate-200 shadow-[0_1px_2px_rgba(15,23,42,0.04)] hover:border-blue-300"}`}
    >
      <h3 className="m-0">
        <button
          type="button"
          onClick={onToggle}
          aria-expanded={open}
          aria-controls={panelId}
          className="flex w-full items-center gap-4 px-4 py-4 text-left sm:px-5"
        >
          <span
            className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-lg text-lg font-extrabold ${open ? "bg-gradient-to-br from-blue-600 to-blue-800 text-white" : "bg-blue-50 text-blue-700"}`}
          >
            {pad(mod.n)}
          </span>
          <span className="min-w-0 flex-1">
            {open && phaseLabel ? (
              <span className="block text-[12px] font-semibold text-blue-700">
                {phaseLabel}
              </span>
            ) : null}
            <span className="block text-[17px] font-bold leading-snug text-slate-900 sm:text-[18px]">
              {unit} {mod.n}: {mod.title}
            </span>
            {mod.when || mod.count ? (
              <span className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[13px] text-slate-600">
                {mod.when ? (
                  <span className="inline-flex items-center gap-1.5">
                    <Icon d={ICON.clock} className="h-4 w-4" />
                    {mod.when}
                  </span>
                ) : null}
                {mod.when && mod.count ? (
                  <span className="text-slate-300" aria-hidden>
                    |
                  </span>
                ) : null}
                {mod.count ? (
                  <span className="inline-flex items-center gap-1.5">
                    <Icon d={ICON.flask} className="h-4 w-4" />
                    {mod.count}
                  </span>
                ) : null}
              </span>
            ) : null}
          </span>
          <span
            className={`text-slate-600 transition-transform ${open ? "rotate-180" : ""}`}
          >
            <Icon d={ICON.chevron} />
          </span>
        </button>
      </h3>

      {open ? (
        <div
          id={panelId}
          className="border-t border-slate-200 px-4 pb-5 pt-4 sm:px-5"
        >
          {mod.summary ? (
            <p className="text-[15px] leading-relaxed text-slate-700">
              {mod.summary}
            </p>
          ) : null}

          <div
            className={`grid gap-6 ${mod.summary ? "mt-5" : ""} ${labs.length ? "md:grid-cols-2 md:divide-x md:divide-slate-200" : ""}`}
          >
            <div>
              <Heading d={ICON.target}>{learnLabel}</Heading>
              <ul className="mt-2.5 space-y-1.5">
                {mod.learn.map((item, i) => {
                  const label = typeof item === "string" ? item : item.label;
                  return (
                    <li
                      key={`${i}-${label}`}
                      className="flex gap-2 text-[14.5px] leading-snug text-slate-700"
                    >
                      <span className="mt-0.5 text-blue-700">
                        <Icon d={ICON.check} className="h-4 w-4" />
                      </span>
                      {typeof item === "string" ? (
                        item
                      ) : (
                        <a
                          href={item.href}
                          className="underline decoration-slate-300 underline-offset-2 hover:text-blue-700 hover:decoration-blue-700"
                        >
                          {item.label}
                        </a>
                      )}
                    </li>
                  );
                })}
              </ul>
            </div>
            {labs.length ? (
              <div className="md:pl-6">
                <Heading d={ICON.flask}>{labsLabel}</Heading>
                <ul className="mt-2.5 list-disc space-y-1.5 pl-5 marker:text-blue-700">
                  {labs.map((lab, i) => (
                    <li
                      key={`${i}-${lab}`}
                      className="text-[14.5px] leading-snug text-slate-700"
                    >
                      {lab}
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
          </div>

          {mod.tools?.length ? (
            <div className="mt-5">
              <Heading d={ICON.layers}>Tech stack</Heading>
              <ul className="mt-2.5 flex flex-wrap gap-2">
                {[...mod.tools]
                  .sort(
                    (x, y) => Number(!!TOOL_LOGOS[y]) - Number(!!TOOL_LOGOS[x]),
                  )
                  .slice(0, 12)
                  .map((tool) => (
                    <ToolChip key={tool} tool={tool} />
                  ))}
              </ul>
            </div>
          ) : null}

          {mod.cloud ? (
            <div className="mt-5">
              <Heading d={ICON.cloud}>Cloud services</Heading>
              <div className="mt-2.5 grid gap-3 sm:grid-cols-3">
                {CLOUDS.map((c) => (
                  <div key={c.key}>
                    <p className="flex items-center gap-1.5 text-[12px] font-bold uppercase tracking-wider text-slate-600">
                      <span
                        className={`h-2 w-2 rounded-full ${c.dot}`}
                        aria-hidden
                      />
                      {c.label}
                    </p>
                    <ul className="mt-1.5 flex flex-wrap gap-1.5">
                      {mod.cloud![c.key].map((svc) => (
                        <li
                          key={svc}
                          className={`rounded-md border px-2 py-0.5 text-[12.5px] ${c.chip}`}
                        >
                          {svc}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          ) : null}

          {mod.build ? (
            <div className="mt-5 flex gap-3 rounded-lg border border-orange-200 bg-orange-50/70 px-4 py-3">
              <span className="mt-0.5 text-orange-700">
                <Icon d={ICON.briefcase} />
              </span>
              <div>
                <p className="text-[15px] font-bold text-slate-900">
                  {mod.build.label}
                </p>
                <p className="mt-0.5 text-[14.5px] leading-snug text-slate-700">
                  {mod.build.text}
                </p>
              </div>
            </div>
          ) : null}

          {mod.topics?.length ? (
            <details className="group mt-4">
              <summary className="inline-flex min-h-11 cursor-pointer list-none items-center gap-1 text-[14px] font-semibold text-blue-700 hover:text-blue-800">
                <span className="group-open:hidden">
                  See every topic in this {unit.toLowerCase()}
                </span>
                <span className="hidden group-open:inline">Hide topics</span>
              </summary>
              <div className="mt-2 grid gap-4 border-l-2 border-slate-200 pl-4 sm:grid-cols-2">
                {mod.topics.map((s) => (
                  <div key={s.title}>
                    <p className="text-[14px] font-bold text-slate-900">
                      {s.title}
                    </p>
                    <ul className="mt-1 space-y-0.5">
                      {s.items.map((it) => (
                        <li
                          key={it}
                          className="text-[13.5px] leading-snug text-slate-600"
                        >
                          {it}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </details>
          ) : null}
        </div>
      ) : null}
    </article>
  );
}

/** Shared curriculum: optional phase journey on the left, expandable module cards on the right. */
export default function CourseCurriculum({
  modules,
  phases,
  unit = "Module",
  headingLead = "Course",
  headingAccent = "curriculum",
  subline,
  journeyIntro,
  learnLabel = "What you'll learn",
  labsLabel = "Hands-on labs",
  extra,
}: Props) {
  const first = modules[0]?.n ?? 1;
  const [term, search] = useState("");
  const matches = modules.filter((m) =>
    JSON.stringify(m).toLowerCase().includes(term.trim().toLowerCase()),
  );
  const [openIds, setOpenIds] = useState<Set<number>>(() => new Set([first]));
  const [activePhase, setActivePhase] = useState(modules[0]?.phase ?? 1);
  const hasPhases = Boolean(phases && phases.length > 1);

  useEffect(() => {
    function openLinked() {
      search("");
      const m = /^#module-(\d+)$/.exec(window.location.hash);
      if (!m) return;
      const n = Number(m[1]);
      setOpenIds((prev) => (prev.has(n) ? prev : new Set([...prev, n])));
      const mod = modules.find((x) => x.n === n);
      if (mod?.phase) setActivePhase(mod.phase);
    }
    openLinked();
    window.addEventListener("hashchange", openLinked);
    return () => window.removeEventListener("hashchange", openLinked);
  }, [modules]);

  function toggle(n: number) {
    setOpenIds((prev) => {
      const next = new Set(prev);
      if (next.has(n)) next.delete(n);
      else next.add(n);
      return next;
    });
    const mod = modules.find((x) => x.n === n);
    if (mod?.phase) setActivePhase(mod.phase);
  }

  function goPhase(phase: number) {
    search("");
    setActivePhase(phase);
    const target = modules.find((m) => m.phase === phase);
    if (!target) return;
    setOpenIds((prev) => new Set([...prev, target.n]));
    document
      .getElementById(`module-${target.n}`)
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  const allOpen = openIds.size === modules.length;
  const phaseLabel = (mod: CourseModule) => {
    const p = phases?.find((x) => x.phase === mod.phase);
    return p ? `Phase ${p.phase}: ${p.label}` : undefined;
  };

  return (
    <div
      className={`grid gap-6 ${hasPhases ? "xl:grid-cols-[250px_minmax(0,1fr)]" : ""}`}
    >
      {hasPhases ? (
        <nav aria-label="Learning journey" className="hidden xl:block">
          <div className="sticky top-24 rounded-2xl border border-slate-200 bg-white p-5">
            <p className="text-[21px] font-extrabold text-slate-900">
              Learning journey
            </p>
            {journeyIntro ? (
              <p className="mt-1 text-[13.5px] leading-snug text-slate-600">
                {journeyIntro}
              </p>
            ) : null}
            <ol className="relative mt-5 space-y-2">
              <span
                className="absolute bottom-6 left-[7px] top-6 w-px bg-slate-200"
                aria-hidden
              />
              {phases!.map((p, i) => {
                const active = p.phase === activePhase;
                return (
                  <li key={p.phase} className="relative pl-6">
                    <span
                      className={`absolute left-0 top-1/2 h-4 w-4 -translate-y-1/2 rounded-full border-2 ${active ? "border-blue-700 bg-blue-700" : "border-slate-300 bg-white"}`}
                      aria-hidden
                    />
                    <button
                      type="button"
                      onClick={() => goPhase(p.phase)}
                      className={`flex w-full items-center gap-3 rounded-xl border px-3 py-2.5 text-left transition-colors ${active ? "border-blue-200 bg-blue-50" : "border-transparent hover:bg-slate-50"}`}
                    >
                      <span
                        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full ${active ? "bg-blue-700 text-white" : "bg-slate-100 text-slate-600"}`}
                      >
                        <Icon d={PHASE_ICONS[i % PHASE_ICONS.length]} />
                      </span>
                      <span>
                        <span className="block text-[12.5px] text-slate-600">
                          Phase {p.phase}
                        </span>
                        <span className="block text-[14.5px] font-bold leading-snug text-slate-900">
                          {p.label}
                        </span>
                        <span className="block text-[12.5px] text-slate-600">
                          ({p.weeks})
                        </span>
                      </span>
                    </button>
                  </li>
                );
              })}
            </ol>
          </div>
        </nav>
      ) : null}

      <div className="min-w-0">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 className="text-[28px] font-extrabold text-slate-900 sm:text-[32px]">
              {headingLead}{" "}
              <span className="bg-gradient-to-r from-blue-700 to-blue-500 bg-clip-text text-transparent">
                {headingAccent}
              </span>
            </h2>
            <p className="mt-1 text-[15px] text-slate-600">{subline}</p>
          </div>
          <div className="inline-flex rounded-lg border border-slate-300 bg-white p-0.5 text-[14px] font-semibold">
            <button
              type="button"
              onClick={() => setOpenIds(new Set(modules.map((m) => m.n)))}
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

        {hasPhases ? (
          <ul
            className="mt-4 flex gap-2 overflow-x-auto pb-1 xl:hidden"
            aria-label="Phases"
          >
            {phases!.map((p) => (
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
        ) : null}

        <div className="study">
          <label>
            Find a topic or tool
            <input
              type="search"
              placeholder="Search lessons and labs"
              value={term}
              onChange={(e) => search(e.target.value)}
            />
          </label>
          <span aria-live="polite">
            {matches.length} of {modules.length} units
          </span>
        </div>
        {!matches.length && (
          <button onClick={() => search("")}>No matches. Clear search</button>
        )}
        <div className="mt-4 space-y-3 lessons">
          {matches.map((mod) => (
            <ModuleCard
              key={mod.n}
              mod={mod}
              unit={unit}
              phaseLabel={phaseLabel(mod)}
              open={openIds.has(mod.n)}
              onToggle={() => toggle(mod.n)}
              learnLabel={learnLabel}
              labsLabel={labsLabel}
            />
          ))}
        </div>

        {extra}
      </div>
    </div>
  );
}
