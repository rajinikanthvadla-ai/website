"use client";

import "./edition.css";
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

export default function CourseCurriculum({
  modules,
  phases,
  unit = "Module",
  headingLead = "Course",
  headingAccent = "curriculum",
  subline,
  journeyIntro,
  learnLabel = "Lessons",
  labsLabel = "Hands-on labs",
  extra,
}: Props) {
  const [selected, select] = useState(modules[0]?.n),
    [q, query] = useState(""),
    [tab, setTab] = useState("Lessons");
  const filtered = modules.filter((m) =>
    JSON.stringify(m).toLowerCase().includes(q.toLowerCase().trim()),
  );
  const current = filtered.find((m) => m.n === selected) || filtered[0];
  function choose(n: number, scroll = true) {
    select(n);
    setTab("Lessons");
    if (scroll)
      requestAnimationFrame(() =>
        document
          .getElementById("study-pane")
          ?.scrollIntoView({ block: "start" }),
      );
  }
  useEffect(() => {
    function jump() {
      const id = location.hash.match(/^#module-(\d+)$/);
      if (id && modules.some((m) => m.n === +id[1])) {
        query("");
        choose(+id[1]);
      }
    }
    jump();
    window.addEventListener("hashchange", jump);
    return () => window.removeEventListener("hashchange", jump);
  }, [modules]);
  return (
    <div className="atlas">
      <header>
        <small className="violet">LEARNING PATH</small>
        <h2>
          {headingLead} {headingAccent}
        </h2>
        <p>{subline}</p>
        {journeyIntro && <p>{journeyIntro}</p>}
      </header>
      <div className="atlasDesk">
        <aside>
          <input
            type="search"
            aria-label="Find lessons, labs or tools"
            placeholder="Search lessons, labs or tools"
            value={q}
            onChange={(e) => {
              query(e.target.value);
              setTab("Lessons");
            }}
          />
          <select
            className="edJump"
            aria-label="Go to module"
            value={current?.n ?? ""}
            disabled={!current}
            onChange={(e) => {
              const n = Number(e.target.value);
              history.replaceState(null, "", "#module-" + n);
              choose(n);
            }}
          >
            {!current && <option value="">No matches</option>}
            {filtered.map((m) => (
              <option key={m.n} value={m.n}>
                {pad(m.n)} · {m.title}
              </option>
            ))}
          </select>
          <nav aria-label="Course modules">
            {filtered.map((m, i) => {
              const ph = phases?.find((p) => p.phase === m.phase);
              return (
                <div key={m.n}>
                  {ph && filtered[i - 1]?.phase !== m.phase && (
                    <h4>{ph.label}</h4>
                  )}
                  <button
                    aria-pressed={current?.n === m.n}
                    onClick={() => {
                      history.replaceState(null, "", "#module-" + m.n);
                      choose(m.n);
                    }}
                  >
                    <b>{pad(m.n)}</b>
                    <span>
                      <small>{m.when || unit + " " + m.n}</small>
                      {m.title}
                    </span>
                  </button>
                </div>
              );
            })}
          </nav>
        </aside>
        <div id="study-pane" aria-live="polite">
          {!current && (
            <button onClick={() => query("")}>
              No matches. Show all modules
            </button>
          )}
          {modules.map((m, i) => (
            <article key={m.n} id={"module-" + m.n} hidden={current?.n !== m.n}>
              <small className="violet">
                {unit} {pad(m.n)} / {pad(modules.length)} · {m.when}{" "}
                {m.count && " · " + m.count}
              </small>
              <h3>{m.title}</h3>
              <p>{m.summary}</p>
              {m.build && (
                <div className="outcome">
                  <small>{m.build.label}</small>
                  <p>{m.build.text}</p>
                </div>
              )}
              <div className="switcher">
                {[
                  "Lessons",
                  ...(m.labs?.length ? ["Labs"] : []),
                  ...(m.tools?.length || m.cloud ? ["Tools"] : []),
                ].map((t) => (
                  <button
                    aria-pressed={tab === t}
                    key={t}
                    onClick={() => setTab(t)}
                  >
                    {t}
                  </button>
                ))}
              </div>
              <div hidden={tab !== "Lessons"}>
                <h4>{learnLabel}</h4>
                {m.topics?.length ? (
                  m.topics.map((topic, k) => (
                    <details key={k} open={k === 0 || !!q.trim()}>
                      <summary>{topic.title}</summary>
                      <ul>
                        {topic.items.map((x, j) => (
                          <li key={j}>{x}</li>
                        ))}
                      </ul>
                    </details>
                  ))
                ) : (
                  <ul>
                    {m.learn.map((x, k) => (
                      <li key={k}>
                        {typeof x === "string" ? (
                          x
                        ) : (
                          <a href={x.href}>{x.label}</a>
                        )}
                      </li>
                    ))}
                  </ul>
                )}
                {m.topics?.length && m.learn.some((x) => typeof x !== "string")
                  ? m.learn.map((x, k) =>
                      typeof x === "string" ? null : (
                        <a key={k} href={x.href}>
                          {x.label}
                        </a>
                      ),
                    )
                  : null}
              </div>
              <div hidden={tab !== "Labs"}>
                <h4>{labsLabel}</h4>
                <ol>
                  {m.labs?.map((l, k) => (
                    <li key={k}>{l}</li>
                  ))}
                </ol>
              </div>
              <div hidden={tab !== "Tools"}>
                <ul className="flex flex-wrap gap-2">
                  {m.tools?.map((t) => (
                    <ToolChip tool={t} key={t} />
                  ))}
                </ul>
                {m.cloud &&
                  Object.entries(m.cloud).map(([k, v]) => (
                    <p key={k}>
                      <b>{k.toUpperCase()}</b> · {v.join(", ")}
                    </p>
                  ))}
              </div>
              <footer>
                {i > 0 && (
                  <button
                    onClick={() => {
                      query("");
                      choose(modules[i - 1].n);
                      history.replaceState(
                        null,
                        "",
                        "#module-" + modules[i - 1].n,
                      );
                    }}
                  >
                    Previous
                  </button>
                )}
                {i + 1 < modules.length ? (
                  <button
                    onClick={() => {
                      query("");
                      choose(modules[i + 1].n);
                      history.replaceState(
                        null,
                        "",
                        "#module-" + modules[i + 1].n,
                      );
                    }}
                  >
                    Next {unit.toLowerCase()}
                  </button>
                ) : (
                  <a href="/free-career-call/">Discuss your next step</a>
                )}
              </footer>
            </article>
          ))}
        </div>
      </div>
      {extra && <div className="cloudReference">{extra}</div>}
    </div>
  );
}
